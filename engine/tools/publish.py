"""Publish a ドット語り. work to Blogger and YouTube (standard library only).

usage:
  python3 engine/tools/publish.py works/001-kumo-no-ito blog       # Blogger に記事を投稿
  python3 engine/tools/publish.py works/001-kumo-no-ito youtube    # YouTube に本編/ショートをアップロード
  python3 engine/tools/publish.py works/001-kumo-no-ito link       # 相互リンク: URLを埋めて YouTube 2本の説明文とブログ記事を更新、tiktok.txt を出力
  python3 engine/tools/publish.py works/001-kumo-no-ito retire     # published.json の既存投稿を非公開(YouTube)/下書き(Blogger)にして退避
    順番: blog → youtube → link。URL は works/NNN/published.json に保存される。
    publish.json / ブログ本文のプレースホルダ: {BLOG_URL} {MAIN_URL} {SHORT_URL} {TIKTOK_URL} {MAIN_EMBED_URL}
    （未確定のものは、その行、または <!-- links --> 〜 <!-- /links --> の範囲ごと省いて投稿する）
  python3 engine/tools/publish.py - whoami                         # 認証確認（チャンネル名とブログ名を表示）
  python3 engine/tools/publish.py - pages                          # blog/pages/*.html で固定ページを上書き更新
  python3 engine/tools/publish.py works/NNN-xxx thumb              # build/thumb.png をYouTube本編・ショートのサムネに設定
  python3 engine/tools/publish.py works/NNN-xxx thumb_b            # サムネB案（build/thumb_b.png・_tall）に差し替え（連絡44 の CTR ルール）
  python3 engine/tools/publish.py works/NNN-xxx playlist           # シリーズの再生リスト（ドット語り 文庫／記録）に本編・ショートを追加
  python3 engine/tools/publish.py works/NNN-xxx all                # youtube → thumb → blog → link をまとめて実行
  python3 engine/tools/publish.py works/NNN-xxx reschedule         # publish.json の publish_at を書き換えたあと、予約済みの本編・ショート・ブログの公開日時を付け替える
    publish.json に "publish_at": "2026-11-09T19:00:00+09:00" があれば予約投稿（YouTubeは非公開アップ＋公開予約、
    Bloggerは予約記事）。"blog": {"slug": "dotgatari-kiroku-001-ed-gein"} で記事URLを英字にできる。

required environment variables (set them as environment secrets, never in the repo):
  GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET
  GOOGLE_REFRESH_TOKEN_BLOGGER  (token of the Google account that owns the blog)
  GOOGLE_REFRESH_TOKEN_YOUTUBE  (token of the Google account that owns the channel)
  (GOOGLE_REFRESH_TOKEN is used for both when the two above are not set)
    (OAuth scopes: https://www.googleapis.com/auth/blogger
                   https://www.googleapis.com/auth/youtube.upload
                   https://www.googleapis.com/auth/youtube)
  BLOGGER_BLOG_ID   (default: 6071876282678666099)
"""
import html, glob, json, os, re, subprocess, sys, urllib.error, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
BLOG_ID = os.environ.get('BLOGGER_BLOG_ID', '6071876282678666099')
# brand settings live in one place: engine/src/brand.js (const BRAND = {...})
BRAND = dict(re.findall(r"(\w+): '([^']*)'", re.search(r'const BRAND = \{(.*?)\};', open(os.path.join(ROOT, 'engine', 'src', 'brand.js'), encoding='utf-8').read()).group(1)))
PH = re.compile(r'\{(BLOG_URL|MAIN_URL|SHORT_URL|TIKTOK_URL|MAIN_EMBED_URL|CHAPTERS|PLAYLIST_URL)\}')
# each series has its own playlist on the channel (made by the owner; found by exact title)
SERIES_PLAYLIST = {'bunko': 'ドット語り 文庫', 'kiroku': 'ドット語り 記録', 'toshi': 'ドット語り 都市伝説', 'rekishi': 'ドット語り 歴史'}  # 都市伝説: 2026-11-18 Muse 指示8 / 歴史: 2026-12-12 Muse 指示40 (made here if missing)
WORK_DIR = None  # set in __main__; build/chapters.txt (engine/tools/chapters.js) fills {CHAPTERS}


def load_state(work):
    p = os.path.join(work, 'published.json')
    return json.load(open(p, encoding='utf-8')) if os.path.exists(p) else {}


def save_state(work, state):
    json.dump(state, open(os.path.join(work, 'published.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


def yt_id(url):
    return url.rstrip('/').rsplit('/', 1)[-1].split('?')[0]


def links(state):
    L = {'BLOG_URL': state.get('blog_url'), 'MAIN_URL': state.get('youtube_main'), 'SHORT_URL': state.get('youtube_short'),
         'TIKTOK_URL': state.get('tiktok_url') or 'https://www.tiktok.com/' + BRAND['tiktok']}
    if L['MAIN_URL']: L['MAIN_EMBED_URL'] = 'https://www.youtube.com/embed/' + yt_id(L['MAIN_URL'])
    if state.get('playlist_id'): L['PLAYLIST_URL'] = 'https://www.youtube.com/playlist?list=' + state['playlist_id']
    cp = os.path.join(WORK_DIR or '', 'build', 'chapters.txt')
    if WORK_DIR and not os.path.exists(cp) and os.path.exists(os.path.join(WORK_DIR, 'index.html')):
        # build/ is not in git: a work built in another session has no chapters.txt -> make it from the scene timeline
        # (Muse 連絡32: without this the "▼ チャプター" heading went out with an empty table)
        subprocess.run(['node', os.path.join(ROOT, 'engine', 'tools', 'chapters.js'), WORK_DIR], check=False)
    if WORK_DIR and os.path.exists(cp): L['CHAPTERS'] = open(cp, encoding='utf-8').read().strip()
    if 'CHAPTERS' in L and L['CHAPTERS'].count('\n') < 2: del L['CHAPTERS']  # fewer than 3 rows is not a chapter table
    return {k: v for k, v in L.items() if v}


def need_chapters(desc, L):
    """stop before any upload/update whose description asks for {CHAPTERS} but has none (Muse 連絡32)"""
    if '{CHAPTERS}' in desc and 'CHAPTERS' not in L:
        sys.exit('チャプター表を作れませんでした（build/chapters.txt）。node engine/tools/chapters.js <work> を確かめてください。説明欄を空のチャプターで出さないため止めます。')




def fill(text, L):
    """replace placeholders; drop <!-- links --> blocks / lines whose placeholders are not known yet"""
    known = lambda chunk: all(m in L for m in PH.findall(chunk))
    text = re.sub(r'<!-- links -->\n?(.*?)<!-- /links -->\n?', lambda m: m.group(1) if known(m.group(1)) else '', text, flags=re.S)
    text = '\n'.join(l for l in text.split('\n') if known(l))
    return PH.sub(lambda m: L[m.group(1)], text)


def env(name):
    """read a credential, tolerating stray quotes / spaces / line breaks from copy-paste"""
    v = os.environ.get(name, '')
    v = v.strip().strip('"').strip("'").strip()
    return ''.join(v.split())


def describe(name, v, prefix=None, suffix=None):
    raw = os.environ.get(name, '')
    notes = []
    if raw != v: notes.append('貼り付け時の空白/引用符/改行を除去')
    if prefix and not v.startswith(prefix): notes.append(f'「{prefix}」で始まっていない')
    if suffix and not v.endswith(suffix): notes.append(f'「{suffix}」で終わっていない')
    shown = (v[:6] + '…' + v[-4:]) if len(v) > 12 else '(短すぎ)'
    return f'  {name}: 長さ{len(v)} {shown} ' + ('⚠ ' + ' / '.join(notes) if notes else 'OK')


def token(service):
    name = 'GOOGLE_REFRESH_TOKEN_' + service.upper()
    if not env(name): name = 'GOOGLE_REFRESH_TOKEN'
    cid, sec, rt = env('GOOGLE_CLIENT_ID'), env('GOOGLE_CLIENT_SECRET'), env(name)
    data = urllib.parse.urlencode({'client_id': cid, 'client_secret': sec, 'refresh_token': rt, 'grant_type': 'refresh_token'}).encode()
    try:
        with urllib.request.urlopen('https://oauth2.googleapis.com/token', data) as r:
            return json.load(r)['access_token']
    except urllib.error.HTTPError as e:
        body = e.read().decode(errors='replace')
        print(f'[{service}] トークン取得に失敗: HTTP {e.code} {body}', file=sys.stderr)
        print(describe('GOOGLE_CLIENT_ID', cid, suffix='.apps.googleusercontent.com'), file=sys.stderr)
        print(describe('GOOGLE_CLIENT_SECRET', sec, prefix='GOCSPX-'), file=sys.stderr)
        print(describe(name, rt, prefix='1//'), file=sys.stderr)
        if 'invalid_client' in body:
            print('  → IDとシークレットの組み合わせが合っていません（別クライアントの値、または無効化されたシークレット）。', file=sys.stderr)
        elif 'invalid_grant' in body:
            print('  → トークンが無効です（期限切れ・取り消し・別クライアントで発行）。Playgroundで取り直してください。', file=sys.stderr)
        sys.exit(1)


def call(method, url, tok, body=None, headers=None, raw=None):
    h = {'Authorization': 'Bearer ' + tok}
    if headers: h.update(headers)
    data = raw
    if body is not None:
        data = json.dumps(body).encode(); h['Content-Type'] = 'application/json; charset=UTF-8'
    req = urllib.request.Request(url, data=data, headers=h, method=method)
    with urllib.request.urlopen(req) as r:
        txt = r.read()
        return (json.loads(txt) if txt else {}), r.headers


def whoami(_):
    ch, _ = call('GET', 'https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true', token('youtube'))
    print('YouTube:', [i['snippet']['title'] for i in ch.get('items', [])])
    bl, _ = call('GET', f'https://www.googleapis.com/blogger/v3/blogs/{BLOG_ID}', token('blogger'))
    print('Blogger:', bl.get('name'), bl.get('url'))


def css_ascii(css):
    """Blogger re-escapes symbols such as ▶ into &#9654; inside <style> when it renders a post,
    so every non-ASCII character in embedded CSS is written as a CSS escape (\\25b6 ) instead."""
    return re.sub(r'[^\x00-\x7f]', lambda m: '\\%x ' % ord(m.group()), css)


def theme_inline(content):
    """wrap a post/page body in <div class="dt-wrap"> and append blog/inline.css + the DotGothic16 font.
    The Blogger API cannot change the blog theme, so only the body is styled (the header, menu and
    home page stay with the theme, so post pages and the home page look the same).
    The CSS goes at the end so that list snippets / search descriptions start with the real text."""
    p = os.path.join(ROOT, 'blog', 'inline.css')
    if not os.path.exists(p): return content
    css = css_ascii(open(p, encoding='utf-8').read().strip())
    return ('<div class="dt-wrap" style="background:#06140c;color:#f4ecd8;padding:14px 16px">\n'  # 連絡111: inline dark box so the cream text is readable whatever the theme puts behind it
            + content.strip() + '\n</div>\n'
            "<link href='https://fonts.googleapis.com/css2?family=DotGothic16&amp;display=swap' rel='stylesheet'/>\n"
            '<style>' + css + '</style>\n')


SHORT_DELAY_H = 0  # 2026-11-09: main and Short go out together at 18:00 (the related-video link is set right after publishing, outside this script)


def publish_at(work, kind='main'):
    """publish.json "publish_at" (e.g. "2026-11-09T19:00:00+09:00") if it is still in the future, else None.
    The Short goes out SHORT_DELAY_H hours after the main video (or at "short_publish_at"), so the owner can set
    its related video to the main video in YouTube Studio before the Short is public."""
    import datetime
    pj = json.load(open(os.path.join(work, 'publish.json'), encoding='utf-8'))
    v = pj.get('publish_at')
    if not v: return None
    if kind == 'short':
        if pj.get('short_publish_at'): v = pj['short_publish_at']
        else: v = (datetime.datetime.fromisoformat(v) + datetime.timedelta(hours=SHORT_DELAY_H)).isoformat()
    d = datetime.datetime.fromisoformat(v)
    return d if d > datetime.datetime.now(datetime.timezone.utc) else None


def blog(work, tok):
    pub = json.load(open(os.path.join(work, 'publish.json'), encoding='utf-8'))['blog']
    state = load_state(work)
    content = theme_inline(fill(re.sub(r'<!--\s*(labels|title):.*?-->\n?', '', open(os.path.join(ROOT, pub['content_file']), encoding='utf-8').read()), links(state)))
    og = os.path.join(work, 'og.png')  # Muse 連絡90: the post needs an image so Blogger has a thumbnail (works/<id>/og.png is committed and served by GitHub Pages)
    if not os.path.exists(og): sys.exit('og.png がありません（ブログの見出し画像・連絡93/95）: cp ' + os.path.relpath(os.path.join(work, 'build', 'thumb.png'), ROOT) + ' ' + os.path.relpath(og, ROOT) + ' を commit・push してから投稿してください')
    if '<img' not in content:
        src = 'https://raw.githubusercontent.com/yyy8m/dotteller-works/main/works/' + os.path.basename(work) + '/og.png'  # Pages may be off; raw is always served for this public repo
        content = f'<p style="text-align:center;margin:0 0 12px"><img src="{src}" alt="{html.escape(pub["title"])}" width="1280" height="720" style="max-width:100%;height:auto;border:4px solid #0c2418;box-sizing:border-box"></p>\n' + content
    body = {'kind': 'blogger#post', 'title': pub['title'], 'content': content, 'labels': pub['labels']}
    base = f'https://www.googleapis.com/blogger/v3/blogs/{BLOG_ID}/posts'
    if not state.get('blog_post_id'):
        # Blogger makes the URL from the title at first publish, so publish under an ASCII "slug" title first
        when = publish_at(work)
        first = dict(body, title=pub.get('slug') or pub['title'])
        res, _ = call('POST', base + '/?isDraft=true', tok, first)
        q = '?publishDate=' + urllib.parse.quote(when.isoformat()) if when else ''
        res, _ = call('POST', f"{base}/{res['id']}/publish{q}", tok)
        state['blog_post_id'] = res['id']
        if when: print('blog scheduled:', when.isoformat())
    res, _ = call('PUT', f"{base}/{state['blog_post_id']}", tok, body)
    state['blog_post_id'], state['blog_url'] = res['id'], res['url']
    save_state(work, state)
    print('blog:', res['url'])


def pages(tok):
    """overwrite Blogger static pages from blog/pages/*.html (header comments: page_id, title)"""
    import glob, re
    for path in sorted(glob.glob(os.path.join(ROOT, 'blog', 'pages', '*.html'))):
        src = open(path, encoding='utf-8').read()
        meta = dict(re.findall(r'<!--\s*(page_id|title):\s*(.*?)\s*-->', src))
        content = theme_inline(re.sub(r'<!--\s*(page_id|title):.*?-->\n?', '', src))
        res, _ = call('PATCH', f"https://www.googleapis.com/blogger/v3/blogs/{BLOG_ID}/pages/{meta['page_id']}", tok,
                      {'title': meta['title'], 'content': content})
        print('page:', res['title'], res['url'])


def qc_gate(work):
    """連絡92: refuse to upload a main video unless qc.js passed the same index.html (build/qc_ok.json with a matching sha1)"""
    import hashlib
    ok = os.path.join(work, 'build', 'qc_ok.json'); html = os.path.join(work, 'index.html')
    if not os.path.exists(ok): sys.exit('QC の合格記録がありません（node engine/tools/qc.js %s を先に）' % html)
    h = hashlib.sha1(open(html, 'rb').read()).hexdigest()
    if json.load(open(ok, encoding='utf-8')).get('sha1') != h: sys.exit('index.html が QC のあとで変わっています（qc.js をもう一度）')


def youtube(work, tok):
    pub = json.load(open(os.path.join(work, 'publish.json'), encoding='utf-8'))['youtube']
    state = load_state(work)
    for v in pub:
        key = 'youtube_' + v['kind']
        if state.get(key):
            print('skip (already uploaded):', v['kind'], state[key]); continue
        if v['kind'] == 'main': qc_gate(work)
        path = os.path.join(work, v['video'])
        L0 = links(state); need_chapters(v['description'], L0)
        meta = {'snippet': {'title': v['title'], 'description': fill(v['description'], L0), 'tags': v['tags'], 'categoryId': '1', 'defaultLanguage': 'ja', 'defaultAudioLanguage': 'ja'},
                'status': {'privacyStatus': 'public', 'selfDeclaredMadeForKids': False, 'containsSyntheticMedia': True, 'embeddable': True}}  # 連絡129/131: AI使用「はい」・子ども向け「いいえ」
        when = publish_at(work, v['kind'])
        if when:  # scheduled: upload as private, YouTube makes it public at publishAt
            import datetime
            meta['status'].update(privacyStatus='private', publishAt=when.astimezone(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'))
        size = os.path.getsize(path)
        _, hd = call('POST', 'https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status', tok, meta,
                     {'X-Upload-Content-Type': 'video/mp4', 'X-Upload-Content-Length': str(size)})
        res, _ = call('PUT', hd['Location'], tok, raw=open(path, 'rb').read(), headers={'Content-Type': 'video/mp4'})
        state[key] = 'https://youtu.be/' + res['id']
        save_state(work, state)
        print('youtube', v['kind'], state[key], 'privacy:', res.get('status', {}).get('privacyStatus'), res.get('status', {}).get('publishAt') or '')


def aiflag(work, tok=None):
    """連絡129/131: set AI使用（containsSyntheticMedia）= はい and 子ども向け = いいえ on this work's videos, keeping privacy and publishAt."""
    tok = tok or token('youtube'); state = load_state(work)
    for key in ('youtube_main', 'youtube_short'):
        vid = yt_id(state.get(key) or '')
        if not vid: continue
        r, _ = call('GET', f'https://www.googleapis.com/youtube/v3/videos?part=status&id={vid}', tok)
        if not r.get('items'): print('aiflag: not found', key, vid); continue
        st = r['items'][0]['status']
        keep = {k: st[k] for k in ('privacyStatus', 'publishAt', 'embeddable', 'license', 'publicStatsViewable') if k in st}
        if st.get('containsSyntheticMedia') is True and st.get('madeForKids') is False and st.get('selfDeclaredMadeForKids') is False:
            print('aiflag: already set', key, vid); continue
        keep.update(selfDeclaredMadeForKids=False, containsSyntheticMedia=True)
        res, _ = call('PUT', 'https://www.googleapis.com/youtube/v3/videos?part=status', tok, {'id': vid, 'status': keep})
        s2 = res.get('status', {})
        print('aiflag:', key, vid, 'AI:', s2.get('containsSyntheticMedia'), 'kids:', s2.get('selfDeclaredMadeForKids'), s2.get('privacyStatus'), s2.get('publishAt') or '')


def tiktok_txt(work, pub, L):
    tk = pub.get('tiktok')
    if not tk: return None
    txt = fill(tk['caption'], L) + '\n\n' + ' '.join('#' + h for h in tk['hashtags']) + '\n'
    p = os.path.join(work, 'tiktok.txt')
    open(p, 'w', encoding='utf-8').write(txt)
    return p


def series_playlist(work, tok):
    """id of this work's series playlist (「ドット語り 文庫」/「ドット語り 記録」), or None if the owner has not made it yet"""
    series = json.load(open(os.path.join(work, 'lines.json'), encoding='utf-8'))['work']['series']
    title, pt = SERIES_PLAYLIST[series], ''
    while True:
        r, _ = call('GET', 'https://www.googleapis.com/youtube/v3/playlists?part=snippet&mine=true&maxResults=50' + (f'&pageToken={pt}' if pt else ''), tok)
        for p in r.get('items', []):
            if p['snippet']['title'].strip() == title: return p['id']
        pt = r.get('nextPageToken')
        if not pt: break
    if series != 'rekishi': return None  # 文庫・記録・都市伝説 are made by the owner; 歴史 (Muse 指示40) is made here when missing
    r, _ = call('POST', 'https://www.googleapis.com/youtube/v3/playlists?part=snippet,status', tok, {'snippet': {'title': title, 'description': 'ドット語り 歴史 …… 語り部「文蔵」が、古文書をひもといて歴史をドット絵で語るシリーズ。', 'defaultLanguage': 'ja'}, 'status': {'privacyStatus': 'public'}})
    print('playlist: created', title, r.get('id')); return r.get('id')


def playlist(work, tok=None):
    """add the main video and the Short to the series playlist (skips ones already in it); remember the playlist id"""
    tok = tok or token('youtube'); state = load_state(work); pid = series_playlist(work, tok)
    if not pid: print('playlist: シリーズの再生リストがまだありません（' + '／'.join(SERIES_PLAYLIST.values()) + '）。作られたら publish.py <work> playlist を実行'); return None
    have, pt = set(), ''
    while True:
        r, _ = call('GET', f'https://www.googleapis.com/youtube/v3/playlistItems?part=contentDetails&maxResults=50&playlistId={pid}' + (f'&pageToken={pt}' if pt else ''), tok)
        have |= {i['contentDetails']['videoId'] for i in r.get('items', [])}; pt = r.get('nextPageToken')
        if not pt: break
    for k in ('youtube_main', 'youtube_short'):
        if not state.get(k): continue
        vid = yt_id(state[k])
        if vid in have: print('playlist: already in', k, vid); continue
        call('POST', 'https://www.googleapis.com/youtube/v3/playlistItems?part=snippet', tok, {'snippet': {'playlistId': pid, 'resourceId': {'kind': 'youtube#video', 'videoId': vid}}})
        print('playlist: added', k, vid)
    if state.get('playlist_id') != pid: state['playlist_id'] = pid; save_state(work, state)
    return pid


def link(work):
    """after blog + youtube: fill every placeholder and update both YouTube descriptions and the blog post"""
    pub = json.load(open(os.path.join(work, 'publish.json'), encoding='utf-8'))
    state = load_state(work)
    if not state.get('playlist_id'):  # the series playlist link goes into the description once the playlist exists
        pid = series_playlist(work, token('youtube'))
        if pid: state['playlist_id'] = pid; save_state(work, state)
    L = links(state)
    miss = [k for k in ('BLOG_URL', 'MAIN_URL', 'SHORT_URL') if k not in L]
    if miss: sys.exit('まだURLがそろっていません: ' + ', '.join(miss) + '（blog → youtube の順に先に実行してください）')
    tok = token('youtube')
    for v in pub['youtube']:
        vid = yt_id(state['youtube_' + v['kind']]); need_chapters(v['description'], L)
        sn = {'title': v['title'], 'description': fill(v['description'], L), 'tags': v['tags'], 'categoryId': '1', 'defaultLanguage': 'ja', 'defaultAudioLanguage': 'ja'}
        res, _ = call('PUT', 'https://www.googleapis.com/youtube/v3/videos?part=snippet', tok, {'id': vid, 'snippet': sn})
        print('youtube', v['kind'], 'description updated:', res['id'])
    blog(work, token('blogger'))
    p = tiktok_txt(work, pub, L)
    if p: print('tiktok:', p)


def retire(work):
    """set already-published items to private (YouTube) / draft (Blogger) and move them to state['retired']"""
    state = load_state(work); old = {k: state.pop(k) for k in ('blog_post_id', 'blog_url', 'youtube_main', 'youtube_short') if k in state}
    if not old: print('nothing to retire'); return
    if 'blog_post_id' in old:
        call('POST', f"https://www.googleapis.com/blogger/v3/blogs/{BLOG_ID}/posts/{old['blog_post_id']}/revert", token('blogger'))
        print('blog → draft:', old.get('blog_url'))
    tok = None
    for k in ('youtube_main', 'youtube_short'):
        if k in old:
            tok = tok or token('youtube')
            res, _ = call('PUT', 'https://www.googleapis.com/youtube/v3/videos?part=status', tok,
                          {'id': yt_id(old[k]), 'status': {'privacyStatus': 'private', 'selfDeclaredMadeForKids': False, 'embeddable': True}})
            print(k, '→', res['status']['privacyStatus'] + ':', old[k])
    state.setdefault('retired', []).append(old)
    save_state(work, state)


def reschedule(work):
    """move an already scheduled work to the new publish_at in publish.json (YouTube publishAt + Blogger scheduled post)"""
    import datetime
    state = load_state(work); tok = token('youtube')
    for kind in ('main', 'short'):
        key = 'youtube_' + kind
        if not state.get(key): continue
        when = publish_at(work, kind)
        if not when: sys.exit('publish_at が過去か未設定です: ' + work)
        vid = yt_id(state[key]); cur, _ = call('GET', 'https://www.googleapis.com/youtube/v3/videos?part=status&id=' + vid, tok)
        st = cur['items'][0]['status']
        if st.get('privacyStatus') == 'public': sys.exit('すでに公開済みのため付け替えません: ' + state[key])
        res, _ = call('PUT', 'https://www.googleapis.com/youtube/v3/videos?part=status', tok,
                      {'id': vid, 'status': {'privacyStatus': 'private', 'publishAt': when.astimezone(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'),
                                             'selfDeclaredMadeForKids': False, 'embeddable': st.get('embeddable', True)}})
        print('youtube', kind, state[key], '→', res['status'].get('publishAt'))
    if state.get('blog_post_id'):
        btok = token('blogger'); base = f'https://www.googleapis.com/blogger/v3/blogs/{BLOG_ID}/posts/' + state['blog_post_id']
        when = publish_at(work)
        call('POST', base + '/revert', btok)
        res, _ = call('POST', base + '/publish?publishDate=' + urllib.parse.quote(when.isoformat()), btok)
        print('blog', res.get('status'), res.get('published'), res.get('url'))
        if res.get('url') and res['url'] != state.get('blog_url'): state['blog_url'] = res['url']; save_state(work, state)


def thumb(work, tok, name='thumb.png'):
    """set <work>/build/thumb.png (engine/tools/thumb.js) as the thumbnail of the uploaded videos
    (name='thumb_b.png': the B composition, for the CTR rule of Muse 連絡44 — 24 h, 500+ impressions, CTR < 4.0 % → B)"""
    state, path = load_state(work), os.path.join(work, 'build', name)
    if not os.path.exists(path): sys.exit('サムネ画像がありません: node engine/tools/thumb.js ' + os.path.relpath(work, ROOT))
    imgs = {'youtube_main': open(path, 'rb').read()}
    tall = path.replace('.png', '_tall.png')  # the Short gets the vertical thumbnail (the 16:9 one is cut in the middle)
    imgs['youtube_short'] = open(tall, 'rb').read() if os.path.exists(tall) else imgs['youtube_main']
    for k in ('youtube_main', 'youtube_short'):
        if not state.get(k): continue
        img = imgs[k]
        try:
            call('POST', 'https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId=' + yt_id(state[k]), tok, raw=img, headers={'Content-Type': 'image/png'})
            print('thumbnail set:', k, state[k])
        except urllib.error.HTTPError as e:
            body = e.read().decode(errors='replace')
            print(f'thumbnail failed: {k} HTTP {e.code} {body[:300]}', file=sys.stderr)
            if e.code == 403: print('  → チャンネルでカスタムサムネイルが有効になっていない可能性があります（電話番号による確認が必要）。', file=sys.stderr)


def audit(tok=None):
    """list every upload on the channel that is scheduled or public but not recorded as current in works/*/published.json
    (e.g. an upload that finished on YouTube while this script was killed before saving its id)"""
    import glob
    tok = tok or token('youtube')
    ch, _ = call('GET', 'https://www.googleapis.com/youtube/v3/channels?part=contentDetails&mine=true', tok)
    up = ch['items'][0]['contentDetails']['relatedPlaylists']['uploads']
    ids, pt = [], ''
    while True:
        r, _ = call('GET', f'https://www.googleapis.com/youtube/v3/playlistItems?part=contentDetails&maxResults=50&playlistId={up}' + (f'&pageToken={pt}' if pt else ''), tok)
        ids += [i['contentDetails']['videoId'] for i in r['items']]; pt = r.get('nextPageToken')
        if not pt: break
    current = set()
    for f in glob.glob(os.path.join(ROOT, 'works', '*', 'published.json')):
        st = json.load(open(f, encoding='utf-8'))
        current |= {yt_id(st[k]) for k in ('youtube_main', 'youtube_short') if st.get(k)}
    bad = []
    for i in range(0, len(ids), 50):
        r, _ = call('GET', 'https://www.googleapis.com/youtube/v3/videos?part=status,snippet&id=' + ','.join(ids[i:i + 50]), tok)
        for v in r['items']:
            stt = v['status']
            if v['id'] not in current and (stt['privacyStatus'] == 'public' or stt.get('publishAt')):
                bad.append(v); print('WARN 記録にない公開/予約動画:', v['id'], stt['privacyStatus'], stt.get('publishAt') or '', v['snippet']['title'], file=sys.stderr)
    print('audit: 記録にない公開・予約動画', len(bad), '本')
    return bad


def blogsync():
    """after the blog address changes (Blogger settings): read every post's new URL from the API,
    save it in each work's published.json, then refresh all YouTube descriptions, blog posts, TikTok texts and pages"""
    global WORK_DIR
    tok = token('blogger')
    for st_path in sorted(glob.glob(os.path.join(ROOT, 'works', '*', 'published.json'))):
        work = os.path.dirname(st_path); state = load_state(work)
        if not state.get('blog_post_id'): continue
        res, _ = call('GET', f"https://www.googleapis.com/blogger/v3/blogs/{BLOG_ID}/posts/{state['blog_post_id']}?view=ADMIN", tok)
        if res.get('url') and res['url'] != state.get('blog_url'):
            print('blog url:', state.get('blog_url'), '->', res['url']); state['blog_url'] = res['url']; save_state(work, state)
        WORK_DIR = work; link(work)
    pages(tok)


def replace_short(work):
    replace_video(work, 'short')


def replace_video(work, kind):
    """upload a re-rendered Short in place of the scheduled one (2026-11-27 Muse 連絡20): keep the live title / description / tags /
    publishAt, set the tall thumbnail, swap it in the series playlist, unschedule the old one (private, kept, not deleted),
    and point the main description and the blog post at the new Short"""
    import datetime
    tok = token('youtube'); state = load_state(work)
    pub = json.load(open(os.path.join(work, 'publish.json'), encoding='utf-8'))
    other = 'main' if kind == 'short' else 'short'
    old_url = state['youtube_' + kind]; old = yt_id(old_url)
    cur, _ = call('GET', 'https://www.googleapis.com/youtube/v3/videos?part=snippet,status&id=' + old, tok)
    it = cur['items'][0]; sn, st = it['snippet'], it['status']
    if st.get('privacyStatus') == 'public': sys.exit('すでに公開済みです: ' + old_url)
    path = os.path.join(work, [v for v in pub['youtube'] if v['kind'] == kind][0]['video'])
    if kind == 'main': qc_gate(work)
    meta = {'snippet': {k: sn[k] for k in ('title', 'description', 'tags', 'categoryId', 'defaultLanguage', 'defaultAudioLanguage') if k in sn},
            'status': {'privacyStatus': 'private', 'selfDeclaredMadeForKids': False, 'embeddable': st.get('embeddable', True)}}
    if os.environ.get('REPLACE_NO_SCHEDULE'): print('予約なしで上げます（Muse が再QC後に予約する：連絡121）', file=sys.stderr)
    elif os.environ.get('REPLACE_AT'):  # Muse 連絡102: the old slot has passed; publish the fix at this time (ISO, with offset)
        meta['status']['publishAt'] = datetime.datetime.fromisoformat(os.environ['REPLACE_AT']).astimezone(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
    elif st.get('publishAt'): meta['status']['publishAt'] = st['publishAt']
    else:  # the old one was already unscheduled (e.g. by Muse): fall back to publish.json's slot if it is still ahead
        pa = pub.get('publish_at' if kind == 'main' else 'short_publish_at')
        if pa and datetime.datetime.fromisoformat(pa) > datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(minutes=15):
            meta['status']['publishAt'] = datetime.datetime.fromisoformat(pa).astimezone(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
        else: print('publishAt なし：予約されません（手で予約すること）', file=sys.stderr)
    size = os.path.getsize(path)
    _, hd = call('POST', 'https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status', tok, meta,
                 {'X-Upload-Content-Type': 'video/mp4', 'X-Upload-Content-Length': str(size)})
    res, _ = call('PUT', hd['Location'], tok, raw=open(path, 'rb').read(), headers={'Content-Type': 'video/mp4'})
    new = res['id']; new_url = 'https://youtu.be/' + new
    print(kind, 'uploaded:', new_url, res.get('status', {}).get('publishAt'), 'tags:', len(meta['snippet'].get('tags', [])))
    tall = os.path.join(work, 'build', 'thumb_tall.png' if kind == 'short' else 'thumb.png')
    if not os.path.exists(tall): subprocess.run(['node', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'thumb.js'), work], check=False)  # a fresh container has no build/thumb*.png
    if not os.path.exists(tall): print('thumbnail MISSING:', tall, file=sys.stderr)
    if os.path.exists(tall):
        try: call('POST', 'https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId=' + new, tok, raw=open(tall, 'rb').read(), headers={'Content-Type': 'image/png'}); print('thumbnail set:', new)
        except urllib.error.HTTPError as e: print('thumbnail failed:', e.code, file=sys.stderr)
    pid = state.get('playlist_id') or series_playlist(work, tok)
    if pid:
        pt = ''
        while True:
            r, _ = call('GET', f'https://www.googleapis.com/youtube/v3/playlistItems?part=contentDetails&maxResults=50&playlistId={pid}' + (f'&pageToken={pt}' if pt else ''), tok)
            for i in r.get('items', []):
                if i['contentDetails']['videoId'] == old: call('DELETE', 'https://www.googleapis.com/youtube/v3/playlistItems?id=' + i['id'], tok); print('playlist: removed old', old)
            pt = r.get('nextPageToken')
            if not pt: break
        call('POST', 'https://www.googleapis.com/youtube/v3/playlistItems?part=snippet', tok, {'snippet': {'playlistId': pid, 'resourceId': {'kind': 'youtube#video', 'videoId': new}}})
        print('playlist: added', new)
    call('PUT', 'https://www.googleapis.com/youtube/v3/videos?part=status', tok, {'id': old, 'status': {'privacyStatus': 'private', 'selfDeclaredMadeForKids': False, 'embeddable': True}})
    print('old', kind, 'unscheduled (private, kept):', old_url)
    state.setdefault('retired_shorts' if kind == 'short' else 'retired_mains', []).append(old_url); state['youtube_' + kind] = new_url; save_state(work, state)
    if state.get('youtube_' + other):
        mid = yt_id(state['youtube_' + other]); m, _ = call('GET', 'https://www.googleapis.com/youtube/v3/videos?part=snippet&id=' + mid, tok)
        msn = m['items'][0]['snippet']; desc = msn['description'].replace(old_url, new_url).replace('https://www.youtube.com/shorts/' + old, new_url).replace(old, new)
        body = {k: msn[k] for k in ('title', 'tags', 'categoryId', 'defaultLanguage', 'defaultAudioLanguage') if k in msn}; body['description'] = desc
        call('PUT', 'https://www.googleapis.com/youtube/v3/videos?part=snippet', tok, {'id': mid, 'snippet': body}); print(other, 'description → new', kind, 'link')
    if state.get('blog_post_id'): blog(work, token('blogger'))
    p = tiktok_txt(work, pub, links(state))

if __name__ == '__main__':
    work, what = sys.argv[1], sys.argv[2]
    if work != '-': WORK_DIR = os.path.abspath(work)
    {'whoami': lambda: whoami(None), 'blog': lambda: blog(os.path.abspath(work), token('blogger')),
     'youtube': lambda: youtube(os.path.abspath(work), token('youtube')), 'pages': lambda: pages(token('blogger')),
     'link': lambda: link(os.path.abspath(work)), 'retire': lambda: retire(os.path.abspath(work)),
     'thumb': lambda: thumb(os.path.abspath(work), token('youtube')),
     'thumb_b': lambda: thumb(os.path.abspath(work), token('youtube'), 'thumb_b.png'),
     'aiflag': lambda: aiflag(os.path.abspath(work)),
     'all': lambda: (youtube(os.path.abspath(work), token('youtube')), aiflag(os.path.abspath(work)), thumb(os.path.abspath(work), token('youtube')), playlist(os.path.abspath(work)),
                     blog(os.path.abspath(work), token('blogger')), link(os.path.abspath(work)), audit()),
     'playlist': lambda: playlist(os.path.abspath(work)), 'reschedule': lambda: reschedule(os.path.abspath(work)),
     'audit': lambda: audit(), 'blogsync': lambda: blogsync(), 'replace_short': lambda: replace_short(os.path.abspath(work)), 'replace_main': lambda: replace_video(os.path.abspath(work), 'main')}[what]()
