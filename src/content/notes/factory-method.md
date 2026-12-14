---
title: 工厂方法模式
section: 创建型模式
order: 7
description: 把创建权交给子类工厂，让新增产品不再修改既有工厂代码。
published: false
---

## 工厂方法模式简介

### 模式动机

<img src="../../imgs/design-patterns/%E5%B7%A5%E5%8E%82%E6%96%B9%E6%B3%95%E6%A8%A1%E5%BC%8F/fig-1-motivation.png" alt="改造前后对比：一个工厂装四个分支 vs 四个工厂各一行 new" style="zoom:67%;" />

上一章的简单工厂有个绕不过去的问题，这一章就从它开始。按钮工厂里写着 `switch (type)`，四种按钮四个分支；产品经理说再加一种椭圆按钮，你就得打开这个**已经发布出去的类**，在第 5 个分支上再写一行 `new`，然后把这个类的所有调用路径重新回归一遍。

图里左右两侧的差别不在类多少，而在**"加产品要动谁"**：左边只有一个类，四个分支挤在里面，第 5 个产品还要再改它；右边四个类各只有一行 `new`，加第五个产品是**新增第 5 个工厂类**，已有代码一行不动。

问题被抽象成一句话：**"造哪个产品"这个决策，和"怎么用产品"的代码，被锁在了同一个类里**。只要它们还在一起，产品一变就必然要改那个类。要解决它，得把决策挪到一个"可以被继承、被替换"的位置——**把工厂本身也抽象成父类，让每个子工厂只负责一种产品**。

于是"选择"从"方法里的分支"变成"类的多态"。这一挪，`switch` 就不见了。

### 模式定义

**工厂方法模式（Factory Method Pattern）**，也叫**工厂模式**、**虚拟构造器（Virtual Constructor）模式**、**多态工厂（Polymorphic Factory）模式**：定义一个用于创建对象的接口，但**让子类决定实例化哪一个类**，工厂方法使一个类的**实例化延迟到其子类**。

> **Factory Method Pattern**：Define an **interface** for creating an object, but let **subclasses decide which class to instantiate**. Factory Method lets a class **defer instantiation to subclasses**.

它属于**类创建型模式**。注意"类"这个限定：整个模式靠的是编译期的继承关系——你 `new` 哪个具体工厂，编译时就写死了；运行期没有一个"工厂对象"被传来传去。所以它换不了实现，只能"选一次"。（要运行时换，得看策略模式或依赖注入。）

它有三个别名，原因各不相同：叫"虚拟构造器"，是因为父类的 `factoryMethod()` 看上去像构造器、实际把 `new` 交给了子类；叫"多态工厂"，是因为所有具体工厂共享同一个抽象父类，调用 `factoryMethod()` 时发生动态绑定。

### 模式结构

```mermaid
classDiagram
    direction TB
    class Factory {
        <<abstract>>
        +factoryMethod() Product
        #someOperation() void
    }
    class Product {
        <<interface>>
        +operation() void
    }
    class ConcreteFactory {
        +factoryMethod() Product
    }
    class ConcreteProduct {
        +operation() void
    }

    Factory <|-- ConcreteFactory
    Product <|.. ConcreteProduct
    Factory ..> Product : «create»
    ConcreteFactory ..> ConcreteProduct : «create»
```

**工厂方法模式包含如下角色：**

- **Product（抽象产品）**：定义工厂方法所创建的对象的接口，是客户端真正使用的类型；具体处理由 `ConcreteProduct` 决定。
- **ConcreteProduct（具体产品）**：实现 `Product` 接口，由对应的具体工厂负责创建。
- **Factory（抽象工厂）**：声明工厂方法，通常返回 `Product` 类型。它**不知道**自己会拿到哪一个具体产品，只知道自己需要一个 `Product`。
- **ConcreteFactory（具体工厂）**：覆盖实现工厂方法，返回某个具体的 `Product` 实例。**"造哪个"这个决策只存在于这里。**

图上能数出四条线，各有分工：两条虚线（`«create»`）从工厂指向产品，说明"工厂依赖产品、负责造它"；一条实线空心三角从 `ConcreteFactory` 指向 `Factory`（泛化），这是**唯一一条把"决策"挂到"骨架"上的线**；一条虚线空心三角从 `ConcreteProduct` 指向 `Product`（实现），说明产品之间的共同点只有接口。

**关键在图里找不到的那条线**：没有一条线从 `Factory` 指向 `ConcreteFactory`。父类从不认识子类——它只管调用自己声明的 `factoryMethod()`，运行期由动态绑定落到某个子类身上。这就是"延迟到子类"的全部机制。

一次调用的流转是这样的：客户端持有一个 `Factory`（实际是某个 `ConcreteFactory`），调用父类的 `someOperation()`；`someOperation()` 内部调用 `factoryMethod()`，动态绑定到子类，子类 `new` 出自己的产品并返回；父类拿到 `Product`，继续用它完成公共逻辑。**父类掌握流程，子类只回答"造哪个"。**

### 模式代码实现

同样地，骨架用通用角色名（`ConcreteFactory` / `ConcreteProduct`），动机图里的"圆形按钮工厂"只是同一结构的业务版本；到第 5 节实例再换成电视品牌。

**Product（抽象产品）**：

```java
public interface Product {
    String operation();          // 客户端使用的唯一方法
}
```

**ConcreteProduct（具体产品）**：

```java
public class ConcreteProduct implements Product {
    public String operation() {
        return "ConcreteProduct 在工作";
    }
}
```

**Factory（抽象工厂）**——父类里既有"必须由子类填"的空方法，也有"用产品干活"的公共逻辑：

```java
public abstract class Factory {
    // 工厂方法：只声明，不实现。造哪个产品由子类决定
    protected abstract Product factoryMethod();

    // 公共逻辑：不管子类造出什么，这段代码都照常工作
    public void someOperation() {
        Product product = factoryMethod();   // 依赖抽象，不依赖具体类
        System.out.println("拿到产品：" + product.operation());
    }
}
```

**ConcreteFactory（具体工厂）**：

```java
public class ConcreteFactory extends Factory {
    @Override
    protected Product factoryMethod() {
        return new ConcreteProduct();        // 整个模式里唯一的 new
    }
}
```

**Client**：

```java
public class Client {
    public static void main(String[] args) {
        Factory factory = new ConcreteFactory();  // 编译期选子类
        factory.someOperation();
    }
}
```

输出：

```text
拿到产品：ConcreteProduct 在工作
```

两个细节值得单独说：`factoryMethod()` 声明成 `protected`，是因为**它不该给外部用**——外部应该用 `someOperation()` 这类"业务方法"，产品由工厂自己在内部造、自己用（下一小节展开）。而 `someOperation()` 里从头到尾没有出现 `ConcreteProduct`，所以这段逻辑对所有子类都通用。

## 模式分析

### 工厂方法模式的功能

**让父类在不知道具体实现的情况下，完成自己的功能调用，而把实现延迟到子类。**

这是它和简单工厂的分水岭：简单工厂把"选择"写在一个方法里，工厂方法把"选择"写在一个类里。前者靠分支，后者靠多态。因此**工厂方法允许系统在不修改工厂角色的情况下引进新产品**——因为新产品对应的是新子类，老代码根本不知道它存在。

### 实现成抽象类还是具体类

父类通常是抽象类，里面放抽象的 `factoryMethod()`。但也可以做成**具体类，给一个默认实现**——这种情况通常是为了"没有子类也能跑"：

```java
public class DefaultFactory extends Factory {
    @Override
    protected Product factoryMethod() {
        return new DefaultProduct();   // 默认产品，子类可按需覆盖
    }
}
```

这就把工厂方法变成了一个**钩子（hook）**：父类给个能用的默认值，子类想换再覆盖。判断标准很简单：**如果"不选"也是一种合法状态，就给默认实现；如果父类根本无法独立工作，就声明为 `abstract`。**

### 谁来使用工厂方法创建的对象

这一点经常被写错。工厂方法模式的本意，是**由 Factory 自己的其他方法来使用这个产品**，而不是把产品直接交给外部。所以 `factoryMethod()` 一般声明为 `protected`，不对外。

两种用法差别很大，先看第一种：**客户端使用 Factory 对象**。

```java
public abstract class Factory {
    protected abstract Product factoryMethod();   // 不对外

    public void someOperation() {                 // 对外
        Product p = factoryMethod();
        // 用 p 完成业务
    }
}
```

```mermaid
sequenceDiagram
    autonumber
    participant C as Client
    participant F as ConcreteFactory
    participant P as ConcreteProduct

    C->>F: someOperation()
    activate F
    Note over F: 父类写的流程，子类只提供 factoryMethod()
    F->>F: factoryMethod()
    F->>P: new ConcreteProduct()
    P-->>F: 产品实例
    F->>P: operation()
    P-->>F: 结果
    F-->>C: 业务完成
    deactivate F
```

图里 `Client` 与 `ConcreteProduct` 之间**一条线都没有**：客户端只知道 `someOperation()`，产品从生到用全在工厂内部完成。这是最纯粹的形态——**产品是工厂的私有实现细节**。

第二种：**客户端使用由 Factory 创建出来的对象**。此时工厂方法造的是"零件"，最终对象由工厂组装：

```java
public abstract class Factory {
    protected abstract Product1 factoryMethod1();   // 零件 1
    protected abstract Product2 factoryMethod2();   // 零件 2

    public Product createProduct() {                // 组装成客户端要的东西
        Product p = new ConcreteProduct();
        p.setProduct1(factoryMethod1());
        p.setProduct2(factoryMethod2());
        return p;
    }
}
```

```mermaid
sequenceDiagram
    autonumber
    participant C as Client
    participant F as ConcreteFactory
    participant P1 as Product1
    participant P2 as Product2

    C->>F: createProduct()
    activate F
    F->>P1: factoryMethod1()
    P1-->>F: 零件 1
    F->>P2: factoryMethod2()
    P2-->>F: 零件 2
    F->>F: new ConcreteProduct() 并装配
    F-->>C: 组装好的产品
    deactivate F
```

两次调用、两个零件，**顺序由父类的 `createProduct()` 固定，零件由子类决定**——这已经带上了模板方法的味道，后文"模式扩展"会讲两者的组合。

### 工厂方法模式本质

**工厂方法模式的本质：延迟到子类来选择实现。**

工厂方法本身并不实现产品，具体产品早就写好了，工厂方法只负责"选"。这和简单工厂一样，区别在于**选择发生在哪里**：

- 简单工厂在工厂类里面用 `if/switch` 直接选；
- 工厂方法把这个选择延迟到子类，工厂类里使用产品的地方**依赖抽象而不是具体实现**，于是系统更灵活、更好扩展。

### 对设计原则的体现

**工厂方法很好地体现了依赖倒置原则。**

依赖倒置说的是"要依赖抽象，不要依赖具体类"：高层组件不依赖低层组件，两者都依赖抽象。这里 `Factory` 是高层组件，具体产品是低层组件，`Product` 接口就是那个抽象。

`Factory` 不关心具体实现方式，只面向接口编程；具体产品只管实现接口要求的功能。**倒置的是接口的"所有权"**：`Product` 里定义的方法，是高层组件（Factory）提出的要求，但实现它的却是低层组件。接口的所有权从"实现方"倒置到了"使用方"——这就是"倒置"两个字的由来。

顺带它也符合开闭原则：加新产品 = 加两个类，工厂角色、客户端、其他具体工厂全都不动。

## 模式优缺点

### 模式优点

- **新增产品只加类、不改类**：加一个产品 = 一个具体产品类 + 一个具体工厂类，**已有代码零修改**，完全符合开闭原则。这是它相对简单工厂唯一但决定性的优势。
- **客户端只认识抽象**：客户端只依赖 `Factory` 和 `Product` 两个抽象类型，既不关心产品类名，也不关心创建细节。产品类改名、换实现、换依赖，客户端不受影响。
- **创建逻辑分散到各自的类里**：每个具体工厂只 `new` 自己那一个产品，方法体通常只有一行，**不存在"所有产品挤在一个 switch 里"的冲突热点**；多人协作时各改各的类。
- **给框架留了扩展点**：父类定流程、子类定产品，正是框架"我调你、你不调我"的基础。JDK 的 `Collection#iterator()`、Spring 的 `@Bean` 方法都是这个结构。

### 模式缺点

- **类数量成对增长**：每加一个产品要加两个类（产品 + 工厂），系统中类的个数线性上升，编译和加载开销、理解成本同步增加。产品只有一两个时，这笔账是亏的——**阅读者要翻 5 个类才能看到那一行 `new`**。
- **抽象层提高了理解门槛**：客户端代码全部面向抽象，读代码时必须先建立"抽象工厂 + 抽象产品"的模型才能看懂调用链；某些实现还要配合反射、配置文件、DOM 解析，实现难度比"直接 new"高不少。
- **换实现只能在编译期**：`new ConcreteFactory()` 一写，运行期就换不了。要按环境、按租户、按开关切换，得再套一层工厂/容器——这也是为什么今天更常见的是依赖注入而不是手写具体工厂。
- **一个具体工厂只能产一种产品**：产品维度一多（电视 + 空调 + 洗衣机），就得为每个组合写一个工厂类，组合数爆炸。这时候该换抽象工厂。

## 模式适用环境

**在以下情况下可以使用工厂方法模式：**

- **一个类不知道它所需要的对象的类**：客户端不需要知道具体产品类名，只需要知道对应的工厂；具体产品由具体工厂创建。
- **一个类通过其子类来指定创建哪个对象**：抽象工厂只提供创建接口，由子类决定造什么，利用多态和里氏替换，运行期子类对象覆盖父类行为。
- **想把产品的创建责任集中到少数几个类里**，而把"用产品"的代码与"造产品"的代码分开，让两者独立演化。
- **框架需要给使用者留扩展点**：库的作者不知道用户要造什么，但知道"何时造、造出来怎么用"——模板方法 + 工厂方法的组合就是这个结构。

### 什么时候不该用

- **产品只有一种、将来也不会增加**：为了一个产品写抽象工厂 + 具体工厂，是把 `new` 挪到了另一个文件里，收益为零。此时直接 `new`，或者用简单工厂。
- **需要在运行期切换产品实现**：继承在编译期就把父子关系焊死了，`new` 完就换不了。用策略模式（组合）或依赖注入，别用工厂方法硬扛。
- **产品族需要成套配套**：电视、空调、遥控器必须同品牌，用工厂方法就得为每个品牌写三个工厂，客户端还得保证"三个都选同一品牌"——这正是抽象工厂要解决的问题。
- **产品维度会持续增加**：抽象工厂/工厂方法的"类数量"代价会随维度相乘，超过一定规模就该考虑"配置 + 注册表 + DI 容器"。

判据一句话：**一个产品等级结构、子类决定造哪个 → 工厂方法；要成套换 → 抽象工厂；只有一个实现 → 直接 new。**

## 模式实例——电视机工厂

### 案例介绍

把上一章那个"万能电视工厂"拆开：海尔电视由海尔工厂专门生产，海信电视由海信工厂专门生产。要加 TCL 电视，就加一个 TCL 工厂——**原有工厂一行都不用改**。这就是工厂方法相对简单工厂的全部差别，也是这个案例唯一要证明的事。

角色对应：`TV` 是抽象产品，`HaierTV`、`HisenseTV` 是具体产品，`TVFactory` 是抽象工厂，`HaierTVFactory`、`HisenseTVFactory` 是具体工厂。

### 案例解析

```mermaid
classDiagram
    direction TB
    class TVFactory {
        <<abstract>>
        +produceTV() TV
    }
    class HaierTVFactory {
        +produceTV() TV
    }
    class HisenseTVFactory {
        +produceTV() TV
    }
    class TV {
        <<interface>>
        +play() void
    }
    class HaierTV {
        +play() void
    }
    class HisenseTV {
        +play() void
    }

    TVFactory <|-- HaierTVFactory
    TVFactory <|-- HisenseTVFactory
    TV <|.. HaierTV
    TV <|.. HisenseTV
    HaierTVFactory ..> HaierTV : «create»
    HisenseTVFactory ..> HisenseTV : «create»
```

图上能指得出：`TVFactory` 只声明了 `produceTV()`，**它下面挂着两个具体工厂，各自 `new` 自己的品牌**；两条 `«create»` 虚线都从具体的品牌工厂出发，**没有一条从抽象 `TVFactory` 指向具体电视**——抽象工厂不知道自己会造出哪个品牌，这正是"延迟到子类"在图上留下的痕迹。另外两条虚线空心三角从 `HaierTV`、`HisenseTV` 指向 `TV` 接口，说明两个品牌之间毫无关系，共同点只有接口。

**反过来想**：如果还用简单工厂，`TVFactory` 里是 `if ("Haier") ... else if ("Hisense") ...`；加 TCL 要改这个类（1 处修改，影响所有品牌的选择逻辑）。改用工厂方法后，加 TCL 是 `TCLTV` + `TCLTVFactory` 两个**新类**，老代码 0 处修改。

### 案例代码

**TV（抽象产品）**：

```java
public interface TV {
    void play();
}
```

**HaierTV / HisenseTV（具体产品）**：

```java
public class HaierTV implements TV {
    public void play() {
        System.out.println("海尔电视机播放中......");
    }
}

public class HisenseTV implements TV {
    public void play() {
        System.out.println("海信电视机播放中......");
    }
}
```

**TVFactory（抽象工厂）**：

```java
public abstract class TVFactory {
    public abstract TV produceTV();     // 工厂方法：造哪个由子类决定
}
```

**HaierTVFactory / HisenseTVFactory（具体工厂）**：

```java
public class HaierTVFactory extends TVFactory {
    @Override
    public TV produceTV() {
        System.out.println("海尔电视机工厂生产海尔电视机。");
        return new HaierTV();
    }
}

public class HisenseTVFactory extends TVFactory {
    @Override
    public TV produceTV() {
        System.out.println("海信电视机工厂生产海信电视机。");
        return new HisenseTV();
    }
}
```

**Client**：

```java
public class Client {
    public static void main(String[] args) {
        // 编译期选一个具体工厂，运行期只对着抽象类型编程
        TVFactory factory = new HisenseTVFactory();
        TV tv = factory.produceTV();
        tv.play();
    }
}
```

输出：

```text
海信电视机工厂生产海信电视机。
海信电视机播放中......
```

### 加 TCL：新增两个类，改动零处

```java
public class TCLTV implements TV {
    public void play() { System.out.println("TCL电视机播放中......"); }
}

public class TCLTVFactory extends TVFactory {
    @Override
    public TV produceTV() {
        System.out.println("TCL电视机工厂生产TCL电视机。");
        return new TCLTV();
    }
}
```

客户端要换成 TCL，只改 `new TCLTVFactory()` 这一行。对比上一章简单工厂的"三步走"（加类 + 改工厂分支 + 改配置），这里少了最关键的那一步——**不用打开已发布的类**。

代价也要说清：如果客户端要**按运行期参数**选品牌，你就得在外面再写一个"选工厂的工厂"：

```java
public static TVFactory getFactory(String brand) {   // 又回到 if-else 了
    if ("Haier".equalsIgnoreCase(brand)) return new HaierTVFactory();
    if ("Hisense".equalsIgnoreCase(brand)) return new HisenseTVFactory();
    throw new IllegalArgumentException("未知品牌：" + brand);
}
```

这段 `if-else` 无法靠工厂方法消灭——它选的不再是"产品"，而是"工厂"。真实工程里的做法是用配置或反射：`Class.forName("...HaierTVFactory").newInstance()`，或者干脆交给 DI 容器。**这就是工厂方法的天花板，也是它需要和反射/配置/容器配合的原因。**

## 模式应用

### JDK 标准库：`Collection#iterator()`

```mermaid
classDiagram
    class Collection {
        <<interface>>
        +iterator() Iterator
    }
    class ArrayList {
        +iterator() Iterator
    }
    class LinkedList {
        +iterator() Iterator
    }
    class Iterator {
        <<interface>>
        +hasNext() boolean
        +next() Object
    }
    class Itr {
        +hasNext() boolean
        +next() Object
    }
    Collection <|.. ArrayList
    Collection <|.. LinkedList
    ArrayList ..> Itr : «create»
```

`Collection` 声明 `iterator()`，但**它不知道也不关心**返回的是 `ArrayList.Itr` 还是 `LinkedList.ListItr`——每个集合类在自己内部 `new` 出适配自己数据结构的迭代器。角色映射：`Collection` 是抽象工厂，`ArrayList` 是具体工厂，`Iterator` 是抽象产品，`Itr` 是具体产品。**图上唯一出现 `new` 的地方，就在具体集合类里。**

这也解释了为什么用 `for (X x : list)` 遍历 `ArrayList` 和 `LinkedList` 时，行为一致而性能不同：同样一行 `iterator()`，动态绑定到了两个完全不同的实现。

### JDBC

```java
Connection conn = DriverManager.getConnection(url);   // 这一步是简单工厂：按 URL 选驱动
Statement st = conn.createStatement();                // 这一步是工厂方法：由具体驱动决定造哪种 Statement
```

`Connection` 是抽象工厂接口，MySQL 的 `ConnectionImpl`、PostgreSQL 的 `PgConnection` 是具体工厂；`createStatement()`、`prepareStatement()` 返回的 `Statement`、`PreparedStatement` 就是各自产品。**同一个 `Connection` 接口，在两种数据库下造出两套互不兼容的语句对象**——这正是工厂方法的价值：调用方只认接口，实现随驱动变。

### 主流框架

- **JMS**：`QueueConnectionFactory` 由 JNDI 查出（哪家 MQ 由部署决定），`createQueueConnection()` 再按厂商实现造连接；后续 `createQueueSession()`、`createSender()` 层层都是工厂方法。
- **Spring**：`FactoryBean#getObject()` 是标准的工厂方法（`getObject()` 由每个 `FactoryBean` 实现决定返回什么）；`@Bean` 方法更直接——方法名是产品，方法体是 `new`，容器负责调用。
- **MyBatis**：`SqlSessionFactory#openSession()` 返回 `SqlSession`，具体实现（`DefaultSqlSession`）由工厂决定。

### 业务系统

最典型的是**"同一份流程、不同数据源"**的场景：报表导出器工厂（Excel / PDF / CSV）、消息发送器工厂（短信 / 邮件 / 站内信）、文件解析器工厂（按扩展名）。它们的共同点：一个产品等级结构、实现由部署环境或租户决定、加一种实现不该影响已有代码。

### 今天还这么写吗

工厂方法的结构还在，但**写法被函数式接口和 DI 容器接管了**：

```java
// 传统写法：每个产品两个类
TVFactory f = new HaierTVFactory();

// 今天的写法：工厂就是一个函数
Supplier<TV> f = HaierTV::new;
TV tv = f.get();

// 或者交给容器
@Service
public class ReportService {
    private final Map<String, Exporter> exporters;   // 容器把所有 Exporter 注入进来，key 是 bean 名
}
```

`Supplier<T>`、`Function<K, V>` 让"工厂"退化成一行方法引用；DI 容器让"选择"退化成一次注入或一次 `Map` 查找。**理解工厂方法的意义，不再是手写 `XxxFactory`，而是看懂框架为什么把 `iterator()`、`getObject()`、`openSession()` 声明成抽象方法**——那些地方都留着"由子类决定"的口子。

## 模式扩展

### 工厂方法模式与简单工厂模式

两者本质相同（都是"选择实现"），差别在**选择的位置**：简单工厂在工厂类里用分支选，工厂方法延迟到子类用多态选。

反过来也成立：**工厂方法退化后就是简单工厂**。把工厂等级结构压平成"一个具体工厂 + 类里 `if/else` + 静态方法"，得到的就是简单工厂。所以简单工厂不是"另一个模式"，而是工厂方法的退化形态——这也是为什么它没进 GoF 的 23 种。

### 工厂方法模式与抽象工厂模式

在抽象工厂角色里可以定义**多个**工厂方法，让具体工厂实现这一组方法，从而一次造出多个相互关联的产品。这已经越过了工厂方法的边界：一个工厂方法只管一个产品等级结构，多个有关系的工厂方法凑在一起，就是抽象工厂。

判据：**产品之间有没有"必须配套"的约束？** 有（电视配同品牌空调），用抽象工厂；没有，只是碰巧写在同一个类里，仍是工厂方法。

### 工厂方法模式与模板方法模式

两者外观极像：都有一个抽象父类，都由子类填某些实现。区别在**子类填的是什么**：

- 工厂方法的子类专注**创建产品对象**；
- 模板方法的子类专注**为固定算法骨架提供某几步实现**。

两者经常组合：模板方法定义的骨架里，某一步需要对象时，用工厂方法去造——**模板管流程，工厂管零件**。本文第二种用法（`createProduct()` 组装零件）就是这种组合的雏形。

### 三者对比

| 维度 | 简单工厂 | 工厂方法 | 抽象工厂 |
| --- | --- | --- | --- |
| 意图 | 参数决定造哪个 | 子类决定造哪个 | 一次造一族配套产品 |
| 覆盖的产品等级结构 | 一个（或无关联的多个） | 一个 | 多个 |
| 新增产品要改谁 | 改工厂类 | 只新增类 | 只新增产品族 |
| 绑定时机 | 编译期（静态方法） | 编译期（选子类） | 编译期（选子类） |
| 类数量增长 | 产品 +1 | 产品 +2 | 产品 +2（族内成组） |
| 典型实例 | `DateFormat.getDateInstance()` | `Collection#iterator()` | AWT `Toolkit` |

判据口诀：**参数选 → 简单工厂；子类选 → 工厂方法；成套选 → 抽象工厂。**

## 小结

**一句话**：工厂方法 = 父类把 `new` 挖成一个空方法，让每个子类只负责造自己那一种产品；新增产品是加类，不是改类。

**三句判据**：

1. 一个产品等级结构、实现会增长 → 工厂方法，加类不改类；
2. 需要按运行期参数选，或要运行时换实现 → 工厂方法不够，得上配置/反射/DI；
3. 产品要成套配套 → 抽象工厂；只有一个实现 → 直接 `new`。

**练习**：

- 把本文的 `TVFactory` 改成"带默认实现的具体父类"，让它在没有子类时返回一个 `DefaultTV`。想一想：这时它还符合工厂方法的定义吗？它的开闭性发生了什么变化？
- 用 `Supplier<TV>` 重写电视机工厂的客户端，观察"工厂类"消失了多少；再想一想，`Map<String, Supplier<TV>>` 与抽象工厂的区别在哪里。

## 参考资料

- 《研磨设计模式》
- 《设计模式：可复用面向对象软件的基础》（GoF）
