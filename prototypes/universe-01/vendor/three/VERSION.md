# Three.js vendored dependency

| 项目 | 内容 |
|---|---|
| Package | `three@0.187.0` |
| Source | `https://registry.npmjs.org/three/-/three-0.187.0.tgz` |
| Tarball SHA-256 | `ff540832ded0cfe919764d24a3d88f3e2a05f23303f876423e4f893841e90728` |
| License | MIT；见同目录 `LICENSE` |
| Vendored on | 2026-12-07 |
| Purpose | Universe 原型 01 的 3D 场景 demo；不进入正式产品技术选型 |

## 文件

| 文件 | 来源 | 大小 | SHA-256 |
|---|---|---|---|
| `three.module.js` | `package/build/three.module.js` | 644 KB | `104f56145899722094556490d787aae0617cc2fc3382f31df02d724ea1aee341` |
| `three.core.js` | `package/build/three.core.js` | 1.5 MB | `613e370f76638fdef83926642bf256dc9615684922de1ce1f63a8583e5d78578` |
| `OrbitControls.js` | `package/examples/jsm/controls/OrbitControls.js` | 40 KB | `e7fca2fe9e7670a828af9b28084669a5909445b7f36f1f26cee9bf8f2961c32c` |
| `LICENSE` | `package/LICENSE` | 1.1 KB | — |

## 说明

- `three.module.js` 依赖同目录 `three.core.js`；两者必须一起保留。
- `OrbitControls.js` 使用裸模块名 `three`，由 `index.html` 的 import map 指向本地 `three.module.js`。
- 没有从 CDN 加载；原型在本地回环 HTTP 服务下运行。
- 该依赖只用于原型 demo；正式产品是否采用 Three.js、采用哪个版本，留待架构阶段决定。
