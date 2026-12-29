import json, random, os, subprocess, sys
from pathlib import Path
base=Path(__file__).resolve().parent
sys.path.insert(0,str(base/'skills'/'parcel-break-even'/'scripts'))
from compare import report
rnd=random.Random(1229)
cases=[[120,420,0,2000,360,60000,0],[71,200,0,10000,300,20000,0],[50000,0,0,0,0,0,0],[1,100000000,0,100000000,0,100000000,0]]
for i in range(36):
    cases.append([rnd.randint(1,50000)]+[rnd.randint(0,j) for j in [2300,850000,100000]*2])
raw=[[n,*[format(x/100,'.2f') for x in terms]] for n,*terms in cases]
script="""const math=require('./math.js')
console.log(JSON.stringify(JSON.parse(require('fs').readFileSync(0,'utf8')).map(arr=>math.calc(arr))))"""
out=subprocess.run(['node','-e',script],cwd=base,input=json.dumps(raw).encode(),check=True,stdout=subprocess.PIPE,creationflags=subprocess.CREATE_NO_WINDOW if os.name=='nt' else 0)
got=json.loads(out.stdout)
assert len(got)==len(cases)
for (n,*fees),result in zip(cases,got):
    expected=report(n,fees[:3],fees[3:])
    assert result['gap']==expected['A_minus_B']
    for i,k in enumerate(['A','B']):
        assert result['p'][i]['sum']==expected[k]['amount']
        assert result['p'][i]['top']==expected[k]['top_up']
    assert [{'first':r['lo'],'last':r['hi'],'lower':{-1:'A',1:'B',0:'tie'}[r['sign']]} for r in result['ranges']]==expected['ranges']
assert [r['lo'] for r in got[0]['ranges']]==[1,139]
assert [r['lo'] for r in got[1]['ranges']]==[1,50,51,100,101]
from html.parser import HTMLParser
class Fields(HTMLParser):
    def handle_starttag(self,tag,attrs):
        if tag=='input':
            a=dict(attrs)
            assert a['id'] not in values
            values[a['id']]=a['value']
values={}
Fields().feed((base/'index.html').read_text(encoding='utf8'))
import re
key_line=re.search(r'const els=(\[[^\n]*?\])\.map', (base/'use.js').read_text(encoding='utf8')).group(1)
assert [values[k] for k in json.loads(key_line.replace("'",'"'))]==['120','4.20','0','20','3.60','600','0']
print(len(cases),'quote pairs checked over 50000 volumes each, initial input order OK')
