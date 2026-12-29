/* Flat-price per parcel only. No customer data or remote requests. */
const Quotes=(()=>{
'use strict'
const cap=50000
function cents(input){
 let s=String(input).trim().normalize('NFKC')
 if(s.startsWith('.'))s='0'+s
 if(!/^\d{1,7}(?:\.\d{1,2})?$/.test(s))throw Error('金额需填非负数字，最多两位小数，免收填 0。')
 const [a,b='']=s.split('.')
 const n=Number(a)*100+Number(b.padEnd(2,'0'))
 if(n>100000000)throw Error('单个金额最多 100 万元。')
 return n
}
function total(plan,n){return Math.max(n*plan.unit,plan.min)+plan.fixed}
function calc(values){
 const raw=String(values[0]).trim().normalize('NFKC')
 if(!/^\d{1,5}$/.test(raw)||Number(raw)<1||Number(raw)>cap)throw Error('请填写 1 至 50,000 之间的整月件数。')
 const n=Number(raw)
 if(values.length!==7)throw Error('需要两套完整的报价。')
 const p=[1,4].map((k,i)=>{
  const [unit,min,fixed]=values.slice(k,k+3).map(cents)
  const tag=i?'B':'A'
  const parts=n*unit,top=Math.max(min-parts,0)
  return {tag,unit,min,fixed,parts,top,sum:parts+top+fixed}
 })
 const ranges=[]
 for(let j=1;j<=cap;j++){
   const sign=Math.sign(total(p[0],j)-total(p[1],j))
   const last=ranges[ranges.length-1]
   if(!last||last.sign!==sign)ranges.push({lo:j,hi:j,sign})
   else last.hi=j
 }
 return {n,p,ranges,gap:p[0].sum-p[1].sum}
}
return {calc}
})()
if(typeof module==='object')module.exports=Quotes
