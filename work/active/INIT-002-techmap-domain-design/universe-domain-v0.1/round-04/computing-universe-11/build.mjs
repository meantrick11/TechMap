import {readFileSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
import {check} from '../universe-v0.1/check.mjs'
import {samples,smaller} from '../computing-universe-10/samples.mjs'
const dir=fileURLToPath(new URL('.',import.meta.url))
const read=p=>readFileSync(dir+p,'utf8')
const data=JSON.parse(read('../computing-universe-10/universe.json'))
console.log(check(data))
const U={...data.U,...data.regions}
const roots=['macro-os','data-structures','ir','~dev']
const rows=Object.fromEntries(Object.entries(samples).map(([k,a])=>[k,a.rows]))
Object.assign(rows,smaller)
rows['~dev']=[['语言与程序设计',['macro-programs','paradigms']],['应用与数据',['web','app-ui','app-frameworks','data-access']],['工程与工具',['macro-software','dev-tools']]]
for(const [k,list] of Object.entries(rows)){
 assert.deepEqual(list.flatMap(x=>x[1]).sort(),[...U[k].members].sort(),k)
}
const payload=JSON.stringify({U,rows,roots,E:data.E}).replaceAll('<','\\u003c')
const page=read('shell.html').replace('/*DATA*/',()=>payload).replace('/*APP*/',()=>read('map.js')+'\n'+read('space.js'))
writeFileSync(dir+'index.html',page)
