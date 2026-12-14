---
title: 统一建模语言UML
section: 导引
order: 4
description: 类图、时序图与 UML 的来龙去脉，读懂模式结构图的前置知识。
published: false
---

> 本章讲的是 **UML**（Unified Modeling Language，统一建模语言），不是 XML。

## UML 简介

### UML 的诞生

在一个现代化的工程中，人们要相互沟通和合作，就必须使用标准的工业化设计语言，用这些语言来对待开发的产品进行建模。

建模过程把复杂的问题分解成为易于理解的小问题，以达到问题的求解。

建模是开发优秀软件的所有活动中核心部分之一，其目的是把所要设计的结构和系统的行为联系起来，并对系统的结构进行可视化控制。

从 1994 年起，Grady Booch 和 James Rumbaugh 在 Rational 软件公司开始了 UML 的创建工作。

1995 年，OOSE 方法和 Objectory 方法的创建者 Ivar Jacobson 也加入其中。

UML 三位创始人正式联手，共同为创建一种标准的建模语言而一起工作，他们将开发出来的产品名称定为 **UML**（Unified Modeling Language，统一建模语言）。

1997 年 11 月，在 Ivar Jacobson、Grady Booch 以及 James Rumbaugh 的共同努力下，UML 1.1 版本提交给 **OMG**（Object Management Group，对象管理组织）并获得通过，UML 1.1 成为业界标准的建模语言。

2003 年 6 月，OMG 技术会议上 UML 2.0 获得正式通过，UML 的发展与应用也上升到一个新的高度，越来越多的人开始学习和使用 UML 来进行软件建模。

### UML 的结构

UML 的结构可以分成四层：**视图**（看什么）、**图**（怎么画）、**模型元素**（用什么画）、**通用机制**（怎么补充说明）。

#### 视图（View）

- **用户视图**：以用户的观点表示系统的目标，它是所有视图的核心，该视图描述**系统的需求**。
- **结构视图**：表示系统的静态行为，描述**系统的静态元素**，如包、类与对象，以及它们之间的关系。
- **行为视图**：表示系统的动态行为，描述**系统的组成元素如对象在系统运行时的交互关系**。
- **实现视图**：表示系统中逻辑元素的分布，描述**系统中物理文件以及它们之间的关系**。
- **环境视图**：表示系统中物理元素的分布，描述**系统中硬件设备以及它们之间的关系**。

#### 图（Diagram）

UML 2.0 共定义了 13 种图。与其背清单，不如记住每张图**回答什么问题**：

| 图 | 别名 | 对应视图 | 引入版本 | 回答什么问题 |
| --- | --- | --- | --- | --- |
| **用例图**（Use Case Diagram） | 用况图 | 用户视图 | 1.x | 系统给**谁**提供**什么**功能 |
| **类图**（Class Diagram） | — | 结构视图 | 1.x | 有哪些类、类之间什么关系 |
| **对象图**（Object Diagram） | — | 结构视图 | 1.x | 某一时刻这些对象的**快照** |
| **包图**（Package Diagram） | — | 结构视图 | 2.0 | 类怎么分组、包之间怎么依赖 |
| **组合结构图**（Composite Structure Diagram） | — | 结构视图 | 2.0 | 一个类**内部**由哪些部件组成 |
| **状态图**（State Diagram） | 状态机图 | 行为视图 | 1.x | 一个对象有**哪些状态**、怎么迁移 |
| **活动图**（Activity Diagram） | — | 行为视图 | 1.x | 流程的**步骤次序**（含分支、并行） |
| **顺序图**（Sequence Diagram） | 时序图 / 序列图 | 行为视图 | 1.x | 对象间消息的**时间顺序** |
| **通信图**（Communication Diagram） | 协作图（1.x 叫法） | 行为视图 | 1.x | 对象间的**连接**与消息（与顺序图同构） |
| **定时图**（Timing Diagram） | — | 行为视图 | 2.0 | 带**时间刻度**的精确时序 |
| **交互概览图**（Interaction Overview Diagram） | — | 行为视图 | 2.0 | 活动图 + 若干小顺序图 |
| **组件图**（Component Diagram） | 构件图 | 实现视图 | 1.x | 功能落在**哪个组件** |
| **部署图**（Deployment Diagram） | 实施图 | 环境视图 | 1.x | 组件部署在**哪台机器** |

在原书里的表述是：**用例图**与**类图**是 UML 13 种图中使用频率最高的两种图。补充几个容易漏的关系：

- **对象图**是类图在某一时刻的一个**实例**，用于表示类的对象实例之间的关系；类图没有描述系统运行时类的行为，对象图也没有——它只是把"这一瞬间"的状态拍下来。
- **包图**是 2.0 新增图，包是一种把元素组织到一起的通用机制，如可以将多个类组织成一个包。
- **组合结构图**是 2.0 新增图，将每一个类放在一个整体中，从类的**内部结构**来审视一个类，用于描述一些包含复杂成员或内部类的类结构。
- **通信图**与顺序图是**同构图**，两者包含相同的信息，只是表达方式不同，可以相互转换。
- **定时图**用带数字刻度的时间轴精确描述消息的顺序，而不像顺序图那样只指定相对顺序，还能可视化表示每条生命线的状态变化，需要对实时事件定义时最合适。
- **交互概览图**是交互图与活动图的混合物：可以理解为细化的活动图（其中的活动都用小型顺序图表示），也可以理解为用活动图分解过的顺序图。

在 UML 中，**顺序图**、**通信图**、**定时图**和**交互概览图**又统称**交互图（Interactive Diagram）**，交互图是表示各对象如何依据某种行为进行协作的模型，通常可以使用一个交互图来表示和说明一个用例的行为。

#### 模型元素（Model element）

在 UML 中，**模型元素包括事物以及事物与事物之间的联系**。事物是 UML 的重要组成部分，它代表任何可以定义的东西。事物之间的关系把事物联系在一起，组成有意义的结构模型。每一个模型元素都有一个与之相对应的图形元素。

同一个模型元素可以在不同的 UML 图中使用，但是，无论在哪个图中，同一个模型元素都保持相同的意义和符号。

#### 通用机制（General mechanism）

UML 提供的通用机制为模型元素提供额外的注释、修饰和语义等，主要包括规格说明、修饰、公共分类和扩展机制四种。扩展机制允许用户对 UML 进行扩展，以便一个特定的方法、过程、组织或用户来使用。

### UML 的特点

- 工程化
- 规范化
- 可视化
- 系统化
- 文档化
- 智能化

<img src="../../imgs/design-patterns/%E7%BB%9F%E4%B8%80%E5%BB%BA%E6%A8%A1%E8%AF%AD%E8%A8%80XML/fig-1-uml-scope.png" alt="UML 能描述的需求在全部需求中的位置" style="zoom:60%;" />

## 画哪种图：选图指南

本章只讲三种图（类图、顺序图、状态图），因为它们是设计模式笔记里真正会用到的三种。选图只问一句话：**你要说清的是"结构""时序"还是"状态"？**

| 你想说清的事 | 用哪张图 | 理由 |
| --- | --- | --- |
| 系统给谁提供什么功能 | 用例图 | 只有它能画"外部执行者 ↔ 系统边界" |
| 有哪些类、谁继承谁、谁持有谁 | **类图** | 静态结构的唯一标准画法 |
| 一次调用按时间怎么走、控制权在谁手上 | **顺序图** | 纵向是时间轴，能画出激活框 |
| 一个对象一生经历哪些状态、怎么迁移 | **状态图** | 状态图的节点是状态，不是对象 |
| 一段业务流程，含分支与并行 | 活动图 | 有分支/汇合/分叉，状态图做不到并行 |
| 一个类内部由哪些部件装配而成 | 组合结构图 | 从类内部看结构 |
| 超时、延迟这类时间约束 | 定时图 | 有绝对时间刻度 |
| 代码怎么分包、部署到哪台机器 | 包图 / 组件图 / 部署图 | 分别对应逻辑、实现、环境视图 |

判据口诀：**结构靠类图，时序靠顺序图，状态靠状态图，流程靠活动图。** 最容易搞混的是状态图与活动图：状态图的节点是"对象处于什么状态"，活动图的节点是"正在做什么动作"；同一个对象有多个状态才画状态图，一段多角色协作的流程才画活动图。

## 类图

### 类与类图

**类（Class）封装了数据和行为**，是面向对象的重要组成部分，**它是具有相同属性、操作、关系的对象集合的总称。**

在系统中，**每个类具有一定的职责**，职责指的是类所担任的任务，即类要完成什么样的功能，要承担什么样的义务。**一个类可以有多种职责，设计得好的类一般只有一种职责**，在定义类的时候，将类的职责分解成为类的属性和操作（即方法）。

**类的属性即类的数据职责，类的操作即类的行为职责。**

在 UML 类图中，类一般由三部分组成：

- **类名**：每个类都必须有一个名字，类名是一个字符串。
- **属性（Attributes）**：属性是指类的性质，即类的成员变量。类可以有任意多个属性，也可以没有属性。其格式为：**可见性 名称: 类型 [= 默认值]**
- **操作（Operations）**：操作是类的任意一个实例对象都可以使用的行为，操作是类的成员方法。

可见性用三个符号表示，**这三个符号和 Java 的四个关键字是一条对应关系**：

| UML 符号 | 含义 | Java 关键字 | 谁能看见 |
| --- | --- | --- | --- |
| `+` | public | `public` | 所有类 |
| `-` | private | `private` | 只有本类 |
| `#` | protected | `protected` | 本类 + 子类 |
| `~` | package | 默认（不写） | 同包 |

```mermaid
classDiagram
    class Person {
        -name : String
        -age : int
        #id : long
        +move() void
        +say() void
        -checkAge() boolean
    }
```

### 类之间的关系

类与类之间共 6 种关系，**耦合度从弱到强大致是：依赖 < 关联 < 聚合 < 组合，泛化/实现则是另一个维度（is-a）**。这 6 种关系的图形符号只有三个变量：**线是实线还是虚线、箭头是空心三角还是普通箭头、端点有没有菱形（空心/实心）**。

| 关系 | 图形 | 一句话 | Java 落点 |
| --- | --- | --- | --- |
| 依赖 | 虚线 + 普通箭头 | 临时用一下 | 形参 / 局部变量 / 静态调用 |
| 关联 | 实线（可带箭头、角色名、重数） | 长期持有 | 成员变量 |
| 聚合 | 实线 + 空心菱形（菱形在整体端） | 整体-部分，部分可独立 | 成员变量，由外部传入 |
| 组合 | 实线 + 实心菱形（菱形在整体端） | 整体-部分，同生共死 | 成员变量，内部 `new` |
| 泛化 | 实线 + 空心三角 | is-a-kind-of | `extends` |
| 实现 | 虚线 + 空心三角 | can-do | `implements` |

#### 关联关系

**关联关系（Association）** 是类与类之间最常用的一种关系，它是一种结构化关系，**用于表示一类对象与另一类对象之间有联系。**

在 UML 类图中，**用实线连接有关联的对象所对应的类**，在使用 Java、C# 和 C++ 等编程语言实现关联关系时，**通常将一个类的对象作为另一个类的属性。**

在使用类图表示关联关系时可以**在关联线上标注角色名。**

```mermaid
classDiagram
    class LoginForm {
        -loginButton : JButton
    }
    class JButton {
        +setText(s) void
        +addActionListener(l)
    }

    LoginForm --> JButton : loginButton
```

```java
import javax.swing.JButton;

public class LoginForm {
    private JButton loginButton;   // 一个类的对象作为另一个类的属性
}
```

`JButton` 是 JDK 自带的类（`javax.swing`），所以这段代码只需要一个文件；本章其余示例若一个代码块里出现多个 `public` 类，请各自存为同名 `.java` 文件。

##### 双向关联

默认情况下，关联是**双向的**。

```mermaid
classDiagram
    class Customer {
        -products : Product[]
    }
    class Product {
        -owner : Customer
    }

    Customer "1" -- "0..*" Product : products / owner
```

```java
public class Customer {
    private Product[] products;    // 客户记得自己的订单
    public Product[] getProducts() { return products; }
}

public class Product {
    private Customer customer;     // 订单也记得自己的客户
    public Customer getCustomer() { return customer; }
}
```

##### 单向关联

类的关联关系也可以是**单向**的，单向关联用**带箭头的实线**表示。

```mermaid
classDiagram
    class Customer {
        -address : Address
    }
    class Address {
        -city : String
    }

    Customer --> Address : address
```

```java
public class Customer {
    private Address address;       // 只由一个方向知道另一个
    public Address getAddress() { return address; }
}

public class Address {
    private String city;
    public String getCity() { return city; }
}
```

##### 自关联

在系统中可能会存在**一些类的属性对象类型为该类本身**，这种特殊的关联关系称为**自关联。**

```mermaid
classDiagram
    class Node {
        -subNode : Node
        +getSubNode() Node
        +setSubNode(n) void
    }

    Node --> Node : subNode
```

```java
public class Node {
    private Node subNode;          // 属性的类型就是自己
    public Node getSubNode() { return subNode; }
    public void setSubNode(Node subNode) { this.subNode = subNode; }
}
```

##### 重数性关联

重数性关联关系又称为**多重性关联关系（Multiplicity）**，表示一个类的对象与另一个类的对象连接的个数。在 UML 中，多重性关系可以直接在关联直线上增加一个数字，表示与之对应的另一个类的对象的个数。

| **表示方式** | **多重性说明** |
| ------------ | --- |
| 1..1 | 表示另一个类的一个对象只与一个该类对象有关系 |
| 0..* | 表示另一个类的一个对象与零个或多个该类对象有关系 |
| 1..* | 表示另一个类的一个对象与一个或多个该类对象有关系 |
| 0..1 | 表示另一个类的一个对象没有或只与一个该类对象有关系 |
| m..n | 表示另一个类的一个对象与最少 m、最多 n 个该类对象有关系（m<=n） |

```mermaid
classDiagram
    class Form {
        -buttons : Button[]
    }
    class Button {
        +view() void
    }

    Form "1" --> "0..*" Button : buttons
```

```java
public class Form {
    private Button[] buttons;      // 1 个 Form 对应 0..* 个 Button
    public Button[] getButtons() { return buttons; }
}

public class Button {
    private String caption;
    public String getCaption() { return caption; }
}
```

#### 聚合关系

**聚合关系（Aggregation）** 表示一个**整体与部分的关系**，**是关联关系（has-a）的一种，是强的关联关系**。通常在定义一个整体类后，再去分析这个整体类的组成结构，从而找出一些成员类，该整体类和成员类之间就形成了聚合关系。

在聚合关系中，**成员类是整体类的一部分**，即成员对象是整体对象的一部分，但是成员对象可以脱离整体对象独立存在。**在 UML 中，聚合关系用带空心菱形的直线表示。**

```mermaid
classDiagram
    class Car {
        -engine : Engine
        +Car(e)
        +run() void
    }
    class Engine {
        +power() String
    }

    Car o-- Engine : engine
```

```java
public class Car {
    private Engine engine;         // 整体持有部分，但部分可以独立存在

    public Car(Engine engine) { this.engine = engine; }   // 由外部传入
    public void setEngine(Engine engine) { this.engine = engine; }

    public void run() { System.out.println("汽车启动：" + engine.power()); }
}

public class Engine {
    public String power() { return "V6 发动机"; }
}
```

```java
public class Main {
    public static void main(String[] args) {
        Engine engine = new Engine();      // 引擎在汽车之外创建
        Car car = new Car(engine);         // 再装配进来
        car.run();
        System.out.println("汽车报废后，这台引擎仍可装到下一辆车上");
    }
}
```

输出：

```text
汽车启动：V6 发动机
汽车报废后，这台引擎仍可装到下一辆车上
```

#### 组合关系

**组合关系（Composition）** 也表示类之间整体和部分的关系，也**是关联关系（contains-a）的一种，是比聚合关系强的关系。** 但是组合关系中**部分和整体具有统一的生存期**。一旦整体对象不存在，部分对象也将不存在，部分对象与整体对象之间具有**同生共死**的关系。

在组合关系中，成员类是整体类的一部分，而且整体类可以控制成员类的生命周期，即成员类的存在依赖于整体类。**在 UML 中，组合关系用带实心菱形的直线表示。**

```mermaid
classDiagram
    class Head {
        -mouth : Mouth
        +Head()
        +eat() void
    }
    class Mouth {
        +chew() void
    }

    Head *-- Mouth : mouth
```

```java
public class Head {
    private Mouth mouth;

    public Head() {
        mouth = new Mouth();       // 部分在整体内部创建，同生共死
    }
    public void eat() { mouth.chew(); }
}

public class Mouth {
    public void chew() { System.out.println("嘴在咀嚼"); }
}
```

```java
public class Main {
    public static void main(String[] args) {
        Head head = new Head();
        head.eat();
        System.out.println("Head 一旦销毁，mouth 没有独立存在的可能：它没有对外暴露的构造入口");
    }
}
```

输出：

```text
嘴在咀嚼
Head 一旦销毁，mouth 没有独立存在的可能：它没有对外暴露的构造入口
```

> 顺手修一个原书的笔误：这两张图的英文字样恰好互换了（聚合图标 `contains`、组合图标 `has`），而正文的定义是聚合 = has-a、组合 = contains-a。**判关系请认菱形，不认文字标签。**

#### 依赖关系

**依赖关系（Dependency）** 是一种**使用关系**，特定事物的改变有可能会影响到使用该事物的其他事物，在需要表示一个事物使用另一个事物时使用依赖关系。大多数情况下，**依赖关系体现在某个类的方法使用另一个类的对象作为参数。**

**在 UML 中，依赖关系用带箭头的虚线表示，由依赖的一方指向被依赖的一方。**

```mermaid
classDiagram
    class Driver {
        +drive(car) void
    }
    class Car {
        +move() void
    }

    Driver ..> Car : «use»
```

```java
public class Driver {
    public void drive(Car car) {   // Car 只是方法参数，用完即走
        car.move();
    }
}

public class Car {
    public void move() { System.out.println("汽车行驶中"); }
}
```

```java
public class Main {
    public static void main(String[] args) {
        new Driver().drive(new Car());
    }
}
```

输出：

```text
汽车行驶中
```

#### 依赖、关联、聚合和组合之间区别

> 耦合度依次增强：依赖、关联、聚合和组合。

##### 依赖关系

依赖关系表示一个类依赖于另一个类的定义。依赖关系中，可以简单的理解，就是一个类 A 使用到了另一个类 B，而这种使用关系是具有偶然性的、临时性的、非常弱的，但是 B 类的变化会影响到 A。一般而言，**依赖关系在 Java 语言中体现为局部变量、方法的形参，或者对静态方法的调用。**

```java
class Car {
    public void buy(int count) { System.out.println("买了 " + count + " 辆车"); }
    public static void buy() { System.out.println("买了辆车"); }
}

class House {
    public void buy(int count) { System.out.println("买了 " + count + " 套房"); }
    public static void buy() { System.out.println("买了套房"); }
}

class Person {
    // 依赖：形参
    public void buyCar(Car car, int count) { car.buy(count); }
    // 依赖：局部变量
    public void buyCar(int count) { Car car = new Car(); car.buy(count); }
    // 依赖：静态方法调用
    public void buyCar() { Car.buy(); }

    // 关联：成员变量，长期持有
    House house;
    public void buyHouse(int count) { house.buy(count); }
    public void setHouse(House house) { this.house = house; }

    public static void main(String[] args) {
        Person p = new Person();
        p.buyCar(new Car(), 2);
        p.buyCar(1);
        p.buyCar();
        p.setHouse(new House());
        p.buyHouse(1);
    }
}
```

输出：

```text
买了 2 辆车
买了 1 辆车
买了辆车
买了 1 套房
```

##### 关联关系

关联关系中，体现的是两个类、或者类与接口之间语义级别的一种强依赖关系，比如我和我的朋友；这种关系比依赖更强、不存在依赖关系的偶然性、关系也不是临时性的，一般是长期性的，而且双方的关系一般是平等的。关联可以是双向的，也可以是单向的。**在 Java 语言中，关联关系一般使用成员变量来实现，有时也用方法形参的形式实现。**

##### 聚合关系

是关联关系（has-a）的一种，是强的关联关系。聚合是整体和个体之间的关系。**Java 中一般使用成员变量形式实现，对象之间存在着整体与部分的关系，聚合关系一般使用 setter 方法给成员变量赋值**。整件不会拥有部件的生命周期，所以整件删除时，部件不会被删除。再者，多个整件可以共享同一个部件。

例如，汽车类与引擎类、轮胎类，以及其它的零件类之间的关系便整体和个体的关系。

##### 组合关系

是关联关系（contains-a）的一种，是比聚合关系强的关系。整件拥有部件的生命周期，所以整件删除时，部件一定会跟着删除。而且，多个整件不可以同时间共享同一个部件。

**关联、聚合、组合只能配合语义，结合上下文才能够判断出来，而只给出一段代码让我们判断是关联，聚合，还是组合关系，则是无法判断的。**

> 上面这句是本章最该记住的一句。`private Engine engine;` 这一行代码，可能是关联（同事的车）、可能是聚合（换得下来的引擎）、也可能是组合（焊死的引擎）——**同一行代码，三种语义，全靠上下文**。所以画图时不要"从代码推图"，而要"先把语义定下来，再决定画哪个菱形"。

#### 泛化关系

**泛化关系（Generalization）也就是继承关系**，也称为 "is-a-kind-of" 关系，泛化关系用于描述父类与子类之间的关系，父类又称作基类或超类，子类又称作派生类。**在 UML 中，泛化关系用带空心三角形的直线来表示。**

在代码实现时，使用面向对象的继承机制来实现泛化关系，如在 Java 语言中使用 `extends` 关键字、在 C++/C# 中使用冒号"："来实现。

```mermaid
classDiagram
    class Person {
        #name : String
        #age : int
        +move() void
        +say() void
    }
    class Student {
        -studentNo : String
        +study() void
    }

    Person <|-- Student
```

```java
public class Person {
    protected String name;
    protected int age;

    public void move() { System.out.println(name + " 在走路"); }
    public void say()  { System.out.println(name + " 在说话"); }
}

public class Student extends Person {
    private String studentNo;

    public void setStudentNo(String studentNo) { this.studentNo = studentNo; }
    public void study() { System.out.println(name + " 在学习，学号 " + studentNo); }
}
```

```java
public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        s.name = "张三";        // 继承来的 protected 属性
        s.setStudentNo("S001");
        s.move();               // 继承来的方法
        s.say();
        s.study();              // 自己新增的方法
    }
}
```

输出：

```text
张三 在走路
张三 在说话
张三 在学习，学号 S001
```

#### 实现关系

接口之间也可以有与类之间关系类似的继承关系和依赖关系，但是接口和类之间还存在一种**实现关系（Realization）**，在这种关系中，类实现了接口，类中的操作实现了接口中所声明的操作。**在 UML 中，类与接口之间的实现关系用带空心三角形的虚线来表示。**

```mermaid
classDiagram
    class Vehicle {
        <<interface>>
        +move() void
    }
    class Ship {
        +move() void
    }
    class Car {
        +move() void
    }

    Vehicle <|.. Ship
    Vehicle <|.. Car
```

```java
public interface Vehicle {
    void move();
}

public class Ship implements Vehicle {
    public void move() { System.out.println("船在水上航行"); }
}

public class Car implements Vehicle {
    public void move() { System.out.println("车在公路上行驶"); }
}
```

```java
public class Main {
    public static void main(String[] args) {
        // 面向接口：调用方只认 Vehicle，装什么进来都行
        Vehicle v = new Ship();
        v.move();
        v = new Car();
        v.move();
    }
}
```

输出：

```text
船在水上航行
车在公路上行驶
```

### 注释

注释（Note）用**右上角折起的矩形**表示，用**虚线**连到被说明的元素上。

```mermaid
classDiagram
    class OracleUserDAO {
        +addUser(user) boolean
        +findUser(acc) UserDTO
    }
    note for OracleUserDAO "通过 Getter 取出 UserDTO 里的用户信息 → 用 insert 写库 → 影响行数 > 0 返回 true"
```

### 类图与代码的映射规则

这张表是"看图写代码"和"看代码画图"的双向字典，六种关系各自对应一行：

| 类图元素 | 图形特征 | Java 写法 | 语义判据（问自己一句） |
| --- | --- | --- | --- |
| 类 | 矩形，三段 | `class` | — |
| 接口 | 矩形 + `«interface»`，方法斜体 | `interface` | 只有声明，没有实现体 |
| 抽象类 | 类名斜体 + `{abstract}` | `abstract class` | 有实现，但至少一个方法没实现 |
| 泛化 | **实线** + 空心三角 | `extends` | 子类**是**父类的一种 |
| 实现 | **虚线** + 空心三角 | `implements` | 子类**能做**接口要求的事 |
| 关联 | **实线**（可带箭头/角色名/重数） | 成员变量 | 长期持有 |
| 聚合 | 实线 + **空心**菱形 | 成员变量，外部传入 | 部件能独立存在 |
| 组合 | 实线 + **实心**菱形 | 成员变量，内部 `new` | 部件随整体消亡 |
| 依赖 | **虚线** + 普通箭头 | 形参 / 局部变量 / 静态调用 | 用完即走 |
| 注释 | 折角矩形 + 虚线 | `//` 注释 | 不影响结构 |

两个容易记反的点，单独提出来：**① 三角看虚实的顺序是"先看线再看三角"**——实线 + 空心三角是继承，虚线 + 空心三角是实现，三角本身都是空心；**② 菱形看实心的顺序是"先看菱形再看线"**——有菱形就一定是整体-部分，实心才是同生共死。

### 类图实例

某基于 Java 语言的 C/S 软件需要提供注册功能，该功能简要描述如下：

用户通过注册界面（`RegisterForm`）输入个人信息，用户点击"注册"按钮后将输入的信息通过一个封装用户输入数据的对象（`UserDTO`）传递给操作数据库的数据访问类（`DAO`），为了提高系统的扩展性，针对不同的数据库可能需要提供不同的数据访问类，因此提供了数据访问类接口，如 `IUserDAO`，每一个具体数据访问类都是某一个数据访问类接口的实现类，如 `OracleUserDAO` 就是一个专门用于访问 Oracle 数据库的数据访问类。

根据以上描述绘制类图。为了简化类图，个人信息仅包括账号（`userAccount`）和密码（`userPassword`），且界面类无须涉及界面细节元素。

**解析**：

```mermaid
classDiagram
    class RegisterForm {
        -userDTO : UserDTO
        -dao : IUserDAO
        +register() void
    }
    class UserDTO {
        -userAccount : String
        -userPassword : String
        +getUserAccount() String
    }
    class IUserDAO {
        <<interface>>
        +addUser(user) boolean
    }
    class OracleUserDAO {
        +addUser(user) boolean
    }

    RegisterForm o-- IUserDAO
    RegisterForm o-- UserDTO
    IUserDAO ..> UserDTO : addUser(user)
    IUserDAO <|.. OracleUserDAO
```

## 顺序图

**顺序图**是最常用的系统动态建模工具之一，也是使用频率最高的交互图。它**用于表示对象之间的动态交互**，而且**以图形化的方式描述了对象间消息传递的时间顺序。**

### 顺序图的定义

**顺序图（Sequence Diagram）定义**：顺序图是一种强调对象间消息传递次序的交互图，又称为时序图或序列图。

顺序图**以图形化的方式描述了在一个用例或操作的执行过程中对象如何通过消息相互交互**，说明了**消息如何在对象之间被发送和接收以及发送的顺序**。顺序图允许直观地表示出对象的生存期，在生存期内，对象可以对输入消息做出响应，还可以发送信息。

在软件系统建模中，顺序图的使用很灵活，**通常包括如下两种顺序图**：

- **需求分析阶段的顺序图**：主要用于描述用例中对象之间的交互，可以使用自然语言来绘制，用于细化需求，它从业务的角度进行建模，用描述性的文字叙述消息的内容。
- **系统设计阶段的顺序图**：确切表示系统设计中对象之间的交互，考虑到具体的系统实现，对象之间通过方法调用传递消息。

### 顺序图的组成元素与绘制

在 UML 中，**顺序图将交互关系表示为一个二维图，纵向是时间轴，时间沿竖线向下延伸；横向轴表示了在交互过程中的独立对象，对象的活动用生命线表示**。顺序图由**执行者（Actor）、生命线（Lifeline）、对象（Object）、激活框（Activation）和消息（Message）** 等元素组成。

- **执行者是交互的发起人**，使用与用例图一样的"小人"符号表示，在有些交互过程中无须使用执行者。
- **生命线用一条纵向虚线表示**。
- **对象表示为一个矩形**，其中对象名称标有下划线。
- **激活是过程的执行**，包括等待过程执行的时间。在顺序图中激活部分替换生命线，使用长条的矩形表示。
- **消息是对象之间的通信**，是两个对象之间的单路通信，是从发送者到接收者之间的控制信息流。消息在顺序图中由有标记的箭头表示，箭头从一个对象的生命线指向另一个对象的生命线，消息按时间顺序在图中从上到下排列。

一个复杂的顺序图可以划分为几个小块，每一个小块称为一个**交互片段（Interaction Fragment）**。每个交互片段由一个大方框包围，在方框左上角的间隔区内标注该交互片段的操作类型，该操作类型用操作符表示，常用的操作符包括：

1. **alt**：多条路径，条件为真时执行。
2. **opt**：任选，仅当条件为真时执行。
3. **par**：并行，每一片段都并发执行。
4. **loop**：循环，片段可多次执行。

在顺序图中，有的消息对应于激活，表示它将会激活一个对象，这种消息称为**调用消息（Call Message）**；如果消息没有对应激活框，表示它不是一个调用消息，不会引发其他对象的活动，这种消息称为**发送消息（Send Message）**；如果对象的一个方法调用了自己的另一个方法时，消息是由对象发送给自身，这种消息称为**自身消息（Self Call Message）**。

顺序图中的消息还包括**创建消息和销毁消息**，创建消息**用于使用 new 关键字创建另一个对象**，而销毁消息**用于调用对象的销毁方法将一个对象从内存中销毁**。

<img src="../../imgs/design-patterns/%E7%BB%9F%E4%B8%80%E5%BB%BA%E6%A8%A1%E8%AF%AD%E8%A8%80XML/fig-15-sequence-elements.png" alt="顺序图的组成元素" style="zoom:67%;" />

### 顺序图实例

某基于 Java EE 的 B/S 系统需要提供登录功能，该功能简要描述如下：用户打开登录界面 `login.jsp` 输入数据，向系统提交请求，系统通过 `Servlet` 获取请求数据，将数据传递给业务对象，业务对象接收数据后再将数据传递给数据访问对象，数据访问对象对数据库进行操作，查询用户信息，再返回查询结果。

根据以上描述绘制顺序图。

实例解析——需求分析（业务视角，消息写自然语言）：

<img src="../../imgs/design-patterns/%E7%BB%9F%E4%B8%80%E5%BB%BA%E6%A8%A1%E8%AF%AD%E8%A8%80XML/fig-16-seq-require.png" alt="需求分析阶段的登录顺序图" style="zoom:67%;" />

实例解析——系统设计（方法调用视角）：

<img src="../../imgs/design-patterns/%E7%BB%9F%E4%B8%80%E5%BB%BA%E6%A8%A1%E8%AF%AD%E8%A8%80XML/fig-17-seq-design.png" alt="系统设计阶段的登录顺序图" style="zoom:67%;" />

同一件事，换成分层调用就是下面这张图的样子（同样的 4 个对象，消息写成方法签名）：

```mermaid
sequenceDiagram
    autonumber
    actor U as 用户
    participant V as 登录界面 login.jsp
    participant S as 控制器 LoginServlet
    participant B as 业务对象 LoginBO
    participant D as 数据访问 UserDAO

    U->>V: 输入账号密码，点击登录
    activate V
    V->>S: submit 请求
    deactivate V
    activate S
    S->>B: doPost() 转交
    activate B
    B->>D: validate(account, password)
    activate D
    D-->>B: return userDTO
    deactivate D
    B-->>S: return userDTO
    deactivate B
    S-->>V: 转发结果
    deactivate S
    activate V
    V-->>U: 显示结果页
    deactivate V

    Note over B,D: 业务对象不碰 SQL，只调 DAO；DAO 也不认界面
```

## 状态图

对于系统中那些具有多种状态的对象，状态图是一种常用的建模手段。状态图用于描述对象的各种状态以及状态之间的转换。如下图：某 OA 系统请假条对象状态图。

<img src="../../imgs/design-patterns/%E7%BB%9F%E4%B8%80%E5%BB%BA%E6%A8%A1%E8%AF%AD%E8%A8%80XML/fig-18-state-leave.png" alt="请假条对象状态图" style="zoom:80%;" />

### 状态图定义

**状态图**（Statechart Diagram）用来**描述一个特定对象的所有可能状态及其引起状态转移的事件。**

我们通常用状态图来**描述单个对象的行为**，它确定了由事件序列引出的状态序列，但并不是所有的类都需要使用状态图来描述它的行为，只有那些具有重要交互行为的类，我们才会使用状态图来描述，**一个状态图包括一系列的状态及状态之间的转移。**

大多数面向对象技术都使用状态图来**描述一个对象在其生命周期中的行为**，对象从产生到结束，可以处于一系列不同的状态。

**状态影响对象的行为**，当这些状态的数目有限时，就可以用状态图来建模对象的行为，**状态图显示了单个类的生命周期，在不同状态下对象可能具有不同的行为**。

状态图适用于**描述在不同用例之间的对象行为，但并不适合于描述包括若干协作的对象行为**，因为一个状态图只能用于描述一个类的对象状态，如果涉及到多个不同类的对象，则需要使用**活动图**。

### 状态图的组成元素与绘制

**状态（State）**：又称为中间状态，用圆角矩形框表示，在一个状态图中可有多个状态，每个状态包含两格：上格放置状态名称，下格说明处于该状态时对象可以进行的活动（Action）。

**初始状态（Initial State）**：又称为初态，用一个黑色的实心圆圈表示，在一个状态图中只能够有一个初始状态。

**结束状态（Final State）**：又称为终止状态或终态，用一个实心圆外加一个圆圈表示，在一个状态图中可能有多个结束状态。

**转移（Transition）**：用从一个状态到另一个状态之间的连线和箭头说明状态的转移情况，并用文字说明引发这个状态变化的相应事件是什么。事件有可能在特定的条件下发生，在 UML 中这样的条件称为守护条件**（Guard Condition）**，发生事件时的处理也称为动作（Action）。状态之间的转移可带有标注，由三部分组成（每一部分都可省略），其语法为：**事件名 [条件] / 动作名**。

<img src="../../imgs/design-patterns/%E7%BB%9F%E4%B8%80%E5%BB%BA%E6%A8%A1%E8%AF%AD%E8%A8%80XML/fig-19-transition-label.png" alt="转移标签的三段式语法" style="zoom:67%;" />

在一个状态图中，一个状态也可以被细分为多个子状态，包含多个子状态的状态称为**复合状态**。

<img src="../../imgs/design-patterns/%E7%BB%9F%E4%B8%80%E5%BB%BA%E6%A8%A1%E8%AF%AD%E8%A8%80XML/fig-20-composite-state.png" alt="复合状态" style="zoom:67%;" />

在绘制对象的状态图时，需要考虑如下三个问题：

- 对象有哪些有意义的状态？
- 不同状态下对象具有哪些行为？
- 这些状态之间如何转换？

### 状态图实例

某信用卡系统账户具有使用状态和冻结状态，其中使用状态又包括正常状态和透支状态两种子状态。如果账户余额小于零则进入透支状态，透支状态时既可以存款又可以取款，但是透支金额不能超过 5000 元；如果余额大于零则进入正常状态，正常状态时既可以存款又可以取款；如果连续透支 100 天，则进入冻结状态，冻结状态下既不能存款又不能取款，必须要求银行工作人员解冻。用户可以在使用状态或冻结状态下请求注销账户。根据上述要求，绘制账户类的状态图。

实例解析：

<img src="../../imgs/design-patterns/%E7%BB%9F%E4%B8%80%E5%BB%BA%E6%A8%A1%E8%AF%AD%E8%A8%80XML/fig-21-state-account.png" alt="账户类状态图" style="zoom:67%;" />

## 小结：从一段需求到三张图

本章的三种图对应三个问题，按顺序问下来，一张设计稿就成型了：

1. **有哪些东西？各自什么关系？** → 类图（`+`/`-` 定可见性，空心菱形定整体-部分，实心菱形定同生共死，虚/实线定"用一下"还是"长期持有"）
2. **一次调用怎么走？控制权经过谁？** → 顺序图（实线调用、虚线返回、激活框画出控制权；跨层约束写在 `Note` 里）
3. **哪个对象有多个状态？** → 状态图（复合状态框住子状态，转移写成"事件 [条件] / 动作"）

以及一条容易忽略的分工：**类图是静态的，永远画不出"谁先调谁"；顺序图是动态的，永远画不出"类怎么复用"**。两者不能互相替代——这也是本系列每篇模式笔记里，结构图旁边总要配一张时序图的原因。
