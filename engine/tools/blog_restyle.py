"""Re-embed blog/inline.css into every Blogger post and page (Muse 連絡86・87・96: the dot-style design).

The Blogger API cannot change the theme, so the design lives in the CSS that publish.py appends to each
post/page body (theme_inline). This script swaps that appended block for the current blog/inline.css on
all live and scheduled posts and all pages, keeping titles, labels, dates and schedules untouched (PATCH content only).

  python3 engine/tools/blog_restyle.py [--dry] [--only POST_ID] [--backup PATH]

A JSON backup of every original body is written first (default: notes/blog_backup/<date>.json is NOT used;
pass --backup, default ./blog_backup_<timestamp>.json in the current directory)."""
import json, os, re, sys, time, datetime
sys.path.insert(0, os.path.dirname(__file__))
import publish as P

MARK = "<link href='https://fonts.googleapis.com/css2?family=DotGothic16"


def new_tail():
    css = P.css_ascii(open(os.path.join(P.ROOT, 'blog', 'inline.css'), encoding='utf-8').read().strip())
    return MARK + "&amp;display=swap' rel='stylesheet'/>\n<style>" + css + '</style>\n'


def restyle(content):
    i = content.rfind(MARK)
    if i < 0:  # Blogger may have normalised the quotes
        i = content.rfind('<link href="https://fonts.googleapis.com/css2?family=DotGothic16')
    if i < 0: return None
    head = content[:i]
    if 'class="dt-wrap" style=' not in head:  # 連絡111: inline dark box behind the cream text (beats any theme rule)
        head = head.replace('<div class="dt-wrap">', '<div class="dt-wrap" style="background:#06140c;color:#f4ecd8;padding:14px 16px">', 1)
    return head + new_tail()


def listall(tok, kind):
    out, page = [], None
    while True:
        u = f'https://www.googleapis.com/blogger/v3/blogs/{P.BLOG_ID}/{kind}?view=ADMIN&fetchBodies=true&maxResults=50'
        if kind == 'posts': u += '&status=live&status=scheduled'
        else: u += '&status=live'
        if page: u += '&pageToken=' + page
        res, _ = P.call('GET', u, tok)
        out += res.get('items', []); page = res.get('nextPageToken')
        if not page: return out


def main():
    a = sys.argv[1:]; dry = '--dry' in a
    only = a[a.index('--only') + 1] if '--only' in a else None
    bk = a[a.index('--backup') + 1] if '--backup' in a else f"blog_backup_{datetime.datetime.now():%Y%m%d_%H%M%S}.json"
    tok = P.token('blogger')
    items = [('posts', x) for x in listall(tok, 'posts')] + [('pages', x) for x in listall(tok, 'pages')]
    if only: items = [x for x in items if x[1]['id'] == only]
    json.dump([{'kind': k, 'id': x['id'], 'title': x.get('title'), 'status': x.get('status'), 'published': x.get('published'), 'content': x.get('content', '')} for k, x in items], open(bk, 'w'), ensure_ascii=False)
    print('backup', bk, len(items))
    n = skip = 0
    for k, x in items:
        c = restyle(x.get('content', ''))
        if c is None: print('SKIP (no dot-style block)', k, x['id'], x.get('title')); skip += 1; continue
        if c == x['content']: continue
        if dry: print('would update', k, x['id'], x.get('status'), x.get('title')); n += 1; continue
        P.call('PATCH', f"https://www.googleapis.com/blogger/v3/blogs/{P.BLOG_ID}/{k}/{x['id']}", tok, {'content': c})
        n += 1; print('updated', k, x['id'], x.get('status'), x.get('title')); time.sleep(0.4)
    print('done', n, 'updated,', skip, 'skipped')


if __name__ == '__main__':
    main()
