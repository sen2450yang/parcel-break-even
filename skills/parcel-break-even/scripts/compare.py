"""Flat-rate shipping comparison. All output amounts in integer cents."""
import argparse
import json
import re
import unicodedata

def parse(v):
    s=unicodedata.normalize("NFKC",v.strip())
    if s.startswith('.'):s='0'+s
    if not re.fullmatch(r'[0-9]{1,7}(?:\.[0-9]{1,2})?',s):
        raise argparse.ArgumentTypeError('Use non-negative numbers with at most two decimal places.')
    whole,_,part=s.partition('.')
    cents=100*int(whole)+int(part.ljust(2,'0'))
    if cents>100000000:
        raise argparse.ArgumentTypeError('Each amount must be at most 1000000.')
    return cents

def report(n,a,b):
    if not 1<=n<=50000:raise ValueError('Volume must be in [1, 50000].')
    def total(i,p):
        return max(p[0]*i,p[1])+p[2]
    def show(plan):
        return {'item_total':plan[0]*n,'top_up':max(0,plan[1]-plan[0]*n),'fixed':plan[2],'amount':total(n,plan)}
    changes=[]
    for i in range(1,50001):
        gap=total(i,a)-total(i,b)
        lower='A' if gap<0 else ('B' if gap>0 else 'tie')
        if not changes or changes[-1]['lower']!=lower:
            changes.append({'lower':lower,'first':i,'last':i})
        changes[-1]['last']=i
    return dict(volume=n,units='cents',A=show(a),B=show(b),A_minus_B=total(n,a)-total(n,b),ranges=changes)

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('count',type=int)
    for x in ('a_unit','a_min','a_fixed','b_unit','b_min','b_fixed'):
        p.add_argument(x,type=parse)
    args=p.parse_args()
    if not 1<=args.count<=50000:p.error('Volume must be in [1, 50000].')
    print(json.dumps(report(args.count,(args.a_unit,args.a_min,args.a_fixed),(args.b_unit,args.b_min,args.b_fixed)),indent=2))
