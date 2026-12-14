---
title: 访问者模式
section: 行为型模式
order: 28
description: 不改元素类就能新增操作，代价是结构变动时访问者全改。
published: false
---

## 访问者模式简介

### 模式动机

对于系统中的某些对象，它们存储在同一个集合中，且**具有不同的类型**，而且对于该集合中的对象，可以接受一类称为访问者的对象来访问，而且**不同的访问者其访问方式有所不同**，访问者模式为解决这类问题而诞生。

<img src="../../imgs/design-patterns/%E8%AE%BF%E9%97%AE%E8%80%85%E6%A8%A1%E5%BC%8F/image-20250607163705072.png" alt="image-20250607163705072" style="zoom:50%;" />

在实际使用时，对同一集合对象的操作并不是唯一的，**对相同的元素对象可能存在多种不同的操作方式**。

而且这些**操作方式并不稳定，可能还需要增加新的操作**，以满足新的业务需求。

此时，访问者模式就是一个值得考虑的解决方案。

访问者模式的目的是**封装一些施加于某种数据结构元素之上的操作，一旦这些操作需要修改的话，接受这个操作的数据结构可以保持不变。为不同类型的元素提供多种访问操作方式，且可以在不修改原有系统的情况下增加新的操作方式**，这就是访问者模式的模式动机。 

### 模式定义

访问者模式：表示一个**作用于某对象结构中的各元素的操作**，它使我们可以**在不改变各元素的类的前提下定义作用于这些元素的新操作**。访问者模式是一种对象行为型模式。

> Visitor Pattern: Represent an operation to be performed on the elements of **an object structure**. Visitor lets you define **a new operation without changing the classes of the elements** on which it operates.

### 模式结构

```mermaid
classDiagram
    direction TB
    class Client
    class Visitor {
        <<interface>>
        +visitConcreteElementA(elementA)
        +visitConcreteElementB(elementB)
    }
    class ConcreteVisitorA {
        +visitConcreteElementA(elementA)
        +visitConcreteElementB(elementB)
    }
    class ConcreteVisitorB {
        +visitConcreteElementA(elementA)
        +visitConcreteElementB(elementB)
    }
    class ObjectStructure
    class Element {
        <<interface>>
        +accept(visitor)
    }
    class ConcreteElementA {
        +accept(visitor)
        +operationA()
    }
    class ConcreteElementB {
        +accept(visitor)
        +operationB()
    }

    Client --> Visitor
    Client --> ObjectStructure
    ObjectStructure --> Element
    Visitor <|.. ConcreteVisitorA
    Visitor <|.. ConcreteVisitorB
    Element <|.. ConcreteElementA
    Element <|.. ConcreteElementB
```

访问者模式包含如下角色：

- Vistor: 抽象访问者
- ConcreteVisitor: 具体访问者
- Element: 抽象元素
- ConcreteElement: 具体元素 
- ObjectStructure: 对象结构

### 模式代码实现

Visitor 类代码实现：

```Java
public abstract class Visitor {
	public abstract void visit(ConcreteElementA elementA);
	public abstract void visit(ConcreteElementB elementB);
    
	public void visit(ConcreteElementC elementC) {
		//元素ConcreteElementC操作代码
	}
} 
```

ConcreteVisitor 类代码实现：

```Java
public class ConcreteVisitor extends Visitor {
    public void visit(ConcreteElementA elementA) {
        //元素ConcreteElementA操作代码
    }
    public void visit(ConcreteElementB elementB) {
        //元素ConcreteElementB操作代码
    }
} 
```

Element 类代码实现：

```Java
public interface Element {
	public void accept(Visitor visitor);
} 
```

ConcreteElementA 类代码实现：

```Java
public class ConcreteElementA implements Element {
	public void accept(Visitor visitor) {
		visitor.visit(this);
	}
	
	public void operationA() {
		//业务方法
	}
} 
```

ObjectStructure 类代码实现：

```Java
public class ObjectStructure {
	private ArrayList list = new ArrayList();
    
	public void accept(Visitor visitor) {
		Iterator i = list.iterator();
		
		while(i.hasNext()) {
			((Element) i.next()).accept(visitor);	
		}
	}
    
	public void addElement(Element element) {
		list.add(element);
	}
    
	public void removeElement(Element element) {
		list.remove(element);
	}
} 
```

## 模式分析

访问者模式中**对象结构存储了不同类型的元素对象**，以供不同访问者访问。

访问者模式包括两个层次结构，一个是**访问者层次结构**，提供了抽象访问者和具体访问者，一个是**元素层次结构**，提供了抽象元素和具体元素。

**相同的访问者可以以不同的方式访问不同的元素，相同的元素可以接受不同访问者以不同访问方式访问**。在访问者模式中，增加新的访问者无须修改原有系统，系统具有较好的可扩展性。

## 模式优缺点

### 模式优点

- 使得**增加新的访问操作变得很容易**。
- **将有关元素对象的访问行为集中到一个访问者对象中**，而不是分散到一个个的元素类中。
- 可以跨过类的等级结构访问属于不同的等级结构的元素类。
- 让用户能够在**不修改现有类层次结构**的情况下，**定义该类层次结构的操作**。

### 模式缺点

- **增加新的元素类很困难**。在访问者模式中，每增加一个新的元素类都意味着要在抽象访问者角色中增加一个新的抽象操作，并在每一个具体访问者类中增加相应的具体操作，违背了“开闭原则”的要求。
- **破坏封装**。访问者模式要求访问者对象访问并调用每一个元素对象的操作，这意味着元素对象有时候必须暴露一些自己的内部操作和内部状态，否则无法供访问者访问。

## 模式适用环境

- 一个对象结构包含很多类型的对象，**希望对这些对象实施一些依赖其具体类型的操作**。在访问者中针对每一种具体的类型都提供了一个访问操作，不同类型的对象可以有不同的访问操作。
- 需要**对一个对象结构中的对象进行很多不同的并且不相关的操作**，而需要避免让这些操作“污染”这些对象的类，也不希望在增加新操作时修改这些类。访问者模式使得我们可以将相关的访问操作集中起来定义在访问者类中，对象结构可以被多个不同的访问者类所使用，将对象本身与对象的访问操作分离。
- 对象结构中**对象对应的类很少改变**，但**经常需要在此对象结构上定义新的操作**。

## 模式实例——购物车 

### 案例介绍

顾客在超市中将选择的商品，如苹果、图书等放在购物车中，然后到收银员处付款。在购物过程中，顾客需要对这些商品进行访问，以便确认这些商品的质量，之后收银员计算价格时也需要访问购物车内顾客所选择的商品。此时，购物车作为一个ObjectStructure（对象结构）用于存储各种类型的商品，而顾客和收银员作为访问这些商品的访问者，他们需要对商品进行检查和计价。不同类型的商品其访问形式也可能不同，如苹果需要过秤之后再计价，而图书不需要。使用访问者模式来设计该购物过程。

### 案例解析

```mermaid
classDiagram
    direction TB
    class Client
    class Visitor {
        #name : String
        +setName(name) void
        +visit(apple) void
        +visit(book) void
    }
    class Customer {
        +visit(apple) void
        +visit(book) void
    }
    class Saler {
        +visit(apple) void
        +visit(book) void
    }
    class BuyBasket {
        -list : ArrayList
        +accept(visitor) void
        +addProduct(product) void
        +removeProduct(product) void
    }
    class Product {
        <<interface>>
        +accept(visitor)
    }
    class Apple {
        +accept(visitor)
    }
    class Book {
        +accept(visitor)
    }

    Client ..> Visitor
    Client ..> BuyBasket
    BuyBasket --> Product
    Visitor <|-- Customer
    Visitor <|-- Saler
    Product <|.. Apple
    Product <|.. Book
```

### 案例代码

## 模式应用

（1）在一些**编译器的设计**中运用了访问者模式，**程序代码是被访问的对象**，它包括变量定义、变量赋值、逻辑运算、算术运算等语句，编译器需要对代码进行分析，如检查变量是否定义、变量是否赋值、算术运算是否合法等，**可以将不同的操作封装在不同的类中**，如检查变量定义的类、检查变量赋值的类、检查算术运算是否合法的类，**这些类就是具体访问者，可以访问程序代码中不同类型的语句**。在编译过程中除了代码分析外，还包含代码优化、空间分配和代码生成等部分，**也可以将每一个不同编译阶段的操作封装到了跟该阶段有关的一个访问者类中**。

（2）在常用的Java XML处理技术DOM4J中，可以通过访问者模式的方式来读取并解析XML文档，VisitorSupport是DOM4J提供的Visitor接口的默认适配器，具体访问者只需继承VisitorSupport类即可。

```Java
public class MyVisitor extends VisitorSupport {
    public void visit(Element element) {
        System.out.println(element.getName());
    }
    
    public void visit(Attribute attr) {
        System.out.println(attr.getName());
    }
}
```

## 模式扩展

### 与其他模式联用

由于访问者模式需要对对象结构进行操作，而对象结构本身是一个元素对象的集合，因此访问者模式经常需要与**迭代器模式**联用，在对象结构中使用迭代器来遍历元素对象。

在访问者模式中，元素对象可能存在容器对象和叶子对象，因此可以结合**组合模式**来进行设计。

### 倾斜的“开闭原则”

访问者模式以一种倾斜的方式支持“开闭原则”，**增加新的访问者方便**，但是**增加新的元素很困难**。
