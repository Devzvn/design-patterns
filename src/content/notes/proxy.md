---
title: 代理模式
section: 结构型模式
order: 18
description: 用代理对象控制对原对象的访问，区分远程、虚拟与保护代理。
published: false
---

## 模式概述

### 模式动机

在某些情况下，**一个客户不想或者不能直接引用一个对象，此时可以通过一个称之为“代理”的第三者来实现间接引用。**代理对象可以**在客户端和目标对象之间起到中介的作用**，并且可以**通过代理对象去掉客户不能看到的内容和服务或者添加客户需要的额外服务。**

<img src="../../imgs/design-patterns/%E4%BB%A3%E7%90%86%E6%A8%A1%E5%BC%8F/image-20200203101853464.png" alt="image-20200203101853464" style="zoom:67%;" />

通过**引入一个新的对象**（如远程代理对象）**来实现对真实对象的操作或者将新的对象作为真实对象的一个替身**，这种实现机制即为代理模式，**通过引入代理对象来间接访问一个对象**，这就是代理模式的模式动机。 

### 模式定义

**代理模式(Proxy Pattern)** ：给某一个对象**提供一个代理**，并**由代理对象控制对原对象的引用**。代理模式的英文叫做**Proxy**或**Surrogate**，它是一种**对象结构型模式**。

**Proxy Pattern:** **Provide a** **surrogate or placeholder** **for** **another** **object to** **control access** **to it.** 

### 模式结构

```mermaid
classDiagram
    direction TB
    class Client
    class Subject {
        +request()
    }
    class Proxy {
        -realSubject : RealSubject
        +preRequest()
        +request()
        +postRequest()
    }
    class RealSubject {
        +request()
    }

    Client ..> Proxy
    Subject <|-- Proxy
    Subject <|-- RealSubject
    Proxy --> RealSubject : realSubject
```

**代理模式包含如下角色：**

- Subject：**抽象主题角色**，定义代理和具体目标对象的接口，这样就可以在任何使用具体目标对象的地方使用代理对象。

- Proxy：**代理主题角色**，实现与具体的目标对象一样的接口，这样就可以使用代理来代替具体的目标对象。保存一个指向具体目标对象的引用，可以在需要的时候调用具体的目标对象。

- RealSubject：**真实主题角色**，真正实现目标接口要求的功能。

### 模式代码实现

**代理模式示意结构图比较简单，一般可以简化为如下图所示，但是在现实中要复杂很多。**

```mermaid
classDiagram
    direction TB
    class 接口 {
        <<interface>>
    }
    class 代理类
    class 实现类

    接口 <|.. 代理类
    接口 <|.. 实现类
    代理类 ..> 实现类 : 调用
```

目标接口实现代码：

```java
/**
 * 抽象的目标接口，定义具体的目标对象和代理公用的接口
 */
public interface Subject {
    /**
     * 示意方法：一个抽象的请求方法。
     */
    public void request();
}
```

具体目标对象实现代码：

```java
/**
 * 具体的目标对象，是真正被代理的对象
 */
public class RealSubject implements Subject {
    public void request() {
        // 执行具体的功能处理
    }
}
```

**典型的代理类实现代码：**

```java
/**
 * 代理对象
 */
public class Proxy implements Subject {
    
    // 持有被代理的具体的目标对象
    private RealSubject realSubject = new RealSubject();
    
    public Proxy(RealSubject realSubject){
        this.realSubject = realSubject;
    }
    
    // 在转调具体的目标对象前，可以指向一个功能处理
    public void preRequest(){}
    
    public void request(){
        preRequest();
        // 转调具体的目标对象的方法
        realSubject.request();
        postRequest();
    }
    
    // 在转调具体的目标对象后，可以指向一个功能处理
    public void postRequest(){}
} 
```

## 模式分析

## 模式优缺点

### 模式优点

代理模式能够**协调调用者和被调用者**，在一定程度上降低了系统的耦合度。

**远程代理使得客户端可以访问在远程机器上的对象**，远程机器可能具有更好的计算性能与处理速度，可以快速响应并处理客户端请求。

**虚拟代理**通过使用一个小对象来代表一个大对象，**可以减少系统资源的消耗，对系统进行优化并提高运行速度。**

**保护代理可以控制对真实对象的使用权限。**

### 模式缺点

由于在客户端和真实主题之间增加了代理对象，因此**有些类型的代理模式可能会造成请求的处理速度变慢。**

**实现代理模式需要额外的工作，有些代理模式的实现非常复杂。**

## 模式适用环境

**根据代理模式的使用目的，常见的代理模式有以下几种类型：**

- **远程(Remote)代理**：为一个位于不同的地址空间的对象提供一个本地的代理对象，这个不同的地址空间可以是在同一台主机中，也可是在另一台主机中，远程代理又叫做大使(Ambassador)。
- **虚拟(Virtual)代理**：如果需要创建一个资源消耗较大的对象，先创建一个消耗相对较小的对象来表示，真实对象只在需要时才会被真正创建。
- **Copy-on-Write 代理**：它是虚拟代理的一种，把复制（克隆）操作延迟到只有在客户端真正需要时才执行。一般来说，对象的深克隆是一个开销较大的操作，Copy-on-Write 代理可以让这个操作延迟，只有对象被用到的时候才被克隆。

**根据代理模式的使用目的，代理模式有以下几种类型（续）：**

- **保护(Protect or Access)代理**：控制对一个对象的访问，可以给不同的用户提供不同级别的使用权限。
- **缓冲(Cache)代理**：为某一个目标操作的结果提供临时的存储空间，以便多个客户端可以共享这些结果。
- **防火墙(Firewall)代理**：保护目标不让恶意用户接近。
- **同步化(Synchronization)代理**：使几个用户能够同时使用一个对象而没有冲突。
- **智能引用(Smart Reference)代理**：当一个对象被引用时，提供一些额外的操作，如将此对象被调用的次数记录下来等。

## 模式实例——论坛权限控制代理 

### 案例介绍

在一个论坛中已注册用户和游客的权限不同，已注册的用户拥有发帖、修改自己的注册信息、修改自己的帖子等功能；而游客只能看到别人发的帖子，没有其他权限。使用代理模式来设计该权限管理模块。

在本实例中我们使用代理模式中的保护代理，该代理用于控制对一个对象的访问，可以给不同的用户提供不同级别的使用权限。

### 案例解析

```mermaid
classDiagram
    direction TB
    class Client
    class AbstractPermission {
        <<interface>>
        +modifyUserInfo() void
        +viewNote() void
        +publishNote() void
        +modifyNote() void
        +setLevel(level) void
    }
    class PermissionProxy {
        -permission : RealPermission
        -level : int
        +modifyUserInfo() void
        +viewNote() void
        +publishNote() void
        +modifyNote() void
        +setLevel(level) void
    }
    class RealPermission {
        +modifyUserInfo() void
        +viewNote() void
        +publishNote() void
        +modifyNote() void
        +setLevel(level) void
    }

    Client ..> PermissionProxy
    AbstractPermission <|.. PermissionProxy
    AbstractPermission <|.. RealPermission
    PermissionProxy --> RealPermission : permission
```

### 案例代码

AbstractPermission 接口：

```java
public interface AbstractPermission
{
	public void modifyUserInfo();
	public void viewNote();
	public void publishNote();
	public void modifyNote();
	public void setLevel(int level);
}
```

PermissionProxy 类：

```java
public class PermissionProxy implements AbstractPermission
{
	private RealPermission permission=new RealPermission();
	private int level=0; 
		
	public void modifyUserInfo()
	{
		if(0==level)
		{
			System.out.println("对不起，你没有该权限!");
		}
		else if(1==level)
		{
			permission.modifyUserInfo();
		}
	}
	
	public void viewNote()
	{
		System.out.println("查看帖子！");
	}
	
	public void publishNote()
	{
		if(0==level)
		{
			System.out.println("对不起，你没有该权限!");
		}
		else if(1==level)
		{
			permission.publishNote();
		}		
	}
	
	public void modifyNote()
	{
		if(0==level)
		{
			System.out.println("对不起，你没有该权限!");
		}
		else if(1==level)
		{
			permission.modifyNote();
		}		
	}
	
	public void setLevel(int level)
	{
		this.level=level;
	}
}
```

RealPermission 类：

```java
public class RealPermission implements AbstractPermission
{	
	public void modifyUserInfo()
	{
		System.out.println("修改用户信息！");
	}

	public void viewNote()
	{   }
	
	public void publishNote()
	{
		System.out.println("发布新帖！");
	}
	
	public void modifyNote()
	{
		System.out.println("修改发帖内容！");
	}
	
	public void setLevel(int level)
	{	}
}
```

XMLUtil 类：

```java
import javax.xml.parsers.*;
import org.w3c.dom.*;
import org.xml.sax.SAXException;
import java.io.*;
public class XMLUtil
{
//该方法用于从XML配置文件中提取具体类类名，并返回一个实例对象
	public static Object getBean()
	{
		try
		{
			//创建文档对象
			DocumentBuilderFactory dFactory = DocumentBuilderFactory.newInstance();
			DocumentBuilder builder = dFactory.newDocumentBuilder();
			Document doc;							
			doc = builder.parse(new File("config.xml")); 
		
			//获取包含类名的文本节点
			NodeList nl = doc.getElementsByTagName("className");
            Node classNode=nl.item(0).getFirstChild();
            String cName=classNode.getNodeValue();
            
            //通过类名生成实例对象并将其返回
            Class c=Class.forName(cName);
	  	    Object obj=c.newInstance();
            return obj;
           }   
           	catch(Exception e)
           	{
           		e.printStackTrace();
           		return null;
           	}
		}
}
```

**配置文件 config.xml**

```xml
<?xml version="1.0"?>
<config>
	<className>PermissionProxy</className>
</config>
```

**Client 类：**

```Java
public class Client
{
	public static void main(String args[])
	{
		AbstractPermission permission;
		permission=(AbstractPermission)XMLUtil.getBean();

		permission.modifyUserInfo();
		permission.viewNote();
		permission.publishNote();
		permission.modifyNote();
		System.out.println("----------------------------");
		permission.setLevel(1);
		permission.modifyUserInfo();
		permission.viewNote();
		permission.publishNote();
		permission.modifyNote();
	} 
}
```

## 模式应用

**(1) Java RMI (Remote Method Invocation，远程方法调用)。**

<img src="../../imgs/design-patterns/%E4%BB%A3%E7%90%86%E6%A8%A1%E5%BC%8F/image-20200203102427166.png" alt="image-20200203102427166" style="zoom:67%;" />

**(2) EJB、Web Service 等分布式技术都是代理模式的应用。在 EJB 中使用了 RMI 机制，远程服务器中的企业级 Bean 在本地有一个桩代理，客户端通过桩来调用远程对象中定义的方法，而无须直接与远程对象交互。在 EJB 的使用中需要提供一个公共的接口，客户端针对该接口进行编程，无须知道桩以及远程 EJB 的实现细节。** 

**(3) Spring 框架中的 AOP 技术也是代理模式的应用，在 Spring AOP 中应用了动态代理(Dynamic Proxy)技术。** 

## 模式扩展

**几种常用的代理模式** 

- **图片代理**：一个很常见的代理模式的应用实例就是**对大图浏览的控制。**
- 用户通过浏览器访问网页时先不加载真实的大图，而是通过代理对象的方法来进行处理，在代理对象的方法中，**先使用一个线程向客户端浏览器加载一个小图片**，然后在后台使用另一个线程来调用大图片的加载方法将大图片加载到客户端。当需要浏览大图片时，再将大图片在新网页中显示。如果用户在浏览大图时加载工作还没有完成，可以再启动一个线程来显示相应的提示信息。**通过代理技术结合多线程编程将真实图片的加载放到后台来操作，不影响前台图片的浏览。**

**几种常用的代理模式** 

- **远程代理**：远程代理可以将网络的细节隐藏起来，使得客户端不必考虑网络的存在。客户完全可以认为被代理的远程业务对象是局域的而不是远程的，而远程代理对象承担了大部分的网络通信工作。

```mermaid
classDiagram
    direction TB
    class 服务接口 {
        <<interface>>
    }
    class 客户端对象
    class 远程代理对象
    class 远程业务对象

    客户端对象 ..> 远程代理对象
    远程代理对象 ..|> 服务接口
    远程业务对象 ..|> 服务接口
    远程代理对象 o-- 远程业务对象
```

- **虚拟代理**：当一个对象的加载十分耗费资源的时候，虚拟代理的优势就非常明显地体现出来了。**虚拟代理模式是一种内存节省技术**，那些占用大量内存或处理复杂的对象将推迟到使用它的时候才创建。
- 在应用程序启动的时候，可以用代理对象代替真实对象初始化，节省了内存的占用，并大大加速了系统的启动时间。

**动态代理** 

- 动态代理是一种较为高级的代理模式，它的典型应用就是**Spring AOP**。

- 在传统的代理模式中，客户端通过 Proxy 调用 RealSubject 类的 request()方法，同时还在代理类中封装了其他方法(如 preRequest()和 postRequest())，可以处理一些其他问题。

- 如果按照这种方法使用代理模式，那么**真实主题角色必须是事先已经存在的，并将其作为代理对象的内部成员属性**。如果一个真实主题角色必须对应一个代理主题角色，这将导致系统中的类个数急剧增加，因此需要想办法减少系统中类的个数，此外，**如何在事先不知道真实主题角色的情况下使用代理主题角色，这都是动态代理需要解决的问题。**

- Java 动态代理实现相关类位于 java.lang.reflect 包，主要涉及两个类：

一是**InvocationHandler 接口**。它是**代理实例的调用处理程序实现的接口**，该接口中定义了如下方法：public Object **invoke** (Object proxy, Method method, Object[] args) throws Throwable;invoke()方法中第一个参数 proxy 表示代理类，第二个参数 method 表示需要代理的方法，第三个参数 args 表示代理方法的参数数组。

二是**Proxy 类**。该类即为**动态代理类**，该类最常用的方法为：public static Object newProxyInstance(ClassLoader loader, Class<?>[] interfaces, InvocationHandler h) throws IllegalArgumentException。newProxyInstance()方法用于根据传入的接口类型 interfaces 返回一个动态创建的代理类的实例，方法中第一个参数 loader 表示代理类的类加载器，第二个参数 interfaces 表示代理类实现的接口列表（与真实主题类的接口列表一致），第三个参数 h 表示所指派的调用处理程序类。

**例如：**

AbstractSubject 类：

```java
public interface AbstractSubject
{
	public void request();
}
```

RealSubjectB 类：

```java
public class RealSubjectB implements AbstractSubject
{	
	public void request()
	{
		System.out.println("真实主题类B！");
	}
}
```

RealSubjectA 类：

```java
public class RealSubjectA implements AbstractSubject
{	
	public void request()
	{
		System.out.println("真实主题类A！");
	}
}
```

DynamicProxy 类：

```java
import java.lang.reflect.InvocationHandler;
import java.lang.reflect.InvocationTargetException;
import java.lang.reflect.Method;

public class DynamicProxy implements InvocationHandler
{
	private Object obj;
	
	public DynamicProxy(){}
	
	public DynamicProxy(Object obj)
	{
   		this.obj=obj;
   	}
   	
    public Object invoke(Object proxy, Method method, Object[] args) throws Throwable
    {
		preRequest();
        method.invoke(obj, args);
        postRequest();
        return null;
    }

    public void preRequest(){
    System.out.println("调用之前！");
    }

    public void postRequest(){
    System.out.println("调用之后！");
    }

}
```

Client 类：

```java
import java.lang.reflect.InvocationHandler;
import java.lang.reflect.Proxy;

public class Client
{
	public static void main(String args[])
	{
	InvocationHandler handler =null;
    AbstractSubject subject=null;
    
    handler=new DynamicProxy(new RealSubjectA());
    subject=(AbstractSubject) Proxy.newProxyInstance(AbstractSubject.class.getClassLoader(), new Class[]{AbstractSubject.class}, handler);
    subject.request();
    
    System.out.println("------------------------------");
    
    handler=new DynamicProxy(new RealSubjectB());
    subject=(AbstractSubject)       		Proxy.newProxyInstance(AbstractSubject.class.getClassLoader(), new Class[]{AbstractSubject.class}, handler);
    subject.request();
	} 
}
```

## 本章小结

在代理模式中，要求给某一个对象提供一个代理，并由代理对象控制对原对象的引用。代理模式的英文叫做 Proxy 或 Surrogate，它是一种对象结构型模式。

代理模式包含三个角色：抽象主题角色声明了真实主题和代理主题的共同接口；代理主题角色内部包含对真实主题的引用，从而可以在任何时候操作真实主题对象；真实主题角色定义了代理角色所代表的真实对象，在真实主题角色中实现了真实的业务操作，客户端可以通过代理主题角色间接调用真实主题角色中定义的方法。

代理模式的优点在于能够协调调用者和被调用者，在一定程度上降低了系统的耦合度；其缺点在于由于在客户端和真实主题之间增加了代理对象，因此有些类型的代理模式可能会造成请求的处理速度变慢，并且实现代理模式需要额外的工作，有些代理模式的实现非常复杂。

远程代理为一个位于不同的地址空间的对象提供一个本地的代表对象，它使得客户端可以访问在远程机器上的对象，远程机器可能具有更好的计算性能与处理速度，可以快速响应并处理客户端请求。

如果需要创建一个资源消耗较大的对象，先创建一个消耗相对较小的对象来表示，真实对象只在需要时才会被真正创建，这个小对象称为虚拟代理。虚拟代理通过使用一个小对象来代表一个大对象，可以减少系统资源的消耗，对系统进行优化并提高运行速度。

保护代理可以控制对一个对象的访问，可以给不同的用户提供不同级别的使用权限。
