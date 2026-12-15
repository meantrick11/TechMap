# 语言生态观察 · 候选

## Python

同一门语言有多种实现。对比 Web 框架、包管理与关系数据映射的分工。

- 语言实现 · [CPython 实现 Python](https://docs.python.org/3/glossary.html)
- 语言实现 · [PyPy 实现 Python](https://pypy.org/)
- 应用开发 · [Django 使用的语言是 Python](https://www.djangoproject.com/start/overview/)
- 应用开发 · [Flask 使用的语言是 Python](https://flask.palletsprojects.com/en/stable/)
- 应用开发 · [FastAPI 用于编写接口的语言是 Python](https://fastapi.tiangolo.com/)
- 包与构建 · [pip 安装 Python 发行包](https://pip.pypa.io/en/stable/cli/pip_install/)
- 包与构建 · [uv 管理 Python 项目](https://docs.astral.sh/uv/)
- 数据访问 · [Python DB-API 规范面向 Python](https://peps.python.org/pep-0249/)
- 数据访问 · [SQLAlchemy ORM 为 Python 提供数据访问接口](https://www.sqlalchemy.org/)
- 测试 · [pytest 可以测试 Python 项目](https://docs.pytest.org/en/stable/)
- 包与构建 · [pip 可从 PyPI 获取包](https://pip.pypa.io/en/stable/cli/pip_install/)
- 包与构建 · [uv 可从 PyPI 获取包](https://docs.astral.sh/uv/concepts/indexes/)

## JavaScript

运行环境、界面和服务端框架可以使用同一语言，前后端仍能独立选型。

- 语言实现 · [Node.js 可执行 JavaScript](https://nodejs.org/en/learn/getting-started/the-v8-javascript-engine)
- 语言实现 · [V8 执行 JavaScript](https://v8.dev/)
- 应用开发 · [React · UI 组件可使用 JavaScript](https://react.dev/learn)
- 应用开发 · [Vue 组件可使用 JavaScript](https://vuejs.org/guide/introduction.html)
- 应用开发 · [Express 路由可使用 JavaScript](https://expressjs.com/en/starter/hello-world.html)
- 应用开发 · [NestJS 支持 JavaScript](https://docs.nestjs.com/)
- 应用开发 · [React Native 支持 JavaScript](https://reactnative.dev/docs/getting-started)
- 包与构建 · [npm CLI 管理 JavaScript 软件包](https://docs.npmjs.com/about-npm)
- 包与构建 · [pnpm 管理 JavaScript 软件包](https://pnpm.io/)
- 数据访问 · [TypeORM 支持 JavaScript](https://typeorm.io/)
- 测试 · [Jest 用于测试 JavaScript 项目](https://jestjs.io/)
- 包与构建 · [npm CLI 可从 npm Registry 获取包](https://docs.npmjs.com/about-npm)
- 包与构建 · [pnpm 可从 npm Registry 获取包](https://pnpm.io/settings#registry)

## TypeScript

沿类型检查和编译认识与 JavaScript 的联系。包管理沿用同一发行生态。

- 语言实现 · [tsc 编译 TypeScript](https://www.typescriptlang.org/docs/handbook/compiler-options.html)
- 语言实现 · [TypeScript 通常转译为 JavaScript](https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html)
- 应用开发 · [NestJS 支持 TypeScript](https://docs.nestjs.com/)
- 应用开发 · [React Native 支持 TypeScript](https://reactnative.dev/docs/getting-started)
- 应用开发 · [React · UI 组件可以使用 TypeScript](https://react.dev/learn/typescript)
- 应用开发 · [Vue 组件可以使用 TypeScript](https://vuejs.org/guide/typescript/overview)
- 包与构建 · [npm CLI 可以管理 TypeScript 项目依赖](https://www.typescriptlang.org/download/)
- 数据访问 · [TypeORM 支持 TypeScript](https://typeorm.io/)
- 包与构建 · [npm CLI 可从 npm Registry 获取包](https://docs.npmjs.com/about-npm)

## Java 语言

语言、类文件和虚拟机承担不同职责。构建与测试工具也可用于其他 JVM 语言。

- 语言实现 · [javac 可编译的源语言是 Java 语言](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html)
- 语言实现 · [javac 编译输出可供以下机器加载 Java 虚拟机](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html)
- 应用开发 · [Spring Boot 示例控制器使用 Java 语言](https://spring.io/guides/gs/serving-web-content)
- 应用开发 · [Spring MVC 控制器可使用 Java 语言](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller.html)
- 包与构建 · [Maven 可构建 Java 语言 项目](https://maven.apache.org/what-is-maven.html)
- 包与构建 · [Gradle 可构建 Java 语言 项目](https://docs.gradle.org/current/userguide/building_java_projects.html)
- 数据访问 · [JDBC 为 Java 语言 提供数据访问接口](https://docs.oracle.com/javase/tutorial/jdbc/overview/)
- 数据访问 · [Hibernate ORM 支持 Java 语言](https://hibernate.org/orm/)
- 数据访问 · [MyBatis 支持 Java 语言](https://mybatis.org/mybatis-3/java-api.html)
- 测试 · [JUnit 可用于测试 Java 语言 项目](https://junit.org/)

## Kotlin

可选择 JVM 作为编译目标，也可面向其他平台。

- 语言实现 · [Kotlin 可编译到 Java 虚拟机](https://kotlinlang.org/docs/command-line.html)
- 应用开发 · [Ktor 面向 Kotlin](https://ktor.io/)
- 应用开发 · [Jetpack Compose 使用 Kotlin](https://developer.android.com/compose)
- 应用开发 · [Spring MVC 支持 Kotlin](https://docs.spring.io/spring-framework/reference/languages/kotlin.html)
- 包与构建 · [Gradle 支持构建 Kotlin 项目](https://kotlinlang.org/docs/gradle-configure-project.html)

## Go

Go Modules 描述模块和依赖，go 命令负责实际操作。

- 应用开发 · [Gin · Go 面向 Go](https://gin-gonic.com/en/docs/)
- 包与构建 · [Go Modules 管理 Go 模块依赖](https://go.dev/ref/mod)
- 数据访问 · [GORM 面向 Go](https://gorm.io/docs/)
- 测试 · [testing · Go 为 Go 提供测试支持](https://pkg.go.dev/testing)

## Rust

Cargo 同时负责包与构建。uv 的实现语言不决定它管理何种项目。

- 语言实现 · [rustc 编译的源语言是 Rust](https://doc.rust-lang.org/rustc/what-is-rustc.html)
- 应用开发 · [Axum 面向 Rust](https://docs.rs/axum/latest/axum/)
- 应用开发 · [Tauri 原生后端可使用 Rust](https://v2.tauri.app/start/)
- 包与构建 · [Cargo 构建并管理 Rust 包](https://doc.rust-lang.org/cargo/)
- 数据访问 · [Diesel 面向 Rust](https://diesel.rs/)
- 包与构建 · [Cargo 可从 crates.io 获取包](https://doc.rust-lang.org/cargo/reference/registries.html)

## C#

C# 是语言，CLR 与 NuGet 服务于更广泛的 .NET 平台。

- 语言实现 · [CLR 可以执行 C# 编译生成的托管代码](https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/overview)
- 应用开发 · [ASP.NET Core 端点可使用 C#](https://learn.microsoft.com/en-us/aspnet/core/overview)
- 应用开发 · [WPF 代码可使用 C#](https://learn.microsoft.com/en-us/dotnet/desktop/wpf/overview/)
- 包与构建 · [NuGet 可以管理 C# 项目依赖](https://learn.microsoft.com/en-us/nuget/quickstart/install-and-use-a-package-in-visual-studio)
- 数据访问 · [EF Core 可使用 C#](https://learn.microsoft.com/en-us/ef/core/)
- 测试 · [NUnit 测试可使用 C#](https://docs.nunit.org/)
- 包与构建 · [NuGet 可从 NuGet Gallery 获取包](https://learn.microsoft.com/en-us/nuget/what-is-nuget)

## C++

编译器可以同时处理多门语言，构建与测试也各有职责。

- 语言实现 · [GCC 支持编译 C++](https://gcc.gnu.org/)
- 语言实现 · [Clang 支持编译 C++](https://clang.llvm.org/)
- 应用开发 · [Qt 提供开发接口，支持 C++](https://doc.qt.io/qt-6/qtmodules.html)
- 包与构建 · [CMake 可为 C++ 项目生成构建文件](https://cmake.org/cmake/help/latest/guide/tutorial/)
- 测试 · [GoogleTest 面向 C++](https://google.github.io/googletest/)

## C

GCC 和 Clang 也能处理其他语言。

- 语言实现 · [GCC 支持编译 C](https://gcc.gnu.org/)
- 语言实现 · [Clang 支持编译 C](https://clang.llvm.org/)

## PHP

从应用框架到依赖解析，再到行为验证。

- 应用开发 · [Laravel 面向 PHP](https://laravel.com/docs/)
- 包与构建 · [Composer 管理 PHP 项目依赖](https://getcomposer.org/doc/00-intro.md)
- 测试 · [PHPUnit 面向 PHP](https://phpunit.de/)
- 包与构建 · [Composer 可从 Packagist 获取包](https://getcomposer.org/doc/05-repositories.md)

## Ruby

Rails 组织应用，Active Record 负责对象与关系表之间的映射。

- 应用开发 · [Ruby on Rails 面向 Ruby](https://rubyonrails.org/)
- 包与构建 · [Bundler 管理 Ruby 软件包依赖](https://bundler.io/)
- 数据访问 · [Active Record · Rails 对象映射面向 Ruby](https://guides.rubyonrails.org/active_record_basics.html)
- 测试 · [RSpec 面向 Ruby](https://rspec.info/)

## Swift

平台开发框架与语言包管理职责不同。

- 应用开发 · [SwiftUI 界面声明使用 Swift](https://developer.apple.com/xcode/swiftui/)
- 包与构建 · [Swift Package Manager 构建并管理 Swift 包](https://www.swift.org/documentation/package-manager/)

## Dart

Flutter 用于构建界面，pub 负责项目依赖。

- 应用开发 · [Flutter 开发使用 Dart](https://docs.flutter.dev/resources/architectural-overview)
- 包与构建 · [pub 管理 Dart 项目依赖](https://dart.dev/tools/pub/packages)
- 包与构建 · [pub 可从 pub.dev 获取包](https://dart.dev/tools/pub/packages)

## Haskell

GHC 编译 Haskell，Cabal 提供项目构建与包管理。

- 语言实现 · [GHC 编译 Haskell](https://www.haskell.org/ghc/)
- 包与构建 · [Cabal 构建并管理 Haskell 包](https://www.haskell.org/cabal/)
