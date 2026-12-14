---
title: 建造者模式
section: 创建型模式
order: 9
description: 把复杂对象的装配过程拆成步骤，让同样的零件造出不同的产物。
published: false
---

## 建造者模式

### 模式动机

无论是在现实世界中还是在软件系统中，都存在一些复杂的对象，它们拥有多个组成部分，如汽车，它包括车轮、方向盘、发送机等各种部件。而对于大多数用户而言，无须知道这些部件的装配细节，也几乎不会使用单独某个部件，而是使用一辆完整的汽车，可以通过建造者模式对其进行设计与描述，**建造者模式可以将部件和其组装过程分开，一步一步创建一个复杂的对象**。用户只需要指定复杂对象的类型就可以得到该对象，而无须知道其内部的具体构造细节。

<img src="../../imgs/design-patterns/%E5%BB%BA%E9%80%A0%E8%80%85%E6%A8%A1%E5%BC%8F/image-20200201232052954.png" alt="image-20200201232052954" style="zoom:67%;" />

在软件开发中，也存在大量类似汽车一样的复杂对象，**它们拥有一系列成员属性，这些成员属性中有些是引用类型的成员对象**。而且在这些复杂对象中，还可能存在一些限制条件，如某些属性没有赋值则复杂对象不能作为一个完整的产品使用；有些属性的赋值必须按照某个顺序，一个属性没有赋值之前，另一个属性可能无法赋值等。

**复杂对象相当于一辆有待建造的汽车，而对象的属性相当于汽车的部件**，建造产品的过程就相当于组合部件的过程。由于组合部件的过程很复杂，因此，这些部件的组合过程往往被“外部化”到一个称作建造者的对象里，**建造者返还给客户端的是一个已经建造完毕的完整产品对象，而用户无须关心该对象所包含的属性以及它们的组装方式，这就是建造者模式的模式动机。** 

### 模式定义

**建造者模式(Builder Pattern)：将一个复杂对象的构建与它的表示分离，使得同样的构建过程可以创建不同的表示。**

建造者模式是**一步一步创建一个复杂的对象**，它允许用户只通过指定复杂对象的类型和内容就可以构建它们，用户不需要知道内部的具体构建细节。建造者模式属于对象创建型模式。根据中文翻译的不同，建造者模式又可以称为生成器模式。

> Builder Pattern: Separate the construction of a complex object from its representation so that the same construction process can create different representations.
>

### 模式结构

```mermaid
classDiagram
    direction TB
    class Director {
        -builder : Builder
        +construct()
    }
    class Builder {
        +buildPartA()
        +buildPartB()
        +buildPartC()
        +getResult()
    }
    class ConcreteBuilder {
        +buildPartA()
        +buildPartB()
        +buildPartC()
        +getResult()
    }
    class Product

    Director o-- Builder : builder
    Builder <|-- ConcreteBuilder
    ConcreteBuilder ..> Product
```

**建造者模式包含如下角色：**

- Builder：**抽象建造者**，定义创建一个 Product 对象所需的各个部件的操作。

- ConcreteBuilder：**具体建造者**，实现各个部件的创建，并负责组装 Product 对象的各个部件，同时还提供一个让用户获取组装完成后的产品对象的方法。

- Director：**指挥者**，也被称为指导者，主要用来使用 Builder 的，以一个统一的过程来构建所需要的 Product 对象。

- Product：**产品角色**，表示被建造者构建的复杂对象，包含多个部件。

建造者模式的调用顺序：

<img src="../../imgs/design-patterns/%E5%BB%BA%E9%80%A0%E8%80%85%E6%A8%A1%E5%BC%8F/image-20250601160412615.png" alt="image-20250601160412615" style="zoom: 50%;" />

### 模式代码实现

**一个典型的复杂对象其类代码示例如下：**

```java
/**
 * 产品对象
 */
public class Product {
	private String partA; //可以是任意类型
	private String partB;
	private String partC;
	//partA的Getter方法和Setter方法省略
	//partB的Getter方法和Setter方法省略
	//partC的Getter方法和Setter方法省略
}
```

**抽象建造者类中定义了产品的创建方法和返回方法，其典型代码如下：** 

```java
/**
 * 抽象建造者
 */
public abstract class Builder {
	protected Product product = new Product();
	
	public abstract void buildPartA();
	public abstract void buildPartB();
	public abstract void buildPartC();
	
    /**
     * 获取建造者最终构建的产品对象
     * @return 建造者最终构建的产品对象
     */
	public Product getResult() {
		return product;
	}
} 
```

**具体建造者的实现如下：**

```java 
/**
 * 具体的构造器实现对象
 */
public class ConcreteBuilder extends Builder {
	
	public abstract void buildPartA() {
        //构造某个部件的功能处理
    }
    
	public abstract void buildPartB() {
        //构造某个部件的功能处理
    }
    
	public abstract void buildPartC() {
        //构造某个部件的功能处理
    }
} 
```

建造者模式的结构中还引入了一个指挥者类 Director，该类的作用主要有两个：一**方面它隔离了客户与生产过程；另一方面它负责控制产品的生成过程**。指挥者针对抽象建造者编程，客户端只需要知道具体建造者的类型，即可通过指挥者类调用建造者的相关方法，返回一个完整的产品对象。 

**指挥者类的代码示例如下：** 

```java
/**
 * 指导者，指导使用建造者的接口来构建产品的对象
 */
public class Director {
    //持有当前需要使用的生成器对象
	private Builder builder;
	
	public Director(Builder builder) {
		this.builder = builder;
	}
	
	public void setBuilder(Builder builder) {
		this.builder = builer;
	}
	
    /**
     * 示意方法，指导生成器构建最终的产品对象
     */
	public Product construct() {
		builder.buildPartA();
		builder.buildPartB();
		builder.buildPartC();
		return builder.getResult();
	}
} 
```

**客户端类代码片段：** 

```java
public class Client {
    ……
    Builder builder = new ConcreteBuilder();
    Director director = new Director(builder);
    Product product = director.construct();
    …… 
}
```

在客户端代码中，无须关心产品对象的具体组装过程，**只需确定具体建造者的类型即可**，建造者模式将复杂对象的构建与对象的表现分离开来，这样使得同样的构建过程可以创建出不同的表现。

## 模式分析

### 建造者模式的功能

建造者模式的主要功能是构建复杂的产品，而且是细化的、分步骤的构建产品，也就是建造者模式重在一步一步解决构造复杂对象的问题。

更为重要的说，这个构建的过程是统一的，固定不变的，变化的部分放到生成器部分了，只要配置不同的生成器，那么同样的构建过程，就能构建出不同的产品来。

再直白点说，建造者模式的重心在于分离构建算法和具体的构造实现，从而使得构建算法可以重用。具体的构造实现可以很方便地扩展和切换，从而可以灵活地组合构造出不同的产品对象。

### 建造者模式的构成

要特别注意，建造者模式分成两个很重要的部分：

- 一个部分是 Builder，这里是定义了如何构建各个部件，也就是知道每个部件功能如何实现，以及如何装配这些部件到产品中去。
- 另一个部分是 Director，Director 是知道如何组合来构建产品，也就是说 Director 负责整体的构建算法，而且通常是分步骤地来执行。

不管如何变化，Builder 模式都存在这么两个部分，一个部分是部件构造和产品装配，另一个部分是整体构建的算法。认识这点是很重要的，因为在建造者模式中，强调的是固定整体构建的算法，而灵活扩展和切换部件的具体构造和产品装配的方法，所有要严格区分这两个部分。

在 Director 实现整体构建算法的时候，遇到需要创建和组合具体部件的时候，就会把这些功能通过委托，交给 Builder 去完成。

### 建造者模式的使用

应用建造者模式的时候，可以让客户端创造 Director，在 Director 里面封装整体构建算法，然后让 Director 去调用 Builder，让 Builder 来封装具体部件的构建功能。

还有一种退化的情况，就是让客户端和 Director 融合起来，让客户端直接去操作 Builder，就好像是指导者自己想要给自己构建产品一样。

### 建造者模式的本质

建造者模式的本质：分离整体构建算法和部件构造。

虽然在建造者模式的整体构建算法中，会一步一步引导 Builder 来构建对象，但这并不是说建造者主要就是用来实现分步骤构建对象的。建造者模式的重心还是在于分离整体构建算法和部件构造，而分步骤构建对象不过是整体构建算法的一个简单表现，或者说是一个附带产物。

## 建造者模式构建复杂对象

采用建造者模式来构建复杂的对象，通常会对 Builder 模式进行一定的简化，因为目标明确，就是创建某个复杂对象，因此做适当简化会使程序更简洁，大致简化如下：

- 由于是用 Builder 模式来创建某个对象，因此就没有必要在定义一个 Builder 接口，直接提供一个具体的构建器就可以了。
- 对于创建一个复杂的对象，可能会有很多种不同的选择和步骤，干脆去掉指导者，把指导者的功能和 Client 的功能合并起来，也就是说，Client 这个时候就相当于指导者，它来指导构建器类去构建需要的复杂对象。

代码示例如下：

```java 
/**
 * 产品对象
 */
public class Product {
	private String partA; //可以是任意类型
	private String partB;
	private String partC;
	//partA的Getter方法和Setter方法省略
	//partB的Getter方法和Setter方法省略
	//partC的Getter方法和Setter方法省略
    
    public Product(ConcreteBuilder builder) {
         this.partA = builder.partA;
         this.partB = builder.partB;
         this.partC = builder.partC;
     }
}
```

具体的建造者对象：

```Java
public class ConcreteBuilder{
    private String partA;
	private String partB;
	private String partC;
    
    public ConcreteBuilder setPartA(String partA) {
        this.partA = partA;
        return this;
    }
    
    public ConcreteBuilder setPartB(String partB) {
        this.partB = partB;
        return this;
    }
    
    public ConcreteBuilder setPartC(String partC) {
        this.partC = partC;
        return this;
    }
    
    public Product build(){
        return new Product(this);
    }
    
    //省略getter方法
}
```

客户端实现：

```Java
public class Client{
    public static void main(String[] args){
        //创建构造器
        ConcreteBuilder builder = new ConcreteBuilder();
        //设置需要的数据，然后构建产品对象
        Product product = builder.setPartA("A").setPartB("B").build();
    }
}
```

其实，在实际开发中，如果建造者对象和产品对象是这样分开的话，可能会导致同包内的对象不使用建造者来构建对象，而是直接使用 new 来构建对象，这会导致错误。另外，这个建造者的功能就是为了创建一个被构建的对象，完全可以不用单独一个类。

对于这种情况，重构的手法通常是将类内联化（内部类）放到这里来。简单说就是把建造者对象合并到被构建对象里面去。

代码示例如下：

```Java
public class Product {
    private String partA;
    private String partB;
    private String partC;

    private Product(ConcreteBuilder builder) {
        this.partA = builder.partA;
        this.partB = builder.partB;
        this.partC = builder.partC;
    }

    public static ConcreteBuilder newBuilder() {
        return new ConcreteBuilder();
    }

    /**
     * 构建产品对象的建造者，作为产品对象的内部类
     */
    public static class ConcreteBuilder {

        private String partA;
        private String partB;
        private String partC;

        public ConcreteBuilder setPartA(String partA) {
            this.partA = partA;
            return this;
        }

        public ConcreteBuilder setPartB(String partB) {
            this.partB = partB;
            return this;
        }

        public ConcreteBuilder setPartC(String partC) {
            this.partC = partC;
            return this;
        }

        /**
         * 构建真正的对象并返回
         */
        public Product build() {
            return new Product(this);
        }

    }
}
```

客户端使用如下：

```Java
Product build = Product.newBuilder().setPartA("A").setPartB("B").build();
```

## 模式优缺点

### 模式优点

在建造者模式中，**客户端不必知道产品内部组成的细节，将产品本身与产品的创建过程解耦，使得相同的创建过程可以创建不同的产品对象。**

每一个具体建造者都相对独立，而与其他的具体建造者无关，因此可以很方便地替换具体建造者或增加新的具体建造者，**用户使用不同的具体建造者即可得到不同的产品对象。**

**可以更加精细地控制产品的创建过程**。将复杂产品的创建步骤分解在不同的方法中，使得创建过程更加清晰，也更方便使用程序来控制创建过程。

**增加新的具体建造者无须修改原有类库的代码，指挥者类针对抽象建造者类编程，系统扩展方便，符合“开闭原则”。**

### 模式缺点

建造者模式所创建的产品一般具有较多的共同点，其组成部分相似，**如果产品之间的差异性很大，则不适合使用建造者模式，因此其使用范围受到一定的限制。**

**如果产品的内部变化复杂，可能会导致需要定义很多具体建造者类来实现这种变化，导致系统变得很庞大。**

## 模式适用环境

**在以下情况下可以使用建造者模式：**

- **需要生成的产品对象有复杂的内部结构**，这些产品对象通常包含多个成员属性。
- **需要生成的产品对象的属性相互依赖，需要指定其生成顺序。**
- **对象的创建过程独立于创建该对象的类**。在建造者模式中引入了指挥者类，将创建过程封装在指挥者类中，而不在建造者类中。
- **隔离复杂对象的创建和使用，并使得相同的创建过程可以创建不同的产品。**

## 模式实例——KFC 套餐

### 案例介绍

建造者模式可以用于描述 KFC 如何创建套餐：套餐是一个复杂对象，它一般包含主食（如汉堡、鸡肉卷等）和饮料（如果汁、可乐等）等组成部分，不同的套餐有不同的组成部分，而 KFC 的服务员可以根据顾客的要求，一步一步装配这些组成部分，构造一份完整的套餐，然后返回给顾客。

### 案例解析

```mermaid
classDiagram
    direction TB
    class Meal {
        -food : String
        -drink : String
        +setFood(food) void
        +setDrink(drink) void
        +getFood() String
        +getDrink() String
    }
    class KFCWaiter {
        -mb : MealBuilder
        +setMealBuilder(mb) void
        +construct() Meal
    }
    class MealBuilder {
        <<abstract>>
        -meal : Meal
        +buildFood() void
        +buildDrink() void
        +getMeal() Meal
    }
    class SubMealBuilderA {
        +buildFood() void
        +buildDrink() void
    }
    class SubMealBuilderB {
        +buildFood() void
        +buildDrink() void
    }

    KFCWaiter o-- MealBuilder : mb
    MealBuilder *-- Meal : meal
    MealBuilder <|-- SubMealBuilderA
    MealBuilder <|-- SubMealBuilderB
```

### 案例代码

**MealBuilder 类：**

```java
public abstract class MealBuilder {
    protected Meal meal = new Meal();
    
    public abstract void buildFood();
    
    public abstract void buildDrink();

    public Meal getMeal() {
        return meal;
    }
}
```

**SubMealBuilderA 类：**

```java
public class SubMealBuilderA extends MealBuilder {
    @Override
    public void buildFood() {
        meal.setFood("一个鸡肉卷");
    }

    @Override
    public void buildDrink() {
        meal.setDrink("一杯果汁");
    }
}
```

**SubMealBuilderB 类：**

```java
public class SubMealBuilderB extends MealBuilder {
    @Override
    public void buildFood() {
        meal.setFood("一个鸡腿堡");
    }

    @Override
    public void buildDrink() {
        meal.setDrink("一杯可乐");
    }
}
```

**Meal 类：**

```java
public class Meal {
    //food和drink是部件
    private String food;
    private String drink;

    public void setFood(String food) {
        this.food = food;
    }

    public void setDrink(String drink) {
        this.drink = drink;
    }

    public String getFood() {
        return (this.food);
    }

    public String getDrink() {
        return (this.drink);
    }
}
```

**KFCWaiter 类：**

```java
public class KFCWaiter {
    private MealBuilder mb;

    public void setMealBuilder(MealBuilder mb) {
        this.mb = mb;
    }

    public Meal construct() {
        mb.buildFood();
        mb.buildDrink();
        return mb.getMeal();
    }
}
```

**Client 类：**

```java
public class Client {
    public static void main(String args[]) {
        //动态确定套餐种类
        MealBuilder mb = new SubMealBuilderB();
        //服务员是指挥者
        KFCWaiter waiter=new KFCWaiter();
        //服务员准备套餐
        waiter.setMealBuilder(mb);
        //客户获得套餐
        Meal meal=waiter.construct();

        System.out.println("套餐组成：");
        System.out.println(meal.getFood());
        System.out.println(meal.getDrink());
    }
}
```

代码仓库：[Builder](https://github.com/weixiaodyanlei/DesignPatternsDemo/tree/main/src/main/java/com/dawn/builder)

## 模式应用

**(1) JavaMail（一步一步构造一个完整的邮件对象，然后发送）**

```java
……
//由邮件会话对象新建一个邮件消息对象
MimeMessage message = new MimeMessage(session);

//设置邮件地址
InternetAddress from = new InternetAddress("sunny@test.com");
//设置发件人
message.setFrom(from);
//设置收件人，并设置其接收类型为TO
InternetAddress to=new InternetAddress(to_mail);
message.setRecipient(Message.RecipientType.TO,to);
//设置主题
message.setSubject(to_title);
//设置信件内容
message.setText(to_content);
//设置发信时间
message.setSentDate(new Date());

//存储邮件信息
message.saveChanges();

Transport transport=session.getTransport("smtp");
transport.connect("smtp.test.com","test","test");
transport.sendMessage(message,message.getAllRecipients());
…… 
```

**(2) 在很多游戏软件中，地图包括天空、地面、背景等组成部分，人物角色包括人体、服装、装备等组成部分，可以使用建造者模式对其进行设计，通过不同的具体建造者创建不同类型的地图或人物。** 

## 模式扩展

### 建造者模式的简化

- **省略抽象建造者角色**：如果系统中只需要一个具体建造者的话，可以省略掉抽象建造者。
- **省略指挥者角色**：在具体建造者只有一个的情况下，如果抽象建造者角色已经被省略掉，那么还可以省略指挥者角色，让 Builder 角色扮演指挥者与建造者双重角色。

### 建造者模式与抽象工厂模式

- 与抽象工厂模式相比，**建造者模式返回一个组装好的完整产品，而抽象工厂模式返回一系列相关的产品，这些产品位于不同的产品等级结构，构成了一个产品族。**

- 在抽象工厂模式中，**客户端实例化工厂类，然后调用工厂方法获取所需产品对象**，而在建造者模式中，**客户端可以不直接调用建造者的相关方法，而是通过指挥者类来指导如何生成对象，包括对象的组装过程和建造步骤，它侧重于一步步构造一个复杂对象，返回一个完整的对象。**

- 如果将抽象工厂模式看成**汽车配件生产工厂**，生产一个产品族的产品，那么建造者模式就是一个**汽车组装工厂**，通过对部件的组装可以返回一辆完整的汽车。 

### 建造者模式和工厂方法模式

这两个模式可以组合使用。

建造者模式的 Builder 实现中，通常需要选择具体的部件实现，一个可行的方案就是实现成功工厂方法，通过工厂方法来获取具体的部件对象，然后再进行部件的装配。

### 建造者模式和模板方法模式

这是两个非常类似的模式，这两个模式在功能上很类似。模板方法模式主要是用来定义算法的骨架，把算法中某些步骤延迟到子类去实现。而建造者模式，Director 用来定义整体的构建算法，把算法中某些涉及到具体部件对象的创建和装配的功能，委托到具体的 Builder 实现。

虽然生成器不是延迟到子类，是委托给 Builder，但那只是具体实现方式上的差别，从本质上看两个模式很类似，都是定义一个固定的算法骨架，然后把算法中的某些具体步骤交给其他类来完成，都能实现整体算法步骤和某些具体步骤实现的分离。

当然这两个模式也有很大的区别，首先是模式的目的，建造者模式是用来构建复杂对象的，而模板方法是用来定义算法骨架，尤其是一些复杂的业务功能的处理算法的骨架；其次是模式的实现，建造者模式是采用委托的方法，而模板方法采用的是继承的方式；另外从使用的复杂度上，建造者模式需要组合 Director 和 Builder 对象，然后才能开始构建，要等构建完后才能获得最终的对象，而模板方法就没有这么麻烦，直接使用子类对象即可。
