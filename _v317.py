# -*- coding: utf-8 -*-
"""v317 首屏瘦身：把 perf-boost.js / perf-boost.css 内联进 index.html，去掉 head 里唯一一个阻塞脚本 + 2 个请求；
   版本号 v316 -> v317。"""
import io, os, re, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
os.chdir(ROOT)

def rd(p):
    with io.open(p, 'r', encoding='utf-8') as f:
        return f.read()

def wr(p, s):
    with io.open(p, 'w', encoding='utf-8', newline='') as f:
        f.write(s)

html = rd('index.html')
css = rd('perf-boost.css').strip()
js = rd('perf-boost.js').strip()

js = js.replace('</script', '<\\/script')  # 注释里出现的 </script> 会提前截断内联脚本，转义掉

link_tag = '<link rel="stylesheet" href="./perf-boost.css">'
script_tag = '<script src="./perf-boost.js"></script>'

if link_tag in html:
    html = html.replace(link_tag, '<style>\n/* perf-boost.css 内联：少一个请求，且不占首屏关键路径 */\n' + css + '\n</style>')
    print('css inlined')
if script_tag in html:
    html = html.replace(script_tag, '<script>\n' + js + '\n</script>')
    print('js inlined')

# 主脚本提前开始下载
if 'rel="preload" as="script"' not in html:
    anchor = '<script defer src="./app-v295.min.js'
    idx = html.find(anchor)
    assert idx > 0
    html = html[:idx] + '<link rel="preload" as="script" href="./app-v295.min.js?v=v317">\n' + html[idx:]
    print('preload added')

html = html.replace('v316', 'v317')
wr('index.html', html)

sw = rd('sw.js').replace('v316', 'v317')
wr('sw.js', sw)
print('version bumped')
print('perf-boost.css still on disk:', os.path.exists('perf-boost.css'))
