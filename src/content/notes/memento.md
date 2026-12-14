---
title: 备忘录模式
section: 行为型模式
order: 29
description: 在不破坏封装的前提下保存状态，实现撤销与回滚。
published: false
---

## 备忘录模式

### 模式动机

为了使软件的使用更加人性化，对于误操作，我们需要提供一种类似“**后悔药**”的机制，让软件系统可以回到误操作前的状态，因此需要保存用户每一次操作时系统的状态，**一旦出现误操作，可以把存储的历史状态取出即可回到之前的状态。**

现在大多数软件都有**撤销（Undo）**的功能，快捷键一般都是**Ctrl+Z**，目的就是为了解决这个后悔的问题。

<img src="../../imgs/design-patterns/%E5%A4%87%E5%BF%98%E5%BD%95%E6%A8%A1%E5%BC%8F/image-20200205125425454.png" alt="image-20200205125425454" style="zoom:67%;" />

在应用软件的开发过程中，很多时候我们都需要**记录一个对象的内部状态。**

在具体实现过程中，为了允许用户取消不确定的操作或从错误中恢复过来，需要**实现备份点和撤销机制**，而要实现这些机制，必须**事先将状态信息保存在某处**，这样才能将对象恢复到它们原先的状态。

备忘录模式是一种**给我们的软件提供后悔药的机制**，通过它可以**使系统恢复到某一特定的历史状态。** 

<img src="../../imgs/design-patterns/%E5%A4%87%E5%BF%98%E5%BD%95%E6%A8%A1%E5%BC%8F/image-20200205125504468.png" alt="image-20200205125504468" style="zoom:67%;" />

### 模式定义

**备忘录模式（Memento Pattern）**：在**不破坏封装**的前提下，**捕获一个对象的内部状态**，并**在该对象之外保存这个状态**，这样可以在以后**将对象恢复到原先保存的状态**。它是一种**对象行为型模式**，其别名为 Token。

**Memento Pattern:** **Without violating encapsulation**, **capture and externalize an object's internal state** **so that the object can be** **restored to this state later**.

一个备忘录是一个对象，它存储另一个对象在某个瞬间的内部状态，后者被称为备忘录的原发器。

### 模式结构

```mermaid
classDiagram
    direction TB
    class Originator {
        -state
        +restoreMemento(m)
        +createMemento()
    }
    class Memento {
        -state
        +getState()
        +setState(state)
    }
    class Caretaker

    Originator ..> Memento
    Caretaker o-- Memento : memento
```

**备忘录模式包含如下角色：**

- Originator：**原发器**，使用备忘录来保存某个时刻原发器自身的状态，也可以使用备忘录来恢复内部状态。

- Memento：**备忘录**，主要用来存储原发器对象的内部状态，但是具体需要存储哪些数据是由原发器对象来决定的。另外备忘录应该只能由原发器对象来访问它内部的数据，原发器外部的对象不应该访问到备忘录对象的内部数据。

- Caretaker：**备忘录负责人**，主要负责保存备忘录对象，但是不能对备忘录对象的内容进行操作或检查。

### 模式代码实现

由于在备忘录中存储的是原发器的中间状态，因此**需要防止原发器以外的其他对象访问备忘录。**

备忘录对象通常封装了原发器的部分或所有的状态信息，而且这些状态不能被其他对象访问，也就是说**不能在备忘录对象之外保存原发器状态**，因为**暴露其内部状态将违反封装的原则，可能有损系统的可靠性和可扩展性。**

为了实现对备忘录对象的封装，需要**对备忘录的调用进行控制:**

- **对于原发器而言**，它可以调用备忘录的所有信息，允许原发器访问返回到先前状态所需的所有数据；
- **对于负责人而言**，只负责备忘录的保存并将备忘录传递给其他对象；
- **对于其他对象而言**，只需要从负责人处取出备忘录对象并将原发器对象的状态恢复，而无须关心备忘录的保存细节。

理想的情况是**只允许生成该备忘录的那个原发器访问备忘录的内部状态。**

备忘录模式引入了一个存储状态的备忘录对象，为了让外部无法访问这个对象的值，**一般把这个对象实现称为需要保存数据的对象的内部类**，通常还是私有的。这样一来，除了这个需要保存数据的对象，外部无法访问到这个备忘录对象的数据，这就保证了对象的封装性不被破坏。

但是这个备忘录对象需要存储在外部。为了避免让外部访问到这个对象内部的数据，**备忘录模式引入了一个备忘录对象的窄接口**，这个接口一般是空的，什么方法都没有，这样外部存储的地方，只是知道存储了一些备忘录接口的对象，但是由于接口是空的，它们无法通过接口去访问备忘录对象内部的数据。

**备忘录对象的窄接口如下所示：**

```java 
/**
 * 备忘录的窄接口，没有任何的方法定义
 */
public interface Memento {
	
}
```

**典型的原发器类代码如下所示：**

```java
/**
 * 原发器对象
 */
public class Originator {
    // 表示原发器的状态
    private String state;
    
    public Originator(){}
    
    // 创建一个保存原发器对象的状态的备忘录对象
    public Memento createMemento() {
        return new Memento(state);
    }
    
    // 根据备忘录对象恢复原发器状态
    public void restoreMemento(Memento m) {
        state = m.state;
    }
    
    /**
     * 真正的备忘录对象，实现备忘录窄接口
     * 实现成私有的内部类，不让外部访问
     */
    private class MementoImpl implements Memento {
        // 表示需要保存的状态
        private String state;

        public Memento(String state){
            this.state = state;
        }
        
        // 备忘录一般只让外部来访问数据，而不再修改数据，因此只有getter
        public String getState(){
            return this.state;
        }
    } 
}
```

**典型的负责人类代码如下所示：**

```java
/**
 * 负责保存备忘录的对象
 */
public class Caretaker{
    // 记录被保存的备忘录对象
    private Memento memento;
    
    // 获取被保存的备忘录对象
    public Memento getMemento(){
        return memento;
    }
    
    // 保存备忘录对象
    public void setMemento(Memento memento){
        this.memento = memento;
    }
} 
```

**备忘录模式属于对象行为型模式，负责人向原发器请求一个备忘录，保留一段时间后，再根据需要将其送回给原发器，其顺序图如下所示：**

<img src="../../imgs/design-patterns/%E5%A4%87%E5%BF%98%E5%BD%95%E6%A8%A1%E5%BC%8F/image-20200205125916009.png" alt="image-20200205125916009" style="zoom: 70%;" />

## 模式分析

### 备忘录模式的本质

备忘录模式的本质：保存和恢复内部状态。

备忘录模式备忘的就是原发器的内部状态，这些内部状态是不对外的，只有原发器对象才能够进行操作。

备忘录保存数据的目的就是为了在有需要的时候，恢复原发器对象的内部状态。

备忘录模式的最主要的一个特点，就是封装状态的备忘录对象，不应该被除了原发器对象之外的对象访问。

### 使用备忘录模式的潜在代价

标准的备忘录模式的实现机制是依靠缓存来实现的，因此，当需要备忘的数据量较大时，或者是存储的备忘录对象数据量不大但是数量很多的时候，或者是用户很频繁的创建备忘录对象的时候，这些都会导致非常大的开销。

因此在使用备忘录模式的时候，一定要好好思考应用的环境，如果使用的代价太高，就不要选用备忘录模式，可以采用其他的替代方案。

## 模式优缺点

### 模式优点

**提供了一种状态恢复的实现机制**，使得用户可以方便地回到一个特定的历史步骤，当新的状态无效或者存在问题时，可以使用先前存储起来的备忘录将状态复原。

**实现了信息的封装**，一个备忘录对象是一种原发器对象的表示，不会被其他代码改动，这种模式简化了原发器对象，备忘录只保存原发器的状态，采用堆栈来存储备忘录对象可以实现多次撤销操作，可以通过在负责人中定义集合对象来存储多个备忘录。

### 模式缺点

**资源消耗过大**，如果类的成员变量太多，就不可避免占用大量的内存，而且每保存一次对象的状态都需要消耗内存资源，如果知道这一点大家就容易理解为什么一些提供了撤销功能的软件在运行时所需的内存和硬盘空间比较大了。

## 模式适用环境

**在以下情况下可以使用备忘录模式：**

- **保存一个对象在某一个时刻的状态或部分状态**，这样以后需要时它能够恢复到先前的状态。

- 如果用一个接口来让其他对象得到这些状态，将会暴露对象的实现细节并破坏对象的封装性，一个对象不希望外界直接访问其内部状态，**通过负责人可以间接访问其内部状态。**

## 模式实例——用户信息操作撤销 

### 案例介绍

某系统提供了用户信息操作模块，用户可以修改自己的各项信息。为了使操作过程更加人性化，现使用备忘录模式对系统进行改进，使得用户在进行了错误操作之后可以恢复到操作之前的状态。

### 案例解析

```mermaid
classDiagram
    direction TB
    class UserInfoDTO {
        -account : String
        -password : String
        -telNo : String
        +getAccount() String
        +setAccount(account) void
        +getPassword() String
        +setPassword(password) void
        +getTelNo() String
        +setTelNo(telNo) void
        +saveMemento() Memento
        +restoreMemento(user) void
        +show() void
    }
    class Memento {
        -account : String
        -password : String
        -telNo : String
        +Memento(account, password, telNo)
        +getAccount() String
        +setAccount(account) void
        +getPassword() String
        +setPassword(password) void
        +getTelNo() String
        +setTelNo(telNo) void
    }
    class Caretaker {
        -memento : Memento
        +getMemento() Memento
        +setMemento(memento) void
    }

    UserInfoDTO ..> Memento
    Caretaker o-- Memento : memento
```

### 案例代码

Memento 类：

```java
class Memento{
	private String account;
	private String password;
	private String telNo;
	
	public Memento(String account,String password,String telNo{
    	this.account=account;
    	this.password=password;
    	this.telNo=telNo;
    }
	public String getAccount(){
		return account;
	}
	
	public void setAccount(String account){
		this.account=account;
	}

	public String getPassword(){
		return password;
	}
	
	public void setPassword(String password){
		this.password=password;
	}
	
	public String getTelNo(){
		return telNo;
	}
		
	public void setTelNo(String telNo){
		this.telNo=telNo;
	}
}
```

UserInfoDTO 类：

```java
public class UserInfoDTO{
	private String account;
	private String password;
	private String telNo;
	
	public String getAccount(){
		return account;
	}
	
	public void setAccount(String account){
		this.account=account;
	}

	public String getPassword(){
		return password;
	}
	
	public void setPassword(String password){
		this.password=password;
	}
	
	public String getTelNo(){
		return telNo;
	}
	
	public void setTelNo(String telNo){
		this.telNo=telNo;
	}
		
	public Memento saveMemento(){
		return new Memento(account,password,telNo);
	}
	
	public void restoreMemento(Memento memento){
		this.account=memento.getAccount();
		this.password=memento.getPassword();
		this.telNo=memento.getTelNo();
	}
	
	public void show(){
		System.out.println("Account:" + this.account);
		System.out.println("Password:" + this.password);
		System.out.println("TelNo:" + this.telNo);		
	}
}
```

Caretaker 类：

```java
public class Caretaker{
	private Memento memento;
    
	public Memento getMemento(){
		return memento;
	}
    
	public void setMemento(Memento memento){
		this.memento=memento;
	}
}
```

Client 类：

```java
public class Client{
    
	public static void main(String a[]){
	UserInfoDTO user=new UserInfoDTO();
	Caretaker c=new Caretaker();
	
	user.setAccount("zhangsan");
	user.setPassword("123456");
	user.setTelNo("13000000000");
	System.out.println("×´Ì¬Ò»£º");
	user.show();
	c.setMemento(user.saveMemento());//±£´æ±¸ÍüÂ¼
	System.out.println("---------------------------");

	user.setPassword("111111");
	user.setTelNo("13100001111");
	System.out.println("×´Ì¬¶þ£º");	
	user.show();
	System.out.println("---------------------------");
		
	user.restoreMemento(c.getMemento());//´Ó±¸ÍüÂ¼ÖÐ»Ö¸´
	System.out.println("»Øµ½×´Ì¬Ò»£º");
	user.show();
    System.out.println("---------------------------");
	}
}
```

## 模式应用

- 几乎所有的文字或者图像编辑软件都提供了撤销（Ctrl+Z）的功能，即撤销操作，但是当软件关闭再打开时不能再进行撤销操作，也就是说不能再回到关闭软件前的状态，实际上这中间就使用到了备忘录模式，在编辑文件的同时可以保存一些内部状态，这些状态在软件关闭时从内存销毁，当然这些状态的保存也不是无限的，很多软件只提供有限次的撤销操作。
- 数据库管理系统 DBMS 所提供的事务管理应用了备忘录模式，当数据库某事务中一条数据操作语句执行失败时，整个事务将进行回滚操作，系统回到事务执行之前的状态。

## 模式扩展

**多备份实现** 

- 在负责人中**定义一个集合对象来存储多个状态**，而且可以方便地返回到某一历史状态。

- 在备份对象时可以做一些记号，这些记号称为**检查点（Check Point）**。在使用 HashMap 等实现时可以使用 Key 来设置检查点。
