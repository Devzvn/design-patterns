---
title: 享元模式
section: 结构型模式
order: 17
description: 拆分共享与变化的状态，用对象复用支撑海量细粒度对象。
published: false
---

## 享元模式

### 模式动机

面向对象技术可以很好地解决一些灵活性或可扩展性问题，但在很多情况下需要在系统中增加类和对象的个数。**当对象数量太多时，将导致运行代价过高，带来性能下降等问题。**

**享元模式**正是为解决这一类问题而诞生的。**享元模式通过共享技术实现相同或相似对象的重用。**

<img src="../../imgs/design-patterns/%E4%BA%AB%E5%85%83%E6%A8%A1%E5%BC%8F/image-20200202231636274.png" alt="image-20200202231636274" style="zoom:67%;" /> 

在享元模式中**可以共享的相同内容称为内部状态(Intrinsic State)，而那些需要外部环境来设置的不能共享的内容称为外部状态(Extrinsic State)**，由于区分了内部状态和外部状态，因此可以通过设置不同的外部状态使得相同的对象可以具有一些不同的特征，而相同的内部状态是可以共享的。

在享元模式中通常会出现工厂模式，需要**创建一个享元工厂来负责维护一个享元池（Flyweight Pool）用于存储具有相同内部状态的享元对象。**

在享元模式中共享的是享元对象的内部状态，外部状态需要通过环境来设置。在实际使用中，能够共享的内部状态是有限的，因此**享元对象一般都设计为较小的对象，它所包含的内部状态较少，这种对象也称为细粒度对象。享元模式的目的就是使用共享技术来实现大量细粒度对象的复用。**

### 模式定义

**享元模式（Flyweight Pattern）**：运用**共享技术**有效地支持大量**细粒度对象**的复用。系统只使用少量的对象，而**这些对象都很相似，状态变化很小**，可以实现对象的多次复用。由于享元模式要求能够共享的对象必须是细粒度对象，因此它又称为**轻量级模式**，它是一种**对象结构型模式。**

**Flyweight Pattern:** **Use** **sharing** **to support large numbers of** **fine-grained** **objects efficiently.** 

### 模式结构

```mermaid
classDiagram
    direction TB
    class FlyweightFactory {
        -flyweights : HashMap
        +getFlyweight(key) Flyweight
    }
    class Flyweight {
        <<interface>>
        +operation(extrinsicState)
    }
    class ConcreteFlyweight {
        -intrinsicState
        +operation(extrinsicState)
    }
    class UnsharedConcreteFlyweight {
        -allState
        +operation(extrinsicState)
    }

    FlyweightFactory o-- Flyweight : flyweights
    Flyweight <|.. ConcreteFlyweight
    Flyweight <|.. UnsharedConcreteFlyweight
```

**享元模式包含如下角色：**

- Flyweight：**享元接口**。通过这个接口 Flyweight 可以接收并作用于外部状态。通过这个接口传入外部的状态，在享元对象的方法处理中可能会使用这些外部的数据。

- ConcreteFlyweight：**具体享元类**。必须是可享的，需要封装 Flyweight 的内部状态。

- UnsharedConcreteFlyweight：**非共享具体享元类。**并不是所有的 Flyweight 实现对象都需要共享。非共享的享元实现对象通常是对共享享元对象的组合对象。

- FlyweightFactory：**享元工厂类。**主要用来创建并管理共享的享元对象，并对外提供访问共享享元的接口。

### 模式代码实现

抽象接口代码：

```java
/**
 * 抽象接口，通过该类可以接收并作用于外部状态
 */
public interface Flyweight {
    /**
     * 传入外部状态
     */
    public void operation(String extrinsicState);
}
```

具体享元类代码：

```java 
public class ConcreteFlyweight implements Flyweight {
    // 内部状态作为成员属性
    private String intrinsicState;

    /**
     * 构造函数，传入内部状态
     */
    public Flyweight(String intrinsicState) {
        this.intrinsicState = intrinsicState;
    }

    /**
     * 传入外部状态
     */
    public void operation(String extrinsicState) {
        // 具体的功能处理，可能会用到享元内部、外部的状态
    }	 
}
```

非共享具体享元类代码：

```java
/**
 * 不需要共享的flyweight对象
 * 通常是将被共享的享元对象作为子节点组合出来的对象
 */
public class UnsharedConcreteFlyweight implements Flyweight {
    // 描述对象的状态
    private String allState;
    
    public void operation(String extrinsicState) {
        // 具体的功能处理
    }
}
```

享元工厂代码：

```java
/**
 * 享元工厂
 */
public class FlyweightFactory {
    // 缓存多个Flyweight对象
	private Map<String, Flyweight> flyweights = new HashMap();
	
    /**
     * 获取key对应的享元对象
     */
	public Flyweight getFlyweight(String key) {
		if(flyweights.containsKey(key)) {
			return (Flyweight)flyweights.get(key);
		}
		else {
			Flyweight fw = new ConcreteFlyweight();
			flyweights.put(key,fw);
			return fw;
		}
	}
} 
```

享元模式调用顺序图：

## 模式分析

### 内部状态和外部状态

享元模式的内部状态，通常指的是包含在享元对象内部的、对象本身的状态，是独立于使用享元的场景的信息，一般创建后就不再变化的状态，因此可以共享。

外部状态指的是享元对象之外的状态，取决于使用享元的场景，会根据使用场景而变化，因此不可共享。如果享元对象需要这些外部状态的话，可以从外部传递到享元对象中，比如通过方法的参数来传递。

也就是说享元模式真正缓存和共享的数据是享元的内部状态，而外部状态是不应该被缓存共享的。

还有一点，内部状态和外部状态是独立的，外部状态的变化不应该影响到内部状态。

### 实例池

### 谁来初始化共享对象

在享元模式中，通常是在第一次向享元工厂请求获取共享对象的时候，进行共享对象的初始化，而且多半都是在享元工厂内部实现，不会从外部传入共享对象。当然可以从外部传入一些创建共享对象需要的值，享元工厂可以按照这些值去初始化需要共享的对象，然后把创建好的共享对象的实例放入享元工厂内部的缓存中，以后再请求这个共享对象的时候就不用再创建了。

### 享元模式的本质

享元模式的本质：分离与共享。

分离的是对象状态中变与不变的部分，共享的是对象中不变的部分。享元模式的关键之处就在于分离变与不变，把不变的部分作为享元对象的内部状态，而变化部分则作为外部状态，由外部来维护，这样享元对象就能够被共享，从而减少对象数量，并节省大量的内存空间。 

## 模式优缺点

### 模式优点

享元模式的优点在于它可以**极大减少内存中对象的数量**，使得相同对象或相似对象在内存中只保存一份。

享元模式的外部状态相对独立，而且不会影响其内部状态，从而使得享元对象**可以在不同的环境中被共享。**

### 模式缺点

享元模式使得系统更加复杂，**需要分离出内部状态和外部状态，这使得程序的逻辑复杂化。**

为了使对象可以共享，享元模式**需要将享元对象的状态外部化，而读取外部状态使得运行时间变长。**

## 模式适用环境

**在以下情况下可以使用享元模式：**

- 一个系统有**大量相同或者相似的对象**，由于这类对象的大量使用，造成内存的大量耗费。

- 对象的**大部分状态都可以外部化**，可以将这些外部状态传入对象中。

- 使用享元模式需要维护一个存储享元对象的享元池，而这需要耗费资源，因此，**应当在多次重复使用享元对象时才值得使用享元模式。**

## 模式实例——共享网络设备（无外部状态）

### 案例介绍

很多网络设备都是支持共享的，如交换机、集线器等，多台终端计算机可以连接同一台网络设备，并通过该网络设备进行数据转发，如图所示，现用享元模式模拟共享网络设备的设计原理。

<img src="../../imgs/design-patterns/%E4%BA%AB%E5%85%83%E6%A8%A1%E5%BC%8F/image-20200202232052378.png" alt="image-20200202232052378" style="zoom:67%;" />

<img src="../../imgs/design-patterns/%E4%BA%AB%E5%85%83%E6%A8%A1%E5%BC%8F/image-20200202232103854.png" alt="image-20200202232103854" />

### 案例解析

```mermaid
classDiagram
    direction TB
    class DeviceFactory {
        -devices : ArrayList
        -totalTerminal : int
        +DeviceFactory()
        +getNetworkDevice(type) NetworkDevice
        +getTotalDevice() int
        +getTotalTerminal() int
    }
    class NetworkDevice {
        <<interface>>
        +getType() String
        +use() void
    }
    class Switch {
        -type : String
        +Switch(type)
        +getType() String
        +use() void
    }
    class Hub {
        -type : String
        +Hub(type)
        +getType() String
        +use() void
    }

    DeviceFactory o-- NetworkDevice : devices
    NetworkDevice <|.. Switch
    NetworkDevice <|.. Hub
```

### 案例代码

## 模式实例——共享网络设备（有外部状态）

### 案例介绍

虽然网络设备可以共享，但是分配给每一个终端计算机的端口(Port)是不同的，因此多台计算机虽然可以共享同一个网络设备，但必须使用不同的端口。我们可以将端口从网络设备中抽取出来作为外部状态，需要时再进行设置。

### 案例解析

```mermaid
classDiagram
    direction TB
    class DeviceFactory {
        -devices : ArrayList
        -totalTerminal : int
        +DeviceFactory()
        +getNetworkDevice(type) NetworkDevice
        +getTotalDevice() int
        +getTotalTerminal() int
    }
    class NetworkDevice {
        <<interface>>
        +getType() String
        +use(port) void
    }
    class Switch {
        -type : String
        +Switch(type)
        +getType() String
        +use(port) void
    }
    class Hub {
        -type : String
        +Hub(type)
        +getType() String
        +use(port) void
    }
    class Port {
        -port : String
        +Port(port)
        +setPort(port) void
        +getPort() String
    }

    DeviceFactory o-- NetworkDevice : devices
    NetworkDevice <|.. Switch
    NetworkDevice <|.. Hub
    NetworkDevice <|.. Port
```

### 案例代码

## 模式应用

**(1)享元模式在编辑器软件中大量使用，如在一个文档中多次出现相同的图片，则只需要创建一个图片对象，通过在应用程序中设置该图片出现的位置，可以实现该图片在不同地方多次重复显示。**

**(2) 在 JDK 类库中定义的 String 类使用了享元模式。**

```java
public class Demo
{
	public static void main(String args[])
	{
		String str1 = "abcd";
		String str2 = "abcd";
		String str3 = "ab" + "cd";
		String str4 = "ab";
		str4 += "cd";
		System.out.println(str1 == str2);
		System.out.println(str1 == str3);
		System.out.println(str1 == str4);
	}
} 
```

## 模式扩展

**单纯享元模式和复合享元模式** 

- **单纯享元模式**：在单纯享元模式中，**所有的享元对象都是可以共享的**，即所有抽象享元类的子类都可共享，不存在非共享具体享元类。

```mermaid
classDiagram
    direction TB
    class FlyweightFactory {
        -flyweights : HashMap
        +getFlyweight(key) Flyweight
    }
    class Flyweight {
        <<interface>>
        +operation(extrinsicState)
    }
    class ConcreteFlyweight {
        -intrinsicState
        +operation(extrinsicState)
    }

    FlyweightFactory o-- Flyweight : flyweights
    Flyweight <|.. ConcreteFlyweight
```

- **复合享元模式**：将一些单纯享元使用组合模式加以组合，可以形成复合享元对象，这样的复合享元对象本身不能共享，但是它们可以分解成单纯享元对象，而后者则可以共享。

```mermaid
classDiagram
    direction TB
    class FlyweightFactory {
        -flyweights : HashMap
        +getFlyweight(key) Flyweight
    }
    class Flyweight {
        <<interface>>
        +operation(extrinsicState)
    }
    class ConcreteFlyweight {
        -intrinsicState
        +operation(extrinsicState)
    }
    class CompositeConcreteFlyweight {
        -flyweights
        +operation(extrinsicState)
        +add(flyweight)
        +remove(flyweight)
    }

    FlyweightFactory o-- Flyweight : flyweights
    Flyweight <|.. ConcreteFlyweight
    Flyweight <|.. CompositeConcreteFlyweight
    CompositeConcreteFlyweight o-- Flyweight
```

**享元模式与其他模式的联用** 

- 在享元模式的享元工厂类中通常**提供一个静态的工厂方法用于返回享元对象**，使用简单工厂模式来生成享元对象。

- 在一个系统中，通常只有唯一一个享元工厂，因此**享元工厂类可以使用单例模式进行设计。**

- 享元模式可以结合组合模式形成**复合享元模式**，统一对享元对象设置外部状态。
