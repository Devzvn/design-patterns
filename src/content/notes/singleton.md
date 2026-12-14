---
title: 单例模式
section: 创建型模式
order: 11
description: 保证全局只有一个实例，并逐一衡量懒汉、饿汉与双重检查的代价。
published: false
---

## 模式概述

### 模式动机

对于系统中的某些类来说，只有一个实例很重要，例如，一个系统中可以存在多个打印任务，但是只能有一个正在工作的任务；一个系统只能有一个窗口管理器或文件系统；一个系统只能有一个计时工具或 ID（序号）生成器。 

<img src="../../imgs/design-patterns/%E5%8D%95%E4%BE%8B%E6%A8%A1%E5%BC%8F/image-20200202214416124.png" alt="image-20200202214416124" style="zoom:67%;" />

如何保证一个类只有一个实例并且这个实例易于被访问呢？**定义一个全局变量可以确保对象随时都可以被访问，但不能防止我们实例化多个对象。**

一个更好的解决办法是**让类自身负责保存它的唯一实例**。这个类可以保证没有其他实例被创建，并且它可以提供一个访问该实例的方法。这就是单例模式的模式动机。

### 模式定义

单例模式(Singleton Pattern)：单例模式**确保某一个类只有一个实例，而且自行实例化并向整个系统提供这个实例**，这个类称为单例类，它提供全局访问的方法。

单例模式的要点有三个：一是**某个类只能有一个实例**；二是它**必须自行创建这个实例**；三是它**必须自行向整个系统提供这个实例**。单例模式是一种对象创建型模式。单例模式又名单件模式或单态模式。

> **Singleton Pattern**：Ensure a class has **only one instance and provide a global point of access to it.**

### 模式结构

```mermaid
classDiagram
    direction TB
    class Singleton {
        -instance : Singleton
        -Singleton()
        +getInstance() Singleton
    }

    Singleton o-- Singleton : instance
```

**单例模式包含如下角色：**

- Singleton：**单例**，负责创建 Singleton 类自己的唯一实例，并提供一个 getInstance 的方法，让外部来访问这个类的唯一实例。

单例模式调用顺序时序图：

- 懒汉式：

<img src="../../imgs/design-patterns/%E5%8D%95%E4%BE%8B%E6%A8%A1%E5%BC%8F/image-20250601155215056.png" alt="image-20250601155215056" style="zoom: 50%;" />

- 饿汉式：

<img src="../../imgs/design-patterns/%E5%8D%95%E4%BE%8B%E6%A8%A1%E5%BC%8F/image-20250601155222199.png" alt="image-20250601155222199" style="zoom: 50%;" />

### 模式代码实现

**单例类拥有一个私有构造函数，确保用户无法通过 new 关键字直接实例化它**。除此之外，该模式中包含一个静态私有成员变量与静态公有的工厂方法，该**工厂方法负责检验实例的存在性并实例化自己，然后存储在静态成员变量中，以确保只有一个实例被创建。**

**单例模式的实现代码如下所示：**

```Java
public class Singleton {
    //静态私有成员变量
    private static Singleton instance=null;

    //私有构造函数
    private Singleton() {
    }

    //静态公有工厂方法，返回唯一实例
    public static Singleton getInstance() {
        if(instance == null) {
            instance = new Singleton();
        }	
        return instance;
    }
}
```

**在单例模式的实现过程中，需要注意如下三点：**

- **单例类的构造函数为私有；**
- **提供一个自身的静态私有成员变量；**
- **提供一个公有的静态工厂方法。**

## 模式分析

### 单例模式的功能

单例模式的目的是保证一个类仅有一个实例，并提供一个访问它的全局访问点，就是 getInstance 方法，不管采用懒汉式还是饿汉式的实现方式，这个全局访问点是一样的。

单例模式包含的角色只有一个，就是单例类——Singleton。

### 单例模式的范围

目前 Java 里面实现的单例是一个虚拟机的范围。因为装载类的功能是虚拟机的，所以一个虚拟机在通过自己的 ClassLoader 装载饿汉式实现单例类的时候就会创建一个类的实例。

这就意味着如果一个虚拟机里面有很多个 ClassLoader，而且这些 ClassLoader 都装载某个类的话，就算这个类是单例，它也会产生很多个实例，也就是说整个及其上就有很多个实例，更不会是单例了。

### 单例模式的命名

一般建议单例模式的方法命名为 getInstance()，这个方法的返回类型肯定是单例类的类型了。getInstance() 方法可以有参数，这些参数可能是创建类实例所需要的参数，当然，大多数情况下是不需要的。

## 模式六种实现方式

### 懒汉式单例

- **是否 Lazy 初始化**：是
- **是否多线程安全**：否

这种方式是最基本的实现方式，这种实现最大的问题就是不支持多线程。因为没有加锁 synchronized，所以严格意义上它并不算单例模式。

这种方式 lazy loading 很明显，不要求线程安全，在多线程不能正常工作。

```java
public class Singleton {
    // 私有实例,初始化的时候不加载（延迟加载）
    private static Singleton instance=null;
    // 私有构造
    private Singleton (){}
    
    // 公共获取实例方法（线程不安全）
    public static Singleton getInstance() {
        if(instance==null){
            // 使用的时候加载
            instance=new Singleton();
        }	
        return instance;
    }
}
```

### 同步的懒汉式单例

- **是否 Lazy 初始化**：是
- **是否多线程安全**：是

这种方式具备很好的 lazy loading，能够在多线程中很好的工作，但是，效率很低，99% 情况下不需要同步。

- 优点：第一次调用才初始化，避免内存浪费。
- 缺点：必须加锁 synchronized 才能保证单例，但加锁会影响效率。

```java
public class Singleton {
    // 私有实例,初始化的时候不加载（延迟加载）
    private static Singleton instance;
    // 私有构造
    private Singleton() {}
    
    // 公共获取实例方法（synchronized保证线程安全，调用效率低）
    public static synchronized Singleton getInstance() {
        if (instance == null) {
            instance = new Singleton();
        }
        return instance;
    }
}
```

### 饿汉式

- **是否 Lazy 初始化**：否
- **是否多线程安全**：是

这种方式比较常用，但容易产生垃圾对象。

- 优点：没有加锁，执行效率会提高。
- 缺点：类加载时就初始化，浪费内存。

它基于 classloader 机制避免了多线程的同步问题，不过，instance 在类装载时就实例化，虽然导致类装载的原因有很多种，在单例模式中大多数都是调用 getInstance 方法， 但是也不能确定有其他的方式（或者其他的静态方法）导致类装载，这时候初始化 instance 显然没有达到 lazy loading 的效果。

```java
public class Singleton {
    // 私有实例，类初始化就加载
    private static Singleton instance = new Singleton();
    // 私有构造方法
    private Singleton() {}
    
    // 公共的、静态的获取实例方法
    public static Singleton getInstance() {
        return instance;
    }
}
```

### 双检锁/双重校验锁（DCL）

- **是否 Lazy 初始化**：是
- **是否多线程安全**：是

要求 JDK 版本大于等于 1.5。

这种方式采用双锁机制，安全且在多线程情况下能保持高性能。

```java
public class Singleton {
    // 私有实例，volatile关键字，禁止指令重排。
    private volatile static Singleton instance;
    // 私有构造
    private Singleton() {}
    
    // 公共获取实例方法（线程安全）
    public static Singleton getInstance() {
        // 一重检查，先检查实例是否存在，如果不存在才进入下面的模块
        if (instance == null) {
            // 同步块，线程安全地创建实例
            synchronized (Singleton.class) {
                // 二重检查，再次检查实例是否存在，如果不存在才真正地创建实例
                if (instance == null) {
                    instance = new Singleton();
                }
            }
        }
        return instance;
    }
}
```

- 在加锁之前判断是否为空，可以确保 instance 不为空的情况下，不用加锁，可以直接返回。
- 加锁之后，还需要判断 instance 是否为空，是为了防止在多线程并发的情况下，会实例化多个对象。

### 登记式/静态内部类

- **是否 Lazy 初始化**：是
- **是否多线程安全**：是

这种方式能达到双检锁方式一样的功效，但实现更简单。对静态域使用延迟初始化，应使用这种方式而不是双检锁方式。这种方式只适用于静态域的情况，双检锁方式可在实例域需要延迟初始化时使用。

这种方式同样**利用了 classloader 机制来保证初始化 instance 时只有一个线程**，它跟饿汉式不同的是：饿汉式只要 Singleton 类被装载了，那么 instance 就会被实例化（没有达到 lazy loading 效果），而这种方式是 Singleton 类被装载了，instance 不一定被初始化。因为 SingletonHolder 类没有被主动使用，**只有通过显式调用 getInstance 方法时，才会显式装载 SingletonHolder 类，从而实例化 instance**。

想象一下，如果实例化 instance 很消耗资源，所以想让它延迟加载，另外一方面，又不希望在 Singleton 类加载时就实例化，因为不能确保 Singleton 类还可能在其他的地方被主动使用从而被加载，那么这个时候实例化 instance 显然是不合适的。这个时候，这种方式相比饿汉式就显得很合理。

```java
public class Singleton {
    // 静态内部类，没有绑定关系，而且只有被调用的时候才会装载，从而实现了延迟加载
    private static class singletonHolder {
        // 静态初始化实例，由JVM来保证线程安全
        private static final Singleton INSTANCE = new Singleton();
    }
    
    // 私有构造
    private Singleton() {}
    
    // 公共获取实例方法（线程安全，延迟加载）
    public static Singleton getInstance() {
        return singletonHolder.INSTANCE;
    }
}
```

### 枚举

- **是否 Lazy 初始化**：否
- **是否多线程安全**：是

这种实现方式还没有被广泛采用，但这是实现单例模式的最佳方法。它更简洁，自动支持序列化机制，绝对防止多次实例化。

这种方式是 Effective Java 作者 Josh Bloch 提倡的方式，它不仅能避免多线程同步问题，而且还自动支持序列化机制，防止反序列化重新创建新的对象，绝对防止多次实例化。不过，由于 JDK1.5 之后才加入 enum 特性，用这种方式写不免让人感觉生疏，在实际工作中，也很少用。

不能通过 reflection attack 来调用私有构造方法。

```java
public enum Singleton {
    // 枚举元素，它就代表了一个Singleton的一个实例
    INSTANCE;
    
    // 其他要执行的方法
    public void whateverMethod() {
        //功能处理
    }
}
```

### 总结

一般情况下，不建议使用上述两种懒汉方式，建议使用饿汉方式。只有在要明确实现 lazy loading 效果时，才会使用静态内部类方式。如果涉及到反序列化创建对象时，可以尝试使用枚举方式。如果有其他特殊的需求，可以考虑使用双检锁方式。

## 模式扩展

### 从单例到多例：本质是控制实例数目

**单例模式的本质：控制实例数目。**

单例模式是为了控制在运行期间，某些类的实例数目只能有一个。有时候单个实例并不能满足实际的需要，可以利用 Map 或数组缓存实例，来存储指定数目的实例，在客户端调用的时候，根据调度算法来返回指定的实例，这就是**多例模式（Multiton）**。

```java
public class Multiton {
    //实例个数固定为 3
    private static final int N = 3;
    private static final Multiton[] INSTANCES = new Multiton[N];
    private static int index = 0;

    static {
        for (int i = 0; i < N; i++) {
            INSTANCES[i] = new Multiton();
        }
    }

    private Multiton() {}

    //按轮询方式返回其中一个实例
    public static Multiton getInstance() {
        Multiton instance = INSTANCES[index];
        index = (index + 1) % N;
        return instance;
    }
}
```

理解了“本质是控制实例数目”，就能明白单例只是实例数为 1 的特例，实际系统中完全可以按需扩展出固定数目、按 Key 分配（如按线程、按租户）等多种变体。

### 破坏单例的三种方式与防御

单例的“唯一性”在 Java 中并非绝对可靠，以下三种方式都能绕过私有构造：

**（1）反射攻击**——通过 setAccessible(true) 强制调用私有构造函数，创建出第二个实例。防御方式是在构造函数中做存在性校验：

```java
private Singleton() {
    if (instance != null) {
        throw new RuntimeException("单例实例已存在，请通过 getInstance() 获取");
    }
}
```

**（2）反序列化**——从字节流反序列化时会重新生成对象，绕过构造函数。防御方式是增加 readResolve() 方法，让反序列化直接返回已有实例：

```java
private Object readResolve() {
    return instance;
}
```

**（3）克隆**——若单例类实现了 Cloneable，clone() 会复制出新对象。防御方式是**不要实现 Cloneable**，或在 clone() 中直接返回已有实例。

> **枚举实现天然免疫前两种攻击**：JVM 保证枚举实例的创建唯一，反射调用枚举构造会抛出 IllegalArgumentException，反序列化也会直接返回原有枚举常量。这正是 Effective Java 推荐“单实例用枚举”的根本原因。

## 模式优缺点

### 模式优点

- **提供了对唯一实例的受控访问**。因为单例类封装了它的唯一实例，所以它可以严格控制客户怎样以及何时访问它，并为设计及开发团队提供了共享的概念。
- 由于在系统内存中只存在一个对象，因此**可以节约系统资源**，对于一些需要频繁创建和销毁的对象，单例模式无疑可以提高系统的性能。

- **允许可变数目的实例**。我们可以基于单例模式进行扩展，使用与单例控制相似的方法来获得指定个数的对象实例。

### 模式缺点

由于单例模式中没有抽象层，因此**单例类的扩展有很大的困难。**

**单例类的职责过重**，在一定程度上违背了“单一职责原则”。因为单例类既充当了工厂角色，提供了工厂方法，同时又充当了产品角色，包含一些业务方法，将产品的创建和产品的本身的功能融合到一起。

**滥用单例将带来一些负面问题**，如为了节省资源将数据库连接池对象设计为单例类，可能会导致共享连接池对象的程序过多而出现连接池溢出；现在很多面向对象语言(如 Java、C#)的运行环境都提供了自动垃圾回收的技术，因此，如果实例化的对象长时间不被利用，系统会认为它是垃圾，会自动销毁并回收资源，下次利用时又将重新实例化，这将导致对象状态的丢失。

## 模式适用环境

**在以下情况下可以使用单例模式：**

- **系统只需要一个实例对象**，如系统要求提供一个唯一的序列号生成器，或者需要考虑资源消耗太大而只允许创建一个对象。
- 客户调用类的单个实例**只允许使用一个公共访问点**，除了该公共访问点，不能通过其他途径访问该实例。

- **在一个系统中要求一个类只有一个实例时才应当使用单例模式。反过来，如果一个类可以有几个实例共存，就需要对单例模式进行改进，使之成为多例模式。**

## 模式实例——身份证号码

### 案例介绍

在现实生活中，居民身份证号码具有唯一性，同一个人不允许有多个身份证号码，第一次申请身份证时将给居民分配一个身份证号码，如果之后因为遗失等原因补办时，还是使用原来的身份证号码，不会产生新的号码。现使用单例模式模拟该场景。

### 案例解析

```mermaid
classDiagram
    direction TB
    class IdentityCardNo {
        -instance : IdentityCardNo
        -no : String
        -IdentityCardNo()
        +getInstance() IdentityCardNo
        -setIdentityCardNo(no) void
        +getIdentityCardNo() String
    }

    IdentityCardNo o-- IdentityCardNo : instance
```

### 案例代码

**IdentityCardNo 类：**

```java
public class IdentityCardNo {
    private static IdentityCardNo instance;
    private String no;

    private IdentityCardNo() {}

    public static IdentityCardNo getInstance() {
        if (instance == null) {
            System.out.println("第一次办理身份证，分配新号码！");
            instance = new IdentityCardNo();
            instance.setIdentityCardNo("No400011112222");
        }else {
            System.out.println("重复办理身份证，使用旧号码！");
        }
        return instance;
    }

    private void setIdentityCardNo(String no) {
        this.no = no;
    }

    public String getIdentityCardNo() {
        return this.no;
    }
}
```

**Client 类：**

```java
public class Client {
    public static void main(String[] args) {
        IdentityCardNo no1, no2;
        no1 = IdentityCardNo.getInstance();
        no2 = IdentityCardNo.getInstance();
        System.out.println("身份证号码是否一致：" + (no1 == no2));

        String str1,str2;
        str1 = no1.getIdentityCardNo();
        str2 = no1.getIdentityCardNo();
        System.out.println("第一次号码：" + str1);
        System.out.println("第二次号码：" + str2);
        System.out.println("内容是否相等：" + str1.equalsIgnoreCase(str2));
        System.out.println("是否是相同对象：" + (str1 == str2));
    }
}
```

代码仓库：[Singleton](https://github.com/weixiaodyanlei/DesignPatternsDemo/tree/main/src/main/java/com/dawn/singleton)
