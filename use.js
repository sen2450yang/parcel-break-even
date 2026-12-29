'use strict'
const $=id=>document.getElementById(id)
const els=['num','unitA','minA','fixedA','unitB','minB','fixedB'].map($)
const price=n=>'¥'+(Math.abs(n)/100).toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2})
const group=(s)=>s>0?'B':s<0?'A':'持平'
const num=n=>n.toLocaleString('zh-CN')
function render(){
 let data
 try{data=Quotes.calc(els.map(x=>x.value))}catch(e){
  $('err').textContent=e.message;$('receipt').hidden=true;return
 }
 $('receipt').hidden=false;$('err').textContent=''
 const {n,p,ranges,gap}=data
 $('count').textContent='月结试算　/　'+num(n)+' 票'
 $('out').textContent=gap?group(gap)+' 每月低 '+price(gap):'本月两家持平'
 const cnt=p.filter(x=>x.top)
 $('hint').textContent=cnt.length?cnt.map(x=>x.tag+' 需补足 '+price(x.top)).join('，')+' 才到月保底。':'两家都不需要另补保底差额。'
 $('fees').replaceChildren()
 for(const x of p){
   const t=document.createElement('section')
   for(const [key,text] of [['h4',x.tag+' 快递'],['strong',price(x.sum)],['p','按票 '+price(x.parts)],['p','补差 '+price(x.top)],['p','固定费 '+price(x.fixed)]]){
    const v=document.createElement(key);v.textContent=text;t.append(v)
   }
   $('fees').append(t)
 }
 $('runs').replaceChildren(...ranges.map(({lo,hi,sign})=>{
  const go=document.createElement('button')
  const selected=n>=lo&&n<=hi
  go.className=selected?'on':''
  go.setAttribute('aria-current',selected?'true':'false')
  const text=lo===hi?num(lo):num(lo)+' – '+num(hi)
  go.textContent=text+' 票 · '+group(sign)+(sign?' 低':'')
  go.onclick=()=>{els[0].value=lo;render();$('num').focus()}
  return go
 }))
 $('less').disabled=n<=1;$('more').disabled=n>=50000
}
els.forEach((x,i)=>{
 x.autocomplete='off'
 if(i){x.inputMode='decimal';x.maxLength=12}
 x.oninput=render
})
function set(values){els.forEach((e,i)=>e.value=values[i]);render()}
$('demo1').onclick=()=>set([120,'4.20',0,20,'3.60',600,0])
$('demo2').onclick=()=>set([71,2,0,100,3,200,0])
function nudge(k){
 const n=Number($('num').value.normalize('NFKC'))
 $('num').value=String(Math.min(50000,Math.max(1,Number.isInteger(n)?n+k:1)));render()
}
$('less').onclick=()=>nudge(-1)
$('more').onclick=()=>nudge(1)
// Build the file from a fresh copy captured before rendering. User quotations never enter it.
const original='<!doctype html>\n'+document.documentElement.outerHTML
$('offline').onclick=()=>{
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([original],{type:'text/html;charset=utf-8'}))
 a.download='换家寄-单价保底免费试算.html';a.href=url;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
}
render()
