import { useState } from "react";

const questions = [
  {
    id: 1,
    category: "基础概念",
    difficulty: "初级",
    question: "Flutter 中 StatelessWidget 和 StatefulWidget 的区别是什么？",
    answer: `StatelessWidget 是不可变的，一旦创建就不能改变其内部状态，适用于纯展示型组件，如 Text、Icon 等。它的 build 方法只依赖于构造函数传入的参数。

StatefulWidget 拥有一个关联的 State 对象，可以在其生命周期内多次调用 setState() 来触发 UI 重建。State 对象的生命周期长于 Widget 本身，即使 Widget 被重建，State 也可能被复用。

关键区别：
• StatelessWidget 只有 build() 方法
• StatefulWidget 有完整的生命周期：createState() → initState() → build() → didUpdateWidget() → dispose()
• 当 UI 需要根据用户交互或异步数据动态变化时，使用 StatefulWidget`
  },
  {
    id: 2,
    category: "基础概念",
    difficulty: "初级",
    question: "Flutter 的 Widget、Element、RenderObject 三棵树分别是什么？它们之间的关系？",
    answer: `Widget 树：描述 UI 的配置信息，是不可变的蓝图。每次 setState 都会重建 Widget 树，开销很小因为 Widget 本质上只是轻量的配置对象。

Element 树：Widget 的实例化对象，是 Widget 和 RenderObject 之间的桥梁。Element 是可变的，Flutter 通过 Element 树来判断哪些 Widget 发生了变化，实现增量更新（diff 算法）。

RenderObject 树：负责实际的布局（layout）和绘制（paint）。它是最重的对象，包含了尺寸、位置、绘制逻辑等信息。

关系：Widget 创建 Element，Element 创建 RenderObject。当 Widget 重建时，Element 会对比新旧 Widget（通过 canUpdate 方法，比较 runtimeType 和 key），决定是复用还是重建 RenderObject。这就是 Flutter 高性能的核心机制。`
  },
  {
    id: 3,
    category: "状态管理",
    difficulty: "中级",
    question: "请比较 Provider、Riverpod、Bloc 三种状态管理方案的优缺点。",
    answer: `Provider：
• 优点：官方推荐，学习成本低，基于 InheritedWidget，与 Flutter 体系深度融合
• 缺点：复杂场景下 ChangeNotifier 容易导致不必要的重建；Provider 依赖 BuildContext，在非 Widget 代码中使用不便

Riverpod：
• 优点：Provider 的进化版，编译时安全（不依赖 BuildContext），支持 autoDispose、family 等高级特性，测试友好
• 缺点：API 较多，学习曲线稍陡；代码生成（riverpod_generator）增加构建复杂度

Bloc：
• 优点：严格的单向数据流（Event → Bloc → State），可预测性强，适合大型团队；自带事件溯源能力
• 缺点：样板代码多（Event、State、Bloc 三个类）；对简单场景来说过于重型

选择建议：小项目用 Provider/Riverpod，中大型项目用 Riverpod 或 Bloc，强调架构规范的团队用 Bloc。`
  },
  {
    id: 4,
    category: "渲染机制",
    difficulty: "高级",
    question: "Flutter 的渲染管线（Rendering Pipeline）是怎样的？从 setState 到屏幕显示经历了哪些步骤？",
    answer: `Flutter 的渲染管线分为以下阶段：

1. 动画阶段（Animate）：Ticker 驱动动画，计算插值

2. 构建阶段（Build）：setState() 将 Element 标记为 dirty，框架遍历 dirty elements，调用 build() 方法生成新的 Widget 子树

3. 布局阶段（Layout）：RenderObject 树从上到下传递约束（Constraints），从下到上返回尺寸（Size）。采用的是 盒约束模型（BoxConstraints），一次遍历即可完成布局

4. 绘制阶段（Paint）：RenderObject 按层（Layer）绘制到 Canvas 上，生成 Layer 树

5. 合成阶段（Compositing）：Layer 树被发送到 Engine 层的 Compositor，合成最终的画面

6. 光栅化（Rasterize）：Skia（或 Impeller）将合成结果光栅化为 GPU 可理解的指令，最终渲染到屏幕

整个过程在一帧（16.6ms @60fps）内完成。Flutter 用 Vsync 信号驱动，确保每帧流畅。`
  },
  {
    id: 5,
    category: "基础概念",
    difficulty: "初级",
    question: "Flutter 中 Key 的作用是什么？什么时候需要使用 Key？",
    answer: `Key 用于在 Widget 树更新时帮助 Flutter 识别哪些 Widget 是"同一个"。Flutter 的 diff 算法默认比较 Widget 的 runtimeType，加上 Key 后会额外比较 Key 值。

必须使用 Key 的场景：
• 列表中对元素进行增删、排序时（如 ListView、ReorderableListView）
• 同类型 Widget 交换位置时（防止 State 错乱）
• 需要强制重建 Widget 时

Key 的类型：
• ValueKey：基于值比较，如 ValueKey(item.id)
• ObjectKey：基于对象引用比较
• UniqueKey：每次创建都唯一，强制重建
• GlobalKey：全局唯一，可以跨 Widget 树访问 State 和 RenderObject

常见陷阱：在有状态的列表 item 中不加 Key，会导致 State 复用到错误的 Widget 上。`
  },
  {
    id: 6,
    category: "异步编程",
    difficulty: "中级",
    question: "Dart 中 Future、Stream、Isolate 各自适用于什么场景？",
    answer: `Future：处理单次异步操作，如网络请求、文件读取。返回一个最终会完成（带值或错误）的结果。使用 async/await 语法糖简化回调嵌套。

Stream：处理连续的异步事件序列，如 WebSocket 消息、传感器数据、用户输入事件流。分为单订阅流（Single-subscription）和广播流（Broadcast）。配合 StreamBuilder 在 UI 中使用。

Isolate：真正的并行计算。Dart 是单线程模型（Event Loop），CPU 密集型任务（如图片处理、JSON 大数据解析、加密计算）会阻塞 UI 线程。Isolate 运行在独立的内存空间，通过 SendPort/ReceivePort 通信。

Flutter 3.x 后推荐使用 Isolate.run() 简化调用：
final result = await Isolate.run(() => heavyComputation(data));

注意：Isolate 之间不共享内存，数据通过消息传递（序列化/反序列化），所以不适合传输超大对象。`
  },
  {
    id: 7,
    category: "性能优化",
    difficulty: "高级",
    question: "Flutter 中有哪些常见的性能优化手段？",
    answer: `构建优化：
• 使用 const 构造函数避免不必要的 Widget 重建
• 将频繁变化的部分拆分为独立 Widget，缩小 rebuild 范围
• 使用 RepaintBoundary 隔离重绘区域
• 避免在 build() 中执行耗时操作

列表优化：
• 使用 ListView.builder 懒加载，而非 ListView(children:[])
• 设置 itemExtent 或 prototypeItem 跳过子组件布局计算
• 大量数据用 ListView.separated 或分页加载

图片优化：
• 指定 cacheWidth/cacheHeight 降低解码分辨率
• 使用 cached_network_image 做磁盘缓存
• precacheImage 预加载关键图片

Shader/渲染优化：
• 开启 Impeller（iOS 默认开启）减少 Shader 编译卡顿
• 避免 ClipRRect + 复杂阴影叠加
• saveLayer 很昂贵，减少 Opacity Widget 的使用（用 AnimatedOpacity 替代）

工具：
• Flutter DevTools 的 Performance Overlay 和 Timeline
• dart:developer 的 debugProfileBuildsEnabled
• flutter run --profile 模式下测试真实性能`
  },
  {
    id: 8,
    category: "导航路由",
    difficulty: "中级",
    question: "Navigator 1.0 和 Navigator 2.0 的区别是什么？go_router 解决了什么问题？",
    answer: `Navigator 1.0（命令式）：
• 使用 push/pop 操作路由栈，简单直观
• 缺点：难以处理深链接（Deep Link）、浏览器 URL 同步、复杂的嵌套导航
• 适合简单的移动端应用

Navigator 2.0（声明式）：
• 引入 Router + RouteInformationParser + RouterDelegate
• 路由状态与 UI 声明式绑定，支持 Web URL 同步
• 缺点：API 极其复杂，直接使用需要编写大量样板代码

go_router 解决的问题：
• 对 Navigator 2.0 的上层封装，API 简洁
• 声明式路由定义：GoRoute(path: '/user/:id', builder: ...)
• 内置支持：深链接、重定向、守卫（redirect）、嵌套路由、Shell Route（底部导航栏保持状态）
• Web 端 URL 自动同步
• 已被 Flutter 官方推荐为首选路由方案`
  },
  {
    id: 9,
    category: "平台交互",
    difficulty: "高级",
    question: "Flutter 的 Platform Channel 是如何工作的？MethodChannel、EventChannel、BasicMessageChannel 的区别？",
    answer: `Platform Channel 是 Flutter 与原生平台（iOS/Android）通信的桥梁，采用异步消息传递机制。

MethodChannel：
• 用于一次性的方法调用（类似 RPC）
• Flutter 调用原生方法并等待返回结果
• 典型场景：获取电池电量、调用原生 SDK 的某个功能
• 双向通信：原生也可以调用 Flutter 端的方法

EventChannel：
• 用于原生向 Flutter 持续发送事件流（Stream）
• 典型场景：传感器数据、位置更新、蓝牙状态变化
• 底层通过 StreamHandler 的 onListen/onCancel 管理订阅

BasicMessageChannel：
• 最底层的通道，用于发送无结构化的消息
• 支持自定义编解码器（StandardMessageCodec、JSONMessageCodec、BinaryCodec）
• 适合需要自定义序列化的场景

共同点：都运行在平台线程（Platform Thread）上，传递的数据会经过序列化。支持的数据类型包括 null、bool、int、double、String、List、Map 等基本类型。

注意：通道通信是异步的但在平台线程上是串行的，长时间阻塞平台线程会导致 ANR。`
  },
  {
    id: 10,
    category: "状态管理",
    difficulty: "中级",
    question: "InheritedWidget 的原理是什么？为什么 Provider 基于它实现？",
    answer: `InheritedWidget 是 Flutter 框架中用于在 Widget 树中高效向下传递数据的机制。

核心原理：
• InheritedWidget 存储在 Element 树上
• 子 Widget 通过 context.dependOnInheritedWidgetOfExactType<T>() 获取祖先中最近的 InheritedWidget
• 框架会自动建立依赖关系：当 InheritedWidget 的数据变化时，所有依赖它的子 Widget 会被标记为需要重建
• 查找复杂度为 O(1)，因为 Element 维护了一个 InheritedWidget 的 HashMap

Provider 选择基于它的原因：
• InheritedWidget 是框架原生支持的数据传递机制，性能最优
• Provider 封装了 InheritedWidget 的样板代码，加入了 ChangeNotifier 监听和懒加载
• Consumer/Selector Widget 提供了精细的重建控制
• 完美融入 Widget 树，符合 Flutter 的设计理念

局限性：InheritedWidget 只能向下传递，不能向上或平级通信。Provider 通过将 InheritedWidget 放在顶层来解决这个限制。`
  },
  {
    id: 11,
    category: "渲染机制",
    difficulty: "高级",
    question: "Impeller 和 Skia 的区别？为什么 Flutter 要从 Skia 迁移到 Impeller？",
    answer: `Skia 的问题：
• Skia 使用运行时着色器编译（Runtime Shader Compilation），首次遇到新的绘制操作时需要即时编译 GPU shader
• 这导致了臭名昭著的 "首帧卡顿"（Jank），尤其在动画和页面切换时
• 即使用了 Shader Warmup，也无法完全覆盖所有 shader 组合

Impeller 的设计：
• 预编译所有着色器（AOT Shader Compilation）：在构建时就将 shader 编译为目标平台的 GPU 指令
• 使用平台原生图形 API：iOS 用 Metal，Android 用 Vulkan/OpenGL ES
• 更高效的渲染架构：基于现代 GPU 管线设计，减少 CPU-GPU 同步等待

关键改进：
• 彻底消除 shader 编译卡顿
• 更可预测的帧率表现
• 更低的内存占用
• 文字渲染质量更高

现状（2025-2026）：
• iOS 上已默认启用 Impeller，Skia 后端已移除
• Android 上 Impeller 在 Flutter 3.22+ 默认启用
• 目前还在持续优化中，某些边缘场景的兼容性仍在完善`
  },
  {
    id: 12,
    category: "异步编程",
    difficulty: "初级",
    question: "Dart 的事件循环（Event Loop）是如何工作的？微任务和宏任务的执行顺序？",
    answer: `Dart 是单线程模型，通过事件循环处理异步操作。

事件循环包含两个队列：
• 微任务队列（Microtask Queue）：高优先级，如 scheduleMicrotask()、Future.then() 的回调、Completer
• 事件队列（Event Queue）：普通优先级，如 I/O 回调、Timer、用户手势事件、Future 构造函数中的回调

执行顺序（每一轮循环）：
1. 执行完所有同步代码
2. 清空微任务队列（FIFO）
3. 取出事件队列中的一个事件执行
4. 再次清空微任务队列
5. 重复 3-4

实际代码示例：
print('1');
Future(() => print('2'));           // 事件队列
Future.microtask(() => print('3')); // 微任务
print('4');

输出顺序：1 → 4 → 3 → 2

注意：如果微任务队列一直有新任务加入（递归），会导致事件队列"饿死"，UI 将无法响应。所以避免在微任务中递归调度微任务。`
  },
  {
    id: 13,
    category: "性能优化",
    difficulty: "中级",
    question: "什么是 Widget 的重建范围最小化？如何避免不必要的 rebuild？",
    answer: `Widget rebuild 最小化的核心思想是：只重建真正需要更新的 Widget 子树。

方法一：拆分 Widget
将大型 build 方法拆分为多个独立的小 Widget 类（而不是私有方法）。这样 setState 只影响持有 State 的那个 Widget 子树。

方法二：使用 const
const MyWidget() 创建的 Widget 被标记为不可变，Flutter 在 diff 时直接跳过，不会重建。这是最简单也最有效的优化。

方法三：Builder/Consumer 模式
使用 ValueListenableBuilder、StreamBuilder、Consumer（Provider）等，将监听范围限制在需要更新的 Widget。

方法四：使用 RepaintBoundary
将频繁重绘的区域（如动画）用 RepaintBoundary 包裹，避免触发父级或兄弟节点的重绘。

方法五：合理使用 Key
用 ValueKey 帮助 Flutter 正确复用 Element 和 State，减少销毁重建。

反模式：
• 在 build 中创建闭包或对象（每次 rebuild 都生成新实例）
• 将所有 State 放在顶层 Widget 导致整棵树重建
• 使用 MediaQuery.of(context) 监听所有变化（应使用 MediaQuery.sizeOf 等精确 API）`
  },
  {
    id: 14,
    category: "平台交互",
    difficulty: "中级",
    question: "Flutter 中如何实现与原生 View 的混合渲染？PlatformView 的性能问题如何解决？",
    answer: `Flutter 提供了两种嵌入原生 View 的方式：

Virtual Display（旧方案，Android）：
• 将原生 View 渲染到虚拟显示器的纹理上，再由 Flutter 合成
• 问题：触摸事件坐标转换不精确、性能开销大、文本输入异常

Hybrid Composition（推荐，Android）：
• 原生 View 直接参与 Android 的合成流程
• 通过 PlatformViewLink + PlatformViewSurface 实现
• 性能更好，触摸事件正确，但会禁用线程化渲染

iOS 的 UiKitView：
• 使用合成策略将 UIView 嵌入 Flutter 的 Layer 树
• 性能相对较好，但仍有额外开销

性能优化策略：
• 尽量减少 PlatformView 的数量和面积
• 用 AndroidView.clipBehavior 控制裁剪行为
• 如果只是显示内容（如地图截图），考虑用 Texture Widget 代替
• 对于 WebView，考虑用 webview_flutter 4.x 的混合合成模式
• 能用 Flutter 重新实现的组件就不用 PlatformView`
  },
  {
    id: 15,
    category: "基础概念",
    difficulty: "初级",
    question: "Flutter 中 hot reload 和 hot restart 的区别是什么？",
    answer: `Hot Reload：
• 将修改的源代码注入正在运行的 Dart VM
• 保留应用的当前状态（State 对象、全局变量、路由栈等）
• 只重建 Widget 树，不重新执行 main() 和 initState()
• 速度极快，通常在 1 秒内完成
• 不生效的场景：修改了 main()、initState()、全局变量的初始化、枚举类型、泛型类型参数

Hot Restart：
• 完全重启应用，重新执行 main() 函数
• 所有状态被清空、重新初始化
• 比 Hot Reload 慢，但比完全编译快很多
• 适用于 Hot Reload 无法生效的代码改动

底层原理：
Hot Reload 利用了 Dart VM 的动态代码加载能力。它将改动后的增量内核文件（Kernel file）注入 VM，然后触发 Widget 树重建。由于 Flutter 的声明式 UI 特性，只要 State 不变，重建后的 UI 就能正确反映代码修改。

注意：Hot Reload 仅在 debug 模式下可用，release 模式使用 AOT 编译，不支持动态加载。`
  },
  {
    id: 16,
    category: "导航路由",
    difficulty: "高级",
    question: "如何设计一个支持模块化的 Flutter 大型应用架构？",
    answer: `推荐的分层架构（Clean Architecture 变体）：

表现层（Presentation）：
• Widget + ViewModel/Cubit/Bloc
• 只负责 UI 渲染和用户交互
• 通过依赖注入获取 UseCase

领域层（Domain）：
• Entity（纯数据模型，无依赖）
• UseCase（业务逻辑，如 LoginUseCase）
• Repository 接口（抽象层，不依赖具体实现）

数据层（Data）：
• Repository 实现（实现 Domain 层的接口）
• DataSource：远程（API）和本地（数据库、缓存）
• DTO 和 Model 转换

模块化策略：
• 使用 Dart Package 将功能拆分为独立模块
• 每个模块是一个独立的 package，有自己的 pubspec.yaml
• 通过 path 依赖或 Git 依赖管理
• 共享模块（如 core、design_system）抽离为基础包

依赖注入：
• get_it + injectable 实现编译时安全的 DI
• 每个模块注册自己的依赖
• App 层聚合所有模块的注册

路由：
• 每个模块定义自己的路由表
• App 层用 go_router 合并所有路由
• 模块间通过路由 path 跳转，不直接依赖

构建与 CI：
• 使用 melos 管理 mono-repo 中的多 package
• 每个模块独立测试和构建`
  }
];

const categories = [...new Set(questions.map(q => q.category))];
const difficultyColors = {
  "初级": { bg: "#E8F5E9", text: "#2E7D32", border: "#A5D6A7" },
  "中级": { bg: "#FFF3E0", text: "#E65100", border: "#FFCC80" },
  "高级": { bg: "#FCE4EC", text: "#C62828", border: "#F48FB1" }
};

export default function FlutterInterviewQuestions() {
  const [expandedId, setExpandedId] = useState(null);
  const [activeCategory, setActiveCategory] = useState("全部");
  const [activeDifficulty, setActiveDifficulty] = useState("全部");

  const filtered = questions.filter(q => {
    if (activeCategory !== "全部" && q.category !== activeCategory) return false;
    if (activeDifficulty !== "全部" && q.difficulty !== activeDifficulty) return false;
    return true;
  });

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", fontFamily: "'Noto Sans SC', 'SF Pro Text', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@300;400;500;700&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0D47A1 0%, #1565C0 40%, #42A5F5 100%)",
        borderRadius: 16,
        padding: "28px 28px 22px",
        marginBottom: 20,
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{ position: "absolute", top: -20, right: -10, width: 120, height: 120, borderRadius: "50%", background: "rgba(255,255,255,0.06)" }} />
        <div style={{ position: "absolute", bottom: -30, right: 50, width: 80, height: 80, borderRadius: "50%", background: "rgba(255,255,255,0.04)" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 8 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: "rgba(255,255,255,0.15)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 22
          }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
              <path d="M14.314 0L2.3 12 6 15.7 21.684 0h-7.37zm0 16.597L10.6 12.9 6.3 17.2l8.014 6.8 7.37-6.3-7.37-1.103z" />
            </svg>
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "white", letterSpacing: -0.5 }}>
              Flutter 面试题集
            </h1>
            <p style={{ margin: "3px 0 0", fontSize: 13, color: "rgba(255,255,255,0.7)", fontWeight: 300 }}>
              {questions.length} 道精选题目 · 覆盖初中高三个级别
            </p>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: 12, marginTop: 14 }}>
          {["初级", "中级", "高级"].map(d => {
            const count = questions.filter(q => q.difficulty === d).length;
            return (
              <div key={d} style={{
                padding: "6px 14px", borderRadius: 20,
                background: "rgba(255,255,255,0.12)",
                fontSize: 12, color: "rgba(255,255,255,0.9)", fontWeight: 500
              }}>
                {d} {count} 题
              </div>
            );
          })}
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 8 }}>
        {["全部", ...categories].map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: "6px 16px", borderRadius: 20, border: "none", cursor: "pointer",
              fontSize: 13, fontWeight: activeCategory === cat ? 600 : 400,
              background: activeCategory === cat ? "#1565C0" : "var(--color-background-secondary, #F5F5F5)",
              color: activeCategory === cat ? "white" : "var(--color-text-secondary, #666)",
              transition: "all 0.2s"
            }}
          >{cat}</button>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {["全部", "初级", "中级", "高级"].map(d => (
          <button
            key={d}
            onClick={() => setActiveDifficulty(d)}
            style={{
              padding: "5px 14px", borderRadius: 20, cursor: "pointer",
              fontSize: 12, fontWeight: activeDifficulty === d ? 600 : 400,
              border: `1px solid ${activeDifficulty === d ? (difficultyColors[d]?.border || "#1565C0") : "var(--color-border-tertiary, #E0E0E0)"}`,
              background: activeDifficulty === d ? (difficultyColors[d]?.bg || "#E3F2FD") : "transparent",
              color: activeDifficulty === d ? (difficultyColors[d]?.text || "#1565C0") : "var(--color-text-secondary, #888)",
              transition: "all 0.2s"
            }}
          >{d}</button>
        ))}
      </div>

      {/* Questions */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {filtered.map((q, idx) => {
          const isOpen = expandedId === q.id;
          const dc = difficultyColors[q.difficulty];
          return (
            <div key={q.id} style={{
              background: "var(--color-background-primary, white)",
              border: `0.5px solid ${isOpen ? "#90CAF9" : "var(--color-border-tertiary, #E8E8E8)"}`,
              borderRadius: 12, overflow: "hidden",
              transition: "border-color 0.2s, box-shadow 0.2s",
              boxShadow: isOpen ? "0 2px 12px rgba(21,101,192,0.08)" : "none"
            }}>
              <button
                onClick={() => setExpandedId(isOpen ? null : q.id)}
                style={{
                  width: "100%", textAlign: "left", border: "none", cursor: "pointer",
                  padding: "16px 18px", background: "transparent",
                  display: "flex", alignItems: "flex-start", gap: 14
                }}
              >
                <div style={{
                  minWidth: 28, height: 28, borderRadius: 8,
                  background: isOpen ? "#1565C0" : "var(--color-background-secondary, #F0F0F0)",
                  color: isOpen ? "white" : "var(--color-text-secondary, #999)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 13, fontWeight: 600, transition: "all 0.2s",
                  flexShrink: 0
                }}>
                  {idx + 1}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", gap: 6, marginBottom: 6, flexWrap: "wrap" }}>
                    <span style={{
                      fontSize: 11, fontWeight: 500, padding: "2px 8px", borderRadius: 6,
                      background: dc.bg, color: dc.text
                    }}>{q.difficulty}</span>
                    <span style={{
                      fontSize: 11, fontWeight: 500, padding: "2px 8px", borderRadius: 6,
                      background: "var(--color-background-secondary, #F5F5F5)",
                      color: "var(--color-text-secondary, #777)"
                    }}>{q.category}</span>
                  </div>
                  <p style={{
                    margin: 0, fontSize: 15, fontWeight: 500, lineHeight: 1.5,
                    color: "var(--color-text-primary, #222)"
                  }}>{q.question}</p>
                </div>
                <div style={{
                  minWidth: 24, height: 24, display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "transform 0.3s", transform: isOpen ? "rotate(180deg)" : "rotate(0)",
                  flexShrink: 0, marginTop: 2
                }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-tertiary, #BBB)" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </div>
              </button>

              {isOpen && (
                <div style={{
                  padding: "0 18px 18px",
                  marginLeft: 42,
                  borderTop: "0.5px solid var(--color-border-tertiary, #EEE)",
                  paddingTop: 16
                }}>
                  <div style={{
                    fontSize: 11, fontWeight: 500, color: "#1565C0",
                    textTransform: "uppercase", letterSpacing: 1,
                    marginBottom: 10
                  }}>
                    参考答案
                  </div>
                  <div style={{
                    fontSize: 14, lineHeight: 1.85,
                    color: "var(--color-text-primary, #333)",
                    whiteSpace: "pre-wrap", fontWeight: 400
                  }}>
                    {q.answer}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: "center", padding: "40px 20px", color: "var(--color-text-tertiary, #BBB)" }}>
          <p style={{ fontSize: 32, margin: "0 0 8px" }}>&#x1F50D;</p>
          <p style={{ fontSize: 14 }}>没有匹配的题目</p>
        </div>
      )}

      <p style={{ textAlign: "center", fontSize: 12, color: "var(--color-text-tertiary, #BBB)", marginTop: 24, paddingBottom: 8 }}>
        共 {filtered.length} / {questions.length} 题 · 点击题目展开答案
      </p>
    </div>
  );
}
