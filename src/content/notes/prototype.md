---
title: 原型模式
section: 创建型模式
order: 10
description: 不 new 而从原型克隆对象，讨论浅克隆与深克隆的边界。
published: false
---

## 原型模式

### 模式动机

在面向对象系统中，使用原型模式来复制一个对象自身，从而**克隆出多个与原型对象一模一样的对象。**

在软件系统中，有些对象的创建过程较为复杂，而且有时候需要频繁创建，**原型模式通过给出一个原型对象来指明所要创建的对象的类型，然后用复制这个原型对象的办法创建出更多同类型的对象**，这就是原型模式的意图所在。

<img src="../../imgs/design-patterns/%E5%8E%9F%E5%9E%8B%E6%A8%A1%E5%BC%8F/image-20200202000531023.png" alt="image-20200202000531023" style="zoom:67%;" />

### 模式定义

**原型模式(Prototype Pattern)**：原型模式是一种对象创建型模式，**用原型实例指定创建对象的种类，并且通过复制这些原型创建新的对象**。原型模式允许一个对象再创建另外一个可定制的对象，无须知道任何创建的细节。

原型模式的基本工作原理是通过将一个原型对象传给那个要发动创建的对象，这个要发动创建的对象通过请求原型对象拷贝原型自己来实现创建过程。

> Prototype Pattern：Specify the kind of objects to create using a prototypical instance, and create new objects by copying this prototype.
>

### 模式结构

```mermaid
classDiagram
    direction TB
    class Client {
        -prototype : Prototype
        -copy : Prototype
        +operation()
    }
    class Prototype {
        +clone() Prototype
    }
    class ConcretePrototypeA {
        +clone() Prototype
    }
    class ConcretePrototypeB {
        +clone() Prototype
    }

    Client o-- Prototype : prototype
    Prototype <|-- ConcretePrototypeA
    Prototype <|-- ConcretePrototypeB
```

**原型模式包含如下角色：**

- Prototype：**抽象原型类**，声明一个克隆自身的接口，用来约束想要克隆自己的类，要求它们都要实现这里定义的克隆方法。

- ConcretePrototype：**具体原型类**，实现 Prototype 接口的类，这些类真正实现了克隆自身的功能。

- Client：**客户类**，使用原型的客户端，首先要获取到原型实例对象，然后通过原型实例克隆自身来创建新的对象实例。

原型模式调用顺序时序图：

<img src="../../imgs/design-patterns/%E5%8E%9F%E5%9E%8B%E6%A8%A1%E5%BC%8F/image-20250601161526816.png" alt="image-20250601161526816" style="zoom: 50%;" />

### 模式代码实现

原型接口 Prototype 代码如下：

```Java
/**
 * 声明一个克隆自身的接口
 */
public interface Prototype {
    /**
     * 克隆自身的方法
     * @return 一个从自身克隆出来的对象
     */
    Prototype clone();
}
```

具体原型类 ConcretePrototype 代码如下：

```java
/**
 * 克隆的具体实现对象
 */
public class ConcretePrototype1 implements Prototype {
    public Prototype clone() {
        //最简单的克隆，新建一个自身对象，由于没有属性，就不再复制值了
        Prototype prototype = new ConcretePrototype1();
        return prototype;
    }
}

/**
 * 克隆的具体实现对象
 */
public class ConcretePrototype2 implements Prototype {
    public Prototype clone() {
        //最简单的克隆，新建一个自身对象，由于没有属性，就不再复制值了
        Prototype prototype = new ConcretePrototype2();
        return prototype;
    }
}
```

> 事实上，在实际使用原型模式的应用中，原型对象多是有属性的，克隆原型的时候也需要克隆原型对象的属性的。

客户端 Client 代码如下：

```Java
/**
 * 使用原型的客户端
 */
public class Client {
    /**
    * 持有需要使用的原型接口对象
    */
    private Prototype prototype;
    
    /**
     * 构造方法。传入需要使用的原型接口对象
     * @param 需要使用的原型接口对象
     */
    public Client(Prototype prototype) {
        this.prototype = prototype;
    }
    
    /**
     * 示意方法，执行某个功能操作
     */
    public void operation() {
        //需要创建原型接口的对象
        Prototype prototype = prototype.clone();
    }
}
```

## 模式分析

### 原型模式的功能

原型模式的功能实际上包含两个方面：

- 一个是通过克隆来创建新的对象实例；
- 另一个是为克隆出来的新的对象实例复制实例属性的值。

原型模式要实现的主要功能就是：通过克隆来创建新的对象实例。一般来讲，新创建出来的实例的数据是和原型实例一样的。但是具体如何实现克隆，需要由程序自行实现，原型模式并没有统一要求和实现算法。

### 原型与 new

原型模式从某种意义上说，就像是 new 操作。但请注意，只是“类似于 new”，而不是“就是 new”。

克隆方法和 new 操作最明显的不同就在于：new 一个对象实例，一般属性是没有值的，或者是只有默认值；如果是克隆得到的一个实例，通常属性是有值的，属性的值就是原型对象实例在克隆的时候，原型对象实例的属性的值。

### 原型模式的本质

**原型模式的本质：克隆生成对象。**

克隆是手段，目的是生产新的对象实例。正是因为原型的目的是为了生存新的对象实例，原型模式通常是被归类为创建型的模式。

原型模式也可以用来解决“只知接口而不知实现的问题”，使用原型模式，可以出现一种独特的“接口造接口”的景象，这在面向接口编程中很有用，同样的功能也可以考虑使用工厂来实现。

另外，原型模式的重心还是在创建新的对象实例，至于创建出来的对象，其属性值是否一定要和原型对象的值完全一样，这个并没有强制规定，只不过在目前大多数实现中，克隆出来的对象和原型对象的属性值是一样的。

也就是说，可以通过克隆来创造值不一样的实例，但是对象类型必须一样。可以有部分甚至是全部的属性的值不一样，可以有选择性的克隆，就当是标准原型模式的一个变形使用。

### Java 中的 clone 方法

在原型模式结构中定义了一个抽象原型类，所有的 Java 类都继承自**java.lang.Object**，而 Object 类提供一个**clone()方法**，可以将一个 Java 对象复制一份。因此在 Java 中可以直接使用 Object 提供的 clone()方法来实现对象的克隆，Java 语言中的原型模式实现很简单。

**Java 语言提供的 clone()方法将对象复制了一份并返回给调用者。一般而言，clone()方法满足：** 

1. 对任何的对象 x，都有 **x.clone() != x**，即克隆对象与原对象不是同一个对象。
2. 对任何的对象 x，都有 **x.clone().getClass() == x.getClass()**，即克隆对象与原对象的类型一样。
3. 如果对象 x 的 equals()方法定义恰当，那么 **x.clone().equals(x)** 应该成立。

能够实现克隆的 Java 类必须**实现一个标识接口 Cloneable**，表示这个 Java 类支持复制。如果一个类没有实现这个接口但是调用了 clone()方法，Java 编译器将抛出一个**CloneNotSupportedException 异常**。 

示例代码：

```java
public class PrototypeDemo implements Cloneable {
    ……
　　public Object clone() {
　　　　Object object = null;
　　　　try {
　　　　　　object = super.clone();
　　　　} catch (CloneNotSupportedException exception) {
　　　　　　System.err.println("Not support cloneable");
　　　　}
　　　　return object;
    }
    ……
}
```

### 浅克隆和深克隆

通常情况下，一个类包含一些成员对象，在使用原型模式克隆对象时，根据其成员对象是否也克隆，原型模式可以分为两种形式：深克隆和浅克隆。

**浅克隆**：只负责克隆按值传递的数据（比如基本数据类型，String 类型）。

<img src="../../imgs/design-patterns/%E5%8E%9F%E5%9E%8B%E6%A8%A1%E5%BC%8F/image-20200202001152968.png" alt="image-20200202001152968" style="zoom:67%;" />

**深克隆**：处理浅度克隆要克隆的值外，还负责克隆引用类型的数据，基本上就是被克隆实例所有的属性数据都会被克隆出来。

<img src="../../imgs/design-patterns/%E5%8E%9F%E5%9E%8B%E6%A8%A1%E5%BC%8F/image-20200202001201669.png" alt="image-20200202001201669" style="zoom:67%;" />

> 深度克隆还有一个特点，如果被克隆的对象里面的属性数据是引用类型，也就是属性的类型也是对象，则需要一直递归地克隆下去。这也意味着，要想深度克隆成功，必须要整个克隆所涉及的对象都要正确实现克隆方法，如果其中有一个没有正确实现克隆，那么就会导致克隆失败。

## 模式优缺点

### 模式优点

当创建新的对象实例较为复杂时，使用原型模式可以简化对象的创建过程，通过一个已有实例可以提高新实例的创建效率。

可以动态增加或减少产品类。

原型模式提供了简化的创建结构。

可以使用深克隆的方式保存对象的状态。

### 模式缺点

需要为每一个类配备一个克隆方法，而且这个克隆方法需要对类的功能进行通盘考虑，这对全新的类来说不是很难，但对已有的类进行改造时，不一定是件容易的事，必须修改其源代码，违背了“开闭原则”。

在实现深克隆时需要编写较为复杂的代码。

## 模式适用环境

**在以下情况下可以使用原型模式：**

- 创建新对象成本较大，新的对象可以通过原型模式对已有对象进行复制来获得，如果是相似对象，则可以对其属性稍作修改。

- 如果系统要保存对象的状态，而对象的状态变化很小，或者对象本身占内存不大的时候，也可以使用原型模式配合备忘录模式来应用。相反，如果对象的状态变化很大，或者对象占用的内存很大，那么采用状态模式会比原型模式更好。

- 需要避免使用分层次的工厂类来创建分层次的对象，并且类的实例对象只有一个或很少的几个组合状态，通过复制原型对象得到新实例可能比使用构造函数创建一个新实例更加方便。

- 如果一个系统想要独立于它想要使用的对象时，可以使用原型模式，让系统面向接口编程，在系统需要新的对象的时候，可以通过克隆原型来得到。

## 模式实例——浅克隆

### 案例介绍

由于邮件对象包含的内容较多（如发送者、接收者、标题、内容、日期、附件等），某系统中现需要提供一个邮件复制功能，对于已经创建好的邮件对象，可以通过复制的方式创建一个新的邮件对象，如果需要改变某部分内容，无须修改原始的邮件对象，只需要修改复制后得到的邮件对象即可。使用原型模式设计该系统。在本实例中使用浅克隆实现邮件复制，即复制邮件(Email)的同时不复制附件(Attachment)。

### 案例解析

```mermaid
classDiagram
    direction TB
    class Object {
        +clone() Object
    }
    class Cloneable {
        <<interface>>
    }
    class Email {
        -attachment : Attachment
        +Email()
        +clone() Object
        +display() void
        +getAttachment() Attachment
    }
    class Attachment {
        +download() void
    }

    Object <|-- Email
    Cloneable <|.. Email
    Email *-- Attachment : attachment
```

### 案例代码

**Email 类：**

```java
public class Email implements Cloneable {
    private Attachment attachment;

    public Email() {
        this.attachment = new Attachment();
    }

    public Object clone() {
        Email clone = null;
        try{
            clone = (Email) super.clone();
        }
        catch(CloneNotSupportedException e){
            System.out.println("Clone failure!");
        }
        return clone;
    }

    public Attachment getAttachment() {
        return this.attachment;
    }

    public void display() {
        System.out.println("查看邮件");
    }
}
```

**Attachment 类：**

```java
public class Attachment {
    public void download() {
        System.out.println("下载附件");
    }
}
```

**Client 类：**

```java
public class Client {
    public static void main(String args[]) {
        Email email, copyEmail;

        email = new Email();

        copyEmail = (Email) email.clone();

        System.out.println("email == copyEmail?");
        System.out.println(email == copyEmail);

        System.out.println("email.getAttachment == copyEmail.getAttachment?");
        System.out.println(email.getAttachment() == copyEmail.getAttachment());
    }
}
```

<img src="../../imgs/design-patterns/%E5%8E%9F%E5%9E%8B%E6%A8%A1%E5%BC%8F/image-20250530221208297.png" alt="image-20250530221208297" />

代码仓库：[Prototype](https://github.com/weixiaodyanlei/DesignPatternsDemo/tree/main/src/main/java/com/dawn/prototype/sallowclone)

## 模式实例——深克隆

### 案例介绍

由于邮件对象包含的内容较多（如发送者、接收者、标题、内容、日期、附件等），某系统中现需要提供一个邮件复制功能，对于已经创建好的邮件对象，可以通过复制的方式创建一个新的邮件对象，如果需要改变某部分内容，无须修改原始的邮件对象，只需要修改复制后得到的邮件对象即可。使用原型模式设计该系统。在本实例中使用深克隆实现邮件复制，即复制邮件的同时复制附件。

### 案例解析

```mermaid
classDiagram
    direction TB
    class Serializable {
        <<interface>>
    }
    class Email {
        -attachment : Attachment
        +Email()
        +deepClone() Object
        +display() void
        +getAttachment() Attachment
    }
    class Attachment {
        +download() void
    }

    Serializable <|.. Attachment
    Serializable <|.. Email
    Email *-- Attachment : attachment
```

### 案例代码

**Email 类：**

```java 
import java.io.*;

public class Email implements Cloneable, Serializable {
    private Attachment attachment;

    public Email() {
        this.attachment = new Attachment();
    }

    public Object clone() {
        try {
            //将对象写入流中
            ByteArrayOutputStream bao = new ByteArrayOutputStream();
            ObjectOutputStream oos = new ObjectOutputStream(bao);
            oos.writeObject(this);

            //将对象从流中取出
            ByteArrayInputStream bis = new ByteArrayInputStream(bao.toByteArray());
            ObjectInputStream ois = new ObjectInputStream(bis);
            return(ois.readObject());
        }catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }

    public Attachment getAttachment() {
        return this.attachment;
    }

    public void display() {
        System.out.println("查看邮件");
    }
}
```

**Attachment 类：**

```java
import java.io.Serializable;

public class Attachment implements Serializable {
    public void download() {
        System.out.println("下载附件");
    }
}
```

**Client 类：**

```java
public class Client {
    public static void main(String a[]){
        Email email, copyEmail;

        email = new Email();
        copyEmail = (Email) email.clone();

        System.out.println("email == copyEmail?");
        System.out.println(email == copyEmail);

        System.out.println("email.getAttachment == copyEmail.getAttachment?");
        System.out.println(email.getAttachment() == copyEmail.getAttachment());
    }
}
```

<img src="../../imgs/design-patterns/%E5%8E%9F%E5%9E%8B%E6%A8%A1%E5%BC%8F/image-20250530221815759.png" alt="image-20250530221815759" />

代码仓库：[Prototype](https://github.com/weixiaodyanlei/DesignPatternsDemo/tree/main/src/main/java/com/dawn/prototype/deepclone)

## 模式应用

1. 原型模式应用于很多软件中，如果每次创建一个对象要花大量时间，原型模式是最好的解决方案。很多软件提供的复制(Ctrl + C)和粘贴(Ctrl + V)操作就是原型模式的应用，复制得到的对象与原型对象是两个类型相同但内存地址不同的对象，通过原型模式可以大大提高对象的创建效率。

2. 在 Struts2 中为了保证线程的安全性，**Action 对象的创建使用了原型模式**，访问一个已经存在的 Action 对象时将通过克隆的方式创建出一个新的对象，从而保证其中定义的变量无须进行加锁实现同步，每一个 Action 中都有自己的成员变量，避免 Struts1 因使用单例模式而导致的并发和同步问题。

3. 在 Spring 中，用户也可以**采用原型模式来创建新的 bean 实例**，从而实现每次获取的是通过克隆生成的新实例，对其进行修改时对原有实例对象不造成任何影响。

## 模式扩展

### 原型管理器

**带原型管理器的原型模式**

```mermaid
classDiagram
    direction TB
    class Client
    class PrototypeManager {
        -prototypeTable : Hashtable
        +add(key, prototype) void
        +get(key) Prototype
    }
    class Prototype {
        +clone() Prototype
    }
    class ConcretePrototypeA {
        +clone() Prototype
    }
    class ConcretePrototypeB {
        +clone() Prototype
    }

    Client ..> PrototypeManager : «create»
    Client ..> Prototype
    Prototype <|-- ConcretePrototypeA
    Prototype <|-- ConcretePrototypeB
    PrototypeManager o-- Prototype
```

例如：

```java
import java.util.*;

interface MyColor extends Cloneable {
    public Object clone();
    public void display();
}

class Red implements MyColor {
    public Object clone() {
        Red r = null;
        try {
            r = (Red) super.clone();
        }
        catch(CloneNotSupportedException e){  
        }
        return r;
    }
    public void display() {
        System.out.println("This is Red!");
    }
}

class Blue implements MyColor {
    public Object clone() {
        Blue b  =null;
        try{
            b = (Blue) super.clone();
        }
        catch(CloneNotSupportedException e){  
        }
        return b;
    }
    public void display() {
        System.out.println("This is Blue!");
    }
}

class PrototypeManager {
    private Hashtable ht = new Hashtable();

    public PrototypeManager() {
        ht.put("red", new Red());
        ht.put("blue", new Blue());
    }

    public void addColor(String key,MyColor obj) {
        ht.put(key, obj);
    }

    public MyColor getColor(String key) {
        return (MyColor) ((MyColor) ht.get(key)).clone();
    }
}

class Client{
    public static void main(String args[]) {
        PrototypeManager pm = new PrototypeManager();  

        MyColor obj1 = (MyColor) pm.getColor("red");
        obj1.display();

        MyColor obj2 = (MyColor) pm.getColor("red");
        obj2.display();

        System.out.println(obj1 == obj2);
    }
}
```

<img src="../../imgs/design-patterns/%E5%8E%9F%E5%9E%8B%E6%A8%A1%E5%BC%8F/image-20200814142559733.png" alt="image-20200814142559733" />

**相似对象的复制**

很多情况下，复制所得到的对象与原型对象并不是完全相同的，它们的某些属性值存在异同。**通过原型模式获得相同对象后可以再对其属性进行修改，从而获取所需对象**。如多个学生对象的信息的区别在于性别、姓名和年龄，而专业、学院、学校等信息都相同，为了简化创建过程，可以通过原型模式来实现相似对象的复制。

```java
class Student implements Cloneable {
	private String stuName;
	private String stuSex;
	private int stuAge;
	private String stuMajor;
	private String stuCollege;
	private String stuUniversity;
	
	public Student(String stuName,String stuSex,int stuAge,String stuMajor,String stuCollege,String stuUniversity) {
		this.stuName = stuName;
		this.stuSex = stuSex;
		this.stuAge = stuAge;
		this.stuMajor = stuMajor;
		this.stuCollege = stuCollege;
		this.stuUniversity = stuUniversity;
	}
	
	public void setStuName(String stuName) {
		this.stuName = stuName; 
	}

	public void setStuSex(String stuSex) {
		this.stuSex = stuSex; 
	}

	public void setStuAge(int stuAge) {
		this.stuAge = stuAge; 
	}

	public void setStuMajor(String stuMajor) {
		this.stuMajor = stuMajor; 
	}

	public void setStuCollege(String stuCollege) {
		this.stuCollege = stuCollege; 
	}

	public void setStuUniversity(String stuUniversity) {
		this.stuUniversity = stuUniversity; 
	}

	public String getStuName() {
		return this.stuName; 
	}

	public String getStuSex() {
		return this.stuSex; 
	}

	public int getStuAge() {
		return this.stuAge; 
	}

	public String getStuMajor() {
		return this.stuMajor; 
	}

	public String getStuCollege() {
		return this.stuCollege; 
	}

	public String getStuUniversity() {
		return this.stuUniversity; 
	}
	
	public Student clone() {
		Student cpStudent = null;
		try {
			cpStudent = (Student) super.clone();
		}
		catch(CloneNotSupportedException e) {
		}
		return cpStudent;
	}
}

class MainClass {
	public static void main(String args[]) {
		Student stu1, stu2, stu3;
		
        //状态相似
		stu1 = new Student("张无忌", "男", 24, "软件工程", "软件学院", "中南大学");
		
		//使用原型模式
		stu2 = stu1.clone();
		stu2.setStuName("杨过");
		
		//使用原型模式
		stu3 = stu1.clone();
		stu3.setStuName("小龙女");
		stu3.setStuSex("女");		
		
		System.out.print("姓名：" + stu1.getStuName());
		System.out.print("，性别：" + stu1.getStuSex());
		System.out.print("，年龄：" + stu1.getStuAge());
		System.out.print("，专业：" + stu1.getStuMajor());
		System.out.print("，学院：" + stu1.getStuCollege());
		System.out.print("，学校：" + stu1.getStuUniversity());
		System.out.println();
		
		System.out.print("姓名：" + stu2.getStuName());
		System.out.print("，性别：" + stu2.getStuSex());
		System.out.print("，年龄：" + stu2.getStuAge());
		System.out.print("，专业：" + stu2.getStuMajor());
		System.out.print("，学院：" + stu2.getStuCollege());
		System.out.print("，学校：" + stu2.getStuUniversity());
		System.out.println();

		System.out.print("姓名：" + stu3.getStuName());
		System.out.print("，性别：" + stu3.getStuSex());
		System.out.print("，年龄：" + stu3.getStuAge());
		System.out.print("，专业：" + stu3.getStuMajor());
		System.out.print("，学院：" + stu3.getStuCollege());
		System.out.print("，学校：" + stu3.getStuUniversity());
		System.out.println();
	}
}
```

### 原型模式和抽象工厂模式

功能上有些类似，都是用来获取一个新的对象实例的。

不同之处在于，原型模式的着眼点是在如何创造出示例对象来，最后选择的方案是通过克隆；而抽象工厂模式的着眼点则在于如何来创造产品簇，至于具体如何创建出产品簇中的每个对象实例，抽象工厂模式则不是很关注。

正是因为它们的关注点不一样，所有它们也可以配合使用，比如在抽象工厂模式里面，具体创建每一种产品的时候就可以使用该种产品的原型，也就是抽象工厂管产品簇，具体的每种产品怎么创建则可以选择原型模式。

### 原型模式和生成器模式

这两种模式可以配合使用。

生成器模式关注的是构建的过程，而在构建的过程中，很可能需要某个部件的实例，那么很自然地就可以应用上原型模式，通过原型模式得到部件的实例。
