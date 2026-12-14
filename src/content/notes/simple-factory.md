---
title: 简单工厂模式
section: 创建型模式
order: 6
description: 一个工厂类按参数分支创建对象：先看清它省了什么，再看清它违反了什么。
published: false
---

## 简单工厂模式简介

### 模式动机

<img src="../../imgs/design-patterns/%E7%AE%80%E5%8D%95%E5%B7%A5%E5%8E%82%E6%A8%A1%E5%BC%8F/fig-1-motivation.png" alt="改造前后对比：三处重复的 if-else 收拢成一个工厂" style="zoom:67%;" />

先看一个很常见的烂摊子。系统里有圆形按钮、矩形按钮、菱形按钮，都实现了同一个 `Button` 接口。订单页要按配置造按钮，购物车也要，后台管理还要——三处各写一遍：

```java
if ("circle".equals(type)) {
    button = new CircleButton();
} else if ("rect".equals(type)) {
    button = new RectButton();
}
```

这段分支抄了三份。某天产品说"再加一种偏心圆按钮"，你就得打开三个文件，三处各补一个 `else if`，漏一处就是线上少一个按钮——这是**同一个知识被复制了三遍**的典型坏味道。

图里左右两侧差得很清楚：左边三张卡片里是同一段代码，右边同一个分支只剩一份。真正的痛点不是某一行写错了，而是：**"用哪个实现"这件事，被散落在每一个使用点**。产品集合是会变的，而 `new` 是写死在调用方代码里的。

于是要找一个地方，把"选哪个实现"从调用方手里接过来。接过来之后，调用方只需要说一句"我要圆形按钮"，不必知道`CircleButton` 这个类存在——这就是简单工厂要干的事。

### 模式定义

**简单工厂模式（Simple Factory Pattern）**，又叫**静态工厂方法（Static Factory Method）模式**：定义一个工厂类，它**根据传入的参数返回不同具体类的实例**，被创建的实例通常具有共同的父类或接口。

它**不属于 GoF 的 23 种设计模式**——GoF 书里没有这一条，所以也没有官方英文原文。业界通行的表述是：

> **Simple Factory**：Centralize object creation in one class, and decide which concrete class to instantiate from a parameter.
> （把对象创建集中到一个类里，用参数决定实例化哪一个具体类。）

分类坐标需要说清楚：它属于**创建型**，但既不是"类模式"也不是"对象模式"——它没有继承等级，靠的是一个 `static` 方法里的分支。所以更准确的说法是：**它是工厂方法模式的退化形态，也是它的前身**。记住这句，后面和工厂方法对比时就不用再绕。

别名"静态工厂方法"来自实现方式：工厂方法通常是 `static` 的，用类名直接调用。

### 模式结构

```mermaid
classDiagram
    direction TB
    class Factory {
        +factoryMethod(type) Product$
    }
    class Product {
        <<interface>>
        +operation() void
    }
    class ConcreteProductA {
        +operation() void
    }
    class ConcreteProductB {
        +operation() void
    }

    Product <|.. ConcreteProductA
    Product <|.. ConcreteProductB
    Factory ..> ConcreteProductA : «create»
    Factory ..> ConcreteProductB : «create»
```

图里只有三个角色、四条线：

- **Factory（工厂角色）**：唯一的决策点。它的静态方法接收一个参数，按参数选择并 `new` 出某个具体产品，返回类型写成抽象产品。
- **Product（抽象产品角色）**：定义客户端需要的功能接口，是客户端唯一可见的产品类型。
- **ConcreteProduct（具体产品角色）**：实现 `Product`，可以有多个；它们的类名只出现在工厂方法内部。

能数得出：图上有 **两条** 从 Factory 指向 ConcreteProduct 的虚线（创建），说明"造几个类"这件事完全由工厂一侧决定；而 ConcreteProduct 到 Product 是虚线空心三角（实现），说明它们的共同点是"都实现了同一个接口"，彼此之间没有任何关系。

一句话说清交互：**客户端把"要什么"告诉 Factory，Factory 返回一个 Product，客户端只对着 Product 调方法**。整个链路里，`new` 只出现在 Factory 内部。

### 模式代码实现

下面这段骨架用通用角色名（`ConcreteProductA/B`）而不是"圆形按钮"这类业务名，是为了让"谁是角色、谁是业务"在代码里一眼可分；到第 5 节的实例再换成真实的电视品牌。

**Product（抽象产品）** 接口：

```java
public interface Product {
    String operation();      // 客户端只认这一个方法
}
```

**ConcreteProductA / ConcreteProductB（具体产品）**：

```java
public class ConcreteProductA implements Product {
    public String operation() {
        return "圆形按钮：画一个圆";
    }
}

public class ConcreteProductB implements Product {
    public String operation() {
        return "矩形按钮：画一个矩形";
    }
}
```

**Factory（工厂）**——整个模式里唯一有分支的地方：

```java
public class Factory {
    // 静态方法：调用方无需 new 工厂对象
    public static Product factoryMethod(String type) {
        if ("A".equalsIgnoreCase(type)) {
            return new ConcreteProductA();
        }
        if ("B".equalsIgnoreCase(type)) {
            return new ConcreteProductB();
        }
        // 参数错误必须在运行时暴露，别返回 null
        throw new IllegalArgumentException("不支持的产品类型：" + type);
    }
}
```

**Client**：

```java
public class Client {
    public static void main(String[] args) {
        for (String type : new String[]{"A", "B"}) {
            Product p = Factory.factoryMethod(type);   // 只给参数，不给类名
            System.out.println(type + " -> " + p.operation());
        }
        try {
            Factory.factoryMethod("C");            // 未知类型
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }
    }
}
```

输出：

```text
A -> 圆形按钮：画一个圆
B -> 矩形按钮：画一个矩形
不支持的产品类型：C
```

注意 `Client` 里**没有出现过 `ConcreteProductA` 这个名字**——它能跑起来，靠的只有字符串 `"A"`。这就是"屏蔽具体类"的全部含义。

## 模式分析

### 简单工厂的功能

**把对象的创建和对象本身的使用分离**，是简单工厂的全部功能。分离之后两边各改各的：产品的实现变了，调用方不用动；调用方要求变了，只要参数还在工厂认识的范围内，也不用动。

第二个功能是**收敛**：如果将来要给产品加缓存、加池化、加统一的参数校验（比如"品牌名不允许为空"），只需要改工厂这一个方法，不必在三个调用点各加一遍。

### 调用顺序

```mermaid
sequenceDiagram
    autonumber
    participant C as Client
    participant F as Factory
    participant P as ConcreteProductA

    C->>F: factoryMethod("A")
    activate F
    Note over F: 分支只长在这一个静态方法里<br>新增产品要在这里加一行
    F->>P: new ConcreteProductA()
    P-->>F: 实例
    F-->>C: 返回 Product 接口
    deactivate F
    C->>P: operation()
    P-->>C: "圆形按钮：画一个圆"
```

图里 `Client` 没有任何一条箭头指向具体产品的构造过程——它拿到的自始至终是 `Product` 接口；唯一指向 `new` 的那条箭头，起点是 Factory 的分支。**"选哪个"这个决策在整条链路上只存在一处**，这是简单工厂唯一的、也是全部的贡献。

### 简单工厂创建对象的范围

虽然理论上一个简单工厂什么都能造，但**建议把它控制在一个独立的组件或模块级别**。超出这个范围，工厂类就变成大杂烩：谁也说不清它负责什么，谁也不敢改它。

判断标准很朴素：**如果一个工厂里的方法开始需要注释"这些是给 X 模块用的，那些是给 Y 模块用的"，就该拆了。**

### 简单工厂的本质

简单工厂的本质是：**选择实现**。

注意重点在选择。实现是已经写好的，就算再简单也要由具体实现类来完成，而不是在工厂里面顺手实现——工厂一旦开始写业务逻辑，它就不再是工厂了。简单工厂的价值在于替客户端挑一个实现，把"客户端"和"实现"隔开：实现变了，变化被工厂吸收，客户端不受影响。所以实现简单工厂的难点从来不是 `new`，而是**"如何选择"**。

### 简单工厂命名建议

- 类名：`模块名 + Factory`，如 `TVFactory`、`PayChannelFactory`。
- 方法名：`get + 接口名` 或 `create + 接口名`，如 `getTV()`、`createButton()`。

### 对设计原则的取舍

这里必须说一句实话：**简单工厂明确牺牲了开闭原则**。

工厂类把 `new` 收进一个方法，调用点和具体类之间只剩一个字符串参数的距离，耦合度确实降下来了——但因为它是静态方法，接收方在编译期就焊死为 `Factory`，想换一种选择策略（比如换成从数据库查、换成按灰度分流）只能改源码或改调用方，没法替换。

而对扩展来说，它是"对扩展开放、对修改也开放"：加一个产品，必须打开工厂类添一行分支。**这笔交易换来的是调用方的零负担**，值不值取决于产品集合还会不会长——这正是第 4 节"什么时候不该用"的判据来源。

## 模式优缺点

### 模式优点

- **客户端与具体类解耦**：调用方只需知道一个参数，不必记住 `HaierTV`、`HisenseTV` 这类类名。类名将来被重构、被合并、被换成内部类，调用方一处都不用改——**收益与"类名变更的频率"成正比**。
- **创建逻辑集中，便于统一加工**：要加缓存、加对象池、加参数校验、加埋点，只改工厂的一个方法。**代价是每次加工都会影响所有产品**，所以加工逻辑必须与产品无关。
- **静态方法调用最省事**：不用先 `new` 一个工厂，`类名.方法()` 直接可用，适合工具性质的选择逻辑。
- **可配置化**：把参数（品牌名、类型名）写进 XML/properties，**换实现不必改代码**；但注意——新增一种实现仍然要改工厂类，配置文件只是让"选哪个"变成运营可改。

### 模式缺点

- **新增产品必须修改工厂类**：分支随产品线性增长，方法越来越长；更麻烦的是**所有人都在改同一个方法**，多人协作时 Git 冲突不断，回归测试也得把全部分支跑一遍。缓解办法：改用"注册表 + 枚举"，把分支摊到注册语句里（见「模式应用」最后一节）。
- **工厂类职责过重**：一个模块的所有产品都挤在一个类里，一旦这个类出问题（编译不过、初始化异常），整个模块的产品全都拿不到。缓解办法：按模块拆多个工厂，不要造"万能工厂"。
- **静态方法不可继承、不可 mock**：工厂方法被 `static` 绑死，测试里想替换成假实现只能靠真实分支；也没法写一个 `Factory` 的子类去改选择策略。**这是它和工厂方法模式最本质的差距**，不是风格问题。
- **参数是字符串，编译期无校验**：`"Haier"` 拼成 `"Haer"` 编译器不会报错，要到运行时才抛异常。缓解办法：用枚举替代字符串参数，把错误提前到编译期。

## 模式适用环境

**在以下情况下可以使用简单工厂模式：**

- **工厂类负责创建的对象比较少**：产品就三五种，分支写得下也看得懂，不会造成工厂方法业务逻辑复杂。
- **想要完全封装隔离具体实现**：外部只能通过接口操作封装体，客户端通过工厂拿接口，不关心实现。
- **想要把创建对象的职责集中管理和控制**：一个简单工厂可以创建多个、彼此不相关的对象，把"对外造对象"这件事收到一处，便于统一治理（限流、审计、缓存）。
- **产品集合已经稳定**：种类基本不再增加，只是偶尔更换实现——这种情况下"改工厂"的成本可以接受。

### 什么时候不该用

- **产品种类会持续增长**：每季度都要加新类型，`switch` 会一直长下去。此时应换**工厂方法模式**（新增产品只新增类，不动已有代码）或**注册表/SPI**（新增只注册，不改分支）。
- **需要在运行期切换创建策略**：多租户、灰度、测试替身都要求"同一个调用点在不同场景走不同实现"。静态方法在编译期就把 `Factory` 写死了，改用工厂方法或依赖注入。
- **产品需要成套配套**：换数据库要连 `Driver`、`Connection`、`Statement` 一起换，换主题要按钮、文本框、背景色一起换——这是**抽象工厂模式**的活。用简单工厂去办，早晚出现"海尔电视配 TCL 遥控器"的混搭事故。

判据一句话：**参数决定、种类封闭 → 简单工厂；种类会增长 → 工厂方法；要成套换 → 抽象工厂。**

## 模式实例——简单电视机工厂

### 案例介绍

某电视机厂为各品牌代工：要海尔牌，往工厂方法里传 `"Haier"`；要海信牌，传 `"Hisense"`；工厂按参数返回对应品牌的电视机。品牌名不写在代码里，而是放在 `configTV.xml` 里，改配置就能换品牌。

角色对应关系：`TV` 是抽象产品，`HaierTV`、`HisenseTV` 是具体产品，`TVFactory` 是工厂，`XMLUtilTV` 只负责把品牌名从配置里读出来——它不造对象，所以它不是工厂的一部分。

### 案例解析

```mermaid
classDiagram
    direction TB
    class TV {
        <<interface>>
        +play() void
    }
    class HaierTV {
        +play() void
    }
    class HisenseTV {
        +play() void
    }
    class TVFactory {
        +produceTV(brand) TV$
    }
    class Client {
        +main() void
    }
    class XMLUtilTV {
        +getBrandName() String
    }

    TV <|.. HaierTV
    TV <|.. HisenseTV
    TVFactory ..> HaierTV : «create»
    TVFactory ..> HisenseTV : «create»
    Client ..> TVFactory
    Client ..> XMLUtilTV : 读出 brandName
```

图里能指得出三件事：`TVFactory.produceTV(brand)` 是唯一的静态方法，两条虚线从它出发指向 `HaierTV` 和 `HisenseTV`——**它是唯一知道"哪个品牌对应哪个类"的地方**；`HaierTV` 与 `HisenseTV` 之间没有任何连线，说明两个品牌互不知道对方存在；`Client` 只连着 `TVFactory` 和 `XMLUtilTV`，**没有一条线连到具体电视机**。

**反过来想**：如果不用简单工厂，`Client` 里就得写成这样——而这段代码在每一个需要电视机的页面里都要抄一遍：

```java
TV tv;
String brand = XMLUtilTV.getBrandName();
if ("Haier".equalsIgnoreCase(brand)) {
    tv = new HaierTV();
} else if ("Hisense".equalsIgnoreCase(brand)) {
    tv = new HisenseTV();
} else {
    throw new Exception("对不起，暂不能生产该品牌电视机！");
}
```

一份分支还好，三处就是三份；哪天加 TCL，三处一起改。

### 案例代码

**TV（抽象产品）** 接口：

```java
public interface TV {
    void play();
}
```

**HaierTV（具体产品）**：

```java
public class HaierTV implements TV {
    public void play() {
        System.out.println("海尔电视机播放中......");
    }
}
```

**HisenseTV（具体产品）**：

```java
public class HisenseTV implements TV {
    public void play() {
        System.out.println("海信电视机播放中......");
    }
}
```

**TVFactory（工厂）**：

```java
public class TVFactory {
    public static TV produceTV(String brand) throws Exception {
        if ("Haier".equalsIgnoreCase(brand)) {
            System.out.println("电视机工厂生产海尔电视机！");
            return new HaierTV();
        } else if ("Hisense".equalsIgnoreCase(brand)) {
            System.out.println("电视机工厂生产海信电视机！");
            return new HisenseTV();
        } else {
            throw new Exception("对不起，暂不能生产该品牌电视机！");
        }
    }
}
```

**XMLUtilTV（配置读取，非模式角色）**：

```java
import javax.xml.parsers.*;
import org.w3c.dom.*;
import java.io.*;

public class XMLUtilTV {
    // 从 XML 配置文件中提取品牌名称
    public static String getBrandName() {
        try {
            DocumentBuilderFactory dFactory = DocumentBuilderFactory.newInstance();
            DocumentBuilder builder = dFactory.newDocumentBuilder();
            Document doc = builder.parse(new File("configTV.xml"));

            NodeList nl = doc.getElementsByTagName("brandName");
            Node classNode = nl.item(0).getFirstChild();
            return classNode.getNodeValue().trim();
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }
}
```

**Client**：

```java
public class Client {
    public static void main(String[] args) {
        try {
            String brandName = XMLUtilTV.getBrandName();   // 从配置读 "Haier"
            TV tv = TVFactory.produceTV(brandName);        // 只给名字，不给类名
            tv.play();
        } catch (Exception e) {
            System.out.println(e.getMessage());
        }
    }
}
```

**configTV.xml**：

```xml
<?xml version="1.0"?>
<config>
    <brandName>Haier</brandName>
</config>
```

输出：

```text
电视机工厂生产海尔电视机！
海尔电视机播放中......
```

把 `configTV.xml` 里的 `Haier` 改成 `Hisense`，一行 Java 代码都不用动，输出就变成海信；改成 `Sony`，则会看到"对不起，暂不能生产该品牌电视机！"——**参数错误在运行时暴露，这是简单工厂的弱点，也是它必须显式抛异常的原因**。

代码仓库：[SimpleFactory](https://github.com/weixiaodyanlei/DesignPatternsDemo/tree/main/src/main/java/com/dawn/simplefactory)

### 再加一个品牌，要改几处

假设明天要加 TCL。三件事：

1. 新增 `TCLTV implements TV`（新增类，不动老代码）；
2. 打开 `TVFactory`，加一个 `else if ("TCL")` 分支（**修改老代码**）；
3. 把配置改成 `TCL`（改配置，不改代码）。

第 2 步就是代价：**新功能需要修改已发布的类**。这不是"写得不好"，而是简单工厂的定义决定的——它的选择逻辑是硬编码的，产品集合一变就必须重新开刀。这个案例只有两个品牌，还看得过来；到了十个品牌，那个 `if-else` 链条就是维护噩梦。下一节的工厂方法模式，正是为了把第 2 步消灭掉。

## 模式应用

### JDK 标准库

`java.text.DateFormat` 是 JDK 里最经典的简单工厂：抽象类是 `DateFormat`，实际返回的却是 `SimpleDateFormat`。

```java
public final static DateFormat getDateInstance();
public final static DateFormat getDateInstance(int style, Locale aLocale);
```

```mermaid
classDiagram
    class DateFormat {
        <<abstract>>
        +format(Date) String
        +parse(String) Date
        +getDateInstance()$ DateFormat
        +getDateTimeInstance()$ DateFormat
    }
    class SimpleDateFormat {
        +format(Date) String
        +parse(String) Date
    }
    DateFormat <|-- SimpleDateFormat
```

图上有一条泛化、两个静态方法：**调用方只声明 `DateFormat` 类型，拿到的却是 `SimpleDateFormat` 实例**——`getDateInstance()` 里的 `new SimpleDateFormat(...)` 被藏起来了。这正是简单工厂"返回接口、隐去实现"的教科书用法。

同类还有：`Charset.forName("UTF-8")`、`Calendar.getInstance()`、`KeyGenerator.getInstance("DESede")`、`Cipher.getInstance("AES/CBC/PKCS5Padding")`——**名字里带 `getInstance` / `forName` 且返回抽象类型的静态方法，基本都是简单工厂**。

### 主流框架

- **SLF4J**：`LoggerFactory.getLogger(Class)` 按名字返回 `Logger`，具体绑到 Logback 还是 Log4j2 由 classpath 决定。
- **JDBC**：`DriverManager.getConnection(url)` 按 URL 前缀选驱动实现，`Connection` 是抽象产品，`com.mysql.cj.jdbc.ConnectionImpl` 之类是具体产品。
- **Spring**：`BeanFactory.getBean("name")` 按名字取对象，语义上就是"参数决定产物"，只是它的"分支"变成了容器里的注册表。

注意 SLF4J 这一步已经悄悄走出了简单工厂：它靠 `ServiceLoader` 发现绑定，**新增日志实现不用改 `LoggerFactory`**。这就是"工厂 + SPI"的雏形，也是下一节"现代替代"要展开的方向。

### 业务系统

配置驱动的选择几乎都是简单工厂：支付渠道（`wechat` / `alipay`）、短信通道（`aliyun` / `tencent`）、文件存储（`local` / `oss` / `s3`）、报表导出器（`excel` / `pdf`）。它们的共同特征很一致：**实现类有几个、参数来自配置、选哪个不影响调用方**。

### 今天还这么写吗

`if-else` 工厂在今天通常会换成**注册表**：

```java
public final class PayChannelFactory {
    private static final Map<String, Supplier<PayChannel>> REGISTRY = new HashMap<>();

    static {
        REGISTRY.put("wechat", WechatPay::new);
        REGISTRY.put("alipay", AliPay::new);
    }

    public static PayChannel create(String type) {
        Supplier<PayChannel> s = REGISTRY.get(type);
        if (s == null) throw new IllegalArgumentException("未知渠道：" + type);
        return s.get();
    }
}
```

这仍然没有消灭"新增要改代码"——只是把"在方法里加分支"换成了"加一行注册"，冲突面从方法体缩到静态块，可读性也好得多。要真正做到零修改，得靠 `ServiceLoader`（SPI）、Spring 的 `@Bean` 注入，或把渠道做成插件。**模式的结构没消失，只是选择机制从硬编码换成了注册/发现。**

## 模式扩展

### 简化形态：工厂方法写在抽象产品里

工厂类可以省掉，让抽象产品自己兼任工厂——把静态方法写进 `Product`：

```mermaid
classDiagram
    class Product {
        <<interface>>
        +operation() String
        +factoryMethod(type) Product$
    }
    class ConcreteProductA {
        +operation() String
    }
    class ConcreteProductB {
        +operation() String
    }
    Product <|.. ConcreteProductA
    Product <|.. ConcreteProductB
```

图里最值得注意的是**中间那条自指的方法**：`Product` 既是产品接口，又是工厂（`factoryMethod` 是接口上的静态方法，Java 8 起可以这么写），所以整个结构里**只有产品一个等级，工厂类完全消失了**。代价是产品接口被迫承担了"创建"的职责，接口不再纯粹——产品族一大，这个接口就会变成杂物间。

这种形态在 JDK 里很常见：`List.of(...)`、`Optional.of(...)`、`LocalDate.of(...)` 都是"接口/类自己当工厂"。

### 静态工厂

用简单工厂时通常不需要工厂实例，所以可以把工厂类做成工具类：全部方法 `static`，构造方法私有化，防止无意义的 `new Factory()`。

```java
public final class TVFactory {
    private TVFactory() { }                    // 禁止实例化
    public static TV produceTV(String brand) { ... }
}
```

### 万能工厂

一个简单工厂可以包含多个构造方法，创建不同接口、不同抽象类的对象。理论上它什么都能造，所以被叫作"万能工厂"。**这是反模式的名字，不是褒义**：它一旦出现，说明创建职责没有被模块边界切开，工厂会迅速长成上帝类。

### 与工厂方法、抽象工厂的对比

| 维度 | 简单工厂 | 工厂方法 | 抽象工厂 |
| --- | --- | --- | --- |
| 选择发生在哪里 | 工厂类里的 `if/switch` | 具体工厂子类（多态） | 具体工厂子类（多态） |
| 管几个产品等级结构 | 一个（也可以多个但无关联） | 一个 | 多个（成套） |
| 新增一个产品要改谁 | **改工厂类** | 只新增类 | 只新增产品族（新增等级结构则全改） |
| 客户端需要知道 | 一个参数 | 具体工厂类名 | 具体工厂类名 |
| 是否符合开闭原则 | 否（对修改也开放） | 是（一个维度上） | 倾斜地符合 |
| 类个数增长 | 产品 +1 | 产品 +2（产品类 + 工厂类） | 产品 +2 |
| 典型实例 | `DateFormat.getDateInstance()` | `Collection#iterator()` | AWT `Toolkit` |

判据口诀：**说个参数就给你 → 简单工厂；选个子类才给你 → 工厂方法；要一整套配套的 → 抽象工厂。**

### 和其他创建型模式组合

简单工厂的本质是"选择实现"，所以它能和任何"真正创建实例"的模式配合：选出来之后，用**单例**保证唯一、用**原型**克隆一个再改、用**建造者**分步装配。工厂负责"选谁"，另一个模式负责"怎么造"，职责不冲突。

## 小结

**一句话**：简单工厂 = 一个静态方法 + 一段分支，替调用方决定 `new` 谁；它省掉的是调用方的记忆量，代价是工厂自己必须被反复修改。

**三句判据**：

1. 产品种类少且稳定、参数来自配置 → 简单工厂，够用且最省事；
2. 种类会持续增长 → 换工厂方法（加类不改类）或注册表（加注册不改方法）；
3. 要"成套换"（主题、数据库、协议栈）→ 抽象工厂，别用一堆简单工厂硬凑。

**练习**：

- 把本文的 `TVFactory` 改成注册表版：用 `Map<String, Supplier<TV>>` 存品牌与构造器，验证"加 TCL 只需要加一行注册"。再想一想，这算不算真的符合开闭原则？为什么？
- 如果要求"同一个进程里，海信电视只允许存在一个实例，海尔电视每次都要新的"，工厂方法应该怎么改？改动点会在哪里？会不会破坏客户端代码？

## 参考资料

- 《研磨设计模式》
- 《设计模式：可复用面向对象软件的基础》（GoF）——注意书中并无简单工厂，本章按"工厂方法的前身"处理
