# 软件区实体去向与依据

## 编程语言与实现

06 · 编程语言与实现

先比较语言本身，再辨认编译器、运行时和共享基础设施。类型系统回答程序中的值能怎样组合。 LLVM 的公共能力与具体编译器有区别；只有采用关系不足以收走采用者。

[资料 1](https://llvm.org/) · [资料 2](https://clang.llvm.org/) · [资料 3](https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html) · [资料 4](https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html) · [资料 5](https://docs.python.org/3/glossary.html) · [资料 6](https://docs.oracle.com/javase/specs/jls/se21/html/index.html) · [资料 7](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html) · [资料 8](https://web.stanford.edu/class/cs143/syllabus.html) · [资料 9](https://web.stanford.edu/class/cs143/)

## 编程语言与实现 › 编程语言

06 · 编程语言与实现 › 编程语言

语言规定程序的表达方式与含义。 选中一种语言查看可用的实现、框架和工程工具。不同语言可以共用同一个执行平台。

[资料 1](https://en.cppreference.com/w/c/language.html) · [资料 2](https://www.stroustrup.com/bs_faq.html) · [资料 3](https://kotlinlang.org/docs/command-line.html) · [资料 4](https://docs.python.org/3/tutorial/) · [资料 5](https://developer.mozilla.org/en-US/docs/Web/JavaScript) · [资料 6](https://www.haskell.org/)

## 编程语言与实现 › 编程语言 › C

06 · 编程语言与实现 › 编程语言 › C

以函数、指针和显式布局操作数据。 能直接处理地址不代表所有语言都要暴露相同的内存模型。

[资料 1](https://en.cppreference.com/w/c/language.html)

## 编程语言与实现 › 编程语言 › C++

06 · 编程语言与实现 › 编程语言 › C++

以类、模板和资源管理支持多种抽象方式。 与 C 共享许多语法。模板与对象生命周期有自己的规则，并非所有 C 程序都能原样编译。

[资料 1](https://www.stroustrup.com/bs_faq.html)

## 编程语言与实现 › 编程语言 › Rust

06 · 编程语言与实现 › 编程语言 › Rust

通过所有权与借用规则约束资源的使用。 借用允许在不转移所有权时访问值。编译器负责检查规则。

[资料 1](https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html)

## 编程语言与实现 › 编程语言 › Go

06 · 编程语言与实现 › 编程语言 › Go

用接口组合行为，使用 goroutine 和通道组织并发。 并发描述任务如何组织，不保证每个任务都在独立处理器上执行。

[资料 1](https://go.dev/doc/effective_go)

## 编程语言与实现 › 编程语言 › Java 语言

06 · 编程语言与实现 › 编程语言 › Java 语言

以类和接口等构造组织程序的静态类型语言。 在 JVM 路线中，javac 把源文件编译成类文件，虚拟机加载并执行。Spring 可以配合使用，但不属于语言规范。

[资料 1](https://docs.oracle.com/javase/specs/jls/se21/html/index.html) · [资料 2](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html)

## 编程语言与实现 › 编程语言 › Kotlin

06 · 编程语言与实现 › 编程语言 › Kotlin

支持空安全类型、函数与类的静态类型语言。 Kotlin/JVM 可以生成类文件。语言本身还有其他目标平台。

[资料 1](https://kotlinlang.org/docs/command-line.html) · [资料 2](https://kotlinlang.org/docs/jvm-get-started.html)

## 编程语言与实现 › 编程语言 › C#

06 · 编程语言与实现 › 编程语言 › C#

面向 .NET 生态，支持类、泛型与异步编程。 在托管执行场景中可使用 CLR，语言规则与运行时实现分开。

[资料 1](https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/overview) · [资料 2](https://learn.microsoft.com/en-us/dotnet/standard/clr)

## 编程语言与实现 › 编程语言 › Swift

06 · 编程语言与实现 › 编程语言 › Swift

用于系统和应用开发的静态类型语言。 SwiftUI 是使用 Swift 描述界面的框架。

[资料 1](https://www.swift.org/about/)

## 编程语言与实现 › 编程语言 › Dart

06 · 编程语言与实现 › 编程语言 › Dart

可用于构建多平台应用的编程语言。 Flutter 使用 Dart，包由 pub 管理。

[资料 1](https://dart.dev/overview)

## 编程语言与实现 › 编程语言 › Python

06 · 编程语言与实现 › 编程语言 › Python

以缩进表达语句块，动态类型与高级数据结构便于组合程序。 CPython 是实现，Django 和 PyTorch 则各自解决专门问题。

[资料 1](https://docs.python.org/3/tutorial/) · [资料 2](https://www.python.org/about/)

## 编程语言与实现 › 编程语言 › Ruby

06 · 编程语言与实现 › 编程语言 › Ruby

强调对象、消息和代码块的动态语言。 可比较把行为作为块传给迭代方法与显式书写循环。

[资料 1](https://www.ruby-lang.org/en/about/)

## 编程语言与实现 › 编程语言 › PHP

06 · 编程语言与实现 › 编程语言 › PHP

面向 Web 开发的通用脚本语言。 Composer 管理项目依赖，Laravel 提供应用框架。

[资料 1](https://www.php.net/manual/en/intro-whatis.php)

## 编程语言与实现 › 编程语言 › JavaScript

06 · 编程语言与实现 › 编程语言 › JavaScript

以函数、对象原型和动态类型组织程序。 浏览器和 Node.js 都能执行它。宿主提供的接口要与语言区分。

[资料 1](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

## 编程语言与实现 › 编程语言 › TypeScript

06 · 编程语言与实现 › 编程语言 › TypeScript

在 JavaScript 上增加静态类型检查。 类型标注帮助开发时发现问题，通常在生成 JavaScript 时擦除。

[资料 1](https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html)

## 编程语言与实现 › 编程语言 › Haskell

06 · 编程语言与实现 › 编程语言 › Haskell

以纯函数和非严格求值表达计算。 通过组合函数表达数据变换，函数式编程也能在其他语言中使用。

[资料 1](https://www.haskell.org/)

## 编程语言与实现 › 编程语言 › Lisp 家族

06 · 编程语言与实现 › 编程语言 › Lisp 家族

共享符号表达式与代码可作为数据操作的传统。 比较不同方言的宏与求值环境。只因支持函数式编程不会使 Haskell 成为 Lisp。

[资料 1](https://www.scheme.org/) · [资料 2](https://clojure.org/about/rationale) · [资料 3](https://lisp-lang.org/)

## 编程语言与实现 › 编程语言 › Lisp 家族 › Scheme

06 · 编程语言与实现 › 编程语言 › Lisp 家族 › Scheme

强调小型核心、词法作用域和过程抽象的 Lisp 方言。 可以在小型核心之上构造较复杂的控制与抽象。

[资料 1](https://www.scheme.org/) · [资料 2](https://r7rs.org/)

## 编程语言与实现 › 编程语言 › Lisp 家族 › Common Lisp

06 · 编程语言与实现 › 编程语言 › Lisp 家族 › Common Lisp

包含宏、条件系统与对象系统的标准化 Lisp 方言。 与 Scheme 可对照语言所预置的设施。

[资料 1](https://lisp-lang.org/)

## 编程语言与实现 › 编程语言 › Lisp 家族 › Clojure

06 · 编程语言与实现 › 编程语言 › Lisp 家族 › Clojure

以不可变数据结构与函数为中心的现代 Lisp 方言。 常见实现运行于 JVM，平台共同性没有替代语言谱系。

[资料 1](https://clojure.org/about/rationale)

## 编程语言与实现 › 编译器

06 · 编程语言与实现 › 编译器

分析源程序并翻译为目标表示。目标可以是另一种语言、中间表示或机器指令。 在「编程语言与实现」中观察。语言的语法和类型约束界定程序，编译器分析并翻译程序。选择两者交界处的具体对象。

[资料 1](https://web.stanford.edu/class/cs143/syllabus.html) · [资料 2](https://web.stanford.edu/class/cs143/)

## 编程语言与实现 › 编译器 › GCC

06 · 编程语言与实现 › 编译器 › GCC

支持多种源语言的编译器集合。 C 和 C++ 都可以使用这套工具链。

[资料 1](https://gcc.gnu.org/)

## 编程语言与实现 › 编译器 › Clang

06 · 编程语言与实现 › 编译器 › Clang

面向 C、C++ 等语言的编译器。 比较处理的源语言与目标形式。同样是编译器，不必输出 Java 类文件。

[资料 1](https://clang.llvm.org/docs/UsersManual.html)

## 编程语言与实现 › 编译器 › javac

06 · 编程语言与实现 › 编译器 › javac

将 Java 源声明编译为类文件的具体编译器。 例如把一个类编译为 .class 文件。类文件由虚拟机加载执行，编译器本身不承担这一职责。

[资料 1](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html) · [资料 2](https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html)

## 编程语言与实现 › 编译器 › rustc

06 · 编程语言与实现 › 编译器 › rustc

将 Rust 源码编译为库或可执行程序的编译器。 Cargo 可以调度构建。构建管理与翻译一个 crate 的职责分开。

[资料 1](https://doc.rust-lang.org/rustc/what-is-rustc.html)

## 编程语言与实现 › 编译器 › tsc

06 · 编程语言与实现 › 编译器 › tsc

TypeScript 编译器。 可以检查类型或按配置生成 JavaScript。

[资料 1](https://www.typescriptlang.org/docs/handbook/compiler-options.html)

## 编程语言与实现 › 编译器 › GHC

06 · 编程语言与实现 › 编译器 › GHC

格拉斯哥 Haskell 编译器。 提供交互环境 GHCi，供逐步求值和试验。

[资料 1](https://www.haskell.org/ghc/)

## 编程语言与实现 › 语言运行时

06 · 编程语言与实现 › 语言运行时

比较程序运行时依赖的语言实现、引擎与执行环境。 CPython 和 PyPy 实现 Python。V8 是引擎，Node.js 在引擎之外提供系统接口。

[资料 1](https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html) · [资料 2](https://learn.microsoft.com/en-us/dotnet/standard/clr) · [资料 3](https://docs.python.org/3/glossary.html) · [资料 4](https://nodejs.org/en/about)

## 编程语言与实现 › 语言运行时 › Java 虚拟机

06 · 编程语言与实现 › 语言运行时 › Java 虚拟机

规定类文件格式、指令和运行时数据区的抽象机器。 JVM 可以执行由其他语言编译得到的兼容类文件。具体实现的垃圾回收策略留在详情。

[资料 1](https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html)

## 编程语言与实现 › 语言运行时 › CLR

06 · 编程语言与实现 › 语言运行时 › CLR

.NET 的公共语言运行时为托管代码提供执行服务。 类型信息和垃圾回收由运行时支持。C# 与 CLR 分属语言和执行环境。

[资料 1](https://learn.microsoft.com/en-us/dotnet/standard/clr)

## 编程语言与实现 › 语言运行时 › CPython

06 · 编程语言与实现 › 语言运行时 › CPython

Python 语言的一种实现，会把代码编译为字节码并执行。 实现相关行为不必适用于其他 Python 实现。

[资料 1](https://docs.python.org/3/glossary.html)

## 编程语言与实现 › 语言运行时 › PyPy

06 · 编程语言与实现 › 语言运行时 › PyPy

一个带有即时编译器的 Python 实现。 比较 CPython 的执行路线，不要把语言等同于某个实现。

[资料 1](https://pypy.org/)

## 编程语言与实现 › 语言运行时 › V8

06 · 编程语言与实现 › 语言运行时 › V8

执行 JavaScript 和 WebAssembly 的引擎。 Node.js 在引擎之外提供文件和网络等接口。

[资料 1](https://v8.dev/)

## 编程语言与实现 › 语言运行时 › Node.js

06 · 编程语言与实现 › 语言运行时 › Node.js

在浏览器之外运行 JavaScript 的运行时。 它使用 V8 引擎并提供网络与文件等接口。V8 还可嵌入其他宿主。

[资料 1](https://nodejs.org/en/about) · [资料 2](https://nodejs.org/en/learn/getting-started/the-v8-javascript-engine)

## 编程语言与实现 › 类型系统

06 · 编程语言与实现 › 类型系统

规定表达式和操作的类型约束。静态类型检查是检验其中一些规则的方式。 在「编程语言与实现」中观察。语言的语法和类型约束界定程序，编译器分析并翻译程序。选择两者交界处的具体对象。

[资料 1](https://web.stanford.edu/class/cs143/syllabus.html) · [资料 2](https://web.stanford.edu/class/cs143/)

## 编程语言与实现 › LLVM

06 · 编程语言与实现 › LLVM

以中间表示、优化和代码生成为核心的可复用编译基础设施。 Clang 可作为语言前端使用 LLVM。这里不把整个 LLVM 项目当作一个与 javac 同级的具体编译器。

[资料 1](https://llvm.org/) · [资料 2](https://clang.llvm.org/)

## 编程范式

06 · 编程范式

组织计算、状态和控制流的不同方式。 同一门语言可以支持多种范式。这里比较几种有代表性的组织思想。

[资料 1](https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm)

## 编程范式 › 面向对象编程

06 · 编程范式 › 面向对象编程

把状态与行为组织成相互协作的对象。 不同语言可以通过类或原型等机制组织对象。

[资料 1](https://docs.oracle.com/javase/tutorial/java/concepts/)

## 编程范式 › 函数式编程

06 · 编程范式 › 函数式编程

用函数求值和组合来表达计算。 函数式程序常减少对可变状态的依赖。

[资料 1](https://docs.python.org/3/howto/functional.html)

## 编程范式 › 逻辑编程

06 · 编程范式 › 逻辑编程

用事实与规则描述关系，通过查询寻找满足条件的解。 Prolog 是典型实现，关系可按不同的输入方向查询。

[资料 1](https://www.swi-prolog.org/pldoc/man?section=quickstart)

## Web 开发

06 · Web 开发

浏览器中的交互、跨端页面构建和 HTTP 接口约定。 从界面到全栈框架，再看两端遵守的接口。处理服务请求的框架也可从应用框架进入。

[资料 1](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Web_frameworks) · [资料 2](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries/Introduction) · [资料 3](https://developer.mozilla.org/en-US/docs/Web/HTML) · [资料 4](https://developer.mozilla.org/en-US/docs/Web/CSS)

## Web 开发 › Web 界面开发

06 · Web 开发 › Web 界面开发

声明式界面如何随状态变化？比较 React 的组件库、Vue 的响应式更新、Angular 的整合能力与 Svelte 的编译方式。 以 Web 界面开发为共同问题。组件、指令与普通 API 留在详情。React 也有跨 Web 的用途。

[资料 1](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries/Introduction) · [资料 2](https://react.dev/) · [资料 3](https://vuejs.org/guide/introduction.html) · [资料 4](https://angular.dev/overview) · [资料 5](https://svelte.dev/)

## Web 开发 › Web 界面开发 › React · UI

06 · Web 开发 › Web 界面开发 › React · UI

用组件描述界面的 JavaScript 库。 组件可以组合，状态变化触发新的渲染。这里只取 Web 使用场景。

[资料 1](https://react.dev/)

## Web 开发 › Web 界面开发 › Vue

06 · Web 开发 › Web 界面开发 › Vue

以声明式模板和响应式状态构建界面的框架。 把状态绑定到视图，数据改变时更新对应部分。

[资料 1](https://vuejs.org/guide/introduction.html)

## Web 开发 › Web 界面开发 › Angular

06 · Web 开发 › Web 界面开发 › Angular

将组件、模板和依赖注入组织在统一的 Web 框架中。 常用的路由等能力可由官方工具提供，适合与只负责视图的库对照。

[资料 1](https://angular.dev/overview)

## Web 开发 › Web 界面开发 › Svelte

06 · Web 开发 › Web 界面开发 › Svelte

用编译器把组件描述转换为更新界面的代码。 其主要对象是界面组件。用到编译器不足以将整个框架放入通用编译器家族。

[资料 1](https://svelte.dev/)

## Web 开发 › 全栈 Web 框架

06 · Web 开发 › 全栈 Web 框架

同一应用怎样同时组织页面、路由和服务端代码？ 比较围绕两种组件体系的框架。也可只使用部分能力，不能要求每个应用都有专属服务器。

[资料 1](https://nextjs.org/docs) · [资料 2](https://nuxt.com/docs/4.x/getting-started/introduction)

## Web 开发 › 全栈 Web 框架 › Next.js

06 · Web 开发 › 全栈 Web 框架 › Next.js

以 React 为基础组织页面、路由和服务端能力。 React 可以离开 Next.js 使用。它不是 React 内部的组件。

[资料 1](https://nextjs.org/docs) · [资料 2](https://react.dev/)

## Web 开发 › 全栈 Web 框架 › Nuxt

06 · Web 开发 › 全栈 Web 框架 › Nuxt

基于 Vue 组织页面、渲染与服务端功能。 按项目需要选择渲染方式。Vue 同样可用于其他项目。

[资料 1](https://nuxt.com/docs/4.x/getting-started/introduction) · [资料 2](https://vuejs.org/guide/introduction.html)

## Web 开发 › HTTP API 设计

06 · Web 开发 › HTTP API 设计

约定客户端如何请求资源、提交数据和理解响应。 API 的设计约束、查询语言与描述规范作用不同，可应用于不同语言的服务。

[资料 1](https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design)

## Web 开发 › HTTP API 设计 › REST

06 · Web 开发 › HTTP API 设计 › REST

以统一接口、无状态交互等约束定义的架构风格。 HTTP 接口不一定满足全部 REST 约束。

[资料 1](https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm)

## Web 开发 › HTTP API 设计 › GraphQL

06 · Web 开发 › HTTP API 设计 › GraphQL

用类型系统和查询语言描述可请求的数据。 调用方可以选择字段。经常使用 HTTP，也可以采用其他传输方式。

[资料 1](https://graphql.org/learn/)

## Web 开发 › HTTP API 设计 › OpenAPI

06 · Web 开发 › HTTP API 设计 › OpenAPI

描述 HTTP API 的机器可读规范。 可以声明路径、参数、请求体和响应，供文档和代码工具使用。

[资料 1](https://spec.openapis.org/oas/latest.html)

## 客户端界面开发

06 · 客户端界面开发

构建桌面与移动应用的用户界面。 Qt、Flutter 等覆盖多个目标平台。根据项目所需的界面能力选择技术。

[资料 1](https://doc.qt.io/qt-6/supported-platforms.html) · [资料 2](https://docs.flutter.dev/reference/supported-platforms) · [资料 3](https://developer.android.com/develop/ui/compose) · [资料 4](https://developer.apple.com/documentation/swiftui/) · [资料 5](https://www.electronjs.org/docs/latest/)

## 客户端界面开发 › Qt

06 · 客户端界面开发 › Qt

通过 C++ 或 Qt Quick 等方式构建图形界面和跨平台应用。 Qt 也有非界面模块。按其界面工具体系定位，移动与桌面不重复建立。

[资料 1](https://doc.qt.io/qt-6/supported-platforms.html)

## 客户端界面开发 › Electron

06 · 客户端界面开发 › Electron

将 Chromium 和 Node.js 的能力用于构建桌面应用。 界面可以用 Web 技术实现。主要交付对象是桌面应用。

[资料 1](https://www.electronjs.org/docs/latest/)

## 客户端界面开发 › Tauri

06 · 客户端界面开发 › Tauri

使用系统 WebView 与原生后端构建应用。 可以用 Rust 编写后端，前端技术有多种选择。

[资料 1](https://v2.tauri.app/start/)

## 客户端界面开发 › WPF

06 · 客户端界面开发 › WPF

.NET 上的 Windows 桌面界面框架。 可以用 XAML 描述界面，用 C# 组织交互。

[资料 1](https://learn.microsoft.com/en-us/dotnet/desktop/wpf/overview/)

## 客户端界面开发 › Flutter

06 · 客户端界面开发 › Flutter

以组件组合构建跨平台应用界面。 桌面、移动和 Web 都是可选部署目标，不按目标复制身份。

[资料 1](https://docs.flutter.dev/reference/supported-platforms)

## 客户端界面开发 › React Native

06 · 客户端界面开发 › React Native

用 React 开发原生界面的框架。 可用 JavaScript 或 TypeScript 编写组件，目标包括 Android 与 iOS。

[资料 1](https://reactnative.dev/docs/getting-started)

## 客户端界面开发 › Jetpack Compose

06 · 客户端界面开发 › Jetpack Compose

用 Kotlin 函数描述 Android 界面与状态。 这里限定 Android 工具包，Kotlin 本身可用于其他任务。

[资料 1](https://developer.android.com/develop/ui/compose)

## 客户端界面开发 › SwiftUI

06 · 客户端界面开发 › SwiftUI

用声明式视图组织 Apple 平台的应用界面。 视图响应数据变化。SwiftUI 这个框架与 Swift 语言需要区分。

[资料 1](https://developer.apple.com/documentation/swiftui/)

## 应用框架

06 · 应用框架

应用怎样启动，又怎样处理外部请求？ 装配和启动关注组件与配置。Web 框架组织路由和响应。一个项目可同时使用两种能力。

[资料 1](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Web_frameworks)

## 应用框架 › 应用装配与启动

06 · 新增

组织组件和配置，让应用能够启动。 Spring Framework 提供容器等基础能力，Boot 在此基础上简化配置。它们可以配合使用。

[资料 1](https://spring.io/projects/spring-boot/) · [资料 2](https://quarkus.io/) · [资料 3](https://micronaut.io/)

## 应用框架 › 应用装配与启动 › Spring Framework

06 · 应用框架 › JVM 应用框架 › Spring 技术体系 › Spring Framework

提供依赖注入、事务管理等应用基础能力。 展开看 IoC 容器。Web 模块 Spring MVC 在服务端 Web 框架中按职责定位。

[资料 1](https://docs.spring.io/spring-framework/reference/overview.html) · [资料 2](https://docs.spring.io/spring-framework/reference/web/webmvc.html)

## 应用框架 › 应用装配与启动 › Spring Framework › Spring IoC 容器

06 · 应用框架 › JVM 应用框架 › Spring 技术体系 › Spring Framework › Spring IoC 容器

读取配置、创建并连接应用组件的容器。 依赖注入是交付依赖的方式，Servlet 容器则负责另一种运行环境。

[资料 1](https://docs.spring.io/spring-framework/reference/overview.html) · [资料 2](https://docs.spring.io/spring-framework/reference/core/beans/introduction.html)

## 应用框架 › 应用装配与启动 › Spring Boot

06 · 应用框架 › JVM 应用框架 › Spring 技术体系 › Spring Boot

简化 Spring 应用的配置与启动。 例如启动一个 HTTP 服务时，Boot 可自动配置 Spring MVC。处理请求的是 MVC，Boot 也能启动非 Web 应用。

[资料 1](https://spring.io/projects/spring-boot) · [资料 2](https://docs.spring.io/spring-boot/reference/web/servlet.html)

## 应用框架 › 应用装配与启动 › Quarkus

06 · 应用框架 › JVM 应用框架 › Quarkus

面向 Java 应用，把部分框架初始化工作提前到构建期。 可在 JVM 上运行，也有原生构建路线。构建期处理不意味着所有工作都能提前完成。

[资料 1](https://quarkus.io/about/)

## 应用框架 › 应用装配与启动 › Micronaut

06 · 应用框架 › JVM 应用框架 › Micronaut

使用编译期依赖注入来组织应用组件。 以 JVM 应用为例，编译时产生依赖装配所需的信息。可从启动过程对比常规运行期处理。

[资料 1](https://micronaut.io/) · [资料 2](https://docs.micronaut.io/latest/guide/)

## 应用框架 › 服务端 Web 框架

06 · 应用框架 › 服务端 Web 框架

在服务端组织 HTTP 路由、请求处理和响应。 从不同语言看同一职责。Spring MVC 处理 Web 请求，Spring Boot 可替它配置运行条件。

[资料 1](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Web_frameworks) · [资料 2](https://www.djangoproject.com/start/overview/) · [资料 3](https://flask.palletsprojects.com/en/stable/) · [资料 4](https://expressjs.com/) · [资料 5](https://docs.spring.io/spring-framework/reference/web/webmvc.html)

## 应用框架 › 服务端 Web 框架 › Django

06 · 应用框架 › 服务端 Web 框架 › Django

用 Python 组织路由、视图、模型与模板的 Web 框架。 内置对象关系映射和管理界面。模型层仍可使用独立数据库。

[资料 1](https://www.djangoproject.com/start/overview/)

## 应用框架 › 服务端 Web 框架 › Flask

06 · 应用框架 › 服务端 Web 框架 › Flask

围绕路由与视图函数组织请求的轻量 Python Web 框架。 数据库等能力可以按需选择扩展。与 Django 对照默认集成范围。

[资料 1](https://flask.palletsprojects.com/en/stable/)

## 应用框架 › 服务端 Web 框架 › FastAPI

06 · 应用框架 › 服务端 Web 框架 › FastAPI

用 Python 类型标注声明 Web API 的框架。 可以根据参数与数据模型生成 OpenAPI 描述。

[资料 1](https://fastapi.tiangolo.com/)

## 应用框架 › 服务端 Web 框架 › Express

06 · 应用框架 › 服务端 Web 框架 › Express

以路由和中间件组织 Node.js 上的 Web 应用。 请求可经过多个中间件，运行时与请求处理框架各有职责。

[资料 1](https://expressjs.com/) · [资料 2](https://nodejs.org/en/about)

## 应用框架 › 服务端 Web 框架 › NestJS

06 · 应用框架 › 服务端 Web 框架 › NestJS

基于 Node.js 的服务端应用框架。 常用 TypeScript，也支持 JavaScript。

[资料 1](https://docs.nestjs.com/)

## 应用框架 › 服务端 Web 框架 › ASP.NET Core

06 · 应用框架 › 服务端 Web 框架 › ASP.NET Core

在 .NET 平台构建 Web 应用和 API 的框架。 C# 可用于编写端点。.NET 还承载其他应用类型。

[资料 1](https://learn.microsoft.com/en-us/aspnet/core/overview)

## 应用框架 › 服务端 Web 框架 › Laravel

06 · 应用框架 › 服务端 Web 框架 › Laravel

PHP Web 应用框架。 集成路由、服务容器、队列等应用能力。

[资料 1](https://laravel.com/docs/)

## 应用框架 › 服务端 Web 框架 › Ruby on Rails

06 · 应用框架 › 服务端 Web 框架 › Ruby on Rails

以约定组织 Ruby Web 应用的框架。 Active Record 负责关系数据映射，不能用来概括整个框架。

[资料 1](https://rubyonrails.org/)

## 应用框架 › 服务端 Web 框架 › Gin · Go

06 · 应用框架 › 服务端 Web 框架 › Gin · Go

用于在 Go 中开发 HTTP 服务的框架。 通过路由和中间件组织处理函数。

[资料 1](https://gin-gonic.com/en/docs/)

## 应用框架 › 服务端 Web 框架 › Axum

06 · 应用框架 › 服务端 Web 框架 › Axum

Rust 的异步 Web 框架。 从 HTTP 请求中提取类型化参数，将处理函数组合成路由。

[资料 1](https://docs.rs/axum/latest/axum/)

## 应用框架 › 服务端 Web 框架 › Ktor

06 · 应用框架 › 服务端 Web 框架 › Ktor

在 Kotlin 中构建异步客户端和服务端应用的框架。 这里从服务端路由进入，亦可单独使用客户端。

[资料 1](https://ktor.io/)

## 应用框架 › 服务端 Web 框架 › Spring MVC

06 · 应用框架 › JVM 应用框架 › Spring 技术体系 › Spring Framework › Spring MVC

在服务端将 HTTP 请求交给控制器，并生成响应。 它是 Spring Framework 的 Web 模块。按用途可与其他服务端 Web 框架比较。

[资料 1](https://docs.spring.io/spring-framework/reference/web/webmvc.html)

## 数据访问

06 · 数据访问

应用如何读写外部数据？ 访问接口约定调用方式，映射技术转换记录与对象。Spring Data 提供更高层的仓库接口。

[资料 1](https://learn.microsoft.com/en-us/dotnet/framework/data/adonet/)

## 数据访问 › 数据库访问接口

06 · 数据访问 › 数据库访问接口

为连接、执行命令和读取结果提供约定。 同一接口可以由不同驱动实现。

[资料 1](https://peps.python.org/pep-0249/)

## 数据访问 › 数据库访问接口 › JDBC

06 · 数据访问 › 数据库访问接口 › JDBC

Java 平台访问表格数据的标准 API。 具体数据库通常提供对应的驱动。

[资料 1](https://docs.oracle.com/javase/tutorial/jdbc/overview/)

## 数据访问 › 数据库访问接口 › ODBC

06 · 数据访问 › 数据库访问接口 › ODBC

通过驱动访问不同数据库的接口规范。 应用使用统一接口，驱动负责与相应数据源通信。

[资料 1](https://learn.microsoft.com/en-us/sql/odbc/reference/odbc-overview)

## 数据访问 › 数据库访问接口 › Python DB-API

06 · 数据访问 › 数据库访问接口 › Python DB-API

Python 数据库模块的公共接口约定。 PEP 249 约定连接、游标、事务等操作。

[资料 1](https://peps.python.org/pep-0249/)

## 数据访问 › 关系数据映射

06 · 数据访问 › 关系数据映射

在应用对象和关系数据之间建立映射。 ORM 以对象关系映射组织持久化。MyBatis 以显式 SQL 和结果映射为主。

[资料 1](https://hibernate.org/orm/) · [资料 2](https://mybatis.org/mybatis-3/) · [资料 3](https://docs.sqlalchemy.org/en/20/orm/)

## 数据访问 › 关系数据映射 › 对象关系映射

06 · 数据访问 › 关系数据映射 › 对象关系映射

在程序对象和关系表之间维护映射。 框架可以构造查询与跟踪对象状态。显式 SQL 映射又是另一条路线。

[资料 1](https://docs.sqlalchemy.org/en/20/orm/)

## 数据访问 › 关系数据映射 › 对象关系映射 › Hibernate ORM

06 · 数据访问 › 关系数据映射 › 对象关系映射 › Hibernate ORM

把 Java 对象的状态与关系数据库记录映射起来。 会话负责跟踪持久对象。框架可以生成 SQL，事务持久性仍需数据库支持。

[资料 1](https://hibernate.org/orm/)

## 数据访问 › 关系数据映射 › 对象关系映射 › SQLAlchemy ORM

06 · 数据访问 › 关系数据映射 › 对象关系映射 › SQLAlchemy ORM

把 Python 类与关系表映射，并通过会话管理对象。 当前只讨论 ORM 部分。底层 Core 提供的 SQL 表达能力不在本局部展开。

[资料 1](https://docs.sqlalchemy.org/en/20/orm/)

## 数据访问 › 关系数据映射 › 对象关系映射 › EF Core

06 · 数据访问 › 关系数据映射 › 对象关系映射 › EF Core

面向 .NET 的对象关系映射框架。 可用 C# 定义实体，并用 LINQ 查询。

[资料 1](https://learn.microsoft.com/en-us/ef/core/)

## 数据访问 › 关系数据映射 › 对象关系映射 › GORM

06 · 数据访问 › 关系数据映射 › 对象关系映射 › GORM

Go 的对象关系映射库。 使用结构体描述模型，提供查询和关联操作。

[资料 1](https://gorm.io/docs/)

## 数据访问 › 关系数据映射 › 对象关系映射 › Diesel

06 · 数据访问 › 关系数据映射 › 对象关系映射 › Diesel

Rust 的查询构建器与 ORM。 在编译期检查多种查询和类型约束。

[资料 1](https://diesel.rs/)

## 数据访问 › 关系数据映射 › 对象关系映射 › Active Record · Rails

06 · 数据访问 › 关系数据映射 › 对象关系映射 › Active Record · Rails

Rails 提供的 Ruby 对象关系映射组件。 这里指 Rails 组件，同名的设计模式可用于其他实现。

[资料 1](https://guides.rubyonrails.org/active_record_basics.html)

## 数据访问 › 关系数据映射 › 对象关系映射 › TypeORM

06 · 数据访问 › 关系数据映射 › 对象关系映射 › TypeORM

适用于 TypeScript 和 JavaScript 的 ORM。 可以采用实体与仓储等方式组织访问。

[资料 1](https://typeorm.io/)

## 数据访问 › 关系数据映射 › MyBatis

06 · 数据访问 › 关系数据映射 › MyBatis

围绕指定的 SQL 语句映射参数和查询结果。 开发者可以直接控制 SQL，不应把它与自动生成查询的实现视为完全等价。

[资料 1](https://mybatis.org/mybatis-3/)

## 数据访问 › Spring Data

06 · 应用框架 › JVM 应用框架 › Spring 技术体系 › Spring Data

为不同数据存储提供一致的访问抽象。 比较面向持久化 API 与直接面向键值存储的项目。数据库服务不因此属于 Spring。

[资料 1](https://spring.io/projects/spring-data)

## 数据访问 › Spring Data › Spring Data JPA

06 · 应用框架 › JVM 应用框架 › Spring 技术体系 › Spring Data › Spring Data JPA

在 JPA 之上支持仓储接口和查询方法。 它提供访问抽象，不负责实现数据库的存储引擎。

[资料 1](https://spring.io/projects/spring-data-jpa)

## 数据访问 › Spring Data › Spring Data Redis

06 · 应用框架 › JVM 应用框架 › Spring 技术体系 › Spring Data › Spring Data Redis

为 Spring 应用提供访问 Redis 的适配与操作抽象。 这里是客户端集成项目，Redis 服务器另有身份。

[资料 1](https://spring.io/projects/spring-data-redis)

## 开发工具

06 · 开发工具

帮助编写、检查、构建和分发程序的软件。 按工具承担的主要工作比较。多功能工具使用同一身份，测试框架和版本控制从软件工程进入。

[资料 1](https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm)

## 开发工具 › 代码编辑器

06 · 开发工具 › 代码编辑器

以编辑源文件为中心，提供语法和导航支持。 插件可以扩展调试与语言服务，与 IDE 的功能有重叠。

[资料 1](https://code.visualstudio.com/docs)

## 开发工具 › 代码编辑器 › Visual Studio Code

06 · 开发工具 › 代码编辑器 › Visual Studio Code

可通过扩展支持多种编程语言的编辑器。 针对具体语言安装扩展。这里保留通用工具身份。

[资料 1](https://code.visualstudio.com/docs)

## 开发工具 › 代码编辑器 › Neovim

06 · 开发工具 › 代码编辑器 › Neovim

支持脚本与插件的模态编辑器。 可组合语言服务器与外部工具。

[资料 1](https://neovim.io/)

## 开发工具 › 集成开发环境

06 · 开发工具 › 集成开发环境

把编辑、构建、运行与调试集中在一个工作环境。 可面向一种语言、一个平台或者多种工程。

[资料 1](https://www.jetbrains.com/idea/)

## 开发工具 › 集成开发环境 › IntelliJ IDEA

06 · 开发工具 › 集成开发环境 › IntelliJ IDEA

面向 Java、Kotlin 等开发的集成环境。 提供代码理解、重构和调试。

[资料 1](https://www.jetbrains.com/idea/)

## 开发工具 › 集成开发环境 › Visual Studio

06 · 开发工具 › 集成开发环境 › Visual Studio

支持 .NET、C++ 等工作负载的开发环境。 与 Visual Studio Code 是不同产品。

[资料 1](https://visualstudio.microsoft.com/vs/)

## 开发工具 › 集成开发环境 › Xcode

06 · 开发工具 › 集成开发环境 › Xcode

面向 Apple 平台的集成开发工具。 提供构建、调试、模拟器和性能分析等能力。

[资料 1](https://developer.apple.com/xcode/)

## 开发工具 › 调试器

06 · 开发工具 › 调试器

控制程序执行并检查运行状态。 可通过断点、单步和变量检查定位异常。

[资料 1](https://sourceware.org/gdb/)

## 开发工具 › 调试器 › GDB

06 · 开发工具 › 调试器 › GDB

支持多种语言与体系结构的调试器。 可检查运行中的程序或转储文件。

[资料 1](https://sourceware.org/gdb/)

## 开发工具 › 调试器 › LLDB

06 · 开发工具 › 调试器 › LLDB

LLVM 项目的调试器。 提供命令行和可集成到开发环境的调试接口。

[资料 1](https://lldb.llvm.org/)

## 开发工具 › 构建工具

06 · 开发工具 › 构建工具

将源码、依赖和构建规则转化为可交付产物。 比较构建文件生成、任务执行及项目管理。Cargo 同时负责 Rust 包管理。

[资料 1](https://docs.gradle.org/current/userguide/java_plugin.html) · [资料 2](https://docs.gradle.org/current/userguide/what_is_gradle.html) · [资料 3](https://maven.apache.org/what-is-maven.html)

## 开发工具 › 构建工具 › GNU Make

06 · 开发工具 › 构建工具 › GNU Make

根据目标、依赖和规则决定需要更新哪些文件。 Makefile 描述规则，make 负责选择和执行命令。

[资料 1](https://www.gnu.org/software/make/)

## 开发工具 › 构建工具 › CMake

06 · 开发工具 › 构建工具 › CMake

跨平台构建系统生成工具。 可生成 Ninja 等工具执行的构建文件。

[资料 1](https://cmake.org/cmake/help/latest/guide/tutorial/)

## 开发工具 › 构建工具 › Ninja

06 · 开发工具 › 构建工具 › Ninja

按构建文件中的依赖关系执行构建命令。 常与生成构建文件的上层工具配合。

[资料 1](https://ninja-build.org/manual.html)

## 开发工具 › 构建工具 › Maven

06 · 开发工具 › 构建工具 › Maven

用项目对象模型声明依赖与构建规则。 生命周期中的目标由插件执行。项目描述文件只在详情解释。

[资料 1](https://maven.apache.org/what-is-maven.html)

## 开发工具 › 构建工具 › Gradle

06 · 开发工具 › 构建工具 › Gradle

用任务及其依赖组织构建。 应用 Java 插件后可获得编译、测试与打包任务，Gradle 也支持其他构建。

[资料 1](https://docs.gradle.org/current/userguide/java_plugin.html) · [资料 2](https://docs.gradle.org/current/userguide/what_is_gradle.html)

## 开发工具 › 构建工具 › MSBuild

06 · 开发工具 › 构建工具 › MSBuild

微软的项目构建引擎。 处理项目文件、目标与任务，可用于多种项目类型。

[资料 1](https://learn.microsoft.com/en-us/visualstudio/msbuild/msbuild)

## 开发工具 › 构建工具 › Cargo

06 · 开发工具 › 构建工具 › Cargo

管理 Rust 包、依赖和构建任务。 可调度 rustc 编译代码。工具本身仍有跨越单次编译的项目职责。

[资料 1](https://doc.rust-lang.org/cargo/)

## 开发工具 › 包与依赖管理

06 · 开发工具 › 包与依赖管理

项目怎样复用外部代码，并让团队安装相容的版本？ 工具负责获取软件包，注册服务让人查找软件包。依赖解析选择满足约束的版本，锁文件可记录已选结果。

[资料 1](https://packaging.python.org/en/latest/tutorials/installing-packages/)

## 开发工具 › 包与依赖管理 › 包管理工具

06 · 开发工具 › 包与依赖管理 › 包管理工具

解析依赖、获取或安装软件包。 包管理工具和托管软件包的服务可以分别选择。

[资料 1](https://docs.npmjs.com/about-npm)

## 开发工具 › 包与依赖管理 › 包管理工具 › Bundler

06 · 开发工具 › 包与依赖管理 › 包管理工具 › Bundler

为 Ruby 应用选择和锁定 gem 依赖。 项目使用 Gemfile 声明依赖及来源。

[资料 1](https://bundler.io/)

## 开发工具 › 包与依赖管理 › 包管理工具 › Composer

06 · 开发工具 › 包与依赖管理 › 包管理工具 › Composer

管理 PHP 项目依赖的工具。 依据项目声明解析依赖版本，将结果写入锁文件。

[资料 1](https://getcomposer.org/doc/00-intro.md)

## 开发工具 › 包与依赖管理 › 包管理工具 › Swift Package Manager

06 · 开发工具 › 包与依赖管理 › 包管理工具 › Swift Package Manager

构建 Swift 包并管理其依赖。 可以直接使用源码仓库中的包。

[资料 1](https://www.swift.org/documentation/package-manager/)

## 开发工具 › 包与依赖管理 › 包管理工具 › NuGet

06 · 开发工具 › 包与依赖管理 › 包管理工具 › NuGet

.NET 的包管理体系。 通过工具创建、发布、还原包，NuGet Gallery 是公共服务。

[资料 1](https://learn.microsoft.com/en-us/nuget/what-is-nuget)

## 开发工具 › 包与依赖管理 › 包管理工具 › pip

06 · 开发工具 › 包与依赖管理 › 包管理工具 › pip

Python 包安装工具。 可以从 PyPI、其他索引或本地文件安装发行包。

[资料 1](https://pip.pypa.io/en/stable/cli/pip_install/)

## 开发工具 › 包与依赖管理 › 包管理工具 › npm CLI

06 · 开发工具 › 包与依赖管理 › 包管理工具 › npm CLI

安装和管理 JavaScript 软件包的命令行工具。 npm CLI 与 npm Registry 分别承担客户端和服务职责。

[资料 1](https://docs.npmjs.com/about-npm)

## 开发工具 › 包与依赖管理 › 包管理工具 › pub

06 · 开发工具 › 包与依赖管理 › 包管理工具 › pub

Dart 的包管理工具。 通过 dart pub 执行项目依赖操作。

[资料 1](https://dart.dev/tools/pub/packages)

## 开发工具 › 包与依赖管理 › 包管理工具 › uv

06 · 开发工具 › 包与依赖管理 › 包管理工具 › uv

管理 Python 版本、项目与依赖的工具。 自身用 Rust 编写，所管理的项目属于 Python 生态。

[资料 1](https://docs.astral.sh/uv/)

## 开发工具 › 包与依赖管理 › 包管理工具 › pnpm

06 · 开发工具 › 包与依赖管理 › 包管理工具 › pnpm

用于 JavaScript 项目的包管理器。 利用内容寻址存储复用依赖文件。

[资料 1](https://pnpm.io/)

## 开发工具 › 包与依赖管理 › 包管理工具 › Cabal

06 · 开发工具 › 包与依赖管理 › 包管理工具 › Cabal

Haskell 软件包的构建与分发体系。 cabal-install 客户端用于项目构建与依赖管理。

[资料 1](https://www.haskell.org/cabal/)

## 开发工具 › 包与依赖管理 › 软件包注册服务

06 · 开发工具 › 包与依赖管理 › 软件包注册服务

提供软件包及其版本和元数据的发布与查询。 同一工具可以使用默认源、私有源或本地文件。

[资料 1](https://packaging.python.org/en/latest/guides/hosting-your-own-index/)

## 开发工具 › 包与依赖管理 › 软件包注册服务 › PyPI

06 · 开发工具 › 包与依赖管理 › 软件包注册服务 › PyPI

Python 软件包索引。 一个项目可以发布多个版本和适用平台不同的发行包。

[资料 1](https://pypi.org/)

## 开发工具 › 包与依赖管理 › 软件包注册服务 › npm Registry

06 · 开发工具 › 包与依赖管理 › 软件包注册服务 › npm Registry

发布和获取 JavaScript 包的公共注册服务。 npm CLI 和 pnpm 都能从这个服务获取包。

[资料 1](https://docs.npmjs.com/about-the-public-npm-registry)

## 开发工具 › 包与依赖管理 › 软件包注册服务 › crates.io

06 · 开发工具 › 包与依赖管理 › 软件包注册服务 › crates.io

Rust 社区的软件包注册服务。 Cargo 也可以使用其他注册服务或本地依赖。

[资料 1](https://doc.rust-lang.org/cargo/reference/registries.html)

## 开发工具 › 包与依赖管理 › 软件包注册服务 › Packagist

06 · 开发工具 › 包与依赖管理 › 软件包注册服务 › Packagist

Composer 的默认公共软件包仓库。 项目可以另外配置私有仓库。

[资料 1](https://getcomposer.org/doc/05-repositories.md)

## 开发工具 › 包与依赖管理 › 软件包注册服务 › NuGet Gallery

06 · 开发工具 › 包与依赖管理 › 软件包注册服务 › NuGet Gallery

托管 .NET 软件包的公共服务。 可以通过 NuGet 工具连接不同的包源。

[资料 1](https://www.nuget.org/)

## 开发工具 › 包与依赖管理 › 软件包注册服务 › pub.dev

06 · 开发工具 › 包与依赖管理 › 软件包注册服务 › pub.dev

Dart 与 Flutter 包的公共站点。 提供包搜索、版本和发布信息。

[资料 1](https://pub.dev/)

## 开发工具 › 包与依赖管理 › Go Modules

06 · 开发工具 › 包与依赖管理 › Go Modules

Go 的模块与依赖管理机制。 go.mod 声明模块和版本，go 命令执行相应操作。

[资料 1](https://go.dev/ref/mod)

## 软件工程

06 · 软件工程

从需求、设计到验证与维护，团队怎样持续建设软件？ 需求决定要解决的问题，设计组织方案，测试检验结果。包管理工具可以辅助构建，属于开发工具区域。

[资料 1](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf) · [资料 2](https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F) · [资料 3](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/)

## 软件工程 › 需求工程

06 · 软件工程 › 需求工程

获取、分析和管理相关方对软件行为与约束的要求。 例如明确谁在什么条件下可以修改订单，再据此设计验收场景。

[资料 1](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf)

## 软件工程 › 软件设计

06 · 软件工程 › 软件设计

把需求转化为职责、接口和模块之间的协作。 设计模式提供可复用的组织方式，具体选择受约束影响。

[资料 1](https://refactoring.guru/design-patterns)

## 软件工程 › 软件设计 › 设计模式

06 · 软件工程 › 软件设计 › 设计模式

针对反复出现的设计问题总结的结构与协作方案。 按创建对象、组织结构与协调行为选取三个例子。

[资料 1](https://refactoring.guru/design-patterns/catalog)

## 软件工程 › 软件设计 › 设计模式 › 工厂方法

06 · 软件工程 › 软件设计 › 设计模式 › 工厂方法

通过可重定义的创建方法选择具体产品。 客户端可面向抽象产品工作。

[资料 1](https://refactoring.guru/design-patterns/factory-method)

## 软件工程 › 软件设计 › 设计模式 › 适配器

06 · 软件工程 › 软件设计 › 设计模式 › 适配器

让已有对象能通过调用方期待的接口使用。 主要解决接口不匹配。

[资料 1](https://refactoring.guru/design-patterns/adapter)

## 软件工程 › 软件设计 › 设计模式 › 观察者

06 · 软件工程 › 软件设计 › 设计模式 › 观察者

在对象状态变化时通知已订阅的对象。 事件发布方无须逐一了解具体接收者。

[资料 1](https://refactoring.guru/design-patterns/observer)

## 软件工程 › 软件架构

06 · 软件工程 › 软件架构

系统怎样划分职责、通信与演化？ 从服务边界与事件协作两种关注点看架构决策。它们可以组合，不是互斥选项。

[资料 1](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf) · [资料 2](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/)

## 软件工程 › 软件架构 › 微服务架构

06 · 软件工程 › 软件架构 › 微服务架构

把业务能力组织为可独立部署的服务。 要处理跨服务通信和数据一致性。单纯多进程并不能说明采用了微服务。

[资料 1](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/microservices)

## 软件工程 › 软件架构 › 事件驱动架构

06 · 软件工程 › 软件架构 › 事件驱动架构

事件生产者发布已发生的变化，由消费者响应。 可以让不同组件独立处理同一事件。采用消息工具本身不能决定整个架构。

[资料 1](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/event-driven)

## 软件工程 › 软件测试

06 · 软件工程 › 软件测试

通过设计和执行测试发现偏差，提供行为证据。通过有限测试不能证明没有缺陷。 选择测试框架比较测试的组织与执行。测试方法、覆盖率、边界值等尚未系统展开。

[资料 1](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf) · [资料 2](https://docs.junit.org/current/overview.html) · [资料 3](https://docs.pytest.org/en/stable/)

## 软件工程 › 软件测试 › 自动化测试框架

06 · 软件工程 › 软件测试 › 自动化测试框架

发现和运行测试，组织断言与结果。 测试框架服务于不同语言或平台。构建工具可以调用测试框架。

[资料 1](https://docs.junit.org/current/overview.html) · [资料 2](https://docs.pytest.org/en/stable/)

## 软件工程 › 软件测试 › 自动化测试框架 › JUnit

06 · 软件工程 › 软件测试 › 自动化测试框架 › JUnit

在 JVM 环境下编写和执行自动化测试。 JUnit Jupiter 提供编程模型，JUnit Platform 支持发现与启动。注解和参数作为内部知识。

[资料 1](https://docs.junit.org/current/overview.html)

## 软件工程 › 软件测试 › 自动化测试框架 › pytest

06 · 软件工程 › 软件测试 › 自动化测试框架 › pytest

发现并执行 Python 测试，使用断言和夹具组织测试条件。 夹具用于准备与释放资源。Python 语言并不要求使用这个框架。

[资料 1](https://docs.pytest.org/en/stable/)

## 软件工程 › 软件测试 › 自动化测试框架 › Jest

06 · 软件工程 › 软件测试 › 自动化测试框架 › Jest

JavaScript 测试框架。 支持断言、模拟和快照测试。

[资料 1](https://jestjs.io/)

## 软件工程 › 软件测试 › 自动化测试框架 › NUnit

06 · 软件工程 › 软件测试 › 自动化测试框架 › NUnit

.NET 平台的测试框架。 可以使用 C# 编写测试。

[资料 1](https://docs.nunit.org/)

## 软件工程 › 软件测试 › 自动化测试框架 › GoogleTest

06 · 软件工程 › 软件测试 › 自动化测试框架 › GoogleTest

C++ 测试框架。 以断言、测试用例和夹具组织测试。

[资料 1](https://google.github.io/googletest/)

## 软件工程 › 软件测试 › 自动化测试框架 › testing · Go

06 · 软件工程 › 软件测试 › 自动化测试框架 › testing · Go

Go 标准库的测试支持包。 配合 go test 发现并执行测试。

[资料 1](https://pkg.go.dev/testing)

## 软件工程 › 软件测试 › 自动化测试框架 › PHPUnit

06 · 软件工程 › 软件测试 › 自动化测试框架 › PHPUnit

PHP 的测试框架。 提供测试组织与断言能力。

[资料 1](https://phpunit.de/)

## 软件工程 › 软件测试 › 自动化测试框架 › RSpec

06 · 软件工程 › 软件测试 › 自动化测试框架 › RSpec

Ruby 的行为驱动测试工具。 用示例描述预期行为。

[资料 1](https://rspec.info/)

## 软件工程 › 版本控制

06 · 软件工程 › 版本控制

管理文件演化、协作与历史版本。 用集中仓库与分布式仓库比较协作方式。版本控制与项目构建可以分开使用。

[资料 1](https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F) · [资料 2](https://subversion.apache.org/)

## 软件工程 › 版本控制 › Git

06 · 软件工程 › 版本控制 › Git

允许在本地保存历史、产生提交并与其他仓库交换修改。 分布式仓库也可以采用集中协作。代码托管服务有自己的身份。

[资料 1](https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F)

## 软件工程 › 版本控制 › Subversion

06 · 软件工程 › 版本控制 › Subversion

以集中式版本库管理项目历史与提交。 工作副本与中央版本库职责不同。与 Git 比较提交记录通常保存在哪里。

[资料 1](https://subversion.apache.org/)

## 软件工程 › 持续集成

06 · 软件工程 › 持续集成

频繁合并变更并自动构建和验证。 一次集成可以包含编译、测试、检查等多个任务。

[资料 1](https://docs.github.com/en/actions/about-github-actions/understanding-github-actions)
