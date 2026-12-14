---
title: 适配器模式
section: 结构型模式
order: 13
description: 接口对不上时加一层转换，让既有类被客户按新接口使用。
published: false
---

## 模式概述

### 模式动机

<img src="../../imgs/design-patterns/%E9%80%82%E9%85%8D%E5%99%A8%E6%A8%A1%E5%BC%8F/image-20200202221653410.png" alt="image-20200202221653410" style="zoom:67%;" />

在软件开发中采用类似于电源适配器的设计和编码技巧被称为**适配器模式**。 

通常情况下，**客户端可以通过目标类的接口访问它所提供的服务**。有时，现有的类可以满足客户类的功能需要，但是它所提供的接口不一定是客户类所期望的，这可能是因为现有类中方法名与目标类中定义的方法名不一致等原因所导致的。

在这种情况下，现有的接口需要转化为客户类期望的接口，这样保证了对现有类的重用。如果不进行这样的转化，客户类就不能利用现有类所提供的功能，适配器模式可以完成这样的转化。

在适配器模式中可以定义一个包装类，包装不兼容接口的对象，这个包装类指的就是**适配器(Adapter)**，它所包装的对象就是**适配者(Adaptee)**，即被适配的类。

适配器提供客户类需要的接口，**适配器的实现就是把客户类的请求转化为对适配者的相应接口的调用**。也就是说：**当客户类调用适配器的方法时，在适配器类的内部将调用适配者类的方法，而这个过程对客户类是透明的，客户类并不直接访问适配者类**。因此，**适配器可以使由于接口不兼容而不能交互的类可以一起工作**。这就是适配器模式的模式动机。

### 模式定义

适配器模式(Adapter Pattern) ：**将一个接口转换成客户希望的另一个接口**，适配器模式**使接口不兼容的那些类可以一起工作**，其别名为**包装器(Wrapper)**。适配器模式既可以作为**类结构型模式**，也可以作为**对象结构型模式**。

> **Adapter Pattern: Convert the interface of a class into another interface clients expect.** Adapter lets classes work together that couldn't otherwise because of incompatible interfaces. 

### 模式结构

在标准的适配器模式里面，根据适配器的实现方式，把适配器分成了两种，一种是类适配器（使用继承的适配器），另一种是对象适配器（使用委托的适配器）。

**类适配器：**

- 采用多重继承对一个接口与另一个接口进行匹配，由于 Java 不支持多重继承，故让适配器去实现 Target 的接口，然后继承 Adaptee 的实现。

```mermaid
classDiagram
    direction TB
    class Client
    class Target {
        <<interface>>
        +request()
    }
    class Adaptee {
        +specificRequest()
    }
    class Adapter {
        +request()
    }

    Client ..> Target
    Target <|.. Adapter
    Adaptee <|-- Adapter
```

**对象适配器：**

- 依赖对象组合，通过给适配器对象组合被适配的对象，然后当客户端调用 Target 的时候，适配器会把相应的功能委托给被适配的对象去完成。

```mermaid
classDiagram
    direction TB
    class Client
    class Target {
        <<interface>>
        +request()
    }
    class Adaptee {
        +specificRequest()
    }
    class Adapter {
        +request()
    }

    Client ..> Target
    Target <|.. Adapter
    Adapter o-- Adaptee : adaptee
```

**适配器模式包含如下角色：**

- Target：**目标抽象类**，定义客户端需要的跟特定领域相关的接口。

- Adapter：**适配器类**，适配器，把 Adaptee 适配成为 Client 需要的 Target。

  在类适配器模式中，Adapter 角色通过继承来使用 Adaptee 角色，而在对象适配器模式中，Adapter 角色通过委托来使用 Adaptee 角色。

- Adaptee：**适配者类**，被适配的类，即已经存在的接口，通常能满足客户端的功能要求，但是接口与客户端要求的特定领域接口不一致，需要被适配。

- Client：**客户类**，调用自己需要的领域接口 Target。

**适配器模式的调用顺序示意图：**

<img src="../../imgs/design-patterns/%E9%80%82%E9%85%8D%E5%99%A8%E6%A8%A1%E5%BC%8F/image-20250601152403688.png" alt="image-20250601152403688" style="zoom:67%;" />

### 模式代码实现

**典型的类适配器代码：**

```java
public class Adapter extends Adaptee implements Target {
    public void request(){
        specificRequest();
    }
}
```

**典型的对象适配器代码：**

```java
public class Adapter extends Target {
    private Adaptee adaptee;

    public Adapter(Adaptee adaptee) {
        this.adaptee = adaptee;
    }

    public void request() {
        adaptee.specificRequest();
    }
} 
```

## 模式分析

### 模式功能

**适配器模式的主要功能是进行转换匹配，目的是复用己有的功能，而不是来实现新的接口**。也就是说，客户端需要的功能应该是己经实现好了的，不需要适配器模式来实现，适配器模式主要负责把不兼容的接口转换成客户端期望的样子就可以了。

但这并不是说，在适配器里面就不能实现功能。适配器里面可以实现功能，称这种适配器为智能适配器。再说了，在接口匹配和转换的过程中，也有可能需要额外实现一定的功能，才能够转换过来，比如需要调整参数以进行匹配等。

### Adaptee 和 Target 的关系

**适配器模式中被适配的接口 Adaptee 和适配成为的接口 Target 是没有关联的**，也就是说，Adaptee 和 Target 中的方法既可以相同，也可以不同。极端情况下两个接口里面的方法可能是完全不同的，当然这种情况下也可以完全相同。

这里所说的相同和不同，是指方法定义的名称、参数列表、返回值，以及方法本身的功能都可以相同或不同。

### 适配器的常见实现

在实现适配器的时候，适配器通常是一个类，一般会让适配器类去实现 Target 接口，然后在适配器的具体实现里面调用 Adaptee。也就是说适配器通常是一个 Target 类型，而不是 Adaptee 类型。如同前面的例子演示的那样。

### 适配多个 Adaptee

适配器在适配的时候，可以适配多个 Adaptee，也就是说实现某个新的 Target 的功能的时候，需要调用多个模块的功能，适配多个模块的功能才能满足新接口的要求。

### 类适配器和对象适配器的均衡

- 从实现上：类适配器使用对象继承的方式，是静态的定义方式：而对象适配器使用对象组合的方式，是动态组合的方式

- 对于类适配器，由于适配器直接继承了 Adaptee，使得适配器不能和 Adaptee 的子类一起工作，因为继承是静态的关系，当适配器继承了 Adaptee 后，就不可能再去处理 Adaptee 的子类了。

  对于对象适配器，允许一个 Adapter 和多个 Adaptee，包括 Adaptee 和它所有的子类一起工作。因为对象适配器采用的是对象组合的关系，只要对象类型正确，是不是子类都无所谓。

- 对于类适配器，适配器可以重定义 Adaptee 的部分行为，相当于子类覆盖父类的部分实现方法。

  对于对象适配器，要重定义 Adaptee 的行为比较困难，这种情况下，需要定义 Adaptee 的子类来实现重定义，然后让适配器组合子类。

- 对于类适配器，仅仅引入了一个对象，并不需要额外的引用来间接得到 Adaptee。对于对象适配器，需要额外的引用来间接得到 Adaptee。

在 Java 开发中，建议大家尽量使用对象适配器的实现方式。当然，具体问题具体分析，根据需要来选用实现方式，最合适的才是最好的。

### 模式本质

**适配器模式的本质是：转换匹配，复用功能。**

适配器通过转换调用已有的实现，从而能把已有的实现匹配成需要的接口，使之能满足客户端的需要。也就是说**转换匹配是手段**，而**复用已有的功能才是目的**。

在进行转换匹配的过程中，适配器还可以在转换调用的前后实现一些功能处理，也就是实现智能的适配。

## 模式优缺点

### 模式优点

**适配器模式具有如下优点：**

- 更好的复用性：如果功能是已经有了的，只是接口不兼容，那么通过适配器模式就可以让这些功能得到更好的复用。
- 更好的可扩展性：在实现适配器功能的时候，可以调用自己开发的功能，从而自然的扩展系统的功能。

**类适配器模式还具有如下优点：**

- 由于适配器类是适配者类的子类，因此**可以在适配器类中置换一些适配者的方法，使得适配器的灵活性更强。**

**对象适配器模式还具有如下优点：**

- 一个对象适配器可以把多个不同的适配者适配到同一个目标，也就是说，同一个适配器可以把适配者类和它的子类都适配到目标接口。

### 模式缺点

**适配器模式具有如下缺点：**

- 过多的使用适配器，**会让系统非常凌乱，不容易整体进行把握**。比如，明明看到调用的是 A 接口，其实内部被适配成了 B 接口来实现，一个系统如果太多出现这种情况，无异于一场灾难。因此如果不是很有必要，可以不使用适配器，而是直接对系统进行重构。

**类适配器模式还具有如下缺点：**

- 对于 Java、C#等不支持多重继承的语言，一次最多只能适配一个适配者类，而且目标抽象类只能为抽象类，不能为具体类，**其使用有一定的局限性**，不能将一个适配者类和它的子类都适配到目标接口。

**对象适配器模式还具有如下缺点：**

- 与类适配器模式相比，**要想置换适配者类的方法就不容易**。如果一定要置换掉适配者类的一个或多个方法，就只好先做一个适配者类的子类，将适配者类的方法置换掉，然后再把适配者类的子类当做真正的适配者进行适配，实现过程较为复杂。

## 模式适用环境

**在以下情况下可以使用适配器模式：**

- 系统**需要使用现有的类**，而**这些类的接口不符合系统的需要。**

- **想要建立一个可以重复使用的类，用于与一些彼此之间没有太大关联的一些类**，包括一些可能在将来引进的类**一起工作。**

- **想要使用一些已经存在的子类**，但是不可能对每一个子类都进行适配，这种情况可以选用对象适配器，直接适配这些子类的父类就可以了。

## 模式实例——加密技术

### 案例介绍

某系统需要提供一个加密模块，将用户信息（如密码等机密信息）加密之后再存储在数据库中，系统已经定义好了数据库操作类。为了提高开发效率，现需要重用已有的加密算法，这些算法封装在一些由第三方提供的类中，有些甚至没有源代码。使用适配器模式设计该加密模块，实现在不修改现有类的基础上重用第三方加密方法。

### 案例解析

```mermaid
classDiagram
    direction TB
    class DataOperator {
        <<abstract>>
        -password : String
        +setPassword(password) void
        +getPassword() String
        +doEncrypt(key, ps) String
    }
    class CipherAdapter {
        -cipher : Caesar
        +CipherAdapter()
        +doEncrypt(key, ps) String
    }
    class NewCipherAdapter {
        -cipher : NewCipher
        +NewCipherAdapter()
        +doEncrypt(key, ps) String
    }
    class Caesar {
        +doEncrypt(key, ps) String
    }
    class NewCipher {
        +doEncrypt(key, ps) String
    }

    DataOperator <|-- CipherAdapter
    DataOperator <|-- NewCipherAdapter
    CipherAdapter *-- Caesar : cipher
    NewCipherAdapter *-- NewCipher : cipher
```

### 案例代码

Caesar 类：

```Java
public final class Caesar {
    public String doEncrypt(int key,String ps) {
        StringBuilder es = new StringBuilder();
        for(int i = 0; i < ps.length(); i++){
            char c = ps.charAt(i);
            if(c >= 'a' && c<= 'z') {
                c += (char) (key % 26);
                if(c > 'z')
                    c -= 26;
                if(c < 'a')
                    c += 26;
            }
            if(c >= 'A' && c <= 'Z') {
                c+= (char) (key % 26);
                if(c > 'Z')
                    c -= 26;
                if(c < 'A')
                    c += 26;
            }
            es.append(c);
        }
        return es.toString();
    }
}
```

NewCipher 类：

```Java
public final class NewCipher {
    public String doEncrypt(int key,String ps){
        StringBuilder es = new StringBuilder();
        for(int i = 0; i < ps.length(); i++){
            String c = String.valueOf(ps.charAt(i) % key);
            es.append(c);
        }
        return es.toString();
    }
}
```

DataOperation 抽象类：

```Java
public abstract class DataOperation {
    private String password;

    public void setPassword(String password){
        this.password = password;
    }

    public String getPassword(){
        return this.password;
    }

    public abstract String doEncrypt(int key,String ps);
}
```

CipherAdapter 类：

```Java
public class CaesarAdapter extends DataOperation {

    private Caesar caesar;

    public CaesarAdapter() {
        caesar = new Caesar();
    }

    @Override
    public String doEncrypt(int key, String ps) {
        return caesar.doEncrypt(key, ps);
    }
}
```

NewCipherAdapter 类：

```Java
public class NewCipherAdapter extends DataOperation {

    private NewCipher cipher;

    public NewCipherAdapter() {
        cipher = new NewCipher();
    }

    @Override
    public String doEncrypt(int key, String ps) {
        return cipher.doEncrypt(key, ps);
    }
}
```

Client 类：

```Java
public class Client {
    public static void main(String args[]) {
        System.out.println("====test CipherAdapter====");
        DataOperation caesarAdapter = new CaesarAdapter();
        caesarAdapter.setPassword("dawn");
        String caesarPassword = caesarAdapter.getPassword();
        String caesarPasswordEncrypt = caesarAdapter.doEncrypt(6, caesarPassword);
        System.out.println("明文为：" + caesarPassword);
        System.out.println("密文为：" + caesarPasswordEncrypt);

        System.out.println("====test NewCipherAdapter====");
        DataOperation newCipherAdapter = new NewCipherAdapter();
        newCipherAdapter.setPassword("dawn");
        String newCipherPassword = newCipherAdapter.getPassword();
        String newCipherPasswordEncrypt = newCipherAdapter.doEncrypt(6, newCipherPassword);
        System.out.println("明文为：" + newCipherPassword);
        System.out.println("密文为：" + newCipherPasswordEncrypt);
    }
}
```

代码仓库：[Adapter](https://github.com/weixiaodyanlei/DesignPatternsDemo/tree/main/src/main/java/com/dawn/adapter)

## 模式应用

### JDBC 驱动

Sun 公司在 1996 年公开了 Java 语言的数据库连接工具 JDBC，JDBC 使得 Java 语言程序能够与数据库连接，并使用 SQL 语言来查询和操作数据。JDBC 给出一个客户端通用的抽象接口，每一个具体数据库引擎（如 SQL Server、Oracle、MySQL 等）的 JDBC 驱动软件都是一个介于 JDBC 接口和数据库引擎接口之间的适配器软件。抽象的 JDBC 接口和各个数据库引擎 API 之间都需要相应的适配器软件，这就是为各个不同数据库引擎准备的驱动程序。

### Spring AOP 通知

在 Spring AOP 框架中，对 BeforeAdvice、AfterAdvice、ThrowsAdvice 三种通知类型借助适配器模式来实现。

```java
public interface AdvisorAdapter {
    // 将一个Advisor适配成MethodInterceptor 
    MethodInterceptor getInterceptor(Advisor advisor);

    // 判断此适配器是否支持特定的Advice
    boolean supportsAdvice(Advice advice);
}
```

### InputStreamAdapter

在 JDK 类库中也定义了一系列适配器类，如在 com.sun.imageio.plugins.common 包中定义的 InputStreamAdapter 类，用于包装 ImageInputStream 接口及其子类对象。

```Java
public class InputStreamAdapter extends InputStream {
    ImageInputStream stream;

    public InputStreamAdapter(ImageInputStream stream) {
        super();
        this.stream = stream;
    }

    public int read() throws IOException {
        return stream.read();
    }

    public int read(byte b[], int off, int len) throws IOException {
        return stream.read(b, off, len);
    }
} 
```

## 模式扩展

### 智能适配器模式

在实际开发中，适配器也可以实现一些 Adaptee 没有实现，但是在 Target 中定义的功能。这种情况就需要在适配器的实现里面，加入新功能的实现。这种适配器被称为智能适配器。

如果要使用智能适配器，一般新加入功能的实现会用到很多 Adaptee 的功能，相当于利用 Adaptee 的功能来实现更高层的功能。当然也可以完全实现新加入的功能，和己有的功能都不相关，变相地扩展了功能。

### 默认适配器模式/缺省适配器模式

当不需要全部实现接口提供的方法时，可先设计一个**抽象类实现接口，并为该接口中每个方法提供一个默认实现（空方法）**，那么该抽象类的子类可有选择地覆盖父类的某些方法来实现需求，它**适用于一个接口不想使用其所有的方法的情况**。因此也称为**单接口适配器模式。** 

**默认适配器模式的结构**

```mermaid
classDiagram
    direction TB
    class ServiceInterface {
        <<interface>>
        +serviceMethod1() void
        +serviceMethod2() void
        +serviceMethod3() void
    }
    class AbstractServiceClass {
        <<abstract>>
        +serviceMethod1() void
        +serviceMethod2() void
        +serviceMethod3() void
    }
    class ConcreteServiceClass {
        +serviceMethod1() void
        +serviceMethod2() void
        +serviceMethod3() void
    }

    ServiceInterface <|.. AbstractServiceClass
    AbstractServiceClass <|-- ConcreteServiceClass
```

**默认适配器模式**

```mermaid
classDiagram
    direction TB
    class WindowListener {
        <<interface>>
        +windowOpened(e) void
        +windowClosing(e) void
        +windowClosed(e) void
        +windowIconified(e) void
        +windowDeiconified(e) void
        +windowActivated(e) void
        +windowDeactivated(e) void
    }
    class WindowAdapter {
        <<abstract>>
        +windowOpened(e) void
        +windowClosing(e) void
        +windowClosed(e) void
        +windowIconified(e) void
        +windowDeiconified(e) void
        +windowActivated(e) void
        +windowDeactivated(e) void
        +windowStateChanged(e) void
        +windowGainedFocus(e) void
        +windowLostFocus(e) void
    }

    WindowListener <|.. WindowAdapter
```

### 双向适配器 

在对象适配器的使用过程中，如果**在适配器中同时包含对目标类和适配者类的引用，适配者可以通过它调用目标类中的方法，目标类也可以通过它调用适配者类中的方法**，那么该适配器就是一个**双向适配器。**

```mermaid
classDiagram
    direction TB
    class Target {
        <<interface>>
        +request()
    }
    class Adaptee {
        <<interface>>
        +specificRequest()
    }
    class Adapter {
        -adaptee : Adaptee
        -target : Target
        +request()
        +specificRequest()
        +setTarget(target)
        +setAdaptee(adaptee)
    }
    class ConcreteTarget {
        +request()
    }
    class ConcreteAdaptee {
        +specificRequest()
    }

    Target <|.. ConcreteTarget
    Target <|.. Adapter
    Adaptee <|.. ConcreteAdaptee
    Adaptee <|.. Adapter
    Adapter o-- Target : target
    Adapter o-- Adaptee : adaptee
```
