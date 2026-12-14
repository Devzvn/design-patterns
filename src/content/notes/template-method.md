---
title: 模板方法模式
section: 行为型模式
order: 21
description: 父类固定算法骨架、子类只填步骤：好莱坞原则的教科书写法。
published: false
---

## 模板方法模式简介

### 模式动机

<img src="../../imgs/design-patterns/%E6%A8%A1%E6%9D%BF%E6%96%B9%E6%B3%95%E6%A8%A1%E5%BC%8F/fig-1-motivation.png" alt="同一个流程，不同的内容" style="zoom:41%;" />

先看一个常见的烂摊子。系统里要导出用户报表、订单报表、库存报表，每份报表都要走“取数 → 校验 → 格式化 → 落文件 → 记日志”。三个类各写一遍，这五步就重复了三份；后来产品要求“所有导出都必须先做一次权限校验”，你就得打开三个文件改三处，漏一处就是一个线上事故。

真正的问题不是某一步写错了，而是：**流程是固定的，只有内容是变化的，而固定的那部分被复制了 N 份**。上面那张图说的也是同一件事——请客吃饭，不管是吃面条还是吃满汉全席，流程都是“点单 → 吃东西 → 买单”，会变的只有“吃什么、花多少钱”。模板方法要做的，就是把这条固定流程收进父类，只把“吃什么”留给子类。

模板方法模式是**基于继承的代码复用基本技术**，模板方法模式的结构和用法也是面向对象设计的核心之一。在模板方法模式中，**可以将相同的代码放在父类中，而将不同的方法实现放在不同的子类中。**

在模板方法模式中，我们需要准备一个抽象类，**将部分逻辑以具体方法以及具体构造函数的形式实现**，然后**声明一些抽象方法来让子类实现剩余的逻辑**。**不同的子类可以以不同的方式实现这些抽象方法，从而对剩余的逻辑有不同的实现**，这就是模板方法模式的用意。模板方法模式体现了面向对象的诸多重要思想，是一种使用频率较高的模式。

### 模式定义

**模板方法模式（Template Method Pattern）**：定义一个操作中**算法的骨架**，而将一些步骤**延迟到子类**中。模板方法使得子类**可以不改变一个算法的结构即可重定义该算法的某些特定步骤**。

> Template Method Pattern: Define the skeleton of an algorithm in an operation, deferring some steps to subclasses. Template Method lets subclasses redefine certain steps of an algorithm without changing the algorithm's structure.

它是**类行为型模式**。注意“类”这个限定：整个模式只靠编译期的继承关系连接父子类，运行期不产生任何对象间的关联，所以它属于“类模式”，而不是策略、状态那样的“对象模式”。这一点直接决定了它的能力边界——**换实现只能在编译期选子类，运行期换不了**（后文“什么时候不该用”会再提）。该模式没有其他通用别名。

### 模式结构

模板方法模式是一种类的行为型模式，在它的结构图中**只有类之间的继承关系，没有对象关联关系。**

```mermaid
classDiagram
    direction TB
    class AbstractClass {
        <<abstract>>
        +templateMethod() void
        +primitiveOperation1() void
        +primitiveOperation2() void
        +primitiveOperation3() void
        #hook() boolean
    }
    class ConcreteClass {
        +primitiveOperation1() void
        +primitiveOperation2() void
        +primitiveOperation3() void
    }
    class Client {
        +main() void
    }

    AbstractClass <|-- ConcreteClass
    Client ..> AbstractClass
```

**模板方法模式包含如下角色：**

- AbstractClass：**抽象类**，用来定义算法骨架和原语操作，具体的子类通过重定义这些原语操作来实现一个算法的各个步骤。在这个类里面，还可以提供算法中通用的实现。

- ConcreteClass：**具体实现类**，用来实现算法骨架中的某些步骤，完成与特定子类相关的功能。

图中另外两处不是本模式的必需角色，但值得注意：`# hook()` 是**可选钩子**，父类给了默认实现、子类按需覆盖（见「模板的写法」一节）；`Client` 与 `AbstractClass` 之间画的是**依赖**（虚线）而不是关联——客户端并不持有父类的字段，它只是 new 一个具体子类、再按父类类型调用 `templateMethod()`。整个模式里唯一的一条实线，是子类到父类的泛化。

客户端从头到尾只认 `AbstractClass`，只调那一个 `templateMethod()`；模板方法在父类内部按序调用各步骤，其中原语操作在运行时被动态绑定到 `ConcreteClass` 的实现上。**发起调用的是父类，真正执行的是子类**——这就是下一节要讲的好莱坞原则。

### 模式代码实现

**典型的抽象类代码如下所示：**

```Java
/**
 * 定义模板方法、原语操作等的抽象类
 */
public abstract class AbstractClass{
    
    /**
     * 模板方法，定义算法骨架
     */
    public final void templateMethod() {
        primitiveOperation1();
        primitiveOperation2();
        primitiveOperation3();
    }
    
    /*
     * 原语操作1，所谓原语操作就是抽象的操作，必须要由子类提供实现
     */
    protected abstract void primitiveOperation1();
    
    /*
     * 原语操作2
     */
    protected abstract void primitiveOperation2();
    
    /*
     * 原语操作3
     */
    protected abstract void primitiveOperation3();
}
```

**典型的具体实现类代码如下所示：**

```Java
/**
 * 具体实现类，实现原语操作
 */
public class ConcreteClass extends AbstractClass{
    
    @Override
    protected void primitiveOperation1() {
        System.out.println("步骤 1：取数");
    }
    
    @Override
    protected void primitiveOperation2() {
        System.out.println("步骤 2：校验");
    }
    @Override
    protected void primitiveOperation3() {
        System.out.println("步骤 3：格式化");
    }
} 
```

> 这里有两个细节值得单独说：原语操作必须带 `abstract`（只声明不实现的方法，在 Java 里不写 `abstract` 就编译不过）；而 `templateMethod()` 加了 `final`——骨架一旦允许子类覆盖，模板方法就退化成一个没人管的普通父类方法，模式也就失效了。

**Client 类：**

```Java
public class Client {
    public static void main(String[] args) {
        // 声明父类型、实例化子类型：里氏替换与动态绑定都写在这一行里
        AbstractClass instance = new ConcreteClass();
        instance.templateMethod();
    }
}
```

注意 `Client` 从头到尾没有调用过那三个 `primitiveOperationX()`——它们是被 `templateMethod()` 叫起来的。输出顺序恒为 1 → 2 → 3，换任何子类都改不了这个顺序。

## 模式分析

### 模板方法模式的功能

**模板方法模式的功能在于固定算法骨架，而让具体算法实现可扩展。**

这在实际应用中非常广泛，尤其是在设计框架级功能的时候非常有用。框架定义好了算法的步骤，在合适的点让开发人员进行扩展，实现具体的算法。比如在 DAO 实现中设计通用的增删改查功能。

模板方法模式还额外提供了一个好处，就是**可以控制子类的扩展**。因为在父类中定义好了算法的步骤，只是在某几个固定的点才会调用到被子类实现的方法，因此也就只允许在这几个点来扩展功能。这些可以被子类覆盖以扩展功能的方法通常被称为“钩子”方法。

一句话概括这里的分工：**父类掌握“什么时候做什么”，子类只回答“这一步怎么做”**。因为流程写在父类里，新增一种实现只需新增子类、不必碰流程；也正因为流程写在父类里，想把“校验”挪到“取数”之前就得动父类——收益和代价出自同一个设计决定，这也是后面“算法骨架不容易升级”这条缺点的根源。

### 好莱坞原则

在模板方法模式中，子类不显式调用父类的方法，而是通过覆盖父类的方法来实现某些具体的业务逻辑，**父类控制对子类的调用**，这种机制被称为**好莱坞原则(Hollywood Principle)**，好莱坞原则的定义为：**“不要给我们打电话，我们会给你打电话(Don‘t call us, we’ll call you)”。**

在模板方法模式中，好莱坞原则体现在：**子类不需要调用父类，而通过父类来调用子类**，将某些步骤的实现写在子类中，由父类来控制整个过程。 

**那么，在 Java 里面能实现这样功能的理论依据在哪里呢？**

理论依据就在于 Java 的动态绑定采用的是“后期绑定”技术，对于出现子类覆盖父类方法的情况，在编译时是看数据类型，运行时则看实际的对象类型（new 操作符后跟的构造方法是哪个类的）。一句话：**new 谁就调用谁的方法**。

因此在使用模板方法模式的时候，虽然用的数据类型是模板类型，但是在创建类实例的时候是创建的具体的子类的实例，在调用的时候，会被动态绑定到子类的方法上，从而实现反向控制。其实在写父类的时候，它调用的方法是父类自己的抽象方法，只是在运行的时候被动态绑定到了子类的方法上。

从调用方向上看，整个过程是“发起在父类、执行在子类”：

```mermaid
sequenceDiagram
    autonumber
    participant C as Client
    participant P as AbstractClass
    participant S as ConcreteClass
    C->>P: templateMethod()
    activate P
    Note over P: 骨架在父类且为 final，子类改不了顺序
    P->>S: primitiveOperation1()
    S-->>P: 子类的实现
    P->>S: primitiveOperation2()
    S-->>P: 子类的实现
    P->>P: hookOperation()（默认实现，可被子类覆盖）
    P-->>C: 流程结束
    deactivate P
```

图里没有一条箭头是从 `ConcreteClass` 指向 `AbstractClass` 的——子类从不调用父类，它只是“被调用”。这就是“不要打给我们，我们会打给你”。

### 模式本质

**模板方法模式的本质：固定算法骨架。**

模板方法模式主要是通过指定模板，把算法步骤固定下来，至于谁来实现，模板可以自己提供实现，也可以由子类去实现。

通过固定算法骨架来约束子类的行为，并在特定的扩展点来让子类进行功能扩展，从而让程序既有很好的复用性，又有较好的扩展性。

### 对设计原则的体现

**模板方法很好地体现了开闭原则和里氏替换原则。**

首先从设计上分离变与不变，然后把不变的部分抽取出来，定义到父类中，比如算法骨架，一些公共的、固定的实现等。这些不变的部分被封闭起来，尽量不去修改它们。要想扩展新的功能，那就使用子类来扩展，通过子类来实现可变化的步骤，对于这种新增功能的做法是开放的。

其次，能够实现统一的算法骨架，通过切换不同的具体实现来切换不同的功能，个根本原因就是里氏替换原则，遵循这个原则，保证所有的子类实现的是同一个算法模板，并能在使用模板的地方，根据需要切换不同的具体实现。

## 模板的写法

通常在模板里面包含以下操作类型：

| 操作类型 | 典型修饰符 | 谁实现 | 子类能否改写 | 作用 |
| --- | --- | --- | --- | --- |
| 模板方法 | `public final` | 父类 | 否 | **定义算法骨架**，按序编排各个步骤 |
| 具体的操作 | `private` 或 `protected final` | 父类 | 否 | **在模板中直接实现某些步骤**。这些步骤固定、不怎么变化，可以当作公共功能；子类不需要访问就设 `private`，需要访问但不能改就设 `protected final` |
| 具体的 AbstractClass 操作 | `protected` | 父类 | 视情况 | **在模板中实现某些公共功能**供子类使用，一般不是算法步骤，而是辅助功能 |
| 原语操作 | `protected abstract` | 子类 | 必须实现 | **模板中定义的抽象操作**，是模板方法必须调用、但父类无法确定如何实现的步骤 |
| 钩子操作 | `protected`（带方法体） | 父类给默认实现 | 可选 | **提供默认实现的操作**，属于可扩展点但不是必须，子类可选择覆盖 |
| 工厂方法 | `protected abstract` | 子类 | 必须实现 | 模板需要对象实例时，把**构建对象的实现延迟到子类** |

修饰符怎么选，一条判据就够用：**只有本类用 → `private`；子类要用但绝不能被改写 → `protected final`；必须由子类决定 → `abstract`**。三档之外还有第四档“子类可以不管”——那就是钩子：父类给个默认实现，照常调用，子类想改再覆盖。

一个较为完整的模板定义示例如下：

```Java
/**
 * 一个较为完整的模板定义示例
 */
public abstract class AbstractTemplate {
    /**
     * 模板方法，定义算法骨架
     */
    public final void templateMethod(){
        //第一步
        this.operation1();
        //第二步
        this.operation2();
        //第三步
        this.doPrimitiveOperation1();
        //第四步
        this.doPrimitiveOperation2();
        //第五步
        this.hookOperation1();
    }
    
    /**
     * 具体操作1，算法中的步骤，固定实现，而且子类不需要访问
     */
    private void operation1() {
        System.out.println("步骤1：固定操作，子类既看不到也用不上");
    }
    
    /**
     * 具体操作2，算法中的步骤，固定实现，子类可能访问
     * 当然也可以定义为protected的，不可以被覆盖，因此是final的
     */
    protected final void operation2() {
        System.out.println("步骤2：固定操作，子类可用但改不了");
    }
    
    /**
     * 原语操作1，算法中的必要步骤，父类无法确定如何真正实现，需要子类来实现
     */
    protected abstract void doPrimitiveOperation1();
    
    /**
     * 原语操作2，算法中的必要步骤，父类无法确定如何真正实现，需要子类来实现
     */
    protected abstract void doPrimitiveOperation2();
    
    /**
     * 钩子操作，算法中的步骤，不一定需要，提供默认实现
     * 由子类选择并具体实现
     */
    protected void hookOperation1() {
        System.out.println("步骤5：默认钩子（子类不覆盖就执行这一行）");
    }
    
    /**
     * 工厂方法：模板需要对象实例时，把"造什么"延迟到子类
     */
    protected abstract Object createOneObject();
}
```

针对上面的示例，其中定义为 protected 的方法，可以根据需要进行调整，如果是允许所有的类都可以访问这些方法，那么可以把它们定义为 public 的，如果只是子类需要访问这些方法，那就使用 protected 的，都是可以的。

## 模式优缺点

### 模式优点

模板方法模式**在一个类中形式化地定义算法**，而**由它的子类实现细节的处理。**

模板方法模式是一种**代码复用的基本技术**，通过把子类的公共功能提炼和抽取，把公共部分放到模板中去实现。

模板方法模式导致一种**反向的控制结构**，通过一个父类调用其子类的操作，通过对子类的扩展增加新的行为，**符合“开闭原则”。**

### 模式缺点

每个不同的实现都需要定义一个子类，这会**导致类的个数增加**，系统更加庞大，设计也更加抽象。这笔代价换来的是职责的清晰：每个子类只管自己的那几步，符合“单一职责原则”，内聚性也随之提高——本质上是**用类的数量换职责的单一**，变体越多这笔账越划算，只有一两个变体时反而是亏的。

另外，模板方法模式的**算法骨架不容易升级**，模板方法模式最基本的功能就是通过模板的制定，把算法骨架完全固定下来。事实上模板和子类是非常耦合的，如果要对模板中的算法骨架进行变更，可能就会要求所有相关的子类进行相应的变化。所以抽取算法骨架的时候要特别小心，尽量确保是不会变化的部分才放到模板中。

## 模式适用环境

**在以下情况下可以使用模板方法模式：**

- 需要固定定义算法骨架，实现一个算法的不变的部分，并**将可变的行为留给子类来实现。**

- **各子类中公共的行为应被提取出来并集中到一个公共父类**中以避免代码重复。
- **对一些复杂的算法进行分割**，将其算法中固定不变的部分设计为模板方法和父类具体方法，而一些可以改变的细节由其子类来实现。
- 控制**子类的扩展。**

### 什么时候不该用

- **步骤很少、实现只有一两个**：总共两三个步骤、一个子类，模板会让简单流程凭空多出一层“父类调子类”的脑力负担，直接写一个类、或者一个接口两个实现更直白。
- **算法骨架本身会频繁变化**：模板与子类强耦合，改骨架就要动所有子类（见上文缺点第二条），此时应把“步骤组合”交给策略模式，用组合代替继承来拼装流程。
- **需要在运行时切换流程**：继承在编译期就把父子关系焊死了，`new` 完就换不了实现；要在运行期换算法，用策略或状态，别用模板方法硬扛。

判据一句话：**变的是“某几步怎么做”，还是“走哪条路”？** 前者用模板方法，后者用策略。

## 模式实例——数据库操作模板 

### 案例介绍

对数据库的操作一般包括连接、打开、使用、关闭等步骤，在数据库操作模板类中我们定义了 connDB()、openDB()、useDB()、closeDB()四个方法分别对应这四个步骤。对于不同类型的数据库（如 SQL Server 和 Oracle），其操作步骤都一致，只是连接数据库 connDB()方法有所区别，现使用模板方法模式对其进行设计。

### 案例解析

```mermaid
classDiagram
    direction TB
    class DBOperator {
        <<abstract>>
        +process() void
        +connDB() void
        +openDB() void
        +useDB() void
        +closeDB() void
    }
    class SQLServerDBOperator {
        +connDB() void
    }
    class OracleDBOperator {
        +connDB() void
    }

    DBOperator <|-- SQLServerDBOperator
    DBOperator <|-- OracleDBOperator
```

角色对应关系如图所示：`DBOperator` 是抽象类；`process()` 是模板方法，把“连接 → 打开 → 使用 → 关闭”的顺序固定下来；`openDB()`、`useDB()`、`closeDB()` 是父类直接实现的具体操作；只有 `connDB()` 是原语操作——SQL Server 和 Oracle 的连接方式不同，父类没法替子类决定，只能留给子类填空。

**反过来想**：如果不用模板方法，`SQLServerDBOperator` 和 `OracleDBOperator` 都得各自把 `process()` 里那四行调用抄一遍，调用顺序重复两份。哪天要求“所有数据库操作前先做一次健康检查”，你就得改两处；这个案例只有两个子类，还看得过来，多到五个就是事故现场。

### 案例代码

**DBOperator 抽象类：**

```Java
public abstract class DBOperator{
    public abstract void connDB();
    
    public void openDB() {
        System.out.println("打开数据库");
    }
   
    public void useDB() {
        System.out.println("使用数据库");
    }
   
    public void closeDB() {
        System.out.println("关闭数据库");	
    }
    
    // 模板方法：声明为 final，流程不允许子类改写
    public final void process() {
        connDB();
        openDB();
        useDB();
        closeDB();
    }
} 
```

**SQLServerDBOperator 实现类：**

```java
class SQLServerDBOperator extends DBOperator{
    public void connDB()
	{
		System.out.println("连接到SQL Server数据库");		
	}
}
```

**OracleDBOperator 实现类：**

```java 
class OracleDBOperator extends DBOperator{
	public void connDB(){
		System.out.println("连接到Oracle数据库");		
	}
}
```

Client 类：

```Java
public class Client{
	public static void main(String a[]) {
		DBOperator db1;
		
		db1 = new SQLServerDBOperator();
		db1.process();
		
        System.out.println("-----------------------");			
        db1 = new OracleDBOperator();
		db1.process();
	}
}
```

### 加一个钩子：让流程“可裁剪”

上面这个案例只有原语操作，还体现不出钩子的价值。假设新需求是“SQL Server 环境要记录操作日志，Oracle 的调试环境不需要”，最笨的做法是让两个子类各写一遍 `process()`；正确做法是在模板里开一个钩子，把“要不要记日志”变成一个可覆盖的判断：

```Java
public abstract class DBOperator{
    public abstract void connDB();
    public void openDB()  { System.out.println("打开数据库"); }
    public void useDB()   { System.out.println("使用数据库"); }
    public void closeDB() { System.out.println("关闭数据库"); }

    // 钩子：默认记日志，子类可以覆盖成 false
    protected boolean needLog() {
        return true;
    }

    public final void process() {
        connDB();
        openDB();
        useDB();
        closeDB();
        if (needLog()) {                 // 分支的判断权仍在父类手里
            System.out.println("记录操作日志");
        }
    }
}

class OracleDBOperator extends DBOperator{
    public void connDB() { System.out.println("连接到Oracle数据库"); }
    @Override
    protected boolean needLog() { return false; }   // 只改这一个点
}
```

钩子和原语操作的区别正在这里：原语操作**必须**实现，钩子**可以不实现**——父类给的默认实现就是“什么都不做”或“按默认来”。钩子让模板从“填空题”升级成“带条件分支的填空题”，但**分支判断依然留在父类**，这正是它和“把 if-else 甩给子类”的本质区别。

## 模式应用

**(1) 模板方法模式广泛应用于框架设计（如 Spring，Struts 等）中，以确保父类控制处理流程的逻辑顺序（如框架的初始化）。**

**(2) Java 单元测试工具 JUnit 中的 TestCase 类的设计：**

```Java
……
public void runBare() throws Throwable {
　setUp();
　try {
　　runTest();
　}
　finally {
　　tearDown();
　}
}
……
```

**(3) JDK 的 `java.util.AbstractList`：**

`indexOf()`、`lastIndexOf()`、`equals()`、`addAll(int, Collection)` 全都是基于 `get(int)` 和 `size()` 写出来的模板方法，而 `get()` 与 `size()` 是原语操作，由 `ArrayList`、`LinkedList` 分别实现。所以当你在 `ArrayList` 上调用 `indexOf()` 时，跑的其实是 `AbstractList` 里的循环：

```Java
// java.util.AbstractList（简化示意）
public int indexOf(Object o) {
    ListIterator<E> it = listIterator();
    if (o == null) {
        while (it.hasNext())
            if (it.next() == null) return it.previousIndex();
    } else {
        while (it.hasNext())
            if (o.equals(it.next())) return it.previousIndex();
    }
    return -1;
}
```

**(4) Servlet 的 `HttpServlet`：**

`service()` 是模板方法，按请求方法分派到 `doGet()`、`doPost()` 等钩子。你只写了 `doGet()` 却没写 `doPost()` 时，为什么访问会收到 405？因为父类给 `doPost()` 提供的默认实现返回了 `SC_METHOD_NOT_ALLOWED`——这是“钩子必须带默认实现”的教科书用法。

**(5) Spring 与 MyBatis：**

`AbstractApplicationContext#refresh()` 用一个方法串起 `prepareRefresh()`、`obtainFreshBeanFactory()`、`invokeBeanFactoryPostProcessors()`、`onRefresh()`、`finishRefresh()`，其中 `onRefresh()`、`finishRefresh()` 就是留给子类的钩子（`ClassPathXmlApplicationContext`、Spring Boot 的 `ServletWebServerApplicationContext` 都覆盖了它）。MyBatis 的 `BaseExecutor#query()` 调用 `doQuery()` 也是同一手法，`SimpleExecutor`、`ReuseExecutor` 各自填空。

**(6) 业务系统里的 DAO 基类：**把“开事务 → 执行 → 提交/回滚 → 释放连接”写在基类，子类只实现 `doExecute()`——也就是本文实例在现实工程里的版本。

> **今天还这么写吗**：模板方法的“形”还在，但钩子的“传法”变了。`JdbcTemplate#query(sql, RowMapper)` 不再要求你继承一个子类，而是把一个 lambda 当钩子传进去——用组合替代了继承，扩展成本从“新增一个类”降到“新增一个表达式”。Spring 的 `@Transactional` 更进一步，把“开事务 / 提交 / 回滚”这套模板直接交给代理生成，业务代码里连父类都看不见了。所以今天理解模板方法的价值，不在于手写模板类，而在于**看懂框架留给你的那些 `protected` 空方法是什么**：它们全都是钩子。

## 模式扩展

### 关于继承的讨论 

模板方法模式鼓励我们**恰当使用继承**，此模式可以用来改写一些拥有相同功能的相关类，**将可复用的一般性的行为代码移到父类里面**，而将特殊化的行为代码移到子类里面。这也进一步说明，虽然继承复用存在一些问题，但是在某些情况下还是可以给开发人员带来方便，**模板方法模式就是体现继承优势的模式之一。**

### 模板方法模式和策略模式

这两个模式的功能有些相似，但是是有区别的。

从表面上看，两个模式都能实现算法的封装，但是模板方法封装的是算法的骨架，这个算法骨架是不变的，变化的是算法中某些步骤的具体实现；而策略模式是把某个步骤的具体实现算法封装起来，所有封装的算法对象是等价的，可以相互替换。

因此，可以在模板方法中使用策略模式：把那些变化的算法步骤抽成策略接口，具体选哪个策略由外部决定，而整体的算法步骤（也就是算法骨架）仍由模板方法定义。**模板管流程，策略管其中某一步**，两者是叠加而非替代的关系。

三者的差别用一张表就能看清：

| 维度 | 模板方法 | 策略 | 工厂方法 |
| --- | --- | --- | --- |
| 复用手法 | 继承：父类定骨架，子类填步骤 | 组合：Context 持有一个 Strategy | 继承：子类决定造哪个产品 |
| 变化的部分 | 算法中的某几步 | 整个算法（或某一步的所有实现） | 产品的具体类型 |
| 绑定时机 | 编译期，选子类 | 运行期，`setStrategy()` 换 | 编译期，选具体工厂 |
| 客户端需要知道 | 只知道抽象类 | 必须知道并主动选择具体策略 | 只知道工厂接口 |
| 类数量增长 | 每个变体 +1 个子类 | 每个算法 +1 个策略类 | 每个产品 +1 组工厂/产品类 |
| 典型实例 | `HttpServlet#service`、`JdbcTemplate` | `Comparator`、`RejectedExecutionHandler` | `Collection#iterator` |

判据也很短：**骨架固定、某几步可变 → 模板方法；整段算法可换、还要运行时切换 → 策略。** 两者经常一起出现，模板负责“流程”，策略负责“流程里的某一步”。

### 模板方法模式和工厂方法模式

这两个模式可以配合使用。

模板方法模式可以通过工厂方法来获取需要调用的对象。

## 小结

**一句话**：模板方法 = 父类写好流程、子类负责填空；填空点分两种，必须填的叫原语操作，可选填的叫钩子。

**三句判据**：

1. 想复用“流程”而不是复用“代码片段” → 模板方法；
2. 需要运行期换算法 → 策略，别用继承硬扛；
3. 看到框架里成片的 `protected` 空方法，那是留给你的钩子，不是让你把整个框架继承下来。

**练习**：

- 把本文的 `DBOperator` 改成“连接池版”：`connDB()` 从池里借连接、`closeDB()` 归还连接，模板方法 `process()` 需要改吗？为什么？
- 给实例加一个 `protected void onError(Exception e)` 钩子，让不同数据库在异常时打印各自的排查提示，验证“流程不动、只加扩展点”。
