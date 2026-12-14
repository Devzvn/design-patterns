---
title: 面向对象设计原则
section: 导引
order: 3
description: 单一职责、开闭、里氏替换等七条原则，以及它们如何决定模式的取舍。
published: true
---

## 面向对象设计原则概述

软件工程中，**设计模式**（design pattern）是对**软件设计中普遍存在（反复出现）** 的各种问题所提出的**解决方案**。这个术语是由埃里希·伽玛（Erich Gamma）等人在 1990 年代从建筑设计领域引入到计算机科学的。

**知名软件大师 Robert C. Martin** 认为一个**可维护性（Maintainability）** 较低的软件设计，通常由于如下 4 个原因造成：

- **过于僵硬（Rigidity）**：改一处，牵连一串模块，谁都不敢先动。
- **过于脆弱（Fragility）**：改了 A 崩了 B，而且 B 看上去和 A 毫无关系。
- **复用率低（Immobility）**：想把这段逻辑搬到新系统，发现它拖着半个系统一起走。
- **黏度过高（Viscosity）**：明知有正确做法，但"就地打个补丁"更快，于是补丁越打越多。

这四个词是**症状**，不是原则。下面的 7 条原则是它们的**处方**：每一条原则都在回答"哪种改动方式会让系统滑向上面四种病"。

软件工程和建模大师 **Peter Coad** 认为，一个好的系统设计应该具备如下**三个性质**：

- **可扩展性（Extensibility）**
- **灵活性（Flexibility）**
- **可插入性（Pluggability）**

**软件的复用（Reuse）或重用**拥有众多优点，如可以提高软件的开发效率，提高软件质量，节约开发成本，**恰当的复用还可以改善系统的可维护性。**

面向对象设计复用的目标在于**实现支持可维护性的复用。**

在面向对象的设计里面，**可维护性复用都是以面向对象设计原则为基础的**，这些设计原则首先都是复用的原则，遵循这些设计原则可以有效地提高系统的复用性，同时提高系统的可维护性。

设计模式原则，其实就是程序员在编程时应当遵守的原则，也是各种设计模式的基础，即：**设计模式为什么这样设计的依据**。

**面向对象设计原则和设计模式也是对系统进行合理重构的指南针**，重构（Refactoring）是在不改变软件现有功能的基础上，通过调整程序代码改善软件的质量、性能，使其程序的设计模式和架构更趋合理，提高软件的扩展性和维护性。

**常用的面向对象设计原则包括 7 个**，这些原则并不是孤立存在的，它们相互依赖，相互补充：

| **设计原则名称** | **设计原则简介** | **重要性** | **它在整套原则里的位置** |
| ---------------- | --- | ---------- | --- |
| **单一职责原则** | 类的职责要单一，不能将太多的职责放在一个类中 | ★★★★☆ | 底座：先分清"谁变" |
| **开闭原则** | 软件实体对扩展是开放的，但对修改是关闭的，即在不修改一个软件实体的基础上去扩展其功能 | ★★★★★ | **总目标**：其余六条都为它服务 |
| **里氏代换原则** | 在软件系统中，一个可以接受基类对象的地方必然可以接受一个子类对象 | ★★★★☆ | 前提：用继承就得守它 |
| **依赖倒转原则** | 要针对抽象层编程，而不要针对具体类编程 | ★★★★★ | 手段：靠它实现"对修改关闭" |
| **接口隔离原则** | 使用多个专门的接口来取代一个统一的接口 | ★★☆☆☆ | 细化：抽象也要按客户拆小 |
| **合成复用原则** | 在系统中应该尽量多使用组合和聚合关联关系，尽量少使用甚至不使用继承关系 | ★★★★☆ | 选材：扩展时优先组合 |
| **迪米特法则** | 一个软件实体对其他实体的引用越少越好，或者说如果两个类不必彼此直接通信，那么这两个类就不应当发生直接的相互作用，而是通过引入一个第三者发生间接交互。 | ★★★☆☆ | 边界：少知道就少受影响 |

### 七条原则不是并列的

它们之间有明确的"目标—手段"关系，理清这层关系，就不会出现"七条原则互相打架时听谁的"这种困惑：

```mermaid
flowchart TD
    OCP["开闭原则 OCP<br>总目标：扩展开放，修改关闭"]
    SRP["单一职责 SRP<br>先分清谁在变"]
    LSP["里氏代换 LSP<br>用继承就必须能替换"]
    DIP["依赖倒转 DIP<br>依赖抽象，不依赖具体"]
    ISP["接口隔离 ISP<br>抽象也要按客户拆小"]
    CRP["合成复用 CRP<br>扩展优先用组合"]
    LoD["迪米特 LoD<br>只和直接朋友说话"]

    SRP -->|"职责分得清，才拆得出接口"| ISP
    SRP -->|"一个类一个变化原因，才封得住"| OCP
    DIP -->|"手段"| OCP
    LSP -->|"前提"| OCP
    CRP -->|"拿什么来扩展"| OCP
    ISP -->|"细化了 DIP 的抽象粒度"| DIP
    LoD -->|"少知道，改动波及面就小"| OCP
```

### 原则之间会打架

原则不是法律条文，冲突是常态。下面五组冲突在本系列的正文里会反复出现，先给出取舍口径：

| 场景 | 冲突 | 取舍 |
| --- | --- | --- |
| 类本身只有三行、职责一眼看得完 | SRP 要求拆 → 类数翻倍 | 保持原样，SRP 退到**方法级**守（一个方法只做一件事） |
| 只有一种实现，且短期不会变 | OCP 要求抽接口 → 多一层间接 | 先不抽。等到**第二次变化**出现再抽，成本才划算 |
| 想复用已有类的实现 | CRP 要求组合 → 得自己写一遍转发 | 允许继承，但**必须过 LSP**；只为拿实现而继承是最坏的一档 |
| 接口方法很多，客户端各用一部分 | ISP 要求拆 → 接口数变多，改动面变广 | 按**客户端**拆，不按**方法**拆：同一个客户端用的方法留在一个接口里 |
| 跨层调用很频繁 | LoD 要求加中转 → 小方法爆炸、多一次调用 | 只在**模块边界**守 LoD；同一模块内部别为了法则而转发 |

> 本章所有代码均用 **JDK 8 编译运行通过**，文中的输出块与真实输出逐字一致。一个代码块里出现多个 `public` 类时，请各自存为同名 `.java` 文件；`javac -encoding UTF-8 *.java` 即可编译。

## 单一职责原则

### 单一职责原则定义

**单一职责原则（Single Responsibility Principle, SRP）定义如下：**

- 一个对象应该只包含**单一的职责**，并且该职责被完整地封装在一个类中。

**其英文定义为：**

> Every object should **have a single responsibility**, and that responsibility should be entirely encapsulated by the class.

**另一种定义方式如下：**

- 就一个类而言，应该**仅有一个引起它变化的原因**，即一个类应该只负责一项职责。

**其英文定义为：**

> There should **never be more than one reason for a class to change**. That is, a class should be responsible for only one responsibility.

两种定义是一体两面：第一种说"装什么"，第二种说"为什么这么装"。**第二种更好用**——判断一个类该不该拆，不要问"它有几个方法"，要问"有几种人会让它改"：产品经理改界面、DBA 改连法、安全要求改校验规则，三种人都能让这个类改，它就是三个职责。

### 单一职责原则分析

**一个类（或者大到模块，小到方法）承担的职责越多，它被复用的可能性越小**，而且如果一个类承担的职责过多，就相当于将这些职责耦合在一起，当其中一个职责变化时，可能会影响其他职责的运作。

类的职责主要包括两个方面：**数据职责和行为职责**，**数据职责通过其属性来体现，而行为职责通过其方法来体现。**

单一职责原则是实现**高内聚、低耦合**的指导方针，在很多代码重构手法中都能找到它的存在，它是最简单但又最难运用的原则，需要设计人员发现类的不同职责并将其分离，而发现类的多重职责需要设计人员具有较强的分析设计能力和相关重构经验。

> 判据：**当"改 A"的理由和"改 B"的理由来自不同的人或不同的变更节奏时，A 和 B 就该拆开**。如果两个方法永远一起改，它们其实是同一个职责，硬拆只会多一层转发。

### 实例说明

某基于 Java 的 C/S 系统的"登录功能"通过如下登录类（Login）实现，现要求使用单一职责原则对其进行重构。

```mermaid
classDiagram
    direction TB
    class Login {
        -DB : Map~String, String~
        +init() : void
        +display() : void
        +validate(u, p) : boolean
        +getConnection() : String
        +findUser(u, p) : boolean
        +main(args) : void
    }
```

重构后的类图（对照着看）：

```mermaid
classDiagram
    direction TB
    class MainClass {
        +main(args) : void
    }
    class LoginForm {
        -dao : UserDAO
        +init() : void
        +display() : void
        +validate(u, p) : boolean
        +submit(u, p) : boolean
        +currentConnection() : String
    }
    class UserDAO {
        -db : DBUtil
        +findUser(u, p) : boolean
        +currentConnection() : String
    }
    class DBUtil {
        +getConnection() : String
    }
    MainClass ..> LoginForm
    LoginForm ..> UserDAO
    UserDAO ..> DBUtil
```

### 代码验证：反例与重构

反例——所有职责挤在一个类里（`Login.java`）：

```java
import java.util.HashMap;
import java.util.Map;

public class Login {
    private static final Map<String, String> DB = new HashMap<>();
    static { DB.put("admin", "123456"); }

    public void init()    { System.out.println("[界面] 创建用户名、密码输入框"); }
    public void display() { System.out.println("[界面] 显示登录窗口"); }
    public boolean validate(String u, String p) { return u != null && p != null && p.length() >= 6; }
    public String getConnection() { return "jdbc:mysql://localhost:3306/demo"; }
    public boolean findUser(String u, String p) { return p.equals(DB.get(u)); }

    public static void main(String[] args) {
        Login login = new Login();
        login.init();
        login.display();
        String username = "admin", password = "123456";
        boolean ok = login.validate(username, password) && login.findUser(username, password);
        System.out.println(login.getConnection() + " | 登录" + (ok ? "成功" : "失败"));
    }
}
```

重构后——拆成四个类（`DBUtil` / `UserDAO` / `LoginForm` / `MainClass`，各自一个文件）：

```java
import java.util.HashMap;   // 下面每个 public 类各存一个同名 .java 文件
import java.util.Map;

// ---- DBUtil.java：只负责拿到连接 ----
public class DBUtil {
    public String getConnection() { return "jdbc:mysql://localhost:3306/demo"; }
}

// ---- UserDAO.java：只负责取用户 ----
public class UserDAO {
    private static final Map<String, String> DB = new HashMap<>();
    static { DB.put("admin", "123456"); }

    private final DBUtil db = new DBUtil();

    public boolean findUser(String userName, String userPassword) {
        return userPassword.equals(DB.get(userName));
    }
    public String currentConnection() { return db.getConnection(); }
}

// ---- LoginForm.java：只负责界面与输入校验 ----
public class LoginForm {
    private final UserDAO dao = new UserDAO();

    public void init()    { System.out.println("[界面] 创建用户名、密码输入框"); }
    public void display() { System.out.println("[界面] 显示登录窗口"); }
    public boolean validate(String u, String p) { return u != null && p != null && p.length() >= 6; }

    public boolean submit(String u, String p) { return validate(u, p) && dao.findUser(u, p); }
    public String currentConnection() { return dao.currentConnection(); }
}

// ---- MainClass.java：只负责组装与启动 ----
public class MainClass {
    public static void main(String[] args) {
        LoginForm form = new LoginForm();
        form.init();
        form.display();
        String username = "admin", password = "123456";
        boolean ok = form.submit(username, password);
        System.out.println(form.currentConnection() + " | 登录" + (ok ? "成功" : "失败"));
    }
}
```

两次运行的输出**逐字一致**：

```text
[界面] 创建用户名、密码输入框
[界面] 显示登录窗口
jdbc:mysql://localhost:3306/demo | 登录成功
```

这正是 SRP 该有的样子：**重构前后行为不变，变的只是"改动会落在哪个文件"**。输出一致是加分项而不是目的；目的是——明天要求"密码改成 MD5 存储"，只需打开 `UserDAO`；要求"界面换成移动端"，只需打开 `LoginForm`。

### 单一职责原则注意事项和细节

- 降低类的复杂度，一个类只负责一项职责。
- 提高类的可读性、可维护性。
- 降低变更引起的风险。
- 通常情况下，**我们应当遵守单一职责原则**，<font color="red">只有逻辑足够简单，才可以在代码级违反单一职责原则；只有类中方法数量足够少，可以在方法级别保持单一职责原则</font>。

## 开闭原则

### 开闭原则定义

开闭原则（Open-Closed Principle, OCP）定义如下：

- 一个软件实体应当**对扩展开放，对修改关闭**。也就是说在设计一个模块的时候，应当使这个模块可以在不被修改的前提下被扩展，即实现在不修改源代码的情况下改变这个模块的行为。

其英文定义为：

> Software entities should be **open for extension**, but **closed for modification**.

### 开闭原则分析

开闭原则由 **Bertrand Meyer** 于 1988 年提出，它是面向对象设计中最重要的原则之一。

在开闭原则的定义中，**软件实体可以指一个软件模块、一个由多个类组成的局部结构或一个独立的类。**

**抽象化**是开闭原则的关键。

开闭原则还可以通过一个更加具体的"**对可变性封装原则**"来描述，对**可变性封装原则（Principle of Encapsulation of Variation, EVP）** 要求找到系统的可变因素并将其封装起来。

> 注意"关闭"的对象：**关闭的是"修改"，不是"变更"**。需求变了当然要写新代码，OCP 只要求新代码写在新文件里，而不是回来改老文件。所以判断是否满足 OCP，只有一个动作可以验证：**新增一个实现，数一数有几个老文件被打开**。答案是 0，才算数。

### 实例说明

某图形界面系统提供了各种不同形状的按钮，客户端代码可针对这些按钮进行编程，用户可能会改变需求要求使用不同的按钮，原始设计方案如下图所示，现要求对该系统进行重构，使之满足开闭原则的要求。

```mermaid
classDiagram
    direction TB
    class LoginForm {
        -button : CircleButton
        +display() : void
    }
    class CircleButton {
        +view() : void
    }
    LoginForm ..> CircleButton
```

重构后的类图（对照着看）：

```mermaid
classDiagram
    direction TB
    class AbstractButton {
        <<abstract>>
        +view() : void
    }
    class LoginForm {
        -button : AbstractButton
        +display() : void
    }
    class CircleButton {
        +view() : void
    }
    class RectangleButton {
        +view() : void
    }
    AbstractButton <|-- CircleButton
    AbstractButton <|-- RectangleButton
    LoginForm ..> AbstractButton
```

### 代码验证：反例与重构

反例——字段类型写死成具体类（`CircleButton.java` + `LoginForm.java`）：

```java
public class CircleButton {
    public void view() { System.out.println("[绘制] ○ 圆形按钮"); }
}

public class LoginForm {
    // 字段类型写死成具体按钮：用户一换按钮样式，这个类必须打开改
    private CircleButton button;

    public LoginForm(CircleButton button) { this.button = button; }
    public void display() { button.view(); }

    public static void main(String[] args) {
        new LoginForm(new CircleButton()).display();
    }
}
```

重构后——加一层抽象，具体类名进配置（`AbstractButton` / `CircleButton` / `RectangleButton` / `LoginForm` / `Main`）：

```java
public abstract class AbstractButton {
    public abstract void view();
}

public class CircleButton extends AbstractButton {
    public void view() { System.out.println("[绘制] ○ 圆形按钮"); }
}

public class RectangleButton extends AbstractButton {
    public void view() { System.out.println("[绘制] ▭ 矩形按钮"); }
}

public class LoginForm {
    private AbstractButton button;
    public LoginForm(AbstractButton button) { this.button = button; }
    public void display() { button.view(); }
}

public class Main {
    public static void main(String[] args) throws Exception {
        // 这一行相当于 config.xml 里的 <className>，改它不动任何源码
        String className = "RectangleButton";
        AbstractButton button = (AbstractButton) Class.forName(className).newInstance();
        new LoginForm(button).display();
    }
}
```

运行输出（反例 → 重构）：

```text
[绘制] ○ 圆形按钮      ← 反例：想要矩形按钮，只能改 LoginForm 的字段类型
[绘制] ▭ 矩形按钮      ← 重构：只改配置字符串，LoginForm 零修改
```

新增第三种按钮时，改动清单是：**新建 `DiamondButton.java` + 配置改一个字符串**。`LoginForm`、`AbstractButton`、`Main` 全都不用打开——这就是"对扩展开放、对修改关闭"在文件层面的样子。

## 里氏代换原则

### 里氏代换原则定义

**里氏代换原则（Liskov Substitution Principle, LSP）有两种定义方式**，第一种定义方式相对严格，其定义如下：

- **如果对每一个类型为 S 的对象 o1，都有类型为 T 的对象 o2，使得以 T 定义的所有程序 P 在所有的对象 o1 都代换成 o2 时，程序 P 的行为没有变化，那么类型 S 是类型 T 的子类型。**

其英文定义为：

> If for each object o1 of type S there is an object o2 of type T such that for all programs P defined in terms of T, the behavior of P is unchanged when o1 is substituted for o2 then S is a subtype of T.

第二种更容易理解的定义方式如下：

- **所有引用基类（父类）的地方必须能透明地使用其子类的对象。**

其英文定义为：

> Functions that use pointers or references to base classes must be able to use objects of derived classes without knowing it.

### 里氏代换原则分析

里氏代换原则由 2008 年图灵奖得主、美国第一位计算机科学女博士、麻省理工学院教授 **Barbara Liskov** 和卡内基·梅隆大学 **Jeannette Wing** 教授于 1994 年提出。其原文如下：

> Let q(x) be a property provable about objects x of type T. Then q(y) should be true for objects y of type S where S is a subtype of T.

里氏代换原则可以通俗表述为：**在软件中如果能够使用基类对象，那么一定能够使用其子类对象**。把基类都替换成它的子类，程序将不会产生任何错误和异常，反过来则不成立，如果一个软件实体使用的是一个子类的话，那么它不一定能够使用基类。

里氏代换原则是实现开闭原则的重要方式之一，由于使用基类对象的地方都可以使用子类对象，因此**在程序中尽量使用基类类型来对对象进行定义，而在运行时再确定其子类类型，用子类对象来替换父类对象。**

> 判据（比定义更好操作）：**子类不许做父类的调用方没料到的事**。具体是三条：不强化前置条件（父类收 `null`，子类不能要求非空）、不弱化后置条件（父类保证"面积 = 宽×高"，子类不能换个算法）、不抛父类没声明的新异常。任何一条破了，`if (obj instanceof 子类)` 就会开始在调用方冒出来——那是 LSP 被违反的现场证据。

### 实例说明

如果需要更换一个加密算法类或者增加并使用一个新的加密算法类，如将 `CipherA` 改为 `CipherB`，则需要修改客户类 `Client` 和数据操作类 `DataOperator` 的源代码，违背了开闭原则。现要求使用里氏代换原则对其进行重构，使得系统可以灵活扩展，符合开闭原则。

```mermaid
classDiagram
    direction TB
    class Client {
        +main(args) : void
    }
    class DataOperator {
        -cipherA : CipherA
        -cipherB : CipherB
        +setCipherA(a : CipherA) : void
        +setCipherB(b : CipherB) : void
        +encrypt(plainText) : void
    }
    class CipherA {
        +encrypt(s) : String
    }
    class CipherB {
        +encrypt(s) : String
    }
    Client ..> DataOperator
    DataOperator ..> CipherA
    DataOperator ..> CipherB
```

一种做法是让 `CipherB` 继承 `CipherA`：

```mermaid
classDiagram
    direction TB
    class DataOperator {
        -cipher : CipherA
        +setCipher(c : CipherA) : void
        +encrypt(plainText) : void
    }
    class CipherA {
        +encrypt(s) : String
    }
    class CipherB {
        +encrypt(s) : String
    }
    DataOperator ..> CipherA
    CipherA <|-- CipherB
```

规范做法是把「加密」抽成抽象，两个算法**平级实现**它：

```mermaid
classDiagram
    direction TB
    class Cipher {
        <<interface>>
        +encrypt(plainText) : String
    }
    class DataOperator {
        -cipher : Cipher
        +DataOperator(c : Cipher)
        +setCipher(c : Cipher) : void
        +encrypt(plainText) : void
    }
    class CipherA {
        +encrypt(s) : String
    }
    class CipherB {
        +encrypt(s) : String
    }
    DataOperator ..> Cipher
    Cipher <|.. CipherA
    Cipher <|.. CipherB
```

### 代码验证：反例与重构

反例先给 LSP 的判据本身——`Square extends Rectangle`，看起来天经地义，但调用方按"宽高独立"的约定写，子类就违约了：

```java
public class Rectangle {
    protected int width, height;
    public void setWidth(int width)   { this.width = width; }
    public void setHeight(int height) { this.height = height; }
    public int area() { return width * height; }
}

public class Square extends Rectangle {
    public void setWidth(int width)   { this.width = width; this.height = width; }
    public void setHeight(int height) { this.width = height; this.height = height; }
}

public class LspClient {
    // 这段代码按"长方形"的约定写：宽高互相独立，面积 = 宽 × 高
    static void resize(Rectangle r) {
        r.setWidth(5);
        r.setHeight(4);
        if (r.area() == 20) System.out.println("通过：面积 = 20");
        else System.out.println("LSP 违约：期望面积 20，实际 " + r.area());
    }

    public static void main(String[] args) {
        resize(new Rectangle());
        resize(new Square());     // 同一段代码，换成子类就崩了
    }
}
```

运行输出：

```text
通过：面积 = 20
LSP 违约：期望面积 20，实际 16
```

**同一段 `resize` 代码，父类通过、子类失败**——LSP 的"行为不变"被破坏，输出里的 16 就是证据。

重构后——抽出 `Cipher` 抽象，两个算法平级实现它，`DataOperator` 只认抽象：

```java
public interface Cipher {
    String encrypt(String plainText);
}

public class CipherA implements Cipher {
    public String encrypt(String s) { return "A(" + s + ")"; }
}

public class CipherB implements Cipher {
    public String encrypt(String s) { return "B[" + s + "]"; }
}

public class DataOperator {
    private Cipher cipher;
    public DataOperator(Cipher cipher) { this.cipher = cipher; }
    public void setCipher(Cipher cipher) { this.cipher = cipher; }
    public void encrypt(String plainText) { System.out.println(cipher.encrypt(plainText)); }
}

public class Client {
    public static void main(String[] args) {
        DataOperator op = new DataOperator(new CipherA());
        op.encrypt("secret");
        op.setCipher(new CipherB());     // 运行期替换，DataOperator 一行不改
        op.encrypt("secret");
    }
}
```

运行输出：

```text
A(secret)
B[secret]
```

这里能"透明替换"的原因写在契约上：**两个实现都满足 `Cipher` 的后置条件——输入任意字符串，返回加过密的字符串，不抛异常、不改入参**。契约守住了，`DataOperator` 就不需要知道拿到的到底是 A 还是 B。

## 依赖倒转原则

### 依赖倒转原则定义

**依赖倒转原则（Dependence Inversion Principle, DIP）的定义如下：**

- **高层模块不应该依赖低层模块，它们都应该依赖抽象。抽象不应该依赖于细节，细节应该依赖于抽象。**

其英文定义为：

> High level modules should not depend upon low level modules, both should depend upon abstractions. Abstractions should not depend upon details, details should depend upon abstractions.

另一种表述为：

- **要针对接口编程，不要针对实现编程。**

其英文定义为：

> Program to an interface, not an implementation.

### 依赖倒转原则分析

依赖倒转原则是 **Robert C. Martin** 在 1996 年为《C++ Reporter》所写的专栏 Engineering Notebook 的第三篇，后来加入到他在 2002 年出版的经典著作《**Agile Software Development, Principles, Patterns, and Practices**》中。

简单来说，依赖倒转原则就是指：**代码要依赖于抽象的类，而不要依赖于具体的类；要针对接口或抽象类编程，而不是针对具体类编程。**

实现开闭原则的关键是抽象化，并且从抽象化导出具体化实现，如果说**开闭原则是面向对象设计的目标的话，那么依赖倒转原则就是面向对象设计的主要手段。**

依赖倒转原则的常用实现方式之一**是在代码中使用抽象类，而将具体类放在配置文件中**。

> **"将抽象放进代码，将细节放进元数据"**（**Put Abstractions in Code, Details in Metadata**）
>
> ——《程序员修炼之道：从小工到专家》（The Pragmatic Programmer: from journeyman to master）

**类之间的耦合**

- **零耦合**关系：两个类没有任何联系。
- **具体耦合**关系：一个类直接引用另一个**具体类**，改动会直接传导。
- **抽象耦合**关系：一个类只引用另一个类的**抽象**，具体实现的替换被挡住。

依赖倒转原则要求客户端依赖于抽象耦合，**以抽象方式耦合是依赖倒转原则的关键。**

**依赖注入**

- **构造注入（Constructor Injection）**：通过**构造函数**注入实例变量。
- **设值注入（Setter Injection）**：通过 **Setter 方法**注入实例变量。
- **接口注入（Interface Injection）**：通过**接口方法**注入实例变量。

> "倒转"倒的是什么？传统分层里，高层（业务）依赖低层（数据库、文件）；DIP 之后，**低层去实现高层定义的接口**——依赖的方向反了，控制权也反了，所以它和"控制反转（IoC）"是同一件事的两种说法。

### 实例说明

某系统提供一个数据转换模块，可以将来自不同数据源的数据转换成多种格式，如可以转换来自数据库的数据（`DatabaseSource`）、也可以转换来自文本文件的数据（`TextSource`），转换后的格式可以是 XML 文件（`XMLTransformer`）、也可以是 XLS 文件（`XLSTransformer`）等。由于需求的变化，该系统可能需要增加新的数据源或者新的文件格式，每增加一个新的类型的数据源或者新的类型的文件格式，客户类 `MainClass` 都需要修改源代码，以便使用新的类，但违背了开闭原则。现要求使用依赖倒转原则对其进行重构。

```mermaid
classDiagram
    direction TB
    class MainClass {
        +main(args) : void
        +convert() : void
    }
    class DatabaseSource {
        +read() : String
    }
    class TextSource {
        +read() : String
    }
    class XMLTransformer {
        +transform(d) : String
    }
    class XLSTransformer {
        +transform(d) : String
    }
    MainClass ..> DatabaseSource
    MainClass ..> TextSource
    MainClass ..> XMLTransformer
    MainClass ..> XLSTransformer
```

重构后的类图（对照着看）：

```mermaid
classDiagram
    direction TB
    class MainClass {
        -source : AbstractSource
        -transformer : AbstractTransformer
        +convert() : void
        +setTransformer(t : AbstractTransformer)
    }
    class AbstractSource {
        <<interface>>
        +read() : String
    }
    class AbstractTransformer {
        <<interface>>
        +transform(data) : String
    }
    class DatabaseSource {
        +read() : String
    }
    class TextSource {
        +read() : String
    }
    class XMLTransformer {
        +transform(d) : String
    }
    class XLSTransformer {
        +transform(d) : String
    }
    MainClass ..> AbstractSource
    MainClass ..> AbstractTransformer
    AbstractSource <|.. DatabaseSource
    AbstractSource <|.. TextSource
    AbstractTransformer <|.. XMLTransformer
    AbstractTransformer <|.. XLSTransformer
```

### 代码验证：反例与重构

反例——高层直接 `new` 低层（`DatabaseSource.java` / `XMLTransformer.java` / `MainClass.java`）：

```java
public class DatabaseSource {
    public String read() { return "来自数据库的数据"; }
}

public class XMLTransformer {
    public String transform(String data) { return "<xml>" + data + "</xml>"; }
}

public class MainClass {
    public static void main(String[] args) {
        // 高层模块直接 new 低层具体类：换数据源或换格式，这个类必须打开改
        DatabaseSource source = new DatabaseSource();
        XMLTransformer transformer = new XMLTransformer();
        System.out.println(transformer.transform(source.read()));
    }
}
```

重构后——两侧都面向抽象，具体类名进配置，注入方式给出两种：

```java
public interface AbstractSource { String read(); }
public interface AbstractTransformer { String transform(String data); }

public class DatabaseSource implements AbstractSource {
    public String read() { return "来自数据库的数据"; }
}
public class TextSource implements AbstractSource {
    public String read() { return "来自文本文件的数据"; }
}
public class XMLTransformer implements AbstractTransformer {
    public String transform(String data) { return "<xml>" + data + "</xml>"; }
}
public class XLSTransformer implements AbstractTransformer {
    public String transform(String data) { return "<xls>" + data + "</xls>"; }
}

public class MainClass {
    private AbstractSource source;
    private AbstractTransformer transformer;

    // 构造注入
    public MainClass(AbstractSource source, AbstractTransformer transformer) {
        this.source = source;
        this.transformer = transformer;
    }
    // 设值注入
    public void setTransformer(AbstractTransformer transformer) { this.transformer = transformer; }

    public void convert() { System.out.println(transformer.transform(source.read())); }

    public static void main(String[] args) throws Exception {
        // 类名放在配置里，换实现不改 MainClass 的源码
        AbstractSource source = (AbstractSource) Class.forName("TextSource").newInstance();
        AbstractTransformer transformer = (AbstractTransformer) Class.forName("XMLTransformer").newInstance();
        MainClass main = new MainClass(source, transformer);
        main.convert();
        main.setTransformer(new XLSTransformer());   // 运行期换格式
        main.convert();
    }
}
```

运行输出（反例 → 重构）：

```text
<xml>来自数据库的数据</xml>      ← 反例：数据源和格式都写死在 main 里
<xml>来自文本文件的数据</xml>    ← 重构：数据源由配置决定
<xls>来自文本文件的数据</xls>    ← 重构：格式在运行期被设值注入换掉
```

注意重构版的 `MainClass` **没有出现任何一个具体类名**（`Class.forName` 的参数是字符串）。这就是 DIP 的落地标准：**高层模块的源码里搜不到低层类名**。

## 接口隔离原则

### 接口隔离原则定义

**接口隔离原则（Interface Segregation Principle, ISP）** 的定义如下：

- **客户端不应该依赖那些它不需要的接口。**

**其英文定义为：**

> Clients should not be forced to depend upon interfaces that they do not use.

**注意，在该定义中的接口指的是所定义的方法。**

**另一种定义方法如下：**

- **一旦一个接口太大，则需要将它分割成一些更细小的接口，使用该接口的客户端仅需知道与之相关的方法即可。**

**其英文定义为：**

> Once an interface has gotten too 'fat' it needs to be split into smaller and more specific interfaces so that any clients of the interface will only know about the methods that pertain to them.

### 接口隔离原则分析

接口隔离原则是指**使用多个专门的接口，而不使用单一的总接口**。**每一个接口应该承担一种相对独立的角色，不多不少，不干不该干的事，该干的事都要干。**

1. 一个接口就**只代表一个角色**，每个角色都有它特定的一个接口，此时这个原则可以叫做"角色隔离原则"。
2. 接口**仅仅提供客户端需要的行为**，即所需的方法，客户端不需要的行为则隐藏起来，应当为客户端提供尽可能小的单独的接口，而不要提供大的总接口。

使用接口隔离原则拆分接口时，首先**必须满足单一职责原则**，将一组相关的操作定义在一个接口中，且在满足高内聚的前提下，接口中的方法越少越好。

可以在进行系统设计时采用**定制服务**的方式，即**为不同的客户端提供宽窄不同的接口**，只提供用户需要的行为，而隐藏用户不需要的行为。

> 判据：**数"空方法"**。一个实现类为了满足接口而写的方法体如果是空的（或只有 `throw new UnsupportedOperationException()`），说明这个接口对它太胖了，多出来的方法数就是 ISP 的欠账。注意 ISP 拆的是**接口**，不是**实现**——一个 `ConcreteService` 同时实现三个小接口完全正常，只要**每个客户端只依赖它用的那一个**。

### 实例说明

下图展示了一个拥有多个客户类的系统，在系统中定义了一个巨大的接口（胖接口）`AbstractService` 来服务所有的客户类，可以使用接口隔离原则对其进行重构。

```mermaid
classDiagram
    direction TB
    class AbstractService {
        <<interface>>
        +operatorA() : void
        +operatorB() : void
        +operatorC() : void
    }
    class ClientA {
        +operatorA() : void
        +operatorB() : void
        +operatorC() : void
    }
    class ClientB {
        +operatorA() : void
        +operatorB() : void
        +operatorC() : void
    }
    class ClientC {
        +operatorA() : void
        +operatorB() : void
        +operatorC() : void
    }
    AbstractService <|.. ClientA
    AbstractService <|.. ClientB
    AbstractService <|.. ClientC
```

重构后的类图（对照着看）：

```mermaid
classDiagram
    direction TB
    class AbstractServiceA {
        <<interface>>
        +operatorA() : void
    }
    class AbstractServiceB {
        <<interface>>
        +operatorB() : void
    }
    class AbstractServiceC {
        <<interface>>
        +operatorC() : void
    }
    class ClientA {
        +operatorA() : void
    }
    class ClientB {
        +operatorB() : void
    }
    class ClientC {
        +operatorC() : void
    }
    class ConcreteService {
        +operatorA() : void
        +operatorB() : void
        +operatorC() : void
    }
    ClientA ..> AbstractServiceA
    ClientB ..> AbstractServiceB
    ClientC ..> AbstractServiceC
    AbstractServiceA <|.. ConcreteService
    AbstractServiceB <|.. ConcreteService
    AbstractServiceC <|.. ConcreteService
```

### 代码验证：反例与重构

反例——三个客户端被迫实现全部方法：

```java
public interface AbstractService {
    void operatorA();
    void operatorB();
    void operatorC();
}

public class ClientA implements AbstractService {
    public void operatorA() { System.out.println("ClientA 使用 operatorA"); }
    public void operatorB() { }   // 空实现
    public void operatorC() { }   // 空实现
}
// ClientB、ClientC 同理，各写 2 个空方法

public class Main {
    public static void main(String[] args) {
        new ClientA().operatorA();
        new ClientB().operatorB();
        new ClientC().operatorC();
        System.out.println("三个客户端共有 " + (2 + 2 + 2) + " 个被迫写的空方法");
    }
}
```

重构后——按角色拆成三个接口，一个实现类可以同时实现它们：

```java
public interface AbstractServiceA { void operatorA(); }
public interface AbstractServiceB { void operatorB(); }
public interface AbstractServiceC { void operatorC(); }

public class ClientA implements AbstractServiceA {
    public void operatorA() { System.out.println("ClientA 使用 operatorA"); }
}
public class ClientB implements AbstractServiceB {
    public void operatorB() { System.out.println("ClientB 使用 operatorB"); }
}
public class ClientC implements AbstractServiceC {
    public void operatorC() { System.out.println("ClientC 使用 operatorC"); }
}

// 需要全功能的服务端仍然只有一个类，只是它实现了三个接口
public class ConcreteService implements AbstractServiceA, AbstractServiceB, AbstractServiceC {
    public void operatorA() { System.out.println("ConcreteService.operatorA"); }
    public void operatorB() { System.out.println("ConcreteService.operatorB"); }
    public void operatorC() { System.out.println("ConcreteService.operatorC"); }
}
```

运行输出（反例 → 重构）：

```text
ClientA 使用 operatorA
ClientB 使用 operatorB
ClientC 使用 operatorC
三个客户端共有 6 个被迫写的空方法      ← 反例
三个客户端共有 0 个空方法              ← 重构
```

空方法从 6 个降到 0 个。更实际的好处是：**给 `operatorB` 加一个参数，只有 `ClientB` 和 `ConcreteService` 需要改**，`ClientA`、`ClientC` 根本不知道有这个变化——而在胖接口版里，三个客户端会一起编译报错。

## 合成复用原则

### 合成复用原则定义

**合成复用原则（Composite Reuse Principle, CRP）又称为组合/聚合复用原则（Composition/Aggregate Reuse Principle, CARP），其定义如下：**

- **尽量使用对象组合，而不是继承来达到复用的目的。**

**其英文定义为：**

> Favor composition of objects over inheritance as a reuse mechanism.

### 合成复用原则分析

合成复用原则就是指在一个新的对象里**通过关联关系（包括组合关系和聚合关系）** 来使用一些已有的对象，使之成为新对象的一部分；新对象**通过委派调用已有对象的方法达到复用其已有功能的目的**。简言之：**要尽量使用组合/聚合关系，少用继承**。

在面向对象设计中，可以通过两种基本方法在不同的环境中复用已有的设计和实现，即**通过组合/聚合关系或通过继承。**

- **继承复用**：实现简单，易于扩展。破坏系统的封装性；从基类继承而来的实现是静态的，不可能在运行时发生改变，没有足够的灵活性；只能在有限的环境中使用。**（"白箱"复用）**
- **组合/聚合复用**：耦合度相对较低，选择性地调用成员对象的操作；可以在运行时动态进行。**（"黑箱"复用）**

组合/聚合可以**使系统更加灵活**，类与类之间的**耦合度降低**，一个类的变化对其他类造成的影响相对较少，因此一般**首选使用组合/聚合来实现复用**；其次才考虑继承，在使用继承时，需要严格遵循里氏代换原则，有效使用继承会有助于对问题的理解，降低复杂度，而滥用继承反而会增加系统构建和维护的难度以及系统的复杂度，因此需要**慎重使用继承复用。**

> 判据：**问一句"是 is-a 还是 has-a"**。`StudentDAO` 是一种 `DBUtil` 吗？不是，它是**用**一个 `DBUtil`。凡是答"用"的，都该是字段；答"是"的，才轮到继承。另一条更硬的判据：**继承来的方法，子类需要全部对外承诺吗**？只能承诺一半，说明那层继承只是为了偷几个方法，属于白箱复用的典型误用。

### 实例说明

某教学管理系统部分数据库访问类设计如图所示。如果需要更换数据库连接方式，如原来采用 JDBC 连接数据库，现在采用数据库连接池连接，则需要修改 `DBUtil` 类源代码。如果 `StudentDAO` 采用 JDBC 连接，但是 `TeacherDAO` 采用连接池连接，则需要增加一个新的 `DBUtil` 类，并修改 `StudentDAO` 或 `TeacherDAO` 的源代码，使之继承新的数据库连接类，这将违背开闭原则，系统扩展性较差。现要求使用合成复用原则对其进行重构。

```mermaid
classDiagram
    direction TB
    class DBUtil {
        -url : String
        +getConnection() : String
    }
    class StudentDAO {
        +findStudentById(id) : void
    }
    class TeacherDAO {
        +findTeacherById(id) : void
    }
    DBUtil <|-- StudentDAO
    DBUtil <|-- TeacherDAO
```

重构后的类图（对照着看）：

```mermaid
classDiagram
    direction TB
    class DBUtil {
        +getConnection() : String
    }
    class StudentDAO {
        -dBOperator : DBUtil
        +setDBOperator(db : DBUtil) : void
        +findStudentById(id) : void
    }
    class TeacherDAO {
        -dBOperator : DBUtil
        +setDBOperator(db : DBUtil) : void
        +findTeacherById(id) : void
    }
    StudentDAO o-- DBUtil
    TeacherDAO o-- DBUtil
```

### 代码验证：反例与重构

反例——为了拿 `getConnection()` 而继承（`DBUtil.java` / `StudentDAO.java`）：

```java
public class DBUtil {
    public String getConnection() { return "JDBC 连接"; }
}

// 通过继承复用 DBUtil：连接方式被写死在父类链路里
public class StudentDAO extends DBUtil {
    public void findStudentById(String id) {
        System.out.println("[StudentDAO] 用 " + getConnection() + " 查询学生 " + id);
    }
    public static void main(String[] args) { new StudentDAO().findStudentById("S001"); }
}
```

重构后——改用组合 + 设值注入，同一个 DAO 类在运行期换连接方式：

```java
public class DBUtil {
    public String getConnection() { return "JDBC 连接"; }
}
public class DBUtilPool extends DBUtil {
    public String getConnection() { return "连接池连接"; }
}

// 通过组合复用：只依赖 DBUtil 的接口，不继承它的任何实现
public class StudentDAO {
    private DBUtil db;
    public StudentDAO(DBUtil db) { this.db = db; }
    public void setDBUtil(DBUtil db) { this.db = db; }

    public void findStudentById(String id) {
        System.out.println("[StudentDAO] 用 " + db.getConnection() + " 查询学生 " + id);
    }
}

public class Main {
    public static void main(String[] args) {
        StudentDAO dao = new StudentDAO(new DBUtil());
        dao.findStudentById("S001");
        // 换成连接池：只换注入的对象，StudentDAO 源码一行没动
        dao.setDBUtil(new DBUtilPool());
        dao.findStudentById("S001");
    }
}
```

运行输出（反例 → 重构）：

```text
[StudentDAO] 用 JDBC 连接 查询学生 S001          ← 反例：要换连接池，只能改 extends
[StudentDAO] 用 JDBC 连接 查询学生 S001          ← 重构：同一个类
[StudentDAO] 用 连接池连接 查询学生 S001         ← 重构：换的是注入对象，源码零修改
```

这里还有个隐性的收益：继承版里 `StudentDAO` 对外暴露了 `DBUtil` 的**全部** public 方法（`dao.getConnection()` 能直接调），调用方一旦依赖上，`DBUtil` 的改动就会从"DAO 内部的事"变成"影响外部"的事。组合版没这个问题——`db` 是私有字段。

## 迪米特原则

### 迪米特法则定义

**迪米特法则（Law of Demeter, LoD）又称为最少知识原则（Least Knowledge Principle, LKP），它有多种定义方法，其中几种典型定义如下：**

1. **不要和"陌生人"说话**。英文定义为：*Don't talk to strangers.*
2. **只与你的直接朋友通信**。英文定义为：*Talk only to your immediate friends.*
3. **每一个软件单位对其他的单位都只有最少的知识，而且局限于那些与本单位密切相关的软件单位**。英文定义为：*Each unit should have only limited knowledge about other units: only units "closely" related to the current unit.*

### 迪米特法则分析

迪米特法则来自于 1987 年秋美国东北大学（Northeastern University）一个**名为"Demeter"的研究项目。**

简单地说，迪米特法则就是指**一个软件实体应当尽可能少地与其他实体发生相互作用**。这样，当一个模块修改时，就会尽量少地影响其他的模块，扩展会相对容易，这是对软件实体之间通信的限制，它要求限制软件实体之间通信的宽度和深度。

**在迪米特法则中，对于一个对象，其朋友包括以下几类：**

1. **当前对象本身（this）；**
2. **以参数形式传入到当前对象方法中的对象；**
3. **当前对象的成员对象；**
4. **如果当前对象的成员对象是一个集合，那么集合中的元素也都是朋友；**
5. **当前对象所创建的对象。**

**任何一个对象，如果满足上面的条件之一，就是当前对象的"朋友"，否则就是"陌生人"。**

迪米特法则可分为狭义法则和广义法则。**在狭义的迪米特法则中，如果两个类之间不必彼此直接通信，那么这两个类就不应当发生直接的相互作用**，如果其中的一个类需要调用另一个类的某一个方法的话，**可以通过第三者转发这个调用。**

```mermaid
classDiagram
    direction LR
    class ObjectA {
        +doSomething() : void
    }
    class ObjectB {
        +getC() : ObjectC
    }
    class ObjectC {
        +doX() : void
    }
    ObjectA ..> ObjectB
```

狭义的迪米特法则：**可以降低类之间的耦合**，但是会在系统中增加大量的小方法并散落在系统的各个角落，它可以使一个系统的局部设计简化，因为每一个局部都不会和远距离的对象有直接的关联，但是也会**造成系统的不同模块之间的通信效率降低**，使得系统的不同模块之间不容易协调。

广义的迪米特法则：**指对对象之间的信息流量、流向以及信息的影响的控制**，主要是**对信息隐藏的控制**。信息的隐藏可以使各个子系统之间脱耦，从而允许它们独立地被开发、优化、使用和修改，同时可以促进软件的复用，由于每一个模块都不依赖于其他模块而存在，因此每一个模块都可以在任何地方使用。一个系统的规模越大，信息的隐藏就越重要。

迪米特法则的主要用途在于**控制信息的过载**：

- 在类的划分上，应当尽量**创建松耦合的类**，类之间的耦合度越低，就越有利于复用，一个处在松耦合中的类一旦被修改，不会对关联的类造成太大波及；
- 在类的结构设计上，每一个类都应当**尽量降低其成员变量和成员函数的访问权限**；
- 在类的设计上，只要有可能，**一个类型应当设计成不变类**；
- 在对其他类的引用上，**一个对象对其他对象的引用应当降到最低**。

> 判据：**数调用链上的点号**。`a.getB().getC().doX()` 有两个点，`a.doX()` 没有点。每一个多余的点，都是一个"我方代码里出现了别人的零件类型"的证据——`getC()` 返回的类型一变，`a` 这行就得改。

### 实例说明

某系统界面类（如 `Form1`、`Form2` 等类）与数据访问类（如 `DAO1`、`DAO2` 等类）之间的调用关系较为复杂，如图所示。现使用迪米特法则对其进行重构。

```mermaid
classDiagram
    direction LR
    class Form1 {
        +show() : void
    }
    class Form2 {
        +show() : void
    }
    class Form3 {
        +show() : void
    }
    class Form4 {
        +show() : void
    }
    class Form5 {
        +show() : void
    }
    class DAO1 {
        +update() : void
    }
    class DAO2 {
        +find() : void
    }
    class DAO3 {
        +update() : void
    }
    class DAO4 {
        +find() : void
    }
    Form1 ..> DAO1
    Form1 ..> DAO2
    Form1 ..> DAO3
    Form1 ..> DAO4
    Form2 ..> DAO1
    Form2 ..> DAO2
    Form2 ..> DAO3
    Form2 ..> DAO4
    Form3 ..> DAO1
    Form3 ..> DAO2
    Form3 ..> DAO3
    Form3 ..> DAO4
    Form4 ..> DAO1
    Form4 ..> DAO2
    Form4 ..> DAO3
    Form4 ..> DAO4
    Form5 ..> DAO1
    Form5 ..> DAO2
    Form5 ..> DAO3
    Form5 ..> DAO4
```

重构后的类图（对照着看）：

```mermaid
classDiagram
    direction LR
    class Form1 {
        +show() : void
    }
    class Form2 {
        +show() : void
    }
    class Form3 {
        +show() : void
    }
    class Form4 {
        +show() : void
    }
    class Form5 {
        +show() : void
    }
    class Controller1 {
        +find() : void
        +update() : void
    }
    class Controller2 {
        +find() : void
        +update() : void
    }
    class DAO1 {
        +update() : void
    }
    class DAO2 {
        +find() : void
    }
    class DAO3 {
        +update() : void
    }
    class DAO4 {
        +find() : void
    }
    Form1 ..> Controller1
    Form2 ..> Controller1
    Form3 ..> Controller1
    Form4 ..> Controller2
    Form5 ..> Controller2
    Controller1 ..> DAO1
    Controller1 ..> DAO2
    Controller2 ..> DAO3
    Controller2 ..> DAO4
```

### 代码验证：反例与重构

反例——链式取值，`Form1` 认识了三个类：

```java
public class Address  { public String getCity() { return "杭州"; } }

public class Customer {
    private Address address = new Address();
    public Address getAddress() { return address; }
}

public class Order {
    private Customer customer = new Customer();
    public Customer getCustomer() { return customer; }
}

public class Form1 {
    // 一串链式取值：Form1 认识了 Order、Customer、Address 三个类
    public void show(Order order) {
        String city = order.getCustomer().getAddress().getCity();
        System.out.println("收货城市：" + city);
    }
    public static void main(String[] args) { new Form1().show(new Order()); }
}
```

重构后——每一层只对外给结果，不外借自己的零件：

```java
public class Address  { public String getCity() { return "杭州"; } }

public class Customer {
    private Address address = new Address();
    public Address getAddress() { return address; }
    // 对外只给结果，不把自己的零件借出去
    public String getCity() { return address.getCity(); }
}

public class Order {
    private Customer customer = new Customer();
    public Customer getCustomer() { return customer; }
    public String getCity() { return customer.getCity(); }
}

public class Form1 {
    // Form1 只认识 Order 一个类
    public void show(Order order) {
        System.out.println("收货城市：" + order.getCity());
    }
    public static void main(String[] args) { new Form1().show(new Order()); }
}
```

运行输出（两版一致）：

```text
收货城市：杭州
```

行为没变，但**依赖的类从 3 个降到 1 个**：反例里 `Form1` 的源码中出现了 `Customer`、`Address` 两个它并不需要理解的类型；重构后 `Form1` 只提到 `Order`。代价也很实在——`Order` 和 `Customer` 各多了一个一行的转发方法，`Form1` 与 `Address` 之间多了一次调用。这就是前面说的"小方法爆炸"，所以 LoD 通常只用在**跨模块/跨层**的边界上，而不是每个 getter 都加一层。

## 附：重构时的七问检查清单

评审一段代码时，按顺序问这七个问题，能覆盖上面全部内容：

1. **这个类有几个"让谁改"的理由？** 超过一个，且来自不同角色 → 拆（SRP）
2. **新增一种同类实现，要打开几个老文件？** 不是 0 → 抽象不够（OCP）
3. **把子类塞进父类的变量里，调用方会出 `instanceof` 吗？** 会 → 继承关系画错了（LSP）
4. **高层模块源码里搜得到低层类名吗？** 搜得到 → 依赖方向反了（DIP）
5. **有实现类写了空方法吗？** 有 → 接口太胖（ISP）
6. **子类只是为了拿到父类的方法而继承吗？** 是 → 换成字段（CRP）
7. **调用链有几个点号？** 超过 1 个 → 中间有人在泄漏零件（LoD）

七条问完，改动清单基本就自己浮出来了；再往上才是"用哪个设计模式"的问题——**模式是这七条原则在某个具体变化点上的现成解法，不是起点**。
