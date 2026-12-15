// 只观察有具体角色和依据的联系。一个角色可以由多种技术承担。
export function ecosystems(data){
 const {U,E}=data
 const profiles=data.profiles={}
 const roles=data.roles=['语言实现','应用开发','包与构建','数据访问','测试']
 const source={
   'jvm':'docs.oracle.com/javase/specs/jvms/se21/html/jvms-1.html',
   'spring-mvc':'docs.spring.io/spring-framework/reference/languages/kotlin.html',
   'maven':'maven.apache.org/what-is-maven.html',
   'gradle':'docs.gradle.org/current/userguide/building_java_projects.html',
   'express':'expressjs.com/en/starter/hello-world.html',
   'react-ui':'react.dev/learn','vue':'vuejs.org/guide/introduction.html',
   'typescript':'www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html',
   'npm':'docs.npmjs.com/about-npm','pnpm':'pnpm.io/npmrc',
   'flutter':'docs.flutter.dev/resources/architectural-overview',
   'mybatis':'mybatis.org/mybatis-3/java-api.html',
   'hibernate-orm':'hibernate.org/orm/','sqlalchemy-orm':'www.sqlalchemy.org/',
   'junit':'junit.org/','pytest':'docs.pytest.org/en/stable/',
   'swiftui':'developer.apple.com/xcode/swiftui/','compose-android':'developer.android.com/compose',
   'cargo':'doc.rust-lang.org/cargo/','cpython':'docs.python.org/3/glossary.html'
 }
 function add(a,b,v,note,ref){
  const id='eco-'+a+'-'+b
  let suffix=''
  const phrase={
   '可从此获取包':['可从',' 获取包'],
   '管理包，服务于':['管理',' 软件包'],'安装发行包，面向':['安装',' 发行包'],
   '管理项目，面向':['管理',' 项目'],'可管理其项目依赖':['可以管理',' 项目依赖'],
   '可为其项目管理依赖':['可以管理',' 项目依赖'],
   '构建与管理包，面向':['构建并管理',' 包'],
   '管理项目依赖，面向':['管理',' 项目依赖'],
   '管理包依赖，面向':['管理',' 软件包依赖'],
   '可构建项目，常用于':['可构建',' 项目'],'可构建项目，支持':['支持构建',' 项目'],
   '测试项目使用':['可以测试',' 项目'],'可用于测试':['可用于测试',' 项目'],
   '用于测试':['用于测试',' 项目'],'提供标准测试支持，面向':['为',' 提供测试支持'],
   '提供模块机制，面向':['管理',' 模块依赖'],'提供访问接口，面向':['为',' 提供数据访问接口'],
   '可以执行其编译产物，源语言可为':['可以执行',' 编译生成的托管代码'],
   '可生成项目构建文件，示例语言为':['可为',' 项目生成构建文件'],
   '可生成接口描述，采用':['可生成',' 接口描述'],
   '可生成构建文件供其执行':['可生成供',' 执行的构建文件']
  }[v]
  if(phrase)[v,suffix]=phrase
  E.push({id,a,b,v,suffix,note,why:'仅描述当前角色，其他实现或使用方式可同时存在。',kind:'Association',display:'link',group:'软件生态',origin:'06 候选',refs:ref?['https://'+ref]:U[a].refs})
  return id
 }
 function profile(lang,description,...rows){
  const list=[]
  profiles[lang]={description,list}
  rows.forEach((row,r)=>{if(!row)return
   for(const entry of row.split(' ')){
    const [i,v,ref]=entry.split(':')
    const old=E.find(e=>e.id===i)
    const id=old?old.id:add(i,lang,v,U[i].detail,ref||source[i])
    list.push({i:old?(old.a===lang||list.some(x=>x.i===old.a)?old.b:old.a):i,r,id})
   }
  })
 }
 profile('python','同一门语言有多种实现。对比 Web 框架、包管理与关系数据映射的分工。','cpython:实现 pypy:实现','DJ FL fastapi:用于编写接口的语言是','pip:安装发行包，面向 uv:管理项目，面向','pep249:规范面向 sqlalchemy-orm:提供访问接口，面向','pytest:测试项目使用')
 profile('javascript','运行环境、界面和服务端框架可以使用同一语言，前后端仍能独立选型。','JS v8:执行','react-ui:组件可使用 vue:组件可使用 express:路由可使用 nestjs:支持 react-native:支持','npm:管理包，服务于 pnpm:管理包，服务于:pnpm.io/','typeorm:支持','jest:用于测试')
 profile('typescript','沿类型检查和编译认识与 JavaScript 的联系。包管理沿用同一发行生态。','tsc:编译 TS','nestjs:支持 react-native:支持 react-ui:组件可以使用:react.dev/learn/typescript vue:组件可以使用:vuejs.org/guide/typescript/overview','npm:可管理其项目依赖:www.typescriptlang.org/download/','typeorm:支持')
 profile('java-language','语言、类文件和虚拟机承担不同职责。构建与测试工具也可用于其他 JVM 语言。','CU201 CU202','JB spring-mvc:控制器可使用:docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller.html','maven:可构建项目，常用于 gradle:可构建项目，常用于','jdbc:提供访问接口，面向 hibernate-orm:支持 mybatis:支持','junit:可用于测试')
 profile('kotlin','可选择 JVM 作为编译目标，也可面向其他平台。','KJ','ktor:面向 compose-android:使用 spring-mvc:支持','gradle:可构建项目，支持:kotlinlang.org/docs/gradle-configure-project.html')
 profile('go','Go Modules 描述模块和依赖，go 命令负责实际操作。','','gin-go:面向','gomod:提供模块机制，面向','gorm:面向','gotest:提供标准测试支持，面向')
 profile('rust','Cargo 同时负责包与构建。uv 的实现语言不决定它管理何种项目。','RU','axum:面向 tauri:原生后端可使用','cargo:构建与管理包，面向','diesel:面向')
 profile('csharp','C# 是语言，CLR 与 NuGet 服务于更广泛的 .NET 平台。','clr:可以执行其编译产物，源语言可为:learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/overview','aspnet:端点可使用 wpf:代码可使用','nuget:可为其项目管理依赖:learn.microsoft.com/en-us/nuget/quickstart/install-and-use-a-package-in-visual-studio','ef-core:可使用','nunit:测试可使用')
 profile('cpp','编译器可以同时处理多门语言，构建与测试也各有职责。','gcc:支持编译 clang:支持编译:clang.llvm.org/','qt:提供开发接口，支持:doc.qt.io/qt-6/qtmodules.html','cmake:可生成项目构建文件，示例语言为','','gtest:面向')
 profile('c-language','GCC 和 Clang 也能处理其他语言。','gcc:支持编译 clang:支持编译:clang.llvm.org/')
 profile('php','从应用框架到依赖解析，再到行为验证。','','laravel:面向','composer:管理项目依赖，面向','','phpunit:面向')
 profile('ruby','Rails 组织应用，Active Record 负责对象与关系表之间的映射。','','rails:面向','bundler:管理包依赖，面向','activerecord:对象映射面向','rspec:面向')
 profile('swift','平台开发框架与语言包管理职责不同。','','swiftui:界面声明使用','spm:构建与管理包，面向')
 profile('dart','Flutter 用于构建界面，pub 负责项目依赖。','','flutter:开发使用','pub:管理项目依赖，面向')
 profile('haskell','GHC 编译 Haskell，Cabal 提供项目构建与包管理。','ghc:编译','','cabal:构建与管理包，面向')
 const feeds=[
  ['pip','pypi'],['uv','pypi','docs.astral.sh/uv/concepts/indexes/'],['npm','npm-registry'],
  ['pnpm','npm-registry','pnpm.io/settings#registry'],['cargo','crates','doc.rust-lang.org/cargo/reference/registries.html'],
  ['composer','packagist','getcomposer.org/doc/05-repositories.md'],['nuget','nuget-gallery'],['pub','pub-dev']
 ]
 for(const [a,b,url] of feeds){
  const id=add(a,b,'可从此获取包',U[b].detail,url)
  for(const {list} of Object.values(profiles))if(list.some(x=>x.i===a&&x.r===2))list.push({i:b,r:2,id})
 }
 add('fastapi','openapi','可生成接口描述，采用','描述请求与响应，前端可独立选择。')
 add('nodejs','v8','执行 JavaScript 时使用','Node.js 同时提供系统接口。','nodejs.org/en/learn/getting-started/the-v8-javascript-engine')
 add('cmake','ninja','可生成构建文件供其执行','选择 Ninja 生成器时成立。','cmake.org/cmake/help/latest/generator/Ninja.html')
}
