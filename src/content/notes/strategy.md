---
title: 策略模式
section: 行为型模式
order: 31
description: 把可替换算法封装成策略族，让变化独立于使用它的客户。
published: false
---

## 策略模式简介

### 模式动机

完成一项任务，往往可以有多种不同的方式，每一种方式称为一个策略，我们**可以根据环境或者条件的不同选择不同的策略来完成该项任务**。

在软件开发中也常常遇到类似的情况，实现某一个功能有多个途径，此时可以使用一种设计模式来使得系统可以灵活地选择解决途径，也能够方便地增加新的解决途径。

<img src="../../imgs/design-patterns/%E7%AD%96%E7%95%A5%E6%A8%A1%E5%BC%8F/image-20250606224833087.png" alt="image-20250606224833087" style="zoom:50%;" />

在软件系统中，有许多算法可以实现某一功能，如查找、排序等，一种常用的方法是**硬编码（Hard Coding）**在一个类中，如需要提供多种查找算法，可以**将这些算法写到一个类中**，在该类中提供多个方法，每一个方法对应一个具体的查找算法；当然也可以**将这些查找算法封装在一个统一的方法中，通过if…else…等条件判断语句来进行选择**。这两种实现方法我们都可以称之为硬编码，**如果需要增加一种新的查找算法，需要修改封装算法类的源代码**；更换查找算法，也需要修改客户端调用代码。**在这个算法类中封装了大量查找算法，该类代码将较复杂，维护较为困难**。

除了提供专门的查找算法类之外，还可以在客户端程序中直接包含算法代码，这种做法更不可取，将导致客户端程序庞大而且难以维护，如果存在大量可供选择的算法时问题将变得更加严重。

为了解决这些问题，**可以定义一些独立的类来封装不同的算法，每一个类封装一个具体的算法，在这里，每一个封装算法的类我们都可以称之为策略（Strategy）**，为了保证这些策略的一致性，一般会用一个**抽象的策略类来做算法的定义，而具体每种算法则对应于一个具体策略类**。

### 模式定义

策略模式：策略模式(Strategy Pattern)：定义一系列算法，将**每一个算法封装起来**，并让它们可以相互替换。策略模式**让算法独立于使用它的客户而变化**，也称为政策模式(Policy)。策略模式是一种对象行为型模式。

> Strategy Pattern: Define **a family of algorithms, encapsulate each one**, and **make them interchangeable**. Strategy lets the algorithm vary independently from clients that use it.

### 模式结构

```mermaid
classDiagram
    direction TB
    class Context {
        -strategy : Strategy
        +algorithm()
    }
    class Strategy {
        <<abstract>>
        +algorithm()
    }
    class ConcreteStrategyA {
        +algorithm()
    }
    class ConcreteStrategyB {
        +algorithm()
    }

    Context o-- Strategy : strategy
    Strategy <|-- ConcreteStrategyA
    Strategy <|-- ConcreteStrategyB
```

**策略模式包含如下角色：**

- Context：环境类
- Strategy：抽象策略类
- ConcreteStrategy：具体策略类

策略模式是一个比较容易理解和使用的设计模式，**策略模式是对算法的封装，它把算法的责任和算法本身分割开，委派给不同的对象管理**。策略模式通常**把一个系列的算法封装到一系列的策略类里面**，作为一个抽象策略类的子类。用一句话来说，就是“准备一组算法，并将每一个算法封装起来，使得它们可以互换”。

### 模式代码实现

Context 类代码：

```Java
public class Context {
    private Strategy strategy;

    public void setStrategy(Strategy strategy) {
        this.strategy = strategy;
    }

    public void algorithm() {
        strategy.algorithm();
    }
} 
```

Strategy 类代码：

```Java
public abstract class Strategy {
    public abstract void algorithm();  
} 

```

ConcreteStrategyA 类代码：

```Java
public class ConcreteStrategyA extends Strategy {
    public void algorithm() {
        //算法A
    }
} 
```

ConcreteStrategyB 类代码：

```java 
public class ConcreteStrategyB extends Strategy {
    public void algorithm() {
        //算法B
    }
} 
```

策略模式的调用顺序示意图如下：

<img src="../../imgs/design-patterns/%E7%AD%96%E7%95%A5%E6%A8%A1%E5%BC%8F/image-20250606223925016.png" alt="image-20250606223925016" />

## 模式分析

### 策略模式的功能

策略模式的功能是把具体的算法实现从具体的业务处理中独立处理，把它们实现成为单独的算法类，从而形成一系列的算法，并让这些算法可以相互替换。

> 策略模式的重心不是如何来实现算法，而是如何组织、调用这些算法，从而让程序结构更灵活，具有更好的维护性和扩展性。

### 策略模式和IF-ELSE语句

策略模式最常见的应用场景，就是替换代码中**不断膨胀的 if-else（或 switch）分支**。但两者并不是简单的“谁替代谁”，关键在于**变化点被放在哪里**。

先看一段典型的硬编码实现——根据会员类型计算折后价：

```Java
public double calculate(int type, double price) {
    if (type == 1) {
        return price * 0.9;      //普通会员
    } else if (type == 2) {
        return price * 0.8;      //银卡会员
    } else if (type == 3) {
        return price * 0.7;      //金卡会员
    }
    return price;
}
```

这段代码的问题不在于“用了 if-else”，而在于**每增加一种会员类型，都必须修改这个方法**，而且所有折扣算法被塞进同一个方法里，职责混杂、无法单独测试、无法复用。

用策略模式改写后，“怎么算”被分散到各个策略类，“选哪个”集中到一处查找：

```Java
public interface DiscountStrategy {
    double discount(double price);
}

public class SilverStrategy implements DiscountStrategy {
    public double discount(double price) {
        return price * 0.8;
    }
}

public class DiscountContext {
    //用映射表替代分支判断，新增类型只需注册一行
    private static final Map<Integer, DiscountStrategy> STRATEGIES = new HashMap<>();

    static {
        STRATEGIES.put(1, new NormalStrategy());
        STRATEGIES.put(2, new SilverStrategy());
        STRATEGIES.put(3, new GoldStrategy());
    }

    public static double calculate(int type, double price) {
        DiscountStrategy strategy = STRATEGIES.get(type);
        return strategy == null ? price : strategy.discount(price);
    }
}
```

两者的取舍可以对照如下：

| 比较维度 | if-else 硬编码 | 策略模式 |
| -------- | -------------- | -------- |
| 新增一种算法 | 修改原方法，违反开闭原则 | 新增策略类并注册，不改原有代码 |
| 算法的可测试性 | 只能整体测试 | 每个策略可独立单元测试 |
| 代码可读性 | 分支少时更直观 | 分支多时结构更清晰 |
| 类与对象的数量 | 少 | 明显增多，需要额外管理 |
| 运行效率 | 略高（无对象开销） | 略低（需创建/查找策略对象） |

需要强调的是，**策略模式并没有真正消灭判断**，它只是把“判断”从业务方法里挪到了策略的选择处（客户端、工厂或配置）。如果判断条件本身是一组会变的业务规则，还可以进一步用表驱动、反射配合配置文件来消除选择逻辑。

> 反过来也要警惕：**分支只有两三个且长期稳定时，if-else 是更好的选择**。为了三个分支引入四个类，属于典型的过度设计——设计模式的价值在于应对“变化”，没有变化就不需要抽象。

## 模式优缺点

### 模式优点

- 策略模式提供了**对“开闭原则”的完美支持**，用户可以在不修改原有系统的基础上选择算法或行为，也可以灵活地增加新的算法或行为。
- 策略模式**提供了管理相关的算法族的办法**。
- 策略模式提供了可以替换继承关系的办法。
- 使用策略模式可以**避免使用多重条件转移语句**。

### 模式缺点

- 客户端**必须知道所有的策略类**，并自行决定使用哪一个策略类。
- 策略模式**将造成产生很多策略类**，可以通过使用享元模式在一定程度上减少对象的数量。

## 模式适用环境

- 如果在一个系统里面有许多类，**它们之间的区别仅在于它们的行为**，那么使用策略模式可以动态地让一个对象在许多行为中选择一种行为。
- 一个系统**需要动态地在几种算法中选择一种**。
- 如果**一个对象有很多的行为**，如果不用恰当的模式，这些行为就只好使用**多重的条件选择语句**来实现。
- 不希望客户端知道复杂的、与算法相关的数据结构，**在具体策略类中封装算法和相关的数据结构**，提高算法的保密性与安全性。

## 模式实例——旅游出行策略 

### 案例介绍

旅游出行方式可以有多种，如可以乘坐飞机旅游，也可以乘火车旅游，如果有兴趣自行车游也是一种极具乐趣的出行方式。不同的旅游出行方式有不同的实现过程，客户根据自己的需要选择一种合适的旅游方式。在本实例中我们用策略模式来模拟这一过程。

### 案例解析

```mermaid
classDiagram
    direction TB
    class Person {
        -strategy : TravelStrategy
        +setStrategy(strategy) void
        +travel() void
    }
    class TravelStrategy {
        <<interface>>
        +travel() void
    }
    class AirplaneStrategy {
        +travel() void
    }
    class TrainStrategy {
        +travel() void
    }
    class BicycleStrategy {
        +travel() void
    }

    Person o-- TravelStrategy : strategy
    TravelStrategy <|.. AirplaneStrategy
    TravelStrategy <|.. TrainStrategy
    TravelStrategy <|.. BicycleStrategy
```

### 案例代码

TravelStrategy 类：

```Java
public interface TravelStrategy {
	public void travelMethod();
}
```

AirplaneStrategy 类：

```java 
public class AirplaneStrategy implements TravelStrategy {	
    public void travelMethod() {
		System.out.println("飞机游！");
	}
}
```

TrainStrategy 类：

```Java
public class TrainStrategy implements  TravelStrategy {
	public void travelMethod() {
		System.out.println("火车游！");
	}
}
```

BicycleTravelStrategy 类：

```Java
public class BicycleTravelStrategy implements  TravelStrategy {
	public void travelMethod() {
		System.out.println("自行车游！");
	}
}
```

Person 类：

```Java
public class Person {
    private TravelStrategy strategy;
    
    public Person(TravelStrategy strategy) {
        this.strategy = strategy;
    }
    
    public void travelMethod() {
        strategy.travelMethod();
    }
}
```

Client 类：

```Java
class Client {
	public static void main(String args[]) {
		Person person = new Person(new TrainStrategy());
        person.travelMethod();
	}
}
```

代码仓库：Strategy

## 模式应用

（1）Java SE的容器布局管理就是策略模式应用的一个经典实例。 

```mermaid
classDiagram
    direction TB
    class Container
    class JComponent
    class JPanel
    class LayoutManager {
        <<interface>>
    }
    class FlowLayout
    class GridLayout
    class LayoutManager2 {
        <<interface>>
    }
    class BorderLayout
    class GridBagLayout
    class CardLayout

    Container o-- LayoutManager
    Container <|-- JComponent
    JComponent <|-- JPanel
    LayoutManager <|.. FlowLayout
    LayoutManager <|.. GridLayout
    LayoutManager <|.. LayoutManager2
    LayoutManager2 <|.. BorderLayout
    LayoutManager2 <|.. GridBagLayout
    LayoutManager2 <|.. CardLayout
```

（2）在微软公司提供的演示项目PetShop 4.0中使用策略模式来处理同步订单和异步订单的问题。

在Petshop 4.0的BLL子项目中有一个OrderAsynchronous类和一个OrderSynchronous类，它们都继承自IOrderStrategy。OrderSynchronous以一种同步的方式处理订单，而OrderAsynchronous先将订单放在队列里，然后再对队列里的订单进行处理，以一种异步方式对订单进行处理。而在BLL中的Order类里通过反射机制从配置文件中读取策略配置的信息以决定到底是使用哪种订单处理方式。只需要修改配置文件即可更改订单处理方式，提高了系统的灵活性。

## 模式扩展

### 策略模式与状态模式

- 可以**通过环境类状态的个数**来决定是使用策略模式还是状态模式。
- **策略模式的环境类自己选择一个具体策略类，具体策略类无须关心环境类**；而状态模式的环境类由于外在因素需要放进一个具体状态中，以便通过其方法实现状态的切换，因此环境类和状态类之间存在一种双向的关联关系。
- 使用策略模式时，**客户端需要知道所选的具体策略是哪一个**，而使用状态模式时，客户端无须关心具体状态，环境类的状态会根据用户的操作自动转换。
- 如果系统中某个类的对象存在多种状态，不同状态下行为有差异，而且这些**状态之间可以发生转换时使用状态模式**；如果系统中某个类的某一行为存在多种实现方式，而且**这些实现方式可以互换时使用策略模式**。
