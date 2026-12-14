---
title: 抽象工厂模式
section: 创建型模式
order: 8
description: 围绕产品族组织工厂，解决“成套创建”与横向扩展的取舍。
published: false
---

## 抽象工厂模式简介

### 模式动机

<img src="../../imgs/design-patterns/%E6%8A%BD%E8%B1%A1%E5%B7%A5%E5%8E%82%E6%A8%A1%E5%BC%8F/fig-1-motivation.png" alt="产品族与产品等级结构的二维关系" style="zoom:67%;" />

工厂方法解决了"加产品要改工厂类"的问题，但它解决不了另一个问题：**配套**。

假设系统里既有电视又有空调，海尔工厂生产海尔电视和海尔空调，TCL 工厂生产 TCL 电视和 TCL 空调。如果按工厂方法来做，你会得到四个工厂：`HaierTvFactory`、`HaierAcFactory`、`TclTvFactory`、`TclAcFactory`。客户端要装一整套家电，就得**选两次工厂**：

```java
Television tv = new HaierTvFactory().produce();
AirConditioner ac = new TclAcFactory().produce();   // 手一抖，牌子不一样了
```

代码编译通过、跑起来也不报错——直到用户发现电视遥控器控制不了空调。这就是**两个产品等级结构之间"必须配套"的约束没有被设计表达出来**。

图里的 2×2 表格是理解这个模式的关键：**列是产品族**（同一品牌的一组产品，海尔电视 + 海尔空调），**行是产品等级结构**（同一品类的继承体系，海尔电视 + TCL 电视）。工厂方法一次只能覆盖**一个格子**，客户端要凑齐一整套，得自己保证这些格子落在同一列上；抽象工厂则**一次交付一整列**，配套关系由工厂本身保证，客户端连"选第二个"的机会都没有。

所以动机可以收成一句话：**变化的单位不是"一个产品"，而是"一整套产品"**。当"换一套"成为需求（换主题、换数据库、换协议栈），就该把"一列"当成一个整体来抽象。

### 模式定义

**抽象工厂模式（Abstract Factory Pattern）**：提供一个创建**一系列相关或相互依赖对象**的接口，而**无须指定它们具体的类**。抽象工厂模式又称为 **Kit 模式**，属于**对象创建型模式**。

> **Abstract Factory Pattern**：Provide an interface for creating **families of related or dependent objects** without specifying their concrete classes.

分类坐标要注意它是**对象**创建型，不是类创建型：具体工厂以**对象**的身份被创建、被传递、被替换——客户端持有的那个 `EFactory` 变量，运行期可以指向海尔的工厂，也可以指向 TCL 的工厂。这一点让它在运行期具备了工厂方法所没有的"整体切换"能力。

别名 **Kit**（工具箱）点出了它的实质：一个具体工厂就像一盒配套的工具，拿了海尔的盒子，里面全是海尔件。

### 模式结构

```mermaid
classDiagram
    direction TB
    class AbstractFactory {
        <<interface>>
        +createProductA() AbstractProductA
        +createProductB() AbstractProductB
    }
    class ConcreteFactory1 {
        +createProductA() AbstractProductA
        +createProductB() AbstractProductB
    }
    class ConcreteFactory2 {
        +createProductA() AbstractProductA
        +createProductB() AbstractProductB
    }
    class AbstractProductA {
        <<interface>>
        +operationA() void
    }
    class AbstractProductB {
        <<interface>>
        +operationB() void
    }
    class ProductA1 {
        +operationA() void
    }
    class ProductA2 {
        +operationA() void
    }
    class ProductB1 {
        +operationB() void
    }
    class ProductB2 {
        +operationB() void
    }

    AbstractFactory <|.. ConcreteFactory1
    AbstractFactory <|.. ConcreteFactory2
    AbstractProductA <|.. ProductA1
    AbstractProductA <|.. ProductA2
    AbstractProductB <|.. ProductB1
    AbstractProductB <|.. ProductB2

    ConcreteFactory1 ..> ProductA1 : «create»
    ConcreteFactory1 ..> ProductB1 : «create»
    ConcreteFactory2 ..> ProductA2 : «create»
    ConcreteFactory2 ..> ProductB2 : «create»
```

**抽象工厂模式包含如下角色：**

- **AbstractFactory（抽象工厂）**：声明**一组**创建抽象产品的操作接口，每个方法对应一个产品等级结构。
- **ConcreteFactory（具体工厂）**：实现这组方法，**产出的所有产品属于同一个产品族**。这是"配套"的唯一保证者。
- **AbstractProduct（抽象产品）**：为每个产品等级结构定义接口。
- **ConcreteProduct（具体产品）**：具体工厂里的选择结果，属于某个族、某个等级结构的交叉点。
- **Client（客户端）**：只使用 `AbstractFactory` 和 `AbstractProduct`，通过换具体工厂来换整族产品。

图上能数出结构的不对称：**两个具体工厂各挂两条创建虚线，指向不同的产品接口**——`ConcreteFactory1` 造 A1、B1，`ConcreteFactory2` 造 A2、B2。这种"每个工厂都覆盖全部产品接口"的形态，就是"族"在类图上的样子；而 `AbstractProductA`、`AbstractProductB` 各自被两个产品实现，是"等级结构"在类图上的样子。

一次调用的流转很短：

```mermaid
sequenceDiagram
    autonumber
    participant C as Client
    participant F as HaierFactory
    participant TV as HaierTelevision
    participant AC as HaierAirConditioner

    C->>F: new HaierFactory()（只选这一次）
    activate F
    C->>F: produceTelevision()
    F->>TV: new HaierTelevision()
    TV-->>F: 实例
    F-->>C: Television 接口
    C->>F: produceAirConditioner()
    F->>AC: new HaierAirConditioner()
    AC-->>F: 实例
    F-->>C: AirConditioner 接口
    deactivate F
    Note over C,F: 两次调用打到同一个工厂，配套关系不需要客户端再确认
```

图里客户端只持有**一个**工厂引用，两次 `produce` 都打在它身上——**"配套"不是靠客户端记得选同一个牌子，而是靠这里只有一次选择**。这是抽象工厂和"两个工厂方法拼起来"最本质的区别。

### 模式代码实现

**AbstractFactory（抽象工厂）**：

```java
public interface AbstractFactory {
    AbstractProductA createProductA();   // 对应等级结构 A
    AbstractProductB createProductB();   // 对应等级结构 B
}
```

**AbstractProduct（抽象产品）**：

```java
public interface AbstractProductA {
    String operationA();
}

public interface AbstractProductB {
    String operationB();
}
```

**ConcreteProduct（具体产品）**——每个族一套，输出里带族名，方便验证配套：

```java
public class ConcreteProductA1 implements AbstractProductA {
    public String operationA() { return "A1（族 1 的 A 件）"; }
}

public class ConcreteProductA2 implements AbstractProductA {
    public String operationA() { return "A2（族 2 的 A 件）"; }
}

public class ConcreteProductB1 implements AbstractProductB {
    public String operationB() { return "B1（族 1 的 B 件）"; }
}

public class ConcreteProductB2 implements AbstractProductB {
    public String operationB() { return "B2（族 2 的 B 件）"; }
}
```

**ConcreteFactory（具体工厂）**——每个工厂内部只 `new` 自己族的产品：

```java
public class ConcreteFactory1 implements AbstractFactory {
    public AbstractProductA createProductA() { return new ConcreteProductA1(); }
    public AbstractProductB createProductB() { return new ConcreteProductB1(); }
}

public class ConcreteFactory2 implements AbstractFactory {
    public AbstractProductA createProductA() { return new ConcreteProductA2(); }
    public AbstractProductB createProductB() { return new ConcreteProductB2(); }
}
```

**Client**：

```java
public class Client {
    public static void main(String[] args) {
        AbstractFactory factory = new ConcreteFactory2();   // 换族只改这一行
        AbstractProductA a = factory.createProductA();
        AbstractProductB b = factory.createProductB();
        System.out.println(a.operationA());
        System.out.println(b.operationB());
    }
}
```

输出：

```text
A2（族 2 的 A 件）
B2（族 2 的 B 件）
```

把第一行改成 `new ConcreteFactory1()`，输出变成 `A1` + `B1`——**两件产品一起换，不可能出现 A1 配 B2**。这就是"族"的可验证价值：不需要读实现，只要看输出前缀是否一致。

## 模式分析

### AbstractFactory 实现成接口

在 Java 里 `AbstractFactory` 通常实现成**接口**，不要被名字里的 "Abstract" 误导成抽象类。只有当产品族需要一组公共功能（比如统一的初始化、统一的资源释放）时，才考虑做成抽象类。这条经验对具体工厂同样适用：具体工厂里应该只有 `new`，不该有业务逻辑。

### 切换产品族

由于抽象工厂定义的一组对象是相关、相互依赖的，它们构成一个产品族；**切换产品族时只需换一个具体工厂的实例**，整个系统使用的产品就整体切换了。这也是它被归为"对象创建型"的实际意义：工厂是对象，可以在运行期被替换。

工程上通常配合配置或环境判断：

```java
AbstractFactory factory = "haier".equals(brand) ? new HaierFactory() : new TCLFactory();
```

注意这行 `if` 并没有消失，它只是从"每个产品一次"降级成"整族一次"。

### 模式本质

抽象工厂模式的本质：**选择产品族的实现**。

工厂方法选择的是单个产品的实现——一个类里可以有多个工厂方法，但这些方法之间**一般没有联系**，看起来像有联系也是巧合。抽象工厂着重的是**为一个族选择实现**，定义在抽象工厂里的方法之间**必须有联系**：它们都是同一套产品的组成部分，或者相互依赖。如果抽象工厂里只剩一个方法、只造一种产品，那它就退化成工厂方法了。

### 对开闭原则的倾斜

抽象工厂是"半个开闭原则"的典型样本：

- **增加产品族**（加一个美的品牌）：只加 `MideaFactory` 和一整套产品，已有代码零修改，**完全符合开闭原则**；
- **增加产品等级结构**（家电里再加一个洗衣机）：必须修改 `AbstractFactory` 接口，**所有具体工厂都得跟着实现新方法**，完全违反开闭原则。

这种"支持一个方向、不支持另一个方向"的性质，就叫**开闭原则的倾斜性**。它不是设计失误，而是这个模式的固有形状——接口一旦定义，能容纳的产品维度就被固定了。所以用它之前必须先判断：**未来会新增的是"族"还是"品类"**。搞反了，每加一个品类都要动所有工厂。

## 模式优缺点

### 模式优点

- **保证族内配套**：同一工厂产出的产品必定同族，客户端不可能拿到"海尔电视 + TCL 空调"。**这条约束被写进了结构，而不是写在文档或 code review 里**，这是它最不可替代的价值。
- **换族成本极低**：换主题、换数据库、换协议栈，只改一处工厂实例化，客户端代码不动。**代价是"换族"必须在编译期或配置里决定一次**，不能针对单个产品换。
- **隔离具体类的生成**：客户端只认识 `AbstractFactory` 和 `AbstractProduct`，具体类名一个都不出现；产品类的增删、改名、换包，对客户端零影响。
- **加族符合开闭原则**：新增品牌只加类，已有代码零修改（注意是"加族"，不是"加品类"，见上文倾斜性）。

### 模式缺点

- **加品类极其痛苦**：新增一个产品等级结构，要改抽象工厂接口 + **每一个**具体工厂，涉及面覆盖全部族。**这不是几行代码的改动，而是一次接口契约变更**，所有实现方（包括第三方扩展）都会被打破。缓解办法：把"会增长的维度"设计成工厂方法的参数或独立接口，或者把抽象工厂按产品线拆小。
- **类数量爆炸**：族数 × 品类数。海尔 + TCL 两个品牌、电视 + 空调 + 洗衣机三个品类，就是 1 个抽象工厂 + 2 个具体工厂 + 3 个抽象产品 + 6 个具体产品 = 12 个类型。**维度一多，类图就没人看得懂**。缓解办法：用枚举/配置 + 反射减少具体工厂数量，或改用 DI 容器按环境装配。
- **理解与实现门槛高**：抽象工厂、抽象产品、具体工厂、具体产品四层概念叠加，加上"族 vs 等级结构"的二维思维，新人第一次读代码通常要画图才理得清。缓解办法：类图进文档，别只留代码。
- **对"运行时动态增删产品"无能为力**：接口是编译期固定的，产品维度无法在运行期扩展（不像原型、建造者那样能拼装任意组合）。缓解办法：必要时用"产品注册表 + 通用产品接口"，牺牲类型安全换灵活性。

## 模式适用环境

**在以下情况下可以使用抽象工厂模式：**

- **系统不依赖产品实例如何被创建、组合和表达**：只希望知道产品接口，不关心实现——这对所有工厂模式都适用，但抽象工厂把它做到了最彻底。
- **系统中有多于一个产品族，且每次只使用其中某一族**：换句话说，需要"整体切换产品族"的能力（换皮肤、换数据库、换运行环境）。
- **属于同一族的产品必须一起使用，且这一约束要在设计里体现**：电视和空调必须同品牌、驱动和连接必须同厂商——这个约束如果只写在注释里，迟早出事。
- **系统提供一个产品类库，所有产品以同样接口出现**，客户端不依赖具体实现。
- **框架需要按环境装配一整套实现**：同一套接口在不同平台（Windows/Linux、测试/生产）有不同实现族，用抽象工厂按环境一次装配。

### 什么时候不该用

- **只有一个产品等级结构**：那就是工厂方法，硬套抽象工厂等于凭空多一层"族"的概念，读者要问"族在哪儿"。
- **产品维度（品类）会频繁增加**：每加一个品类要改所有工厂，接口破坏性变更会拖垮迭代。此时更合适的是"通用产品接口 + 组合"或"插件/SPI"。
- **只需要偶尔换一个零件**：比如只换日志实现，其它配件不变——这是工厂方法，甚至是直接注入一个依赖。
- **产品族之间没有真正的配套约束**：如果"品牌"只是一个展示字段，产品之间并不需要互相认，那"族"是想象出来的，抽象工厂只会带来无谓的复杂度。

判据一句话：**要"成套换" → 抽象工厂；只换一个零件 → 工厂方法；只有一个产品等级 → 工厂方法或直接注入。**

## 模式实例——电器工厂

### 案例介绍

一个电器工厂生产多种电器：海尔工厂生产海尔电视、海尔空调，TCL 工厂生产 TCL 电视、TCL 空调。同品牌构成**产品族**，同品类构成**产品等级结构**。客户端要给用户装一套家电，只允许选一次品牌。

角色对应：`EFactory` 是抽象工厂，`HaierFactory`、`TCLFactory` 是具体工厂；`Television`、`AirConditioner` 是两个抽象产品（两个等级结构）；`HaierTelevision` 等四个类是具体产品。

### 案例解析

```mermaid
classDiagram
    direction TB
    class EFactory {
        <<interface>>
        +produceTelevision() Television
        +produceAirConditioner() AirConditioner
    }
    class HaierFactory {
        +produceTelevision() Television
        +produceAirConditioner() AirConditioner
    }
    class TCLFactory {
        +produceTelevision() Television
        +produceAirConditioner() AirConditioner
    }
    class Television {
        <<interface>>
        +play() void
    }
    class AirConditioner {
        <<interface>>
        +changeTemperature() void
    }
    class HaierTelevision {
        +play() void
    }
    class TCLTelevision {
        +play() void
    }
    class HaierAirConditioner {
        +changeTemperature() void
    }
    class TLCAirConditioner {
        +changeTemperature() void
    }

    EFactory <|.. HaierFactory
    EFactory <|.. TCLFactory
    Television <|.. HaierTelevision
    Television <|.. TCLTelevision
    AirConditioner <|.. HaierAirConditioner
    AirConditioner <|.. TLCAirConditioner

    HaierFactory ..> HaierTelevision : «create»
    HaierFactory ..> HaierAirConditioner : «create»
    TCLFactory ..> TCLTelevision : «create»
    TCLFactory ..> TLCAirConditioner : «create»
```

图上能指得出：`HaierFactory` 有**两条** `«create»` 虚线，分别指向 `HaierTelevision` 和 `HaierAirConditioner`——**同一个工厂横跨两个等级结构**，这就是"族"的形状。而 `TCLFactory` 的两条线指向另外两个类，两条虚线在中间交叉一次，那个交叉点就是"族"和"等级结构"两个维度的分界：**竖着看是族，横着看是品类**。

再看客户端那条线：它只连到 `EFactory` 和两个抽象产品接口，**四条 `new` 的落点全都落在具体工厂内部**。

**反过来想**：如果拆成两个工厂方法（电视工厂、空调工厂），客户端要写两次 `new XxxFactory()`；少写一次、写错一次，就得到跨族组合。而这个错误**编译器不会报、单元测试也未必覆盖**——它是抽象工厂能消除的一类真实事故。

### 案例代码

**Television / AirConditioner（抽象产品）**：

```java
public interface Television {
    void play();
}

public interface AirConditioner {
    void changeTemperature();
}
```

**EFactory（抽象工厂）**：

```java
public interface EFactory {
    Television produceTelevision();
    AirConditioner produceAirConditioner();
}
```

**HaierFactory / TCLFactory（具体工厂）**：

```java
public class HaierFactory implements EFactory {
    public Television produceTelevision() { return new HaierTelevision(); }
    public AirConditioner produceAirConditioner() { return new HaierAirConditioner(); }
}

public class TCLFactory implements EFactory {
    public Television produceTelevision() { return new TCLTelevision(); }
    public AirConditioner produceAirConditioner() { return new TCLAirConditioner(); }
}
```

**四个具体产品**：

```java
public class HaierTelevision implements Television {
    public void play() { System.out.println("海尔电视机播放中......"); }
}

public class TCLTelevision implements Television {
    public void play() { System.out.println("TCL电视机播放中......"); }
}

public class HaierAirConditioner implements AirConditioner {
    public void changeTemperature() { System.out.println("海尔空调温度改变中......"); }
}

public class TCLAirConditioner implements AirConditioner {
    public void changeTemperature() { System.out.println("TCL空调温度改变中......"); }
}
```

> 原教材代码里空调类名是 `HairAirConditioner`（少了一个 `e`）。这里统一改成 `HaierAirConditioner`，与 `HaierTelevision`、`HaierFactory` 保持一致——**类名拼错在重构工具里是隐患，顺手改掉**。

**Client**：

```java
public class Client {
    public static void main(String[] args) {
        EFactory factory = new HaierFactory();   // 整族的唯一决定点

        Television tv = factory.produceTelevision();
        AirConditioner ac = factory.produceAirConditioner();

        tv.play();
        ac.changeTemperature();

        // 换族：只改上面那一行 factory 的实例化
        factory = new TCLFactory();
        factory.produceTelevision().play();
        factory.produceAirConditioner().changeTemperature();
    }
}
```

输出：

```text
海尔电视机播放中......
海尔空调温度改变中......
TCL电视机播放中......
TCL空调温度改变中......
```

两次输出成对出现，**没有任何一次出现"海尔电视 + TCL 空调"**——配套不是靠自觉，是靠 `factory` 只有一个。

代码仓库：[AbstractFactory](https://github.com/weixiaodyanlei/DesignPatternsDemo/tree/main/src/main/java/com/dawn/abstractfactory)

### 再加一个品类（洗衣机），要改几处

这是最能体现"开闭倾斜"的检验。假设要加"洗衣机"这个**产品等级结构**：

1. 新增 `WashingMachine` 接口 + `HaierWashingMachine`、`TCLWashingMachine` 两个类；
2. **修改 `EFactory` 接口**，加 `produceWashingMachine()`；
3. **修改每一个具体工厂**（海尔、TCL，将来还有美的……）实现这个新方法。

第 2、3 步就是"加品类"的代价：**接口一改，所有实现方全部被打破**，包括你可能看不到的第三方扩展。反之，如果加的是"美的"这个**族**，只需要新增 `MideaFactory` 和它的四个产品类，上面三步一步都不用做。

所以用它之前先问：**未来三年，增长的是品牌数还是品类数？** 品牌会增长、品类稳定 → 抽象工厂很合适；品类会不断增长 → 抽象工厂会让你每次发版都改接口，不如换成"通用 `Product` 接口 + 能力查询"或插件式设计。

## 模式应用

### JDK 标准库

- **AWT `Toolkit`**：`Toolkit.getDefaultToolkit()` 按操作系统返回 Windows / Linux / macOS 的实现，`createButton()`、`createTextField()`、`createCheckbox()` 都是工厂方法——**同一个界面代码在不同系统上呈现与本系统一致的外观**，正是抽象工厂最经典的用途。
- **XML 解析族**：`DocumentBuilderFactory`、`SAXParserFactory`、`TransformerFactory`、`SchemaFactory` 都是一族工厂。`SAXParserFactory.newInstance()` 返回的工厂，其 `newSAXParser()` 与同族工厂配套（Xerces 一套、JDK 内置一套），**不会出现"解析器是 A 家的、工厂是 B 家的"**。
- **`java.nio.charset.Charset`**：`Charset.forName("UTF-8")` 返回的是 `UTF_8` 这个具体实现，配套的 `newEncoder()`、`newDecoder()` 都属于同一族实现。

### 主流框架

- **Spring 的 `@Profile` / 条件装配**：同一个接口在生产环境与测试环境有两套实现（真实支付 / Mock 支付），容器按 profile 决定注入哪一族。这是今天最常见的"抽象工厂替身"——**族的切换交给了容器，而不是手写 `XxxFactory`**。
- **JDBC 驱动族**：`Connection` → `Statement` → `ResultSet` 是一整套配套对象，MySQL 驱动与 PostgreSQL 驱动各自提供一族实现，`DriverManager` 负责选族。

### 业务系统

- **换肤/主题**：`LightThemeFactory`、`DarkThemeFactory`，各自产出按钮、输入框、滚动条样式；切换主题只换工厂，界面代码不动。
- **多数据库 DAO 族**：同一条业务逻辑要同时支持 MySQL 与 Oracle，`DaoFactory` 产出 `UserDao`、`OrderDao` 一整套，切换数据库只换工厂。
- **多协议客户端族**：同一个网关要支持 HTTP 与 gRPC，`ClientFactory` 产出 `Request`、`Response`、`Codec` 一整套配套对象。

### 今天还这么写吗

手写 `XxxFactory` + 一堆 `XxxImpl` 的写法在减少，**"族"这个概念却变得更常见了**——只是实现手段从"类继承"换成了"配置 + 容器"：

```java
// 今天的写法：族的切换在配置里
@Configuration
@Profile("prod")
class ProdConfig {
    @Bean EFactory eFactory() { return new HaierFactory(); }
}

@Configuration
@Profile("test")
class TestConfig {
    @Bean EFactory eFactory() { return new MockFactory(); }
}
```

区别在于：**容器让"换族"变成了一次装配，而"加品类"依然要改接口**——所以抽象工厂的那个倾斜性今天依然存在，只是被 DI 的便利掩盖了。理解这个模式的价值，在于看懂 `DocumentBuilderFactory` 这类既有 API 为什么长成"一族工厂"的样子，以及在做"多环境、多厂商、多主题"选型时，判断该用族还是该用组合。

## 模式扩展

### 工厂模式的退化链

三个工厂模式是同一个思想的三级台阶，可以互相退化：

```mermaid
flowchart LR
    A["抽象工厂<br>一个工厂造一族"] -->|"族内只剩一个产品"| B["工厂方法<br>一个工厂造一个产品"]
    B -->|"工厂等级压平<br>+ 静态方法 + 分支"| C["简单工厂<br>一个方法造所有产品"]
```

图里箭头是**单向的**：抽象工厂可以退化成工厂方法（把族缩成一个产品），工厂方法可以退化成简单工厂（把多态换成 `switch`）；反过来升不上去——简单工厂的分支无法自动长成类的等级。**判断自己在哪一级，看"新增一个产品要改的是类还是方法"就够了。**

### 与工厂方法的辨析

| 维度 | 抽象工厂 | 工厂方法 |
| --- | --- | --- |
| 意图 | 创建一族相关/依赖的产品 | 创建一种产品，把实例化延迟到子类 |
| 覆盖的产品等级结构 | 多个 | 一个 |
| 抽象工厂里的方法关系 | 必须相关（同族配套） | 相互独立（可各造各的） |
| 新增产品族 | 加类，符合开闭 | 不适用（没有"族"的概念） |
| 新增产品等级结构 | 改接口 + 所有工厂（违反开闭） | 加类，符合开闭 |
| 客户端约束 | 只能选一次工厂 | 可以分别选多个工厂 |
| 典型实例 | AWT `Toolkit`、`DocumentBuilderFactory` | `Collection#iterator()` |

判据口诀：**要"成套换" → 抽象工厂；只换"一个零件" → 工厂方法；一个方法里 `switch` → 简单工厂。**

### 与其他创建型模式的边界

- 与**建造者**：抽象工厂一次交付一组产品，**不关心组装顺序**；建造者分步构造**一个**复杂对象，顺序是语义的一部分。要"一套零件"用抽象工厂，要"装配过程可控的一个复杂对象"用建造者。
- 与**桥接**：两者都涉及两个维度，但抽象工厂的维度是"产品族 × 产品等级"，产出的是对象；桥接的维度是"抽象 × 实现"，处理的是行为委托。**抽象工厂常常作为桥接的实现端**被使用。

## 小结

**一句话**：抽象工厂 = 把"一列产品"打包进一个工厂，选一次工厂就换来一整套配套件；代价是这份"整套"的清单被写死在接口里，加品类要动所有工厂。

**三句判据**：

1. 换主题、换数据库、换厂商是"整套一起换" → 抽象工厂；
2. 只换其中一个零件 → 工厂方法；只有一个产品等级 → 工厂方法或直接注入；
3. 未来增长的是品类而非品牌 → 别用抽象工厂，接口会被反复打破。

**练习**：

- 给案例加一个"洗衣机"品类，数一数要改几个文件、几个类；再加一个"美的"族，再数一遍。两次数字的差距就是"开闭倾斜"的量化形式。
- 用"产品族配置 + 反射"重写 `Client` 里那一行 `new HaierFactory()`，让品牌从配置读取。想一想：这样改之后，`EFactory` 的接口还需要吗？如果还需要，它守住了什么？

## 参考资料

- 《研磨设计模式》
- 《设计模式：可复用面向对象软件的基础》（GoF）
