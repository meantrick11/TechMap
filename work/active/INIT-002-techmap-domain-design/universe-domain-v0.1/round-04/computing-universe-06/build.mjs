import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
import {ecosystems} from './ecosystems.mjs'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const read=f=>fs.readFileSync(f,'utf8').replaceAll('\r\n','\n')
const data=JSON.parse(read('../computing-universe-05/universe.json'))
const {U,world:W,E,regions,areas}=data,dev=regions['~dev']
const was=structuredClone(U),base=E.length
for(const line of read('catalog.txt').trim().split('\n')){
 if(line.startsWith('#'))continue
 const [id,label,summary,detail,url,...aliases]=line.split('|')
 assert(!U[id]&&url&&summary&&detail,id)
 U[id]={id,label,name:label,summary,detail,aliases,refs:['https://'+url],members:[],origin:'06 · 试放待审'}
}
const layout={
 'macro-programs':[-.12,.0,.04,.30,'#86c6ff'],
 paradigms:[-.49,.39,-.07,.14,'#b5a1ff'],
 web:[.23,-.48,.01,.215,'#f6b578'],
 'app-ui':[-.32,-.51,-.02,.21,'#7ae3de'],
 'app-frameworks':[.55,-.04,.06,.23,'#7ee3ae'],
 'data-access':[-.69,-.03,.01,.19,'#6cdbca'],
 'dev-tools':[.37,.44,-.02,.276,'#f2cf86'],
 'macro-software':[-.1,.59,.02,.19,'#bdacf9']
}
const roots=U['@'].members
roots.splice(roots.indexOf('macro-programs'),dev.members.length,...Object.keys(layout))
Object.assign(dev,{members:Object.keys(layout),summary:'从语言表达计算，借助框架组织应用，用工程方法和工具持续交付。',detail:'左侧连接数据管理，右侧靠近网络。上方比较浏览器和客户端，下方是范式、工程与工具。各方向只用于定位。'})
const children={
 languages:'c-language cpp rust go java-language kotlin csharp swift dart python ruby php javascript typescript haskell lisp-family',
 compiler:'gcc clang javac rustc tsc ghc',runtime:'jvm clr cpython pypy v8 nodejs',
 paradigms:'oop functional logic-programming',
 web:'ui-web web-fullstack api-design','api-design':'rest graphql openapi',
 'app-frameworks':'web-frameworks jvm-apps',
 'web-frameworks':'django flask fastapi express nestjs aspnet laravel rails gin-go axum ktor',
 'app-ui':'qt electron tauri wpf flutter react-native compose-android swiftui',
 'data-access':'db-api persistence','db-api':'jdbc odbc pep249',persistence:'orm mybatis',
 orm:'hibernate-orm sqlalchemy-orm ef-core gorm diesel activerecord typeorm',
 'dev-tools':'editors ide debuggers build-tools packages',
 editors:'vscode neovim',ide:'idea visual-studio xcode',debuggers:'gdb lldb',
 'build-tools':'make-tool cmake ninja maven gradle msbuild cargo',
 packages:'package-tools registries gomod','package-tools':'bundler composer spm nuget pip npm pub uv pnpm cabal',
 registries:'pypi npm-registry crates packagist nuget-gallery pub-dev',
 'macro-software':'requirements-engineering design software-architecture software-testing version-control ci',
 design:'patterns',patterns:'factory adapter observer',
 'test-frameworks':'junit pytest jest nunit gtest gotest phpunit rspec'
}
for(const [i,line] of Object.entries(children))U[i].members=line.split(' ')
function revise(i,summary,detail){
 Object.assign(U[i],{summary,detail,guide:null})
 data.review.decisions[i]=detail
}
revise('web','浏览器中的交互、跨端页面构建和 HTTP 接口约定。','从界面到全栈框架，再看两端遵守的接口。处理服务请求的框架也可从应用框架进入。')
revise('languages','语言规定程序的表达方式与含义。','选中一种语言查看可用的实现、框架和工程工具。不同语言可以共用同一个执行平台。')
revise('runtime','比较程序运行时依赖的语言实现、引擎与执行环境。','CPython 和 PyPy 实现 Python。V8 是引擎，Node.js 在引擎之外提供系统接口。')
revise('web-frameworks','在服务端组织 HTTP 路由、请求处理和响应。','比较不同生态的框架。Spring MVC 在 Spring Framework 内，同时可从这里访问。')
revise('app-ui','构建桌面与移动应用的用户界面。','Qt、Flutter 等覆盖多个目标平台。根据项目所需的界面能力选择技术。')
revise('build-tools','将源码、依赖和构建规则转化为可交付产物。','比较构建文件生成、任务执行及项目管理。Cargo 同时负责 Rust 包管理。')
revise('persistence','在应用对象和关系数据之间建立映射。','ORM 以对象关系映射组织持久化。MyBatis 以显式 SQL 和结果映射为主。')
revise('test-frameworks','发现和运行测试，组织断言与结果。','测试框架服务于不同语言或平台。构建工具可以调用测试框架。')
U['jvm-apps'].aliases=['JVM application frameworks']
U.gin.label='GIN · 图同构网络'
U.gin.aliases.push('GIN')
areas['macro-programs'].placement='位于开发区中部，可以向下对照编程范式，向右寻找框架。'
areas['macro-software'].placement='靠近开发工具。构建工具负责执行任务，软件工程还涉及需求、设计、验证和维护。'
ecosystems(data)
// 只有开发区使用新布局。坐标相对当前整体计算，子树随父级整体移动。
Object.assign(W['~dev'],{xyz:[.005,-.04,.2],scale:.496})
function locate(i,p,[x,y,z,s,color=p.color]){
 const n=U[i]
 W[i]={xyz:p.xyz.map((v,k)=>v+[x,y,z][k]*p.scale),scale:p.scale*s,color,role:n.members.length?'递归整体':'知识单元'}
 const count=n.members.length
 n.members.forEach((k,j)=>{
  const rings=count>8&&!['languages','web-frameworks'].includes(i)?[4,count-4]:count>8?[Math.ceil(count/3),count-Math.ceil(count/3)]:[count]
  const outer=rings.length>1&&j>=rings[0]
  const theta=(j-(outer?rings[0]:0))*(Math.PI*2/(outer?rings[1]:rings[0]))+(outer?.2:-.45)
  const r=count===1?.04:count===2?.43:count<=4?.51:count<=8?.60:outer?.78:.31
  const scale=i==="packages"&&k==="package-tools"?.399:i==="dev-tools"&&k==="packages"?.285:count===1?.4:count<=3?.305:count<=5?.246:count<=8?.19:.113
  locate(k,W[i],[Math.cos(theta)*r,Math.sin(theta)*r,Math.sin(theta*2)*.078,scale])
 })
}
for(const [i,pos] of Object.entries(layout))locate(i,W['~dev'],pos)
const seen=new Set()
function walk(i,path=[]){
 const n=U[i]
 assert(n&&W[i]&&!seen.has(i),i)
 seen.add(i);n.path=[...path,i];n.members.forEach(k=>walk(k,n.path))
}
walk('@')
assert.equal(seen.size,Object.keys(U).length)
assert.equal(new Set(E.map(e=>e.id)).size,E.length)
for(const e of E)assert(U[e.a]&&U[e.b]&&e.refs.length,e.id)
for(const [lang,p] of Object.entries(data.profiles)){
 assert(U[lang].path.includes('languages'))
 const allowed=new Set([lang])
 for(const x of p.list){
  const e=E.find(e=>e.id===x.id)
  assert(e&&[e.a,e.b].includes(x.i)&&(allowed.has(e.a)||allowed.has(e.b)),lang+' '+x.id)
  allowed.add(x.i)
 }
}
const write=(f,s)=>fs.writeFileSync(f,s.trimEnd()+'\n')
const path=(i,u=U)=>u[i]?.path.slice(1).map(k=>u[k].label).join(' › ')||'新增'
const software=[...seen].filter(i=>dev.members.includes(U[i].path[1]))
for(const [file,ids] of [['tree',[...seen].slice(1)],['macro-tree',[...seen].slice(1).filter(i=>U[i].path.length<=3)],['software-tree',software]]){
 write(file+'.md','# Universe 06 · '+file+'\n\n区域不计入路径。RAG 仅为观察索引。\n\n~~~text\n'+ids.map(i=>'  '.repeat(U[i].path.length-2)+U[i].label+'  ['+i+']').join('\n')+'\n~~~')
}
write('boundaries.md','# 软件区实体去向与依据\n\n'+software.map(i=>'## '+path(i)+'\n\n05 · '+path(i,was)+'\n\n'+U[i].summary+' '+U[i].detail+'\n\n'+U[i].refs.map((r,k)=>'[资料 '+(k+1)+']('+r+')').join(' · ')).join('\n\n'))
write('ecology.md','# 语言生态观察 · 候选\n\n'+Object.entries(data.profiles).map(([i,p])=>'## '+U[i].label+'\n\n'+p.description+'\n\n'+p.list.map(x=>{const e=E.find(e=>e.id===x.id);return '- '+data.roles[x.r]+' · ['+U[e.a].label+' '+e.v+' '+U[e.b].label+(e.suffix||'')+']('+e.refs[0]+')'}).join('\n')).join('\n\n'))
write('universe.json',JSON.stringify(data,null,2))
console.log({software:software.length,added:Object.keys(U).length-Object.keys(was).length,total:seen.size-2,relations:E.length-base,profiles:Object.keys(data.profiles).length})
const vendor='../../../../../../prototypes/universe-02/vendor/three/'
const core=read(vendor+'three.core.js').replace(/^export \{.*$/m,'return {Scene,PerspectiveCamera,Vector3,Object3D,Quaternion,Euler}')
const lib='/* '+read(vendor+'LICENSE')+' */\nconst THREE=(()=>{'+core+'\n})();'
write('index.html',read('template.html').replace('/*CORE*/',()=>lib).replace('/*DATA*/',()=>JSON.stringify(data).replaceAll('<','\\u003c')).replace('/*APP*/',()=>['space.js','relations.js','overview.js','eco.js','interface.js'].map(read).join('\n')))
