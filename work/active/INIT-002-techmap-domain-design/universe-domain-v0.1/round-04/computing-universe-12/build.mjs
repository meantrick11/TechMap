import fs from 'node:fs'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {check} from '../universe-v0.1/check.mjs'
const dir=fileURLToPath(new URL('.',import.meta.url))
const read=p=>fs.readFileSync(dir+p,'utf8')
let page=read('../computing-universe-10/index.html')
const data=JSON.parse(read('../computing-universe-10/universe.json'))
console.log(check(data))
assert(page.includes('const DATA='+JSON.stringify(data).replaceAll('<','\\u003c')))
function swap(a,b){assert(page.includes(a),a);page=page.replace(a,()=>b)}
function replace(a,b,v){
 const i=page.lastIndexOf(a),j=page.indexOf(b,i)
 assert(i>0&&j>i,a)
 page=page.slice(0,i)+v+'\n'+page.slice(j)
}
page=page.replaceAll('　/　10','　/　12').replaceAll('review.html','../computing-universe-10/review.html')
swap('地图 10','地图 12')
swap('document.onkeydown=e=>{','document.onkeydown=e=>{if(reader12.open)return;')
swap('10 评审说明','12 评审说明')
swap('<header>',read('controls.html')+'<header>')
swap('<button id="labels"',`<select id="look" aria-label="星域表现"><option value="mix">星域与围绕</option><option value="cloud">朦胧星域</option><option value="orbit">中心围绕</option></select><button id="read12">平面阅读</button><button id="labels"`)
replace('function sampleMenu(){','function groupPanel(id)',`function sampleMenu(){
 return '<div class="samples"><span class="tag">12　/　空间对照</span>'+regionButtons(['tree','macro-os','ir','~dev','macro-network','macro-ai'])+'<small>星环提示下层成员，暖色光核标出当前整体。双击靠近，滚轮连续缩放。</small></div>'
}`)
replace('function drawSections(){','function reviewPanel()',read('space.js'))
swap('if(lit||picked||id===over)circle','paintPlanet(n,a,panorama);if(lit||picked||id===over)circle')
swap('function updateLayout(){',read('reading.js')+'\nfunction updateLayout(){')
swap('resize();updateLayout();ui()\nif(nodes[location.hash.slice(1)])', 'arrange12();resize();updateLayout();ui()\nif(nodes[location.hash.slice(1)])')
swap('if(auto&&!eco&&view.s<=1.1){','if(auto&&!eco&&!route&&view.s<=1.1){')
const at=page.lastIndexOf('function hit(x,y)')
const pos=page.lastIndexOf('\n}',at)
assert(pos>page.lastIndexOf('boxes=[];drawSections()'))
page=page.slice(0,pos)+'\n paintHeadings12()'+page.slice(pos)
fs.writeFileSync(dir+'index.html',page)
