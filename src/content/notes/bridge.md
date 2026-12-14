---
title: 桥接模式
section: 结构型模式
order: 14
description: 把抽象与实现拆开独立变化，用组合替代多维继承的爆炸。
published: false
---

## 桥接模式

### 模式动机

设想如果要绘制矩形、圆形、椭圆、正方形，我们至少需要 4 个形状类，但是如果绘制的图形需要具有不同的颜色，如红色、绿色、蓝色等，此时至少有如下两种设计方案：

第一种设计方案是为每一种形状都提供一套各种颜色的版本。

<img src="../../imgs/design-patterns/%E6%A1%A5%E6%8E%A5%E6%A8%A1%E5%BC%8F/image-20200202223716245.png" alt="image-20200202223716245" style="zoom:67%;" />

第二种设计方案是根据实际需要对形状和颜色进行组合。

<img src="../../imgs/design-patterns/%E6%A1%A5%E6%8E%A5%E6%A8%A1%E5%BC%8F/image-20200202224031977.png" alt="image-20200202224031977" />

对于有**两个变化维度**（即两个变化的原因）的系统，采用方案二来进行设计系统中类的个数更少，且系统扩展更为方便。设计**方案二**即是桥接模式的应用。桥接模式**将继承关系转换为关联关系，从而降低了类与类之间的耦合，减少了代码编写量。**

<img src="../../imgs/design-patterns/%E6%A1%A5%E6%8E%A5%E6%A8%A1%E5%BC%8F/image-20200202224111050.png" alt="image-20200202224111050" style="zoom: 67%;" />

### 模式定义

桥接模式（Bridge Pattern）：**将抽象部分与它的实现部分分离，使它们都可以独立地变化**。它是一种对象结构型模式，又称为柄体（Handle and Body）模式或接口（Interface）模式。

> **Bridge Pattern：Decouple an abstraction from its implementation so that the two can vary independently.**

### 抽象部分和实现部分

这里介绍一下上面所说的抽象部分和实现部分。

#### 抽象部分

抽象部分，即类的功能层次结构。假设现有一个类 Something，当我们想在 Something 中增加新功能时（想增加一个具体方法时），会编写一个 Something 类的子类，即 SomethingGood 类，这样就构成了一个小小的类层次结构。

```
Something
    |——SomethingGood
```

这就是为了增加新功能而产生的层次结构：

- 父类具有基本功能。
- 在子类中增加新的功能。

这种层级结构被称为“类的功能层次结构”。

当要增加新的功能时，我们可以从各个层次的类中找出最符合自己需求的类，然后以它为父类编写子类，并在子类中增加新的功能，这就是类的功能层次结构。

#### 实现部分

抽象部分，即类的实现层次结构。在使用抽象类的时候，在抽象类中声明了一些抽象方法，定义了接口，然后子类负责去实现这些抽象方法。父类的任务是通过声明抽象方法的方式定义接口，而子类的任务是实现抽象方法。

这里其实就存在层次结构。例如，当子类 ConcreteClass 实现了父类 AbstractClass 类的抽象方法时，它们之间就构成了一个小小的层次结构。

```
AbstractClass 
    |——ConcreteClass 
```

但是，这里的类的层次结构并非用于增加功能，也就是说，这种层次结构并非用于方便我们增加新的方法。它的真正作用是帮助我们实现下面这样的任务分组。

- 父类通过声明抽象方法来定义接口。
- 子类通过实现具体方法来实现接口。

这种层级结构被称为“类的实现层次结构”。

为了一种新的实现方式，我们继承了 AbstractClass，并实现了其中的抽象方法，这就是类的实现层次结构。

### 模式结构

```mermaid
classDiagram
    direction TB
    class Client
    class Abstraction {
        +operation()
    }
    class RefinedAbstraction {
        +operation()
    }
    class Implementor {
        <<interface>>
        +operationImpl()
    }
    class ConcreteImplementorA {
        +operationImpl()
    }
    class ConcreteImplementorB {
        +operationImpl()
    }

    Client ..> Abstraction
    Abstraction <|-- RefinedAbstraction
    Abstraction o-- Implementor : impl
    Implementor <|.. ConcreteImplementorA
    Implementor <|.. ConcreteImplementorB
```

**桥接模式包含如下角色：**

- Abstraction：**抽象类**。通常在这个对象中，要维护一个实现部分的对象引用，抽象对象里面的方法，需要调用实现部分的对象来完成。这个对象中的方法，通常都是和具体的业务相关的方法。
- RefinedAbstraction：**扩展抽象类**。扩展抽象部分的接口，即在 Abstraction 角色的基础上增加了新功能。通常在这些对象中，定义跟实际业务相关的方法，这些方法的实现通常会使用 Abstraction 中定义的方法，也可能需要调用实现部分的对象来完成。
- Implementor：**实现类接口**。定义实现的接口，这个接口不用和 Abstraction 中的方法一致，通常是由 Implementor 接口提供基本的操作。而 Abstraction 中定义的是基于这些基本操作的业务方法，也就是说 Abstraction 定义了基于这些基本操作的较高层次的操作。
- ConcreteImplementor：**具体实现类**。真正实现 Implementor 接口的对象。

在上述的类图中，Abstraction 和 RefinedAbstraction 类构成了“类的功能层次结构”，Implementor 和 ConcreteImplementor 构成了“类的实现层次结构”，类的两个层次结构之间的桥梁是 impl 字段。

### 模式代码实现

Implementor 接口代码：

```java
/**
 * 定义实现部分的接口，可以与抽象部分接口的方法不一致
 */
public interface Implementor {
    /**
     * 实现抽象部分需要的某些具体功能
     */
	public void operationImpl();
} 
```

Abstraction 类代码：

```java
/**
 * 定义抽象部分的接口
 */
public abstract class Abstraction {
    //持有一个实现部分的对象
	protected Implementor impl;
	
    /**
     * 构造方法，传入实现部分的对象
     * @param impl 实现部分的对象
     */
	public void setImpl(Implementor impl){
		this.impl=impl;
	}
	
    /**
     * 实现一定的功能，节能需要转调实现部分的具体实现方法
     */
	public abstract void operation();
} 
```

RefinedAbstraction 类代码：

```java
/**
 * 扩展 Abstraction 的功能
 */
public class RefinedAbstraction extends Abstraction {
    
    /**
     * 实现一定的功能
     */
	public void operation(){
		// 实现一定的功能，可能会使用具体实现部分的实现方法
	}
} 
```

ConcreteImplementorA 类代码：

```java
/**
 * 真正的具体实现对象
 */
public class ConcreteImplementorA implements Implementor {
    public void operationImpl(){
        // 真正的实现
    }
}
```

ConcreteImplementorB 类代码：

```java
/**
 * 真正的具体实现对象
 */
public class ConcreteImplementorB implements Implementor {
    public void operationImpl(){
        // 真正的实现
    }
}
```

桥接模式的调用顺序示意图如下：

<img src="../../imgs/design-patterns/%E6%A1%A5%E6%8E%A5%E6%A8%A1%E5%BC%8F/image-20230911022646628.png" alt="image-20230911022646628" />

## 模式分析

### 为何需要桥接

为了达到让抽象部分和实现部分都可以独立变化的目的，在桥接模式中，是把抽象部分和实现部分分离开的，虽然从程序结构上是分开了，但是在抽象部分实现的时候，还是需要使用具体的实现的。这时就需要搭个桥，让抽象部分通过这个桥就可以调用到实现部分的功能，因此需要桥接。

### 如何实现桥接

只要让抽象部分拥有实现部分的接口对象，就桥接上了，在抽象部分即可通过这个接口来调用具体实现部分的功能。也就是说，桥接在程序上体现了在抽象部分拥有实现部分的接口对象，维护桥接就是维护这个关系。

### 独立变化

桥接模式的意图是使得抽象和实现可以独立变化，都可以分别扩充。也就是说抽象部分和实现部分是一种非常松散的关系。从某个角度来讲，抽象部分和实现部分是可以完全分开的，独立的，抽象部分不过是一个使用实现部分对外接口的程序罢了。

但是抽象和实现还是需要组合在一起使用，原因是在抽象部分和实现部分还是存在内部联系的，抽象部分的实现通常是需要调用实现部分的功能来实现的。

### 动态变换功能

由于桥接模式中的抽象部分和实现部分是完全分离的，因此可以在运行时动态组合具体的真实实现，从而达到动态变换功能的目的。

从另外一个角度看，抽象部分和实现部分没有固定的绑定关系，因此同一个真实实现可以被不同的抽象对象使用；反过来，同一个抽象也可以由多个不同的实现。

### 谁来负责桥接

所谓谁负责桥接，就是谁负责创建抽象部分和实现部分的关系，也就是说谁来负责创建 Implementor 对象，并把它设置到抽象部分的对象中去。

大致有如下几种实现方式：

- 由客户端创建 Implementor 对象，并在创建抽象部分对象的时候，把它设置到抽象部分的对象中去。
- 可以在抽象部分对象构建的时候，由抽象部分的对象自己来创建相应的 Implementor 对象，当然可以给它传递一些参数，它可以根据参数来选择并创建具体的 Implementor 对象。
- 可以在 Abstraction 中选择并创建一个默认的 Implementor 对象，然后子类可以根据需要改变这个实现。
- 也可以使用抽象工厂或者简单工厂来选择并创建具体的 Implementor 对象，抽象部分的类可以通过调用工厂的方法来获取 Implementor 对象。
- 如果使用 IOC/DI 容器的话，还可以通过 IOC/DI 容器来创建具体的 Implementor 对象，并注入回到 Abstraction 中。

### 桥接模式的本质

桥接模式的本质：**分离抽象和实现**。

桥接模式最重要的工作就是分离抽象部分和实现部分，这是解决问题的关键。只有把抽象部分和实现部分分离开了，才能够让它们独立地变化；只有抽象部分和实现部分可以独立的变化，系统才会有更好的可扩展性和可维护性。

## 模式优缺点

### 模式优点

**分离抽象接口及其实现部分。**

桥接模式有时类似于多继承方案，但是多继承方案违背了类的单一职责原则（即一个类只有一个变化的原因），复用性比较差，而且多继承结构中类的个数非常庞大，**桥接模式是比多继承方案更好的解决方法。**

桥接模式**提高了系统的可扩充性**，在两个变化维度中任意扩展一个维度，都不需要修改原有系统。

**实现细节对客户透明，可以对用户隐藏实现细节。**

### 模式缺点

桥接模式的引入会**增加系统的理解与设计难度**，由于聚合关联关系建立在抽象层，要求开发者针对抽象进行设计与编程。

桥接模式要求正确识别出系统中两个独立变化的维度，因此**其使用范围具有一定的局限性。**

## 模式适用环境

**在以下情况下可以使用桥接模式：**

- 如果一个系统**需要在构件的抽象化角色和具体化角色之间增加更多的灵活性，避免在两个层次之间建立静态的继承联系**，通过桥接模式可以使它们在抽象层建立一个关联关系。

- **抽象化角色和实现化角色可以以继承的方式独立扩展而互不影响**，在程序运行时可以动态将一个抽象化子类的对象和一个实现化子类的对象进行组合，即系统需要对抽象化角色和实现化角色进行动态耦合。
- 一个类**存在两个独立变化的维度**，且这两个维度都需要进行扩展。

- 虽然在系统中使用继承是没有问题的，但是由于抽象化角色和具体化角色需要独立变化，设计要求需要独立管理这两者。

- 对于那些**不希望使用继承或因为多层次继承导致系统类的个数急剧增加的系统**，桥接模式尤为适用。 

## 模式实例——**跨平台视频播放器**

### 案例介绍

如果需要开发一个跨平台视频播放器，可以在不同操作系统平台（如 Windows、Linux、Unix 等）上播放多种格式的视频文件，常见的视频格式包括 MPEG、RMVB、AVI、WMV 等。现使用桥接模式设计该播放器。

### 案例解析

```mermaid
classDiagram
    direction TB
    class OperatingSystemVersion {
        <<abstract>>
        #vf : VideoFile
        +setVideoFile(vf) void
        +play(fileName) void
    }
    class WindowsVersion {
        +play(fileName) void
    }
    class UnixVersion {
        +play(fileName) void
    }
    class LinuxVersion {
        +play(fileName) void
    }
    class VideoFile {
        <<interface>>
        +decode(osType, fileName) void
    }
    class MPEGFile {
        +decode(osType, fileName) void
    }
    class AVIFile {
        +decode(osType, fileName) void
    }
    class RMVBFile {
        +decode(osType, fileName) void
    }
    class WMVFile {
        +decode(osType, fileName) void
    }

    OperatingSystemVersion <|-- WindowsVersion
    OperatingSystemVersion <|-- UnixVersion
    OperatingSystemVersion <|-- LinuxVersion
    OperatingSystemVersion o-- VideoFile : vf
    VideoFile <|.. MPEGFile
    VideoFile <|.. AVIFile
    VideoFile <|.. RMVBFile
    VideoFile <|.. WMVFile
```

### 案例代码

VideoFile 类：

```Java
public interface VideoFile {
    void decode(String osType,String fileName);
}
```

MPEGFile 类：

```JAVA 
public class MPEGFile implements VideoFile {
    @Override
    public void decode(String osType, String fileName) {
        System.out.println("格式为MPEG的视频文件" + fileName + "在" + osType + "平台中解码播放");
    }
}
```

RMVBFile 类：

```java
public class RMVBFile implements VideoFile {
    @Override
    public void decode(String osType, String fileName) {
        System.out.println("格式为RMVB的视频文件" + fileName + "在" + osType + "平台中解码播放");
    }
}
```

AVIFile 类：

```java
public class AVIFile implements VideoFile {
    @Override
    public void decode(String osType, String fileName) {
        System.out.println("格式为AVI的视频文件" + fileName + "在" + osType + "平台中解码播放");
    }
}
```

WMVFile 类：

```Java
public class WMVFile implements VideoFile {
    @Override
    public void decode(String osType, String fileName) {
        System.out.println("格式为WMV的视频文件" + fileName + "在" + osType + "平台中解码播放");
    }
}
```

OperationSystemVersion 类：

```Java
public abstract class OperationSystemVersion {
    protected VideoFile vf;

    public void setVideoFile(VideoFile vf){
        this.vf = vf;
    }

    public abstract void play(String filename);
}
```

WindowsVersion 类： 

```Java
public class WindowsVersion extends OperationSystemVersion{
    @Override
    public void play(String filename) {
        vf.decode("Windows", filename);
    }
}
```

UnixVersion 类：

```Java
public class UnixVersion extends OperationSystemVersion{
    @Override
    public void play(String filename) {
        vf.decode("Unix", filename);
    }
}
```

LinuxVersion 类：

```Java
public class LinuxVersion extends OperationSystemVersion{
    @Override
    public void play(String filename) {
        vf.decode("Linux", filename);
    }
}
```

Client 类：

```Java
public class Client {
    public static void main(String[] args) {
        VideoFile file = new RMVBFile();
        OperationSystemVersion version = new WindowsVersion();
        version.setVideoFile(file);
        version.play("《想见你想见你想见你》");
    }
}
```

代码仓库：[Bridge](https://github.com/weixiaodyanlei/DesignPatternsDemo/tree/main/src/main/java/com/dawn/bridge)

## 模式应用

### Java 虚拟机

**Java 语言通过 Java 虚拟机实现了平台的无关性。**

```mermaid
classDiagram
    direction TB
    class Java应用程序
    class Java应用程序1
    class Java应用程序2
    class 运行平台
    class Windows
    class Unix

    Java应用程序 o-- 运行平台
    Java应用程序 <|-- Java应用程序1
    Java应用程序 <|-- Java应用程序2
    运行平台 <|-- Windows
    运行平台 <|-- Unix
```

### JDBC 驱动程序

JDBC 驱动程序也是桥接模式的应用之一。使用 JDBC 驱动程序的应用系统就是抽象角色，而所使用的数据库是实现角色。一个 JDBC 驱动程序可以动态地将一个特定类型的数据库与一个 Java 应用程序绑定在一起，从而实现抽象角色与实现角色的动态耦合。

## 模式扩展

### 适配器模式与桥接模式的联用 

桥接模式和适配器模式用于设计的不同阶段，**桥接模式用于系统的初步设计**，对于存在两个独立变化维度的类可以将其分为抽象化和实现化两个角色，使它们可以分别进行变化；而在初步设计完成之后，**当发现系统与已有类无法协同工作时，可以采用适配器模式**。但有时候在设计初期也需要考虑适配器模式，特别是那些涉及到大量第三方应用接口的情况。

```mermaid
classDiagram
    direction TB
    class 报表显示
    class 报表显示方式1
    class 报表显示方式2
    class 数据采集
    class 读取文本文件
    class 读取Excel文件
    class 读取数据库
    class ExcelAPI

    报表显示 <|-- 报表显示方式1
    报表显示 <|-- 报表显示方式2
    报表显示 o-- 数据采集
    数据采集 <|-- 读取文本文件
    数据采集 <|-- 读取Excel文件
    数据采集 <|-- 读取数据库
    读取Excel文件 *-- ExcelAPI
```
