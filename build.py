from pathlib import Path
P=Path(__file__).resolve().parent
def get(n):return (P/n).read_text(encoding='utf8')
js=get('math.js')+'\n;\n'+get('use.js')
assert '</script' not in js.lower()
doc=get('web.html').replace('/*STYLE*/',get('web.css')).replace('/*SCRIPT*/',js)
(P/'index.html').write_bytes(doc.encode('utf8'))
