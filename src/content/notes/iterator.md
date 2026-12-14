---
title: 迭代器模式
section: 行为型模式
order: 27
description: 顺序访问聚合元素而不暴露内部结构，以及内部与外部迭代的取舍。
published: false
---

## 模式概述

### 模式动机

一个聚合对象，如一个列表（List）或者一个集合（Set），应该**提供一种方法来让别人可以访问它的元素，而又不需要暴露它的内部结构。**

针对不同的需要，可能还要以**不同的方式遍历整个聚合对象**，但是我们**并不希望在聚合对象的抽象层接口中充斥着各种不同遍历的操作。**

怎样遍历一个聚合对象，又不需要了解聚合对象的内部结构，还能够提供多种不同的遍历方式，这就是迭代器模式所要解决的问题。

<img src="../../imgs/design-patterns/%E8%BF%AD%E4%BB%A3%E5%99%A8%E6%A8%A1%E5%BC%8F/image-20200205122131672.png" alt="image-20200205122131672" style="zoom:67%;" />

在迭代器模式中，提供一个**外部的迭代器**来对聚合对象进行访问和遍历，**迭代器定义了一个访问该聚合元素的接口，并且可以跟踪当前遍历的元素，了解哪些元素已经遍历过而哪些没有。**

有了迭代器模式，我们会发现对一个复杂的聚合对象的操作会变得如此简单。

### 模式定义

迭代器模式(Iterator Pattern) ：提供一种方法来**访问聚合对象**，而**不用暴露这个对象的内部表示**，其别名为**游标(Cursor)**。迭代器模式是一种**对象行为型模式**。

**Iterator Pattern:** **Provide a way to access the elements of** **an aggregate object** **sequentially** **without exposing its underlying representation**.

### 模式结构

```mermaid
classDiagram
    direction TB
    class Aggregate {
        <<interface>>
        +createIterator()
    }
    class Iterator {
        <<interface>>
        +first()
        +next()
        +hasNext()
        +currentItem()
    }
    class ConcreteAggregate {
        +createIterator()
    }
    class ConcreteIterator {
        +first()
        +next()
        +hasNext()
        +currentItem()
    }

    Aggregate <|.. ConcreteAggregate
    Iterator <|.. ConcreteIterator
    ConcreteAggregate ..> ConcreteIterator
    ConcreteIterator --> ConcreteAggregate
```

**迭代器模式包含如下角色：**

- Iterator：**抽象迭代器**，定义访问和遍历元素的接口。

- ConcreteIterator：**具体迭代器**，实现对聚合对象的遍历，并跟踪遍历时的当前位置。

- Aggregate：**抽象聚合类**，定义创建相应迭代器对象的接口。

- ConcreteAggregate：**具体聚合类**，实现创建相应的迭代器对象。

### 模式代码实现

迭代器接口实现：

```Java
/**
 * 迭代器接口，定义访问和遍历元素的操作
 */
public interface Iterator {
    /**
     * 移动到聚合对象的第一个位置
     */
    public void first();
    
    /**
     * 移动到聚合对象的下一个位置
     */
    public void next();
    
    /**
     * 判断是否已经移动到聚合对象的下一个位置
     * @return true表示已经移动到聚合对象的最后一个位置
     *         false表示还没有移动到聚合对象的最后一个位置
     */
    public boolean isDone();
    
    /**
     * 获取迭代的当前元素
     * @return 迭代的当前元素
     */
    public Object currentItem();
}
```

具体迭代器类实现：

```Java
/**
 * 具体的迭代器对象，示意的是聚合对象为数组的迭代器
 * 不同的聚合对象相应的迭代器实现是不一样的
 */
public class ConcreteIterator implements Iterator {
    
   /**
    * 持有被迭代的具体的聚合对象
    */
    private ConcreteAggregate aggregate;
    
    /**
     * 内部索引，记录当前迭代到的索引位置
     * -1表示刚开始的时候，迭代器指向聚合对象第一个对象之前
     */
    private int index = -1;
    
    /**
     * 构造方法，传入被迭代的具体的聚合对象
     * @param aggregate 被迭代的具体的聚合对象
     */
    public ConcreteIterator(ConcreteAggregate aggregate) {
        this.aggregate = aggregate;
    }
    
    public void first(){
        index = 0;
    }
    
    public void next(){
        if (index < this.aggregate.size()){
            index = index + 1;
        }
    }
    
    public boolean isDone(){
        if (index == this.aggregate.size()){
            return true;
        }
        return false;
    }
    
    public Object currentItem(){
        return this.aggregate.get(index);
    }
}
```

抽象聚合类：

```Java
/**
 * 抽象聚合类，东一创建相应迭代器对象的接口
 */
public abstract class Aggregate {
    
    /**
     * 工厂方法，创建相应迭代器对象的接口
     * @return 相应迭代器对象的接口
     */
    public abstract Iterator createIterator();
}
```

具体聚合类实现（这里示意的是数组）：

```JAVA 
/**
 * 具体的聚合对象，实现创建相应迭代器对象的功能
 */
public class ConcertAggregate extends Aggregate {
    
    /**
     * 示意，表示聚合对象的具体内容
     */
    private String[] ss = null;
    
    /**
     * 构造方法，传入聚合对象具体的内容
     * @param 聚合对象具体的内容
     */
    public ConcertAggregate(String[] ss){
        this.ss = ss;
    }
    
    public Iterator createIterator(){
        //实现创建Iterator的工厂方法
        return new ConcreteIterator(this);
    }
    
    /**
     * 获取索引对于的元素
     * @param index索引
     * @return 索引所对应的元素
     */
    public Object get(int index){
        Object retObj = null;
        if (index < ss.length){
            retObj = ss[index];
        }
        return retObj;
    }
    
    /**
     * 获取聚合对象的大小
     * @return 聚合对象的大小
     */
    public int size() {
        return this.ss.length;
    }
}
```

客户端实现：

```Java
public class Client {
    /**
     * 示意方法，使用迭代器功能
     * 这里示意使用迭代器来迭代聚合对象
     */
    public void someOperation(){
        String[] names = {"张三", "李四", "王五"};
        //创建聚合对象
        ConcertAggregate aggregate = new ConcertAggregate(names);
        //循环输出聚合对象中的值
        Iterator it = aggregate.createIterator();
        //首先设置迭代器到第一个元素
        it.first();
        while(!it.isDone()){
            //取出当前的元素
            Object obj = it.currentItem();
            System.out.println("the obj = " + obj);
            //如果该没有迭代到最后，那么就向下迭代一个
            it.next();
        }
    }
    
    public static void main(String[] args){
        //可以简单测试一下
        Client client = new Client();
        client.someOperation();
    }
}
```

在迭代器模式中应用了**工厂方法模式，聚合类充当工厂类**，而**迭代器充当产品类**，由于定义了抽象层，系统的扩展性很好，在客户端可以针对抽象聚合类和抽象迭代器进行编程。

由于很多编程语言的类库都已经实现了迭代器模式，因此在实际使用中我们很少自定义迭代器，只需要直接使用 Java、C#等语言中已定义好的迭代器即可，**迭代器已经成为我们操作聚合对象的基本工具之一。**

## 模式分析

### 聚合对象

聚合是一个**管理和组织数据对象**的数据结构。

聚合对象主要拥有两个职责：一是**存储内部数据**；二是**遍历内部数据。** 

**存储数据**是聚合对象最基本的职责。

### 迭代器的功能

迭代器的功能主要在于提供对聚合对象的迭代访问，可以围绕“访问”延伸出很多功能来：

- 以不同的方式遍历聚合对象，比如向前，向后等。
- 对同一个聚合同时进行多个遍历。
- 以不同的遍历策略来遍历聚合，比如是否需要过滤等。
- 多态迭代。含义是：为不同的聚合结构提供统一的迭代接口，也就是说通过一个迭代接口可以访问不同的聚合结构，这就叫做多态迭代。

### 内部迭代器和外部迭代器

所谓内部迭代器，指的是由迭代器自己来控制迭代下一个元素的步骤，客户端无法干预。因此，如果想要在迭代的过程中完成工作的话，客户端就需要把操作传递给迭代器。迭代器在迭代的时候会在每个元素上执行这个操作，类似于 Java 的回调机制。

所谓外部迭代器，指的是由客户端来控制迭代下一个元素的步骤，例如示例中客户端必须显示调用 next 来迭代下一个元素。

总体来说外部迭代器比内部迭代器要灵活一些，因此我们常见的实现多属于外部迭代器。

### 迭代器本质

**迭代器的本质：控制访问聚合对象中的元素。**

将**遍历聚合对象中数据的行为提取出来，封装到一个迭代器中**，通过专门的迭代器来遍历聚合对象的内部数据，而无需暴漏聚合对象的内部实现，这就是迭代器模式的本质。迭代器模式是“**单一职责原则**”的完美体现。 

## 模式优缺点

### 模式优点

- 更好的封装性

  迭代器模式可以让你访问一个聚合对象的内容，而无须暴露该聚合对象的内部表示，从而提高聚合对象的封装性。

- 可以以不同的遍历方式来遍历一个聚合

  使用迭代器模式，使得聚合对象的内容和具体的迭代算法分离开。这样就可以通过使用不同的迭代器的实例、不同的遍历方式来遍历一个聚合对象了，比如上面示例的带迭代策略的迭代器。

- 迭代器简化了聚合的接口

  有了迭代器的接口，则聚合本身就不需要再定义这些接口了，从而简化了聚合的接口定义。

- 简化客户端调用

  迭代器为遍历不同的聚合对象提供了一个统一的接口，使得客户端遍历聚合对象的内容变得更简单。

- 同一个聚合上可以有多个遍历

  每个迭代器保持它自己的遍历状态，比如前面实现中的迭代索引位，因此可以对同一个聚合对象同时进行多个遍历。

### 模式缺点

由于迭代器模式将存储数据和遍历数据的职责分离，**增加新的聚合类需要对应增加新的迭代器类**，类的个数**成对增加**，这在一定程度上增加了系统的复杂性。

## 模式适用环境

**在以下情况下可以使用迭代器模式：**

- 访问一个聚合对象的内容而无须暴露它的内部表示。

- 需要为聚合对象提供多种遍历方式。

- 为遍历不同的聚合结构提供一个统一的接口。

## 模式实例——电视机遥控器 

### 案例介绍

电视机遥控器就是一个迭代器的实例，通过它可以实现对电视机频道集合的遍历操作，本实例我们将模拟电视机遥控器的实现。 

### 案例解析

```mermaid
classDiagram
    direction TB
    class TVIterator {
        <<interface>>
        +setChannel(i) void
        +currentChannel() Object
        +next() void
        +previous() void
        +isLast() boolean
        +isFirst() boolean
    }
    class SkyworthIterator {
        -currentIndex : int
        +setChannel(i) void
        +currentChannel() Object
        +next() void
        +previous() void
        +isLast() boolean
        +isFirst() boolean
    }
    class TCLIterator {
        -currentIndex : int
        +setChannel(i) void
        +currentChannel() Object
        +next() void
        +previous() void
        +isLast() boolean
        +isFirst() boolean
    }
    class Television {
        <<interface>>
        +createIterator() TVIterator
    }
    class SkyworthTelevision {
        -obj : Object[]
        +createIterator() TVIterator
    }
    class TCLTelevision {
        -obj : Object[]
        +createIterator() TVIterator
    }

    TVIterator <|.. SkyworthIterator
    TVIterator <|.. TCLIterator
    Television <|.. SkyworthTelevision
    Television <|.. TCLTelevision
    SkyworthTelevision ..> SkyworthIterator
    TCLTelevision ..> TCLIterator
    SkyworthIterator --> SkyworthTelevision
    TCLIterator --> TCLTelevision
```

### 案例代码

TVIterator 接口：

```java
public interface TVIterator{
	void setChannel(int i);
	void next();
	void previous();
	boolean isLast();
	Object currentChannel();
    boolean isFirst();
}
```

Television 接口：

```java
public interface Television{
	TVIterator createIterator();
}
```

TCLTelevision 类：

```java
public class TCLTelevision implements Television{
	
    private Object[] obj={"湖南卫视","北京卫视","上海卫视","湖北卫视","黑龙江卫视"};
	
    public TVIterator createIterator(){
		return new TCLIterator();
	}
   
	class TCLIterator implements TVIterator{
	   	private int currentIndex=0;
	   	 	
		public void next(){
			if(currentIndex<obj.length)
			{
				currentIndex++;
			}
		}
		
		public void previous(){
			if(currentIndex>0)
			{
				currentIndex--;
			}
		}	
		
		public void setChannel(int i){
			currentIndex=i;
		}
		
		
		public Object currentChannel(){
			return obj[currentIndex];
		}
		
		public boolean isLast(){
			return currentIndex==obj.length;
		}
	
		public boolean isFirst(){
			return currentIndex==0;
		}
	}
}
```

SkyworthTelevision 类：

```java
public class SkyworthTelevision implements Television{
	
    private Object[] obj={"CCTV-1","CCTV-2","CCTV-3","CCTV-4","CCTV-5","CCTV-6","CCTV-7","CCTV-8"};
	
    public TVIterator createIterator(){
		return new SkyworthIterator();
	}

	private class SkyworthIterator implements TVIterator{
	   	private int currentIndex=0;
	   	 	
		public void next(){
			if(currentIndex<obj.length){
				currentIndex++;
			}
		}
		
		public void previous(){
			if(currentIndex>0){
				currentIndex--;
			}
		}	
		
		public void setChannel(int i){
			currentIndex=i;
		}
		
		
		public Object currentChannel(){
			return obj[currentIndex];
		}
		
		public boolean isLast(){
			return currentIndex==obj.length;
		}
		
		public boolean isFirst(){
			return currentIndex==0;
		}
	}
}
```

Client 类：

```java
public class Client{
	public static void display(Television tv){
		TVIterator i=tv.createIterator();
		System.out.println("电视机频道：");
		while(!i.isLast()){
			System.out.println(i.currentChannel().toString());
			i.next();
		}
	}
	
	public static void reverseDisplay(Television tv){
		TVIterator i=tv.createIterator();
		i.setChannel(5);
		System.out.println("逆向遍历电视机频道：");
		while(!i.isFirst()){
			i.previous();
			System.out.println(i.currentChannel().toString());
		}
	}
	
	public static void main(String a[]){
		Television tv;
        System.out.println("=========Skyworth=========");
		tv = new SkyworthTelevision();
		display(tv);
		System.out.println("--------------------------");
		reverseDisplay(tv);
        
        System.out.println("============TCL===========");
		tv = new TCLTelevision();
		display(tv);
		System.out.println("--------------------------");
		reverseDisplay(tv);
	}
}
```

## 模式应用

**JDK 1.2 引入了新的 Java 聚合框架 Collections。**

```mermaid
classDiagram
    direction TB
    class Collection {
        <<interface>>
    }
    class Set {
        <<interface>>
    }
    class List {
        <<interface>>
    }
    class SortedSet {
        <<interface>>
    }
    class Map {
        <<interface>>
    }
    class SortedMap {
        <<interface>>
    }

    Collection <|-- Set
    Collection <|-- List
    Set <|-- SortedSet
    Map <|-- SortedMap
```

 Collection 是所有 Java 聚合类的根接口。

在 JDK 类库中，Collection 的 iterator()方法返回一个 java.util.Iterator 类型的对象，而其子接口 java.util.List 的 listIterator()方法返回一个 java.util.ListIterator 类型的对象，ListIterator 是 Iterator 的子类。它们构成了 Java 语言对迭代器模式的支持，Java 语言的 java.util.Iterator 接口就是迭代器模式的应用。 

**Java 内置迭代器**

```java
import java.util.*;

public class IteratorDemo
{	
   public static void process(Collection c)
   {
   	  	Iterator i=c.iterator();
		
		while(i.hasNext())
		{
			System.out.println(i.next().toString());
		}
   }

	public static void main(String args[])
	{
		Collection list=new HashSet();
		list.add("Cat");
		list.add("Dog");
		list.add("Pig");
		list.add("Dog");
		list.add("Monkey");
		
		process(list);
	}
}
```

## 模式扩展

### Java 迭代器

在 JDK 中，Iterator 接口具有如下 3 个基本方法：

1. 
   Object next()：通过反复调用 next()方法可以逐个访问聚合中的元素。

2. boolean hasNext()：hasNext()方法用于判断聚合对象中是否还存在下一个元素，为了不抛出异常，必须在调用 next()之前先调用 hasNext()。如果迭代对象仍然拥有可供访问的元素，那么 hasNext()返回 true。

3. void remove()：用于删除上次调用 next()时所返回的元素。 

Java 迭代器可以理解为它工作在聚合对象的各个元素之间，每调用一次 next()方法，迭代器便越过下个元素，并且返回它刚越过的那个元素的地址引用。但是，它也有一些限制，如某些迭代器只能单向移动。在使用迭代器时，访问某个元素的唯一方法就是调用 next()。

<img src="../../imgs/design-patterns/%E8%BF%AD%E4%BB%A3%E5%99%A8%E6%A8%A1%E5%BC%8F/image-20200205123515620.png" alt="image-20200205123515620" style="zoom: 67%;" />

代码示例：

```java
Iterator iterator = collection.iterator();   //collection是已实例化的集合对象
iterator.next();	 	// 跳过第一个元素
iterator.remove(); 	                  // 删除第一个元素
```

### 迭代器模式和组合模式

这两个模式可以组合使用。

组合模式是一种递归的对象结构，在枚举某个组合对象的子对象的时候，通常会使用迭代器模式。

### 迭代器模式和工厂方法模式

这两个模式可以组合使用。

在聚合对象创建迭代器的时候，通常会才有工厂方法模式来实例化相应的迭代器对象。
