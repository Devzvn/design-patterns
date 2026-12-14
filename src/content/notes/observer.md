---
title: 观察者模式
section: 行为型模式
order: 25
description: 一对多依赖下的自动通知机制，从发布订阅到事件驱动。
published: false
---

## 观察者模式简介

### 模式动机

<img src="../../imgs/design-patterns/%E8%A7%82%E5%AF%9F%E8%80%85%E6%A8%A1%E5%BC%8F/image-20250607161320512.png" alt="image-20250607161320512" style="zoom: 50%;" />

建立一种**对象与对象之间的依赖关系，一个对象发生改变时将自动通知其他对象，其他对象将相应做出反应**。在此，发生改变的对象称为**观察目标**，而被通知的对象称为**观察者**，**一个观察目标可以对应多个观察者**，而且这些观察者之间没有相互联系，**可以根据需要增加和删除观察者，使得系统更易于扩展**，这就是观察者模式的模式动机。

### 模式定义

观察者模式：定义对象间的一种**一对多依赖关系**，使得**每当一个对象状态发生改变**时，其**相关依赖对象皆得到通知并被自动更新**。观察者模式又叫做发布-订阅（Publish/Subscribe）模式、模型-视图（Model/View）模式、源-监听器（Source/Listener）模式或从属者（Dependents）模式。观察者模式是一种对象行为型模式。

> Observer Pattern: Define a **one-to-many dependency** between objects so that when **one object changes state, all its dependents are notified and updated automatically**.

### 模式结构

```mermaid
classDiagram
    direction TB
    class Subject {
        +attach(obs)
        +detach(obs)
        +notify()
    }
    class Observer {
        <<interface>>
        +update()
    }
    class ConcreteSubject {
        -subjectState
        +getState()
        +setState()
    }
    class ConcreteObserver {
        -observerState
        +update()
    }

    Subject --> Observer : observers
    Subject <|-- ConcreteSubject
    Observer <|.. ConcreteObserver
    ConcreteObserver --> ConcreteSubject : subject
```

观察者模式包含如下角色：

- Subject: 目标
- ConcreteSubject: 具体目标
- Observer: 观察者
- ConcreteObserver: 具体观察者

### 模式代码实现

Subject 类代码实现：

```Java
public abstract class Subject {
    protected ArrayList observers = new ArrayList();
    public abstract void attach(Observer observer);
    public abstract void detach(Observer observer);
    public abstract void notify();
} 
```

ConcreteSubject 类代码实现：

```Java
public class ConcreteSubject extends Subject 
    public void attach(Observer observer) {
        observers.add(observer);
    }

    public void detach(Observer observer) {
        observers.remove(observer);
    }

    public void notify() {
        for(Object obs:observers) {
            ((Observer) obs).update();
        }
    }	
} 
```

Observer 类代码实现：

```Java
public interface Observer {
	public void update();
} 
```

ConcreteObserver 类代码实现：

```Java
public class ConcreteObserver implements Observer {
	public void update() {
		//具体更新代码
	}
} 
```

Client 代码实现：

```Java
public class Client {
    public static void mian(String[] args) {
        Subject subject = new ConcreteSubject();
        Observer observer = new ConcreteObserver();
        subject.attach(observer);
        subject.notify(); 
    }
}
```

## 模式分析

观察者模式描述了**如何建立对象与对象之间的依赖关系**，如何构造满足这种需求的系统。

这一模式中的关键对象是观察目标和观察者，**一个目标可以有任意数目的与之相依赖的观察者，一旦目标的状态发生改变，所有的观察者都将得到通知**。

作为对这个通知的响应，每个观察者都将即时更新自己的状态，以与目标状态同步，这种交互也称为**发布-订阅**（publish-subscribe）。目标是通知的发布者，它发出通知时并不需要知道谁是它的观察者，可以有任意数目的观察者订阅它并接收通知。

## 模式优缺点

### 模式优点

- 观察者模式可以**实现表示层和数据逻辑层的分离**，并定义了稳定的消息更新传递机制，抽象了更新接口，使得可以有各种各样不同的表示层作为具体观察者角色。
- 观察者模式在观察目标和观察者之间**建立一个抽象的耦合**。
- 观察者模式**支持广播通信**。
- 观察者模式**符合“开闭原则”的要求**。

### 模式缺点

- 如果一个观察目标对象有很多直接和间接的观察者的话，**将所有的观察者都通知到会花费很多时间**。
- 如果在观察者和观察目标之间有**循环依赖**的话，观察目标会触发它们之间进行循环调用，**可能导致系统崩溃**。
- 观察者模式**没有相应的机制让观察者知道所观察的目标对象是怎么发生变化的**，而仅仅只是知道观察目标发生了变化。

## 模式适用环境

- 一个抽象模型有两个方面，其中**一个方面依赖于另一个方面**。将这些方面**封装在独立的对象中使它们可以各自独立地改变和复用**。
- **一个对象的改变将导致其他一个或多个对象也发生改变**，而**不知道具体有多少对象将发生改变**，可以降低对象之间的耦合度。
- **一个对象必须通知其他对象，而并不知道这些对象是谁**。
- **需要在系统中创建一个触发链**，A对象的行为将影响B对象，B对象的行为将影响C对象……，可以使用观察者模式创建一种**链式触发机制**。

## 模式实例——猫、狗与老鼠

### 案例介绍

假设猫是老鼠和狗的观察目标，老鼠和狗是观察者，猫叫老鼠跑，狗也跟着叫，使用观察者模式描述该过程。

### 案例解析

```mermaid
classDiagram
    direction TB
    class MySubject {
        <<abstract>>
        #observers : ArrayList
        +attach(obs) void
        +detach(obs) void
        +cry() void
    }
    class MyObserver {
        <<interface>>
        +response() void
    }
    class Cat {
        +cry() void
    }
    class Mouse {
        +response() void
    }
    class Dog {
        +response() void
    }

    MySubject --> MyObserver : observers
    MySubject <|-- Cat
    MyObserver <|.. Mouse
    MyObserver <|.. Dog
```

### 案例代码

## 模式应用

（1）JDK1.1版本及以后的各个版本中，事件处理模型采用基于观察者模式的**委派事件模型**（Delegation Event Model，DEM）。

在DEM中，事件的发布者称为**事件源**（Event Source），而订阅者叫做**事件监听器**（Event Listener），在这个过程中还可以通过**事件对象**（Event Object）来传递与事件相关的信息，可以在事件监听者的实现类中实现事件处理，因此事件监听对象又可以称为事件处理对象。

事件源对象、事件监听对象（事件处理对象）和事件对象构成了Java事件处理模型的三要素。

（2）除了AWT中的事件处理之外，Java语言解析XML的技术SAX2以及Servlet技术的事件处理机制都基于DEM，它们都是观察者模式的应用。

（3）观察者模式在软件开发中应用非常广泛，如某电子商务网站可以在执行发送操作后给用户多个发送商品打折信息，某团队战斗游戏中某队友牺牲将给所有成员提示等等，**凡是涉及到一对一或者一对多的对象交互场景都可以使用观察者模式**。 

## 模式扩展

### Java语言提供的对观察者模式的支持

在JDK的java.util包中，提供了Observable类以及Observer接口，它们构成了Java语言对观察者模式的支持。

```mermaid
classDiagram
    direction TB
    class Observable {
        -changed : boolean
        -obs : Vector
        +Observable()
        +addObserver(o) void
        +deleteObserver(o) void
        +notifyObservers() void
        +notifyObservers(arg) void
        +deleteObservers() void
        +setChanged() void
        +clearChanged() void
        +hasChanged() boolean
        +countObservers() int
    }
    class Observer {
        <<interface>>
        +update(o, arg) void
    }
    class ConcreteObservable
    class ConcreteObserver {
        +update(o, arg) void
    }

    Observable --> Observer : obs
    Observable <|-- ConcreteObservable
    Observer <|.. ConcreteObserver
```

### MVC模式

MVC模式是一种架构模式，它包含三个角色：模型（Model），视图（View）和控制器（Controller）。观察者模式可以用来实现MVC模式，观察者模式中的观察目标就是MVC模式中的模型（Model），而观察者就是MVC中的视图（View），控制器（Controller）充当两者之间的中介者（Mediator）。当模型层的数据发生改变时，视图层将自动改变其显示内容。

<img src="../../imgs/design-patterns/%E8%A7%82%E5%AF%9F%E8%80%85%E6%A8%A1%E5%BC%8F/mvc-design-placing-controller-model-view.gif" alt="img" style="zoom: 67%;" />
