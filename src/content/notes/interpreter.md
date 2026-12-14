---
title: 解释器模式
section: 行为型模式
order: 30
description: 为小型语言定义文法与解释器，理解它的适用边界与性能代价。
published: false
---

## 解释器模式简介

### 模式动机

如果在系统中**某一特定类型的问题发生的频率很高**，此时可以考虑**将这些问题的实例表述为一个语言中的句子**，因此可以构建一个解释器，该解释器通过**解释这些句子来解决这些问题**。

解释器模式描述了**如何构成一个简单的语言解释器**，主要应用在使用面向对象语言开发的编译器中。

<img src="../../imgs/design-patterns/%E8%A7%A3%E9%87%8A%E5%99%A8%E6%A8%A1%E5%BC%8F/image-20250607134012514.png" alt="image-20250607134012514" style="zoom:67%;" />

### 模式定义

解释器模式：**定义语言的文法**，并且**建立一个解释器来解释该语言中的句子**，这里的“语言”意思是使用规定格式和语法的代码，它是一种类行为型模式。

> Interpreter Pattern: Given a language, **define a representation for its grammar** along with an interpreter that uses the representation to **interpret sentences in the language**.

### 模式结构

```mermaid
classDiagram
    direction TB
    class Client
    class Context
    class AbstractExpression {
        +interpret(ctx)
    }
    class TerminalExpression {
        +interpret(ctx)
    }
    class NonterminalExpression {
        +interpret(ctx)
    }

    Client --> Context
    Client --> AbstractExpression
    AbstractExpression <|-- TerminalExpression
    AbstractExpression <|-- NonterminalExpression
    NonterminalExpression o-- AbstractExpression
```

解释器模式包含如下角色：

- AbstractExpression: 抽象表达式
- TerminalExpression: 终结符表达式
- NonterminalExpression: 非终结符表达式
- Context: 环境类
- Client: 客户类

### 模式代码实现

AbstractExpression 类代码实现：

```Java
public abstract class AbstractExpression {
	public abstract void interpret(Context ctx);
} 
```

TerminalExpression 类代码实现：

```Java
public class TerminalExpression extends AbstractExpression {
	public void interpret(Context ctx) {
		//对于终结符表达式的解释操作
	}
} 

```

NonterminalExpression 类代码实现：

```Java
public class NonterminalExpression extends AbstractExpression {
    private AbstractExpression left;
    private AbstractExpression right;

    public NonterminalExpression(AbstractExpression left,AbstractExpression right) {
        this.left = left;
        this.right = right;
    }

    public void interpret(Context ctx) {
        //递归调用每一个组成部分的interpret()方法
        //在递归调用时指定组成部分的连接方式，即非终结符的功能
    }	
}
```

Context 类代码实现：

```Java
public class Context {
    private HashMap<String, String> map = new HashMap<>();

    public void assign(String key, String value) {
        //往环境类中设值
        map.put(key, value);
    }

    public String lookup(String key) {
        //获取存储在环境类中的值
        return map.get(key);
    }
} 

```

## 模式分析

解释器模式描述了**如何为简单的语言定义一个文法，如何在该语言中表示一个句子**，以及**如何解释这些句子**。

文法规则实例：

- expression ::= value | symbol
- symbol ::= expression '+' expression | expression '-' expression
- value ::= an integer //一个整数值

在文法规则定义中可以使用一些符号来表示不同的含义，如使用“|”表示或，使用“{”和“}”表示组合，使用“\*”表示出现0次或多次等，其中使用频率最高的符号是表示或关系的“|” 。

抽象语法树：

- 除了使用文法规则来定义一个语言，在解释器模式中还可以通过一种称之为抽象语法树(Abstract Syntax Tree, AST)的图形方式来直观地表示语言的构成，每一棵抽象语法树对应一个语言实例。
- <img src="../../imgs/design-patterns/%E8%A7%A3%E9%87%8A%E5%99%A8%E6%A8%A1%E5%BC%8F/image-20250607134230406.png" alt="image-20250607134230406" style="zoom:50%;" />

抽象语法树描述了**如何构成一个复杂的句子**，通过对抽象语法树的分析，**可以识别出语言中的终结符和非终结符类**。 

在解释器模式中，**每一种终结符和非终结符都有一个具体类与之对应**，正因为使用类来表示每一个语法规则，使得系统具有较好的扩展性和灵活性。

## 模式优缺点

### 模式优点

- 易于改变和扩展文法。
- 易于实现文法。
- 增加了新的解释表达式的方式。

### 模式缺点

- 对于复杂文法难以维护。
- 执行效率较低。
- 应用场景很有限。

## 模式适用环境

- 可以**将一个需要解释执行的语言中的句子表示为一个抽象语法树**。
- **一些重复出现的问题**可以用一种简单的语言来进行表达。
- **文法较为简单**。
- **效率不是关键问题**。

## 模式实例——数学运算解释器 

### 案例介绍

现需要构造一个语言解释器，使得系统可以执行整数间的乘、除和求模运算。如用户输入表达式“3 * 4 / 2 % 4”，输出结果为2。使用解释器模式实现该功能。

### 案例解析

```mermaid
classDiagram
    direction TB
    class Client
    class Calculator {
        -statement : String
        -node : Node
        +build(statement) void
        +compute() int
    }
    class Node {
        <<interface>>
        +interpret() int
    }
    class ValueNode {
        +interpret() int
    }
    class SymbolNode {
        <<abstract>>
        #left : Node
        #right : Node
        +SymbolNode(left, right)
    }
    class MulNode {
        +MulNode(left, right)
        +interpret() int
    }
    class DivNode {
        +DivNode(left, right)
        +interpret() int
    }
    class ModNode {
        +ModNode(left, right)
        +interpret() int
    }

    Client --> Calculator
    Calculator --> Node
    Node <|.. ValueNode
    Node <|.. SymbolNode
    SymbolNode <|-- MulNode
    SymbolNode <|-- DivNode
    SymbolNode <|-- ModNode
    SymbolNode o-- Node
```

### 案例代码

对“3 * 4 / 2 % 4”这类表达式，乘、除、求模的优先级相同且从左到右结合，可以把它看作**不带括号的同一优先级运算**，用非终结符表达式逐层嵌套即可表达。

抽象表达式 Node 类：

```Java
public interface Node {
    int interpret();
}
```

终结符表达式 ValueNode 类——直接返回数值：

```Java
public class ValueNode implements Node {
    private int value;

    public ValueNode(int value) {
        this.value = value;
    }

    public int interpret() {
        return value;
    }
}
```

非终结符表达式 OperatorNode 类——持有左右两个子表达式，负责递归解释：

```Java
public abstract class OperatorNode implements Node {
    protected Node left;
    protected Node right;

    public OperatorNode(Node left, Node right) {
        this.left = left;
        this.right = right;
    }
}
```

三个具体运算符节点：

```Java
public class MulNode extends OperatorNode {
    public MulNode(Node left, Node right) {
        super(left, right);
    }

    public int interpret() {
        //递归解释左右子表达式，再做乘法
        return left.interpret() * right.interpret();
    }
}

public class DivNode extends OperatorNode {
    public DivNode(Node left, Node right) {
        super(left, right);
    }

    public int interpret() {
        return left.interpret() / right.interpret();
    }
}

public class ModNode extends OperatorNode {
    public ModNode(Node left, Node right) {
        super(left, right);
    }

    public int interpret() {
        return left.interpret() % right.interpret();
    }
}
```

Client 类——手工构建抽象语法树并解释：

```Java
public class Client {
    public static void main(String[] args) {
        //构建语法树：(3 * 4 / 2) % 4
        Node node = new ModNode(
                        new DivNode(
                            new MulNode(new ValueNode(3), new ValueNode(4)),
                            new ValueNode(2)),
                        new ValueNode(4));

        System.out.println("3 * 4 / 2 % 4 = " + node.interpret());  //输出 2
    }
}
```

> 本例为了突出模式结构，直接在 Client 中手工搭树，并且只处理“同级左结合”的简单文法。真正解析带括号、带优先级的表达式时，还需要先做词法分析，再用递归下降或双栈算法把中缀表达式转换成语法树——那部分属于编译原理的内容，不是解释器模式本身要解决的问题。

## 模式应用

（1）解释器模式在使用面向对象语言实现的编译器中得到了广泛的应用，如Smalltalk语言的编译器。

（2）目前有一些基于Java抽象语法树的源代码处理工具，如在Eclipse中就提供了Eclipse AST，它是Eclipse JDT的一个重要组成部分，用来表示Java语言的语法结构，用户可以通过扩展其功能，创建自己的文法规则。

（3）可以使用解释器模式，通过C++、Java、C#等面向对象语言开发简单的编译器，如数学表达式解析器、正则表达式解析器等，用于增强这些语言的功能，使之增加一些新的文法规则，用于解释一些特定类型的语句。

## 模式扩展

### 解释器模式与组合模式

抽象语法树本身就是一棵**组合结构**：AbstractExpression 是 Component，TerminalExpression 相当于 Leaf，NonterminalExpression 相当于 Composite 并持有一个或多个子节点。因此可以把解释器模式视为**组合模式在“语言处理”场景下的特化**——组合模式解决“树怎么搭”，解释器模式在其上追加“树怎么算”。两者递归结构完全一致，理解了组合模式，解释器模式的代码骨架几乎不需要重新理解。

### 解释操作的外置：与访问者模式结合

当需要在同一棵语法树上定义多种操作（求值、类型检查、表达式打印、常量折叠优化）时，把 interpret() 全部放在节点类里会让节点类不断膨胀，每加一种操作就要改动所有节点类，违反开闭原则。此时可以**用访问者模式把操作外置**：节点类只保留结构（accept 方法），每种操作实现为一个访问者。这也解释了为什么编译器中语法树节点与语义操作通常是分离的。

### 何时不要用解释器模式

- **文法规则较多（几十条以上）**：每条规则都要一个类，类数量迅速膨胀，系统难以维护，此时应改用语法分析器生成工具。
- **已有成熟替代方案**：ANTLR、JavaCC 等解析器生成器，或 Java 内置的 ScriptEngine、Spring 的 SpEL、Aviator、QLExpress 等表达式引擎，功能完备且性能更好。
- **对执行效率敏感**：解释器模式逐节点递归调用，效率明显低于预编译方式，不适合高频调用的场景。

> 一句话总结：解释器模式适合**文法简单、变化不频繁、效率不是瓶颈**的专用小语言；一旦文法开始复杂化，就应该把它交给真正的编译技术。
