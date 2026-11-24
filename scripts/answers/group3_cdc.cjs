/**
 * freeCSIT - University Model Answers
 * Group 3: CSC365 (Compiler Design and Construction - 26 Questions)
 */

module.exports = {
  // [16] ID:88128 (cdc-2082-new Q4, 5 Marks)
  "88128": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Problem Statement</h4>
  <p>Simulate the compilation phases for the source code statement: <code>A * B + C - 2.5</code>.</p>
  <p>Assume identifiers <code>A</code>, <code>B</code>, <code>C</code> are integers and <code>2.5</code> is a floating-point constant.</p>

  <h4>2. Phase-by-Phase Simulation</h4>

  <h5>Phase 1: Lexical Analysis (Scanning)</h5>
  <p>The lexical analyzer reads the stream of characters and groups them into meaningful tokens:</p>
  <div class="code-box">
    <pre><code>Tokens: &lt;id, 1&gt;  &lt;*&gt;  &lt;id, 2&gt;  &lt;+&gt;  &lt;id, 3&gt;  &lt;-&gt;  &lt;num, 2.5&gt;
Symbol Table Entries:
  id 1 -&gt; A (integer)
  id 2 -&gt; B (integer)
  id 3 -&gt; C (integer)</code></pre>
  </div>

  <h5>Phase 2: Syntax Analysis (Parsing)</h5>
  <p>The parser organizes tokens into a hierarchical Parse Tree / Abstract Syntax Tree (AST) respecting operator precedence (<code>*</code> has higher precedence than <code>+</code> and <code>-</code>; <code>+</code> and <code>-</code> are left-associative):</p>
  <div class="diagram-box">
    <pre>
           [-]
          /   \\
        [+]   2.5
       /   \\
     [*]    C
    /   \\
   A     B
    </pre>
  </div>

  <h5>Phase 3: Semantic Analysis (Type Checking)</h5>
  <p>The semantic analyzer performs type checking. Sub-expression <code>(A * B + C)</code> produces an integer, but is subtracted by float <code>2.5</code>. An implicit type coercion (<code>inttofloat</code>) is inserted:</p>
  <div class="diagram-box">
    <pre>
              [-]
             /   \\
     [inttofloat] 2.5
          |
         [+]
        /   \\
      [*]    C
     /   \\
    A     B
    </pre>
  </div>

  <h5>Phase 4: Intermediate Code Generation (3AC)</h5>
  <p>Generates linearized Three-Address Code (3AC) using temporary variables:</p>
  <div class="code-box">
    <pre><code>t1 = A * B
t2 = t1 + C
t3 = inttofloat(t2)
t4 = t3 - 2.5</code></pre>
  </div>

  <h5>Phase 5: Code Optimization</h5>
  <p>Reduces temporary variables and optimizes machine instruction sequences:</p>
  <div class="code-box">
    <pre><code>t1 = A * B + C
t2 = inttofloat(t1) - 2.5</code></pre>
  </div>

  <h5>Phase 6: Target Code Generation (Assembly)</h5>
  <p>Translates optimized intermediate code into target machine instructions (e.g., MIPS / x86):</p>
  <div class="code-box">
    <pre><code>LW   R1, A         ; Load A into Register R1
LW   R2, B         ; Load B into Register R2
MUL  R1, R1, R2    ; R1 = A * B
LW   R3, C         ; Load C into Register R3
ADD  R1, R1, R3    ; R1 = (A * B) + C
CVT  F1, R1        ; Convert integer in R1 to float in F1
L.S  F2, 2.5       ; Load float literal 2.5 into F2
SUB.S F0, F1, F2   ; F0 = F1 - 2.5 (Final Result)</code></pre>
  </div>
</div>
    `.trim(),
    answerText: `Compilation Phases Simulation for: A * B + C - 2.5

1. Lexical Analysis:
Token Stream: <id, 1> <*> <id, 2> <+> <id, 3> <-> <float, 2.5>
Symbol Table: 1: A, 2: B, 3: C

2. Syntax Analysis (Parse Tree):
Root: '-'
Left child: '+' with left: '*' (A, B) and right: C
Right child: 2.5

3. Semantic Analysis (Type Coercion):
Since A*B+C is integer and 2.5 is real/float, inttofloat() is inserted.
Tree: (- (inttofloat (+ (* A B) C)) 2.5)

4. Intermediate Code Generation (3AC):
t1 = A * B
t2 = t1 + C
t3 = inttofloat(t2)
t4 = t3 - 2.5

5. Code Optimization:
t1 = A * B + C
t2 = inttofloat(t1) - 2.5

6. Target Code Generation (Assembly):
LW R1, A
LW R2, B
MUL R1, R1, R2
LW R3, C
ADD R1, R1, R3
CVT F1, R1        ; int to float
L.S F2, 2.5
SUB.S F0, F1, F2`
  },

  // [17] ID:88135 (cdc-2082-new Q7, 5 Marks)
  "88135": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Given Expressions</h4>
  <ol>
    <li><code>A = B + C + D</code></li>
    <li><code>E = D - A * C</code></li>
    <li><code>MUL(A, E)</code> (Function invocation or multiplication)</li>
  </ol>

  <h4>2. Three-Address Code (3AC) Principles</h4>
  <p>In Three-Address Code, each statement contains at most three addresses (two operands and one result): <code>x = y op z</code> or <code>x = op y</code>.</p>

  <h4>3. Step-by-Step Generation</h4>

  <h5>Expression 1: <code>A = B + C + D</code></h5>
  <p>Addition is left-associative, so <code>(B + C)</code> is evaluated first:</p>
  <div class="code-box">
    <pre><code>t1 = B + C
t2 = t1 + D
A  = t2</code></pre>
  </div>

  <h5>Expression 2: <code>E = D - A * C</code></h5>
  <p>Multiplication (<code>*</code>) has higher precedence than subtraction (<code>-</code>):</p>
  <div class="code-box">
    <pre><code>t3 = A * C
t4 = D - t3
E  = t4</code></pre>
  </div>

  <h5>Expression 3: <code>MUL(A, E)</code></h5>
  <p>If represented as a function call with parameter passing:</p>
  <div class="code-box">
    <pre><code>param A
param E
call MUL, 2</code></pre>
  </div>
  <p><em>Alternative (if treated as arithmetic multiplication assigned to temporary):</em></p>
  <div class="code-box">
    <pre><code>t5 = A * E</code></pre>
  </div>

  <h4>4. Complete Combined 3AC Sequence</h4>
  <div class="code-box">
    <pre><code>1:  t1 = B + C
2:  t2 = t1 + D
3:  A  = t2
4:  t3 = A * C
5:  t4 = D - t3
6:  E  = t4
7:  param A
8:  param E
9:  call MUL, 2</code></pre>
  </div>
</div>
    `.trim(),
    answerText: `Three-Address Code (3AC) Conversion

Given Expressions:
1. A = B + C + D
2. E = D - A * C
3. MUL(A, E)

Step-by-Step 3AC Generation:
For A = B + C + D (Left-to-right evaluation):
t1 = B + C
t2 = t1 + D
A = t2

For E = D - A * C (Multiplication first):
t3 = A * C
t4 = D - t3
E = t4

For MUL(A, E):
param A
param E
call MUL, 2
(or t5 = A * E if treated as arithmetic product).

Complete Linear 3AC:
1. t1 = B + C
2. t2 = t1 + D
3. A = t2
4. t3 = A * C
5. t4 = D - t3
6. E = t4
7. param A
8. param E
9. call MUL, 2`
  },

  // [18] ID:88137 (cdc-2082-new Q9, 5 Marks)
  "88137": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Given Grammar & Augmented Grammar</h4>
  <p>Original Grammar:</p>
  <div class="code-box">
    <pre><code>S -&gt; aSa | bSb | d</code></pre>
  </div>
  <p>Augmented Grammar (introducing start symbol $S'$):</p>
  <div class="code-box">
    <pre><code>(0) S' -&gt; S
(1) S  -&gt; aSa
(2) S  -&gt; bSb
(3) S  -&gt; d</code></pre>
  </div>

  <h4>2. Canonical Collection of LR(0) Items Computation</h4>

  <h5>State $I_0$:</h5>
  <p>$$I_0 = \\text{CLOSURE}(\\{S' \\to \\cdot S\\})$$</p>
  <div class="code-box">
    <pre><code>I₀:
  S' -&gt; •S
  S  -&gt; •aSa
  S  -&gt; •bSb
  S  -&gt; •d</code></pre>
  </div>

  <h5>Transitions from $I_0$:</h5>
  <ul>
    <li>$$\\text{GOTO}(I_0, S) = I_1: \\{S' \\to S\\cdot\\}$$</li>
    <li>$$\\text{GOTO}(I_0, a) = I_2: \\{S \\to a\\cdot Sa, S \\to \\cdot aSa, S \\to \\cdot bSb, S \\to \\cdot d\\}$$</li>
    <li>$$\\text{GOTO}(I_0, b) = I_3: \\{S \\to b\\cdot Sb, S \\to \\cdot aSa, S \\to \\cdot bSb, S \\to \\cdot d\\}$$</li>
    <li>$$\\text{GOTO}(I_0, d) = I_4: \\{S \\to d\\cdot\\}$$</li>
  </ul>

  <h5>Transitions from $I_2$:</h5>
  <ul>
    <li>$$\\text{GOTO}(I_2, S) = I_5: \\{S \\to aS\\cdot a\\}$$</li>
    <li>$$\\text{GOTO}(I_2, a) = I_2$$ (self-loop)</li>
    <li>$$\\text{GOTO}(I_2, b) = I_3$$</li>
    <li>$$\\text{GOTO}(I_2, d) = I_4$$</li>
  </ul>

  <h5>Transitions from $I_3$:</h5>
  <ul>
    <li>$$\\text{GOTO}(I_3, S) = I_6: \\{S \\to bS\\cdot b\\}$$</li>
    <li>$$\\text{GOTO}(I_3, a) = I_2$$</li>
    <li>$$\\text{GOTO}(I_3, b) = I_3$$ (self-loop)</li>
    <li>$$\\text{GOTO}(I_3, d) = I_4$$</li>
  </ul>

  <h5>Transitions from $I_5$ and $I_6$:</h5>
  <ul>
    <li>$$\\text{GOTO}(I_5, a) = I_7: \\{S \\to aSa\\cdot\\}$$</li>
    <li>$$\\text{GOTO}(I_6, b) = I_8: \\{S \\to bSb\\cdot\\}$$</li>
  </ul>

  <h4>3. Summary of Canonical LR(0) Item Sets</h4>
  <table class="tu-table">
    <thead>
      <tr>
        <th>State</th>
        <th>LR(0) Items</th>
        <th>GOTO Transitions</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>$I_0$</strong></td>
        <td><code>S' -&gt; •S, S -&gt; •aSa, S -&gt; •bSb, S -&gt; •d</code></td>
        <td>S-&gt;I₁, a-&gt;I₂, b-&gt;I₃, d-&gt;I₄</td>
      </tr>
      <tr>
        <td><strong>$I_1$</strong></td>
        <td><code>S' -&gt; S•</code></td>
        <td>Accept state on $</td>
      </tr>
      <tr>
        <td><strong>$I_2$</strong></td>
        <td><code>S -&gt; a•Sa, S -&gt; •aSa, S -&gt; •bSb, S -&gt; •d</code></td>
        <td>S-&gt;I₅, a-&gt;I₂, b-&gt;I₃, d-&gt;I₄</td>
      </tr>
      <tr>
        <td><strong>$I_3$</strong></td>
        <td><code>S -&gt; b•Sb, S -&gt; •aSa, S -&gt; •bSb, S -&gt; •d</code></td>
        <td>S-&gt;I₆, a-&gt;I₂, b-&gt;I₃, d-&gt;I₄</td>
      </tr>
      <tr>
        <td><strong>$I_4$</strong></td>
        <td><code>S -&gt; d•</code></td>
        <td>Reduce item</td>
      </tr>
      <tr>
        <td><strong>$I_5$</strong></td>
        <td><code>S -&gt; aS•a</code></td>
        <td>a-&gt;I₇</td>
      </tr>
      <tr>
        <td><strong>$I_6$</strong></td>
        <td><code>S -&gt; bS•b</code></td>
        <td>b-&gt;I₈</td>
      </tr>
      <tr>
        <td><strong>$I_7$</strong></td>
        <td><code>S -&gt; aSa•</code></td>
        <td>Reduce item</td>
      </tr>
      <tr>
        <td><strong>$I_8$</strong></td>
        <td><code>S -&gt; bSb•</code></td>
        <td>Reduce item</td>
      </tr>
    </tbody>
  </table>
</div>
    `.trim(),
    answerText: `Canonical LR(0) Item Sets for S -> aSa | bSb | d

Augmented Grammar:
(0) S' -> S
(1) S -> aSa
(2) S -> bSb
(3) S -> d

Canonical Sets:
I0:
S' -> .S
S -> .aSa
S -> .bSb
S -> .d

GOTO Transitions:
GOTO(I0, S) = I1: { S' -> S. }
GOTO(I0, a) = I2: { S -> a.Sa, S -> .aSa, S -> .bSb, S -> .d }
GOTO(I0, b) = I3: { S -> b.Sb, S -> .aSa, S -> .bSb, S -> .d }
GOTO(I0, d) = I4: { S -> d. }

From I2:
GOTO(I2, S) = I5: { S -> aS.a }
GOTO(I2, a) = I2
GOTO(I2, b) = I3
GOTO(I2, d) = I4

From I3:
GOTO(I3, S) = I6: { S -> bS.b }
GOTO(I3, a) = I2
GOTO(I3, b) = I3
GOTO(I3, d) = I4

From I5:
GOTO(I5, a) = I7: { S -> aSa. }

From I6:
GOTO(I6, b) = I8: { S -> bSb. }

Total 9 LR(0) States: I0 to I8.`
  },

  // [19] ID:72039 (cdc-Model-Set-II Q4, 5 Marks)
  "72039": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Block Diagram of Compiler Phases</h4>
  <p>A compiler operates in an analysis-synthesis pipeline across six logical phases, supported globally by the <strong>Symbol Table</strong> and <strong>Error Handler</strong>:</p>

  <div class="diagram-box">
    <pre>
   Source Program
         |
         v
  +--------------------------------+
  |    1. Lexical Analyzer         | &lt;-- Token Stream
  +--------------------------------+
         |
         v
  +--------------------------------+
  |    2. Syntax Analyzer          | &lt;-- Parse Tree / AST
  +--------------------------------+
         |                                   +-------------------+
         v                                   |                   |
  +--------------------------------+         |   SYMBOL TABLE    |
  |    3. Semantic Analyzer        | &lt;=====&gt; |   MANAGEMENT      |
  +--------------------------------+         |                   |
         |                                   | (Stores types,    |
         v                                   |  scopes, addresses|
  +--------------------------------+         |  parameters)      |
  | 4. Intermediate Code Generator |         |                   |
  +--------------------------------+         +-------------------+
         |                                             ^
         v (Three-Address Code)                        |
  +--------------------------------+                   |
  |    5. Code Optimizer           | &lt;=================+
  +--------------------------------+                   |
         |                                             v
         v                                   +-------------------+
  +--------------------------------+         |                   |
  |    6. Target Code Generator    | &lt;=====&gt; |   ERROR HANDLER   |
  +--------------------------------+         |                   |
         |                                   | (Reports lexical, |
         v                                   |  syntax, semantic |
   Target Assembly / Machine Code            |  errors gracefully|
                                             +-------------------+
    </pre>
  </div>

  <h4>2. Inputs and Outputs of Each Phase</h4>
  <table class="tu-table">
    <thead>
      <tr>
        <th>Phase</th>
        <th>Input</th>
        <th>Output</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>1. Lexical Analysis</strong></td>
        <td>Source character stream</td>
        <td>Token stream <code>&lt;token_name, attribute_value&gt;</code></td>
      </tr>
      <tr>
        <td><strong>2. Syntax Analysis</strong></td>
        <td>Token stream</td>
        <td>Abstract Syntax Tree (AST) / Parse Tree</td>
      </tr>
      <tr>
        <td><strong>3. Semantic Analysis</strong></td>
        <td>Syntax tree</td>
        <td>Decorated (type-checked) AST with type coercions</td>
      </tr>
      <tr>
        <td><strong>4. Intermediate Code Gen</strong></td>
        <td>Decorated syntax tree</td>
        <td>Three-Address Code (3AC) / Quadruples</td>
      </tr>
      <tr>
        <td><strong>5. Code Optimization</strong></td>
        <td>Raw intermediate code</td>
        <td>Optimized intermediate code (faster/smaller)</td>
      </tr>
      <tr>
        <td><strong>6. Target Code Gen</strong></td>
        <td>Optimized 3AC</td>
        <td>Relocatable machine code or target assembly</td>
      </tr>
    </tbody>
  </table>

  <h4>3. Role & Interaction of Symbol Table and Error Handler</h4>
  <ul>
    <li><strong>Symbol Table:</strong> Central repository tracking identifier metadata (type, memory offset, scope, function parameters). Lexical analysis creates entries; semantic analysis adds types; intermediate and target code generation use offsets for memory addressing and register allocation.</li>
    <li><strong>Error Handler:</strong> Detects and recovers from errors at each phase:
      <ul>
        <li><em>Lexical:</em> Invalid characters (e.g., <code>$</code> in C).</li>
        <li><em>Syntax:</em> Missing semicolons, unmatched parentheses.</li>
        <li><em>Semantic:</em> Type mismatches, undeclared variables.</li>
      </ul>
    </li>
  </ul>
</div>
    `.trim(),
    answerText: `Compiler Block Diagram, Phase Interactions, and Supporting Modules

1. Compiler Phases Pipeline:
Source Code
-> 1. Lexical Analyzer (Scanner): Output = Token Stream
-> 2. Syntax Analyzer (Parser): Output = Parse Tree / AST
-> 3. Semantic Analyzer: Output = Annotated/Decorated AST
-> 4. Intermediate Code Generator: Output = Three-Address Code (3AC)
-> 5. Code Optimizer: Output = Optimized Intermediate Code
-> 6. Code Generator: Output = Target Machine Code / Assembly

2. Global Supporting Modules:
A. Symbol Table Management:
- Interacts with all phases.
- Stores variable/function names, data types, memory locations, scope levels, and signatures.
- Created during scanning/parsing, verified during semantic analysis, referenced during code generation.

B. Error Handling:
- Catches errors at every level:
  - Lexical Errors: Unknown tokens/characters.
  - Syntax Errors: Grammatical violations (e.g., missing semicolons).
  - Semantic Errors: Type mismatches, undeclared variables.
- Ensures panic-mode or phrase-level recovery so compilation can continue.`
  },

  // [20] ID:72042 (cdc-Model-Set-II Q5, 5 Marks)
  "72042": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. What is a Macro?</h4>
  <p>A <strong>Macro</strong> is a fragment of code that has been given a name. During the pre-processing phase of compilation, whenever that name is encountered in the source text, the pre-processor replaces it with the body of the macro. This process is called <strong>Macro Expansion</strong>.</p>

  <h4>2. Differences Between Macro and Procedure (Function)</h4>
  <table class="tu-table">
    <thead>
      <tr>
        <th>Aspect</th>
        <th>Macro</th>
        <th>Procedure (Function)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Processing Time</strong></td>
        <td>Expanded by pre-processor before compilation</td>
        <td>Parsed, type-checked, and compiled by compiler</td>
      </tr>
      <tr>
        <td><strong>Mechanism</strong></td>
        <td>Direct string/token substitution in source text</td>
        <td>Call-return mechanism via stack activation records</td>
      </tr>
      <tr>
        <td><strong>Execution Overhead</strong></td>
        <td>Zero call overhead (fastest runtime speed)</td>
        <td>Stack pushing/popping and context-switch overhead</td>
      </tr>
      <tr>
        <td><strong>Binary Size</strong></td>
        <td>Code bloat (body duplicated at every call site)</td>
        <td>Compact (single copy of machine code in memory)</td>
      </tr>
      <tr>
        <td><strong>Type Safety</strong></td>
        <td>No type checking performed</td>
        <td>Strict parameter type checking by compiler</td>
      </tr>
    </tbody>
  </table>

  <h4>3. Step-by-Step Macro Expansion for the Given Statement</h4>
  <p>Given Macro Definitions:</p>
  <div class="code-box">
    <pre><code>#define SQUARE(x)   ((x) * (x))
#define MAX(a, b)   ((a) &gt; (b) ? (a) : (b))
#define CUBE(x)     (SQUARE(x) * (x))

Statement to Expand:
result = MAX(SQUARE(3), CUBE(2));</code></pre>
  </div>

  <h5>Expansion Trace:</h5>
  <ol>
    <li>
      <strong>Step 1: Expand <code>SQUARE(3)</code></strong>
      <p>Substitute <code>x</code> with <code>3</code> in <code>((x) * (x))</code>:</p>
      <code>SQUARE(3) -&gt; ((3) * (3))</code>
    </li>
    <li>
      <strong>Step 2: Expand <code>CUBE(2)</code></strong>
      <p>Substitute <code>x</code> with <code>2</code> in <code>(SQUARE(x) * (x))</code>:</p>
      <code>CUBE(2) -&gt; (SQUARE(2) * (2))</code>
      <p>Expanding the nested <code>SQUARE(2)</code>:</p>
      <code>SQUARE(2) -&gt; ((2) * (2))</code>
      <p>Therefore:</p>
      <code>CUBE(2) -&gt; (((2) * (2)) * (2))</code>
    </li>
    <li>
      <strong>Step 3: Expand outer <code>MAX(a, b)</code></strong>
      <p>Here <code>a = ((3) * (3))</code> and <code>b = (((2) * (2)) * (2))</code>:</p>
      <code>MAX(a, b) -&gt; ((a) &gt; (b) ? (a) : (b))</code>
      <p>Substituting <code>a</code> and <code>b</code>:</p>
      <div class="code-box">
        <pre><code>result = ((((3) * (3))) &gt; ((((2) * (2)) * (2))) ? (((3) * (3))) : ((((2) * (2)) * (2))));</code></pre>
      </div>
    </li>
  </ol>
  <p><strong>Evaluation Note:</strong> Since $3 \times 3 = 9$ and $2 \times 2 \times 2 = 8$, the expression evaluates to $9 > 8 ? 9 : 8 = 9$.</p>
</div>
    `.trim(),
    answerText: `Macro vs Procedure and Macro Expansion

1. Macro Definition:
A named code fragment replaced by text substitution before compilation by the preprocessor.

2. Macro vs Procedure:
- Processing: Macro = Preprocessor text substitution; Procedure = Compiler call-return mechanism.
- Overhead: Macro = Zero call overhead; Procedure = Stack frame pushing/popping overhead.
- Code Size: Macro = Increases code size (duplicated at each site); Procedure = Single compiled instance.
- Type Safety: Macro = No type checking; Procedure = Strict type checking.

3. Complete Macro Expansion for:
result = MAX(SQUARE(3), CUBE(2));

Definitions:
#define SQUARE(x) ((x) * (x))
#define MAX(a, b) ((a) > (b) ? (a) : (b))
#define CUBE(x) (SQUARE(x) * (x))

Expansion Steps:
1. SQUARE(3) -> ((3) * (3))
2. CUBE(2) -> (SQUARE(2) * (2)) -> (((2) * (2)) * (2))
3. MAX(SQUARE(3), CUBE(2)) ->
((((3) * (3))) > ((((2) * (2)) * (2))) ? (((3) * (3))) : ((((2) * (2)) * (2))))

Final Expanded Statement:
result = ((((3) * (3))) > ((((2) * (2)) * (2))) ? (((3) * (3))) : ((((2) * (2)) * (2))));`
  },

  // [21] ID:72045 (cdc-Model-Set-II Q6, 5 Marks)
  "72045": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Definitions of CLOSURE and GOTO</h4>
  <ul>
    <li><strong>CLOSURE($I$):</strong> If $I$ is a set of items, $\\text{CLOSURE}(I)$ is constructed by:
      <ol>
        <li>Initially, every item in $I$ is added to $\\text{CLOSURE}(I)$.</li>
        <li>If $A \\to \\alpha \\cdot B \\beta$ is in $\\text{CLOSURE}(I)$ and $B \\to \\gamma$ is a production, then add $B \\to \\cdot \\gamma$ to $\\text{CLOSURE}(I)$ if not already present. Repeat until no more items can be added.</li>
      </ol>
    </li>
    <li><strong>GOTO($I, X$):</strong> Where $I$ is an item set and $X$ is a grammar symbol (terminal or non-terminal):
      $$\\text{GOTO}(I, X) = \\text{CLOSURE}(\\{A \\to \\alpha X \\cdot \\beta \\mid A \\to \\alpha \\cdot X \\beta \\in I\\})$$
    </li>
  </ul>

  <h4>2. Given Grammar & Augmented Grammar</h4>
  <div class="code-box">
    <pre><code>Augmented Grammar:
(0) S' -&gt; S
(1) S  -&gt; AB
(2) A  -&gt; aA | b
(3) B  -&gt; c</code></pre>
  </div>

  <h4>3. Step-by-Step Computation of $\\text{CLOSURE}(I_0)$</h4>
  <p>Initial item: <code>I₀ = {[S' -&gt; •S]}</code></p>
  <ol>
    <li>Add <code>S' -&gt; •S</code> to $\\text{CLOSURE}(I_0)$.</li>
    <li>The dot is before non-terminal $S$. Productions for $S$ are $S \\to AB$. Add:
      <code>S -&gt; •AB</code>
    </li>
    <li>Now dot is before non-terminal $A$. Productions for $A$ are $A \\to aA$ and $A \\to b$. Add:
      <code>A -&gt; •aA</code><br />
      <code>A -&gt; •b</code>
    </li>
    <li>The dot is before terminal $a$ and $b$, so no new non-terminals to expand.</li>
  </ol>
  <div class="code-box">
    <pre><code>I₀ = {
  S' -&gt; •S,
  S  -&gt; •AB,
  A  -&gt; •aA,
  A  -&gt; •b
}</code></pre>
  </div>

  <h4>4. Step-by-Step Computation of $\\text{GOTO}(I_0, a)$</h4>
  <p>Move the dot past terminal $a$ for items in $I_0$ where the dot precedes $a$:</p>
  <ul>
    <li>Item in $I_0$ with dot before $a$: <code>A -&gt; •aA</code></li>
    <li>Moving dot past $a$: <code>A -&gt; a•A</code></li>
  </ul>
  <p>Now compute $\\text{CLOSURE}(\\{A \\to a\\cdot A\\})$:</p>
  <ol>
    <li>Add <code>A -&gt; a•A</code> to the set.</li>
    <li>The dot is before non-terminal $A$. Add all productions of $A$ with dot at the beginning:
      <code>A -&gt; •aA</code><br />
      <code>A -&gt; •b</code>
    </li>
  </ol>
  <div class="code-box">
    <pre><code>GOTO(I₀, a) = {
  A -&gt; a•A,
  A -&gt; •aA,
  A -&gt; •b
}</code></pre>
  </div>
</div>
    `.trim(),
    answerText: `CLOSURE and GOTO Operations in LR Parsing

1. Definitions:
- CLOSURE(I): Expands all non-terminals immediately following the dot ('.') until closure is reached.
- GOTO(I, X): Moves dot past symbol X and computes CLOSURE of the resulting kernel items.

2. Given Grammar:
S -> AB
A -> aA | b
B -> c

Augmented:
S' -> S

3. Compute CLOSURE(I0):
Starting with I0 = { S' -> .S }
- Dot is before S -> add S -> .AB
- Dot is before A -> add A -> .aA and A -> .b
Result:
I0 = {
  S' -> .S,
  S  -> .AB,
  A  -> .aA,
  A  -> .b
}

4. Compute GOTO(I0, a):
Filter items in I0 with dot before 'a':
A -> .aA becomes A -> a.A
Compute CLOSURE({ A -> a.A }):
- Add A -> a.A
- Dot is before A -> add A -> .aA and A -> .b
Result:
GOTO(I0, a) = {
  A -> a.A,
  A -> .aA,
  A -> .b
}`
  },

  // [22] ID:72050 (cdc-Model-Set-II Q7, 5 Marks)
  "22050": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Given Grammar</h4>
  <div class="code-box">
    <pre><code>E -&gt; E + T | T
T -&gt; T * F | F
F -&gt; (E) | id</code></pre>
  </div>

  <h4>2. Operator Precedence Rules</h4>
  <ul>
    <li><code>id</code> has highest precedence over all operators.</li>
    <li><code>*</code> has higher precedence than <code>+</code>.</li>
    <li>Both <code>+</code> and <code>*</code> are left-associative ($+ \\gtrdot +$, $* \\gtrdot *$).</li>
    <li><code>(</code> yields precedence to operators ($\lessdot$), but <code>)</code> takes precedence ($\gtrdot$).</li>
    <li><code>$</code> has lowest precedence against all terminals.</li>
  </ul>

  <h4>3. Operator-Precedence Relations Table</h4>
  <table class="tu-table">
    <thead>
      <tr>
        <th>Terminal</th>
        <th>+</th>
        <th>*</th>
        <th>id</th>
        <th>(</th>
        <th>)</th>
        <th>$</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>+</strong></td>
        <td>&gt;</td>
        <td>&lt;</td>
        <td>&lt;</td>
        <td>&lt;</td>
        <td>&gt;</td>
        <td>&gt;</td>
      </tr>
      <tr>
        <td><strong>*</strong></td>
        <td>&gt;</td>
        <td>&gt;</td>
        <td>&lt;</td>
        <td>&lt;</td>
        <td>&gt;</td>
        <td>&gt;</td>
      </tr>
      <tr>
        <td><strong>id</strong></td>
        <td>&gt;</td>
        <td>&gt;</td>
        <td>-</td>
        <td>-</td>
        <td>&gt;</td>
        <td>&gt;</td>
      </tr>
      <tr>
        <td><strong>(</strong></td>
        <td>&lt;</td>
        <td>&lt;</td>
        <td>&lt;</td>
        <td>&lt;</td>
        <td>=</td>
        <td>-</td>
      </tr>
      <tr>
        <td><strong>)</strong></td>
        <td>&gt;</td>
        <td>&gt;</td>
        <td>-</td>
        <td>-</td>
        <td>&gt;</td>
        <td>&gt;</td>
      </tr>
      <tr>
        <td><strong>$</strong></td>
        <td>&lt;</td>
        <td>&lt;</td>
        <td>&lt;</td>
        <td>&lt;</td>
        <td>-</td>
        <td>Accept</td>
      </tr>
    </tbody>
  </table>

  <h4>4. Parsing the String <code>id + id * id</code></h4>
  <table class="tu-table">
    <thead>
      <tr>
        <th>Step</th>
        <th>Stack</th>
        <th>Relation</th>
        <th>Input Buffer</th>
        <th>Action Taken</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>1</td>
        <td><code>$</code></td>
        <td><code>$ &lt; id</code></td>
        <td><code>id + id * id $</code></td>
        <td>Shift <code>id</code></td>
      </tr>
      <tr>
        <td>2</td>
        <td><code>$ id</code></td>
        <td><code>id &gt; +</code></td>
        <td><code>+ id * id $</code></td>
        <td>Reduce <code>id</code> to <code>F</code> (or <code>E</code>)</td>
      </tr>
      <tr>
        <td>3</td>
        <td><code>$ E</code></td>
        <td><code>$ &lt; +</code></td>
        <td><code>+ id * id $</code></td>
        <td>Shift <code>+</code></td>
      </tr>
      <tr>
        <td>4</td>
        <td><code>$ E +</code></td>
        <td><code>+ &lt; id</code></td>
        <td><code>id * id $</code></td>
        <td>Shift <code>id</code></td>
      </tr>
      <tr>
        <td>5</td>
        <td><code>$ E + id</code></td>
        <td><code>id &gt; *</code></td>
        <td><code>* id $</code></td>
        <td>Reduce <code>id</code> to <code>T</code></td>
      </tr>
      <tr>
        <td>6</td>
        <td><code>$ E + T</code></td>
        <td><code>+ &lt; *</code></td>
        <td><code>* id $</code></td>
        <td>Shift <code>*</code> (since <code>*</code> has higher precedence)</td>
      </tr>
      <tr>
        <td>7</td>
        <td><code>$ E + T *</code></td>
        <td><code>* &lt; id</code></td>
        <td><code>id $</code></td>
        <td>Shift <code>id</code></td>
      </tr>
      <tr>
        <td>8</td>
        <td><code>$ E + T * id</code></td>
        <td><code>id &gt; $</code></td>
        <td><code>$</code></td>
        <td>Reduce <code>id</code> to <code>F</code></td>
      </tr>
      <tr>
        <td>9</td>
        <td><code>$ E + T * F</code></td>
        <td><code>* &gt; $</code></td>
        <td><code>$</code></td>
        <td>Reduce <code>T * F</code> to <code>T</code></td>
      </tr>
      <tr>
        <td>10</td>
        <td><code>$ E + T</code></td>
        <td><code>+ &gt; $</code></td>
        <td><code>$</code></td>
        <td>Reduce <code>E + T</code> to <code>E</code></td>
      </tr>
      <tr>
        <td>11</td>
        <td><code>$ E</code></td>
        <td><code>$ = $</code></td>
        <td><code>$</code></td>
        <td><strong>ACCEPT (String Successfully Parsed)</strong></td>
      </tr>
    </tbody>
  </table>
</div>
    `.trim(),
    answerText: `Operator-Precedence Relations and Parsing of id + id * id

Grammar:
E -> E + T | T
T -> T * F | F
F -> (E) | id

Precedence Relations:
- id > *, id > +, id > $
- * > +, * > *, * < id
- + < *, + > +, + < id
- $ < +, $ < *, $ < id

Parsing Stack Trace for "id + id * id":
1. Stack: $          | Input: id + id * id $ | Action: Shift id ($ < id)
2. Stack: $ id       | Input: + id * id $    | Action: Reduce id (id > +)
3. Stack: $ E        | Input: + id * id $    | Action: Shift + ($ < +)
4. Stack: $ E +      | Input: id * id $      | Action: Shift id (+ < id)
5. Stack: $ E + id   | Input: * id $         | Action: Reduce id (id > *)
6. Stack: $ E + T    | Input: * id $         | Action: Shift * (+ < *)
7. Stack: $ E + T *  | Input: id $           | Action: Shift id (* < id)
8. Stack: $ E + T * id | Input: $            | Action: Reduce id (id > $)
9. Stack: $ E + T * F  | Input: $            | Action: Reduce T * F to T (* > $)
10. Stack: $ E + T   | Input: $              | Action: Reduce E + T to E (+ > $)
11. Stack: $ E       | Input: $              | Action: ACCEPT`
  },

  // Map 72050 also for safety
  "72050": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Given Grammar</h4>
  <div class="code-box">
    <pre><code>E -&gt; E + T | T
T -&gt; T * F | F
F -&gt; (E) | id</code></pre>
  </div>

  <h4>2. Operator Precedence Rules</h4>
  <ul>
    <li><code>id</code> has highest precedence over all operators.</li>
    <li><code>*</code> has higher precedence than <code>+</code>.</li>
    <li>Both <code>+</code> and <code>*</code> are left-associative ($+ \\gtrdot +$, $* \\gtrdot *$).</li>
    <li><code>(</code> yields precedence to operators ($\lessdot$), but <code>)</code> takes precedence ($\gtrdot$).</li>
    <li><code>$</code> has lowest precedence against all terminals.</li>
  </ul>

  <h4>3. Operator-Precedence Relations Table</h4>
  <table class="tu-table">
    <thead>
      <tr>
        <th>Terminal</th>
        <th>+</th>
        <th>*</th>
        <th>id</th>
        <th>(</th>
        <th>)</th>
        <th>$</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>+</strong></td>
        <td>&gt;</td>
        <td>&lt;</td>
        <td>&lt;</td>
        <td>&lt;</td>
        <td>&gt;</td>
        <td>&gt;</td>
      </tr>
      <tr>
        <td><strong>*</strong></td>
        <td>&gt;</td>
        <td>&gt;</td>
        <td>&lt;</td>
        <td>&lt;</td>
        <td>&gt;</td>
        <td>&gt;</td>
      </tr>
      <tr>
        <td><strong>id</strong></td>
        <td>&gt;</td>
        <td>&gt;</td>
        <td>-</td>
        <td>-</td>
        <td>&gt;</td>
        <td>&gt;</td>
      </tr>
      <tr>
        <td><strong>(</strong></td>
        <td>&lt;</td>
        <td>&lt;</td>
        <td>&lt;</td>
        <td>&lt;</td>
        <td>=</td>
        <td>-</td>
      </tr>
      <tr>
        <td><strong>)</strong></td>
        <td>&gt;</td>
        <td>&gt;</td>
        <td>-</td>
        <td>-</td>
        <td>&gt;</td>
        <td>&gt;</td>
      </tr>
      <tr>
        <td><strong>$</strong></td>
        <td>&lt;</td>
        <td>&lt;</td>
        <td>&lt;</td>
        <td>&lt;</td>
        <td>-</td>
        <td>Accept</td>
      </tr>
    </tbody>
  </table>

  <h4>4. Parsing the String <code>id + id * id</code></h4>
  <table class="tu-table">
    <thead>
      <tr>
        <th>Step</th>
        <th>Stack</th>
        <th>Relation</th>
        <th>Input Buffer</th>
        <th>Action Taken</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>1</td>
        <td><code>$</code></td>
        <td><code>$ &lt; id</code></td>
        <td><code>id + id * id $</code></td>
        <td>Shift <code>id</code></td>
      </tr>
      <tr>
        <td>2</td>
        <td><code>$ id</code></td>
        <td><code>id &gt; +</code></td>
        <td><code>+ id * id $</code></td>
        <td>Reduce <code>id</code> to <code>F</code> (or <code>E</code>)</td>
      </tr>
      <tr>
        <td>3</td>
        <td><code>$ E</code></td>
        <td><code>$ &lt; +</code></td>
        <td><code>+ id * id $</code></td>
        <td>Shift <code>+</code></td>
      </tr>
      <tr>
        <td>4</td>
        <td><code>$ E +</code></td>
        <td><code>+ &lt; id</code></td>
        <td><code>id * id $</code></td>
        <td>Shift <code>id</code></td>
      </tr>
      <tr>
        <td>5</td>
        <td><code>$ E + id</code></td>
        <td><code>id &gt; *</code></td>
        <td><code>* id $</code></td>
        <td>Reduce <code>id</code> to <code>T</code></td>
      </tr>
      <tr>
        <td>6</td>
        <td><code>$ E + T</code></td>
        <td><code>+ &lt; *</code></td>
        <td><code>* id $</code></td>
        <td>Shift <code>*</code> (since <code>*</code> has higher precedence)</td>
      </tr>
      <tr>
        <td>7</td>
        <td><code>$ E + T *</code></td>
        <td><code>* &lt; id</code></td>
        <td><code>id $</code></td>
        <td>Shift <code>id</code></td>
      </tr>
      <tr>
        <td>8</td>
        <td><code>$ E + T * id</code></td>
        <td><code>id &gt; $</code></td>
        <td><code>$</code></td>
        <td>Reduce <code>id</code> to <code>F</code></td>
      </tr>
      <tr>
        <td>9</td>
        <td><code>$ E + T * F</code></td>
        <td><code>* &gt; $</code></td>
        <td><code>$</code></td>
        <td>Reduce <code>T * F</code> to <code>T</code></td>
      </tr>
      <tr>
        <td>10</td>
        <td><code>$ E + T</code></td>
        <td><code>+ &gt; $</code></td>
        <td><code>$</code></td>
        <td>Reduce <code>E + T</code> to <code>E</code></td>
      </tr>
      <tr>
        <td>11</td>
        <td><code>$ E</code></td>
        <td><code>$ = $</code></td>
        <td><code>$</code></td>
        <td><strong>ACCEPT (String Successfully Parsed)</strong></td>
      </tr>
    </tbody>
  </table>
</div>
    `.trim(),
    answerText: `Operator-Precedence Relations and Parsing of id + id * id

Grammar:
E -> E + T | T
T -> T * F | F
F -> (E) | id

Precedence Relations:
- id > *, id > +, id > $
- * > +, * > *, * < id
- + < *, + > +, + < id
- $ < +, $ < *, $ < id

Parsing Stack Trace for "id + id * id":
1. Stack: $          | Input: id + id * id $ | Action: Shift id ($ < id)
2. Stack: $ id       | Input: + id * id $    | Action: Reduce id (id > +)
3. Stack: $ E        | Input: + id * id $    | Action: Shift + ($ < +)
4. Stack: $ E +      | Input: id * id $      | Action: Shift id (+ < id)
5. Stack: $ E + id   | Input: * id $         | Action: Reduce id (id > *)
6. Stack: $ E + T    | Input: * id $         | Action: Shift * (+ < *)
7. Stack: $ E + T *  | Input: id $           | Action: Shift id (* < id)
8. Stack: $ E + T * id | Input: $            | Action: Reduce id (id > $)
9. Stack: $ E + T * F  | Input: $            | Action: Reduce T * F to T (* > $)
10. Stack: $ E + T   | Input: $              | Action: Reduce E + T to E (+ > $)
11. Stack: $ E       | Input: $              | Action: ACCEPT`
  },

  // [23] ID:72053 (cdc-Model-Set-II Q8, 5 Marks)
  "72053": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. What is a Symbol Table?</h4>
  <p>A <strong>Symbol Table</strong> is a critical compiler data structure that stores information about source program identifiers (variables, functions, constants, classes), including their data types, scope levels, memory offsets, and parameter signatures.</p>

  <h4>2. Comparison of Symbol Table Data Structures</h4>
  <table class="tu-table">
    <thead>
      <tr>
        <th>Data Structure</th>
        <th>Insertion Time</th>
        <th>Lookup Time</th>
        <th>Space Complexity</th>
        <th>Suitability</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Linear List (Array/Linked List)</strong></td>
        <td>$O(1)$</td>
        <td>$O(n)$</td>
        <td>$O(n)$</td>
        <td>Small scripts / tiny prototype compilers</td>
      </tr>
      <tr>
        <td><strong>Binary Search Tree (BST)</strong></td>
        <td>$O(\\log n)$ avg, $O(n)$ worst</td>
        <td>$O(\\log n)$ avg, $O(n)$ worst</td>
        <td>$O(n)$</td>
        <td>Medium compilers with self-balancing trees (AVL/Red-Black)</td>
      </tr>
      <tr>
        <td><strong>Hash Table</strong></td>
        <td><strong>$O(1)$ average</strong></td>
        <td><strong>$O(1)$ average</strong></td>
        <td>$O(m + n)$</td>
        <td><strong>Most efficient; industry standard for commercial compilers</strong></td>
      </tr>
    </tbody>
  </table>
  <p><strong>Why Hash Table is Most Efficient:</strong> In compilers, identifier lookup occurs frequently across parsing, type checking, and code generation. A hash table delivers near-constant time $O(1)$ lookup and insertion regardless of the number of identifiers.</p>

  <h4>3. Hash Table Implementation with Chaining</h4>
  <p><strong>Hash Function:</strong> <code>h(x) = (Sum of ASCII values) mod 7</code></p>
  <p>Identifiers to insert: <code>{sum, count, avg, total, temp}</code></p>

  <h5>ASCII Computations:</h5>
  <ul>
    <li><strong>sum:</strong> $'s'(115) + 'u'(117) + 'm'(109) = 341$. <br />$341 \\bmod 7 = \\mathbf{5}$ ($341 = 48 \\times 7 + 5$).</li>
    <li><strong>count:</strong> $'c'(99) + 'o'(111) + 'u'(117) + 'n'(110) + 't'(116) = 553$. <br />$553 \\bmod 7 = \\mathbf{0}$ ($553 = 79 \\times 7 + 0$).</li>
    <li><strong>avg:</strong> $'a'(97) + 'v'(118) + 'g'(103) = 318$. <br />$318 \\bmod 7 = \\mathbf{3}$ ($318 = 45 \\times 7 + 3$).</li>
    <li><strong>total:</strong> $'t'(116) + 'o'(111) + 't'(116) + 'a'(97) + 'l'(108) = 548$. <br />$548 \\bmod 7 = \\mathbf{2}$ ($548 = 78 \\times 7 + 2$).</li>
    <li><strong>temp:</strong> $'t'(116) + 'e'(101) + 'm'(109) + 'p'(112) = 438$. <br />$438 \\bmod 7 = \\mathbf{4}$ ($438 = 62 \\times 7 + 4$).</li>
  </ul>

  <h5>Resulting Hash Table Structure (Chaining):</h5>
  <div class="diagram-box">
    <pre>
Index  Chain Header -&gt; Linked Nodes
[0] --&gt; [ count | type: int ] -&gt; NULL
[1] --&gt; NULL
[2] --&gt; [ total | type: float ] -&gt; NULL
[3] --&gt; [ avg   | type: float ] -&gt; NULL
[4] --&gt; [ temp  | type: int ] -&gt; NULL
[5] --&gt; [ sum   | type: int ] -&gt; NULL
[6] --&gt; NULL
    </pre>
  </div>
  <p><strong>Observation:</strong> With this hash function, every identifier maps to a unique index ($0, 2, 3, 4, 5$), yielding zero collisions and optimal $O(1)$ access.</p>
</div>
    `.trim(),
    answerText: `Symbol Table Data Structures and Hash Table Implementation

1. Symbol Table:
Data structure used by compiler to store identifiers and their attributes (type, scope, memory location).

2. Comparison:
- Linear List: Insert = O(1), Search = O(n). Inefficient for large programs.
- Binary Search Tree: Insert = O(log n), Search = O(log n).
- Hash Table: Insert = O(1) avg, Search = O(1) avg. Most efficient and industry standard.

3. Hash Table Implementation with Chaining:
Function: h(x) = (Sum of ASCII) mod 7
Identifiers: sum, count, avg, total, temp

ASCII Calculations:
- count: 99 + 111 + 117 + 110 + 116 = 553 -> 553 mod 7 = 0
- total: 116 + 111 + 116 + 97 + 108 = 548 -> 548 mod 7 = 2
- avg:   97 + 118 + 103 = 318             -> 318 mod 7 = 3
- temp:  116 + 101 + 109 + 112 = 438      -> 438 mod 7 = 4
- sum:   115 + 117 + 109 = 341            -> 341 mod 7 = 5

Table Layout:
[0]: count -> NULL
[1]: Empty
[2]: total -> NULL
[3]: avg -> NULL
[4]: temp -> NULL
[5]: sum -> NULL
[6]: Empty`
  },

  // [24] ID:72056 (cdc-Model-Set-II Q9, 5 Marks)
  "72056": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Structure of an Activation Record (Stack Frame)</h4>
  <p>An <strong>Activation Record (Stack Frame)</strong> is a contiguous block of memory allocated on the runtime call stack whenever a procedure or function is invoked. It manages the execution state of that invocation.</p>

  <div class="diagram-box">
    <pre>
+-------------------------------------------------------+
|  Actual Parameters (Arguments passed by caller)       |
+-------------------------------------------------------+
|  Returned Value (Storage for function return result)   |
+-------------------------------------------------------+
|  Control Link (Dynamic Link -&gt; Caller's frame pointer)|
+-------------------------------------------------------+
|  Access Link (Static Link -&gt; Lexical enclosing scope) |
+-------------------------------------------------------+
|  Saved Machine Status (Program Counter, Registers)    |
+-------------------------------------------------------+
|  Local Data (Variables declared locally)              |
+-------------------------------------------------------+
|  Temporaries (Intermediate evaluation expressions)    |
+-------------------------------------------------------+
    </pre>
  </div>

  <h4>2. Code Trace & Activation Tree</h4>
  <p>Given Code:</p>
  <div class="code-box">
    <pre><code>int factorial(int n) {
    if (n &lt;= 1)
        return 1;
    return n * factorial(n - 1);
}
int main() {
    int x = factorial(3);
}</code></pre>
  </div>

  <h5>Activation Tree:</h5>
  <div class="diagram-box">
    <pre>
               main()
                 |
            factorial(3)
                 |
            factorial(2)
                 |
            factorial(1)  &lt;-- [Currently Executing State]
    </pre>
  </div>

  <h4>3. Runtime Stack Contents When <code>factorial(1)</code> is Executing</h4>
  <p>At the instant <code>factorial(1)</code> is running, the call stack contains four active activation records:</p>
  <div class="diagram-box">
    <pre>
TOP OF STACK (High Memory)
+-----------------------------------------------------------+
| ACTIVATION RECORD: factorial(1)                           |
|   - Parameter: n = 1                                      |
|   - Return Value: (calculating... returns 1)              |
|   - Control Link: Points to frame of factorial(2)         |
|   - Saved PC: Return address in factorial(2) after call   |
+-----------------------------------------------------------+
| ACTIVATION RECORD: factorial(2)                           |
|   - Parameter: n = 2                                      |
|   - Return Value: (waiting for factorial(1)...)           |
|   - Control Link: Points to frame of factorial(3)         |
|   - Saved PC: Return address in factorial(3) after call   |
+-----------------------------------------------------------+
| ACTIVATION RECORD: factorial(3)                           |
|   - Parameter: n = 3                                      |
|   - Return Value: (waiting for factorial(2)...)           |
|   - Control Link: Points to frame of main()               |
|   - Saved PC: Return address in main() after call         |
+-----------------------------------------------------------+
| ACTIVATION RECORD: main()                                 |
|   - Local Variable: x = (unassigned)                      |
|   - Control Link: Points to OS / Runtime Startup Frame    |
+-----------------------------------------------------------+
BOTTOM OF STACK (Low Memory)
    </pre>
  </div>
</div>
    `.trim(),
    answerText: `Activation Record Structure and Activation Tree for Factorial

1. Components of an Activation Record (Stack Frame):
- Actual Parameters: Arguments supplied by caller.
- Return Value: Space allocated for function output.
- Control Link (Dynamic Link): Pointer to caller's activation record frame.
- Access Link (Static Link): Pointer to lexical non-local scope.
- Saved Machine Status: Program counter (return address) and registers.
- Local Data: Local variables allocated inside procedure.
- Temporaries: Intermediate expression variables.

2. Activation Tree for factorial(3):
main()
  └── factorial(3)
        └── factorial(2)
              └── factorial(1)  [Active Execution State]

3. Runtime Stack State when factorial(1) is executing:
[Top of Stack]
- Frame factorial(1): n = 1, return value = 1, dynamic link -> factorial(2)
- Frame factorial(2): n = 2, waiting on factorial(1), dynamic link -> factorial(3)
- Frame factorial(3): n = 3, waiting on factorial(2), dynamic link -> main()
- Frame main(): local variable x, dynamic link -> OS caller
[Bottom of Stack]`
  },

  // [25] ID:72061 (cdc-Model-Set-II Q10, 5 Marks)
  "72061": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. What is Peephole Optimization?</h4>
  <p><strong>Peephole Optimization</strong> is a local code optimization technique that inspects a small sliding window of target machine instructions (called the <em>peephole</em>, typically 2 to 4 instructions) and replaces suboptimal instruction sequences with equivalent, faster, or shorter instructions.</p>

  <h4>2. Key Peephole Optimization Techniques with Examples</h4>

  <ol>
    <li><strong>Elimination of Redundant Load and Store Instructions:</strong>
      <p>Occurs when an instruction stores a value from a register into memory and immediately reloads it into the same or another register.</p>
      <div class="code-box">
        <pre><code>Before Optimization:
  MOV R0, a       ; Store register R0 into variable 'a'
  MOV a, R0       ; Redundant load of 'a' back into R0

After Optimization:
  MOV R0, a       ; (Second instruction eliminated)</code></pre>
      </div>
    </li>

    <li><strong>Unreachable (Dead) Code Elimination:</strong>
      <p>Instructions appearing immediately after an unconditional jump or return statement that lack a jump label can never be reached.</p>
      <div class="code-box">
        <pre><code>Before Optimization:
  JMP target_label
  MOV R1, 0       ; Unreachable instruction (Dead Code)
  ADD R1, R2

After Optimization:
  JMP target_label</code></pre>
      </div>
    </li>

    <li><strong>Flow-of-Control Optimizations (Jumps to Jumps):</strong>
      <p>Eliminating redundant intermediate branch instructions.</p>
      <div class="code-box">
        <pre><code>Before Optimization:
  JMP L1
  ...
L1: JMP L2

After Optimization:
  JMP L2          ; Directly jumps to final destination L2</code></pre>
      </div>
    </li>

    <li><strong>Algebraic Simplifications:</strong>
      <p>Eliminating statements that compute algebraic identities ($x + 0 = x$, $x \\times 1 = x$).</p>
      <div class="code-box">
        <pre><code>Before Optimization:
  ADD R0, R0, #0   ; x = x + 0
  MUL R1, R1, #1   ; y = y * 1

After Optimization:
  (Both instructions eliminated completely)</code></pre>
      </div>
    </li>

    <li><strong>Reduction in Strength (Strength Reduction):</strong>
      <p>Replacing expensive hardware operations (multiplication, division) with cheaper operations (addition, bitwise shifts).</p>
      <div class="code-box">
        <pre><code>Before Optimization:
  MUL R0, R0, #8   ; Multiplication by 8 (slow hardware cycle)
  DIV R1, R1, #2   ; Division by 2

After Optimization:
  SHL R0, #3       ; Left-shift by 3 (8 = 2^3, 1-cycle execution)
  SHR R1, #1       ; Right-shift by 1 (2 = 2^1)</code></pre>
      </div>
    </li>
  </ol>
</div>
    `.trim(),
    answerText: `Peephole Optimization Techniques with Examples

1. Definition:
A local code optimization technique operating on a small sliding window of target instructions (peephole) to replace suboptimal sequences with faster/smaller alternatives.

2. Techniques:
1. Redundant Load/Store Elimination:
   Before:
     MOV R0, x
     MOV x, R0  <- Redundant
   After:
     MOV R0, x

2. Unreachable Code Elimination:
   Before:
     JMP L1
     ADD R1, R2 <- Dead code, no label
   After:
     JMP L1

3. Flow of Control (Jumps to Jumps):
   Before:
     JMP L1
     L1: JMP L2
   After:
     JMP L2

4. Algebraic Simplification:
   Before:
     x = x + 0
     y = y * 1
   After:
     Eliminate both instructions.

5. Strength Reduction:
   Before:
     MUL R0, 8
   After:
     SHL R0, 3  (Left shift by 3 bits is faster than multiplication).`
  },

  // [26] ID:72065 (cdc-Model-Set-II Q11, 5 Marks)
  "72065": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Given Intermediate Code</h4>
  <div class="code-box">
    <pre><code>1.  read x
2.  i = 1
3.  sum = 0
4.  if i &gt; x goto 9
5.  sum = sum + i
6.  i = i + 1
7.  goto 4
8.  print sum
9.  print sum
10. exit</code></pre>
  </div>

  <h4>2. Algorithm for Identifying Leaders & Basic Blocks</h4>
  <p>Rules for finding <strong>Leader Instructions</strong>:</p>
  <ol>
    <li>The first statement is a leader $\\implies$ <strong>Statement 1</strong>.</li>
    <li>Any statement that is the target of a conditional or unconditional goto is a leader $\\implies$ <strong>Statement 4</strong> (target of line 7) and <strong>Statement 9</strong> (target of line 4).</li>
    <li>Any statement that immediately follows a goto statement is a leader $\\implies$ <strong>Statement 5</strong> (follows conditional goto 4) and <strong>Statement 8</strong> (follows unconditional goto 7).</li>
  </ol>

  <h5>Identified Leaders:</h5>
  <p>Statements: <strong>1, 4, 5, 8, 9</strong>.</p>

  <h4>3. Partitioning into Basic Blocks</h4>
  <ul>
    <li><strong>Block $B_1$ (Initialization):</strong> Statements <code>1, 2, 3</code>
      <div class="code-box"><pre><code>read x
i = 1
sum = 0</code></pre></div>
    </li>
    <li><strong>Block $B_2$ (Loop Header / Decision):</strong> Statement <code>4</code>
      <div class="code-box"><pre><code>if i &gt; x goto 9</code></pre></div>
    </li>
    <li><strong>Block $B_3$ (Loop Body):</strong> Statements <code>5, 6, 7</code>
      <div class="code-box"><pre><code>sum = sum + i
i = i + 1
goto 4</code></pre></div>
    </li>
    <li><strong>Block $B_4$ (Dead Code / Unreachable):</strong> Statement <code>8</code>
      <div class="code-box"><pre><code>print sum</code></pre></div>
    </li>
    <li><strong>Block $B_5$ (Exit Block):</strong> Statements <code>9, 10</code>
      <div class="code-box"><pre><code>print sum
exit</code></pre></div>
    </li>
  </ul>

  <h4>4. Control Flow Graph (CFG) Construction</h4>
  <div class="diagram-box">
    <pre>
         +--------------------+
         |         B1         |
         | read x; i=1; sum=0 |
         +--------------------+
                   |
                   v
         +--------------------+ &lt;------+
         |         B2         |        |
         |  if i &gt; x goto 9   |        |
         +--------------------+        |
             /            \\           | (Back-edge)
     (False)/              \\ (True)   |
           v                v          |
    +---------------+    +------------+|
    |      B3       |    |     B5     ||
    | sum = sum + i |    | print sum  ||
    | i = i + 1     |    | exit       ||
    | goto 4        |----+------------++
    +---------------+
           |
           x (Line 8 / B4 is Dead Code: Unreachable)
    </pre>
  </div>
  <p><strong>Analysis Note:</strong> Block $B_4$ (line 8) appears immediately after an unconditional jump (<code>goto 4</code>) and has no incoming edges. It is dead code and will be removed by dead-code elimination.</p>
</div>
    `.trim(),
    answerText: `Basic Blocks and Flow Graph Construction

Given Code:
1. read x
2. i = 1
3. sum = 0
4. if i > x goto 9
5. sum = sum + i
6. i = i + 1
7. goto 4
8. print sum
9. print sum
10. exit

1. Identify Leaders:
- Rule 1: Statement 1 is a leader.
- Rule 2 (Targets of Jumps): Statement 4 (target of goto 4), Statement 9 (target of goto 9).
- Rule 3 (Followers of Jumps): Statement 5 (follows line 4), Statement 8 (follows line 7).
Leaders: 1, 4, 5, 8, 9

2. Basic Blocks:
- B1: Lines 1, 2, 3 (read x; i = 1; sum = 0)
- B2: Line 4 (if i > x goto 9)
- B3: Lines 5, 6, 7 (sum = sum + i; i = i + 1; goto 4)
- B4: Line 8 (print sum)  [Unreachable Dead Code]
- B5: Lines 9, 10 (print sum; exit)

3. Flow Graph Edges:
- B1 -> B2
- B2 -> B3 (False branch: i <= x)
- B2 -> B5 (True branch: i > x)
- B3 -> B2 (Loop back-edge: goto 4)
- B4 has no incoming edges (Dead code).`
  },

  // [27] ID:71984 (cdc-Model-Set-I Q1, 10 Marks)
  "71984": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. What is an Ambiguous Grammar?</h4>
  <p>A context-free grammar $G$ is called <strong>ambiguous</strong> if there exists at least one string $w \\in L(G)$ that has <strong>two or more distinct parse trees</strong>, or equivalently, two or more distinct leftmost derivations (or rightmost derivations).</p>
  <p>Ambiguity is problematic in compiler design because the parser cannot determine the unique semantic meaning (evaluation order, operator binding) of the source code.</p>

  <h4>2. The "Dangling Else" Problem</h4>
  <p>The "Dangling Else" problem is a classic ambiguity in programming languages containing nested conditional statements:</p>
  <div class="code-box">
    <pre><code>Grammar:
stmt -&gt; if expr then stmt
      | if expr then stmt else stmt
      | other_stmt</code></pre>
  </div>
  <p>Consider the conditional statement string:</p>
  <code>if E1 then if E2 then S1 else S2</code>

  <h5>Two Conflicting Parse Interpretations:</h5>
  <div class="diagram-box">
    <pre>
Interpretation 1 (else matches INNER if):   Interpretation 2 (else matches OUTER if):
         if E1 then                                  if E1 then
             if E2 then S1                               if E2 then S1
             else S2                                 else S2
    </pre>
  </div>
  <p>Standard programming language convention (C, C++, Java) requires that an <code>else</code> must associate with the <strong>closest previous unmatched <code>then</code></strong> (Interpretation 1).</p>

  <h4>3. Resolving the Ambiguity (Unambiguous Grammar)</h4>
  <p>To resolve the ambiguity, the grammar is restructured by partitioning statements into <strong>Matched Statements</strong> (where every <code>then</code> has a corresponding <code>else</code>) and <strong>Open Statements</strong> (which contain an unmatched <code>then</code>):</p>
  <div class="code-box">
    <pre><code>stmt         -&gt; matched_stmt | open_stmt

matched_stmt -&gt; if expr then matched_stmt else matched_stmt
              | other_stmt

open_stmt    -&gt; if expr then stmt
              | if expr then matched_stmt else open_stmt</code></pre>
  </div>

  <h4>4. Verification Parse Trees</h4>
  <p>Under this unambiguous grammar, the string <code>if E1 then if E2 then S1 else S2</code> generates a single unique parse tree where the <code>else S2</code> clause is strictly bound to the inner conditional (<code>if E2</code>), eliminating ambiguity.</p>
</div>
    `.trim(),
    answerText: `Ambiguous Grammar and the Dangling Else Problem

1. Definition of Ambiguous Grammar:
A grammar is ambiguous if there exists a string in its language that produces two or more distinct parse trees (or leftmost derivations). Compilers require unambiguous grammars to guarantee unique program semantics.

2. Dangling Else Ambiguity:
Grammar:
S -> if E then S
   | if E then S else S
   | other

String: "if E1 then if E2 then S1 else S2"
Two valid parse trees exist:
- Tree 1: else matches inner if (if E2 then S1 else S2) -> Desired standard semantic.
- Tree 2: else matches outer if (if E1 then ... else S2) -> Erroneous binding.

3. Unambiguous Grammar Resolution:
Divide statements into matched_stmt (every if has an else) and open_stmt (contains an unmatched if):

stmt -> matched_stmt | open_stmt

matched_stmt -> if expr then matched_stmt else matched_stmt
              | other

open_stmt -> if expr then stmt
           | if expr then matched_stmt else open_stmt

This grammar enforces that the 'else' matches the closest unmatched 'if'.`
  },

  // [28] ID:71989 (cdc-Model-Set-I Q2, 10 Marks)
  "71989": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. What is Backpatching?</h4>
  <p><strong>Backpatching</strong> is a compiler code-generation technique where the target jump addresses of forward branches (gotos) are left blank initially, collected in lists, and filled in (patched) later as soon as the target label's address becomes known.</p>

  <h4>2. Why Backpatching is Used</h4>
  <ul>
    <li><strong>Single-Pass Code Generation:</strong> In a traditional two-pass compiler, pass 1 generates intermediate code with symbolic labels and pass 2 resolves label addresses. Backpatching eliminates pass 2, enabling high-performance <strong>single-pass compilation</strong> directly to target code.</li>
    <li><strong>Forward Jump Problem:</strong> In statements like <code>if (x &lt; y) goto L</code>, the line address of <code>L</code> is not yet known when generating the branch instruction. Backpatching records the incomplete instruction in a list and patches it once <code>L</code> is reached.</li>
  </ul>

  <h4>3. Core Helper Functions for Backpatching</h4>
  <ul>
    <li><code>makelist(i)</code>: Creates a new list containing just the instruction index <code>i</code>.</li>
    <li><code>merge(p1, p2)</code>: Concatenates two address lists <code>p1</code> and <code>p2</code>.</li>
    <li><code>backpatch(p, i)</code>: Inserts instruction address <code>i</code> as the target label into each instruction indexed in list <code>p</code>.</li>
  </ul>

  <h4>4. Three-Address Code with Backpatching Example</h4>
  <p>Statement to translate:</p>
  <code>while (a &lt; b) do if (c &lt; d) then x = y + z;</code>

  <h5>Translation Steps:</h5>
  <ol>
    <li>Record start of loop test: <code>100:</code></li>
    <li>Generate conditional jumps for <code>(a &lt; b)</code>:
      <div class="code-box"><pre><code>100: if a &lt; b goto ___   [truelist: {100}]
101: goto ___            [falselist: {101}]</code></pre></div>
    </li>
    <li>Label for true branch of loop test is <code>102</code>. Call <code>backpatch(truelist, 102)</code>:
      <div class="code-box"><pre><code>102: if c &lt; d goto ___   [truelist: {102}]
103: goto ___            [falselist: {103}]</code></pre></div>
    </li>
    <li>Label for true branch of <code>c &lt; d</code> is <code>104</code>. Call <code>backpatch(truelist, 104)</code>:
      <div class="code-box"><pre><code>104: t1 = y + z
105: x = t1
106: goto 100            [Loop jump back to condition]</code></pre></div>
    </li>
    <li>Exit label is <code>107</code>. Backpatch falselists: <code>backpatch(merge({101}, {103}), 107)</code>.</li>
  </ol>

  <h5>Final Patched Code:</h5>
  <div class="code-box">
    <pre><code>100: if a &lt; b goto 102
101: goto 107
102: if c &lt; d goto 104
103: goto 107
104: t1 = y + z
105: x = t1
106: goto 100
107: (Next instruction)</code></pre>
  </div>
</div>
    `.trim(),
    answerText: `Backpatching in Compiler Code Generation

1. What is Backpatching?
A technique for generating code for boolean expressions and control-flow jumps in a single pass. Unresolved forward jump addresses are kept in lists and filled in as soon as the correct target address becomes determined.

2. Why is it Used?
- Enables single-pass compilation (eliminates a second pass to resolve labels).
- Solves the forward branch problem where the target address is not known at the time of jump instruction emission.

3. Primitive Functions:
- makelist(i): Returns a list containing instruction index i.
- merge(p1, p2): Merges two lists of jump targets.
- backpatch(p, i): Fills address 'i' as the jump destination for all instructions in list p.

4. Example 3AC for: while (a < b) do if (c < d) then x = y + z;

Generated and Patched Code:
100: if a < b goto 102
101: goto 107
102: if c < d goto 104
103: goto 107
104: t1 = y + z
105: x = t1
106: goto 100
107: [Next instruction]`
  },

  // [29] ID:71993 (cdc-Model-Set-I Q3, 10 Marks)
  "71993": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Problem Statement</h4>
  <p>Given Regular Expression: <code>(a | b)* a (a | b)</code>.</p>
  <p>Tasks: 1) Convert to NFA using Thompson's construction. 2) Convert NFA to DFA using Subset Construction.</p>

  <h4>2. Part 1: Thompson's Construction (NFA)</h4>
  <p>Thompson's rules build compositional $\\varepsilon$-NFA blocks:</p>
  <ul>
    <li>Union $(a \\mid b)$: Parallel transitions with $\\varepsilon$-branches.</li>
    <li>Kleene Star $(a \\mid b)^*$: Feedback loop with $\\varepsilon$-transitions.</li>
    <li>Concatenation: Connecting states via $\\varepsilon$ or direct symbols.</li>
  </ul>

  <h5>State Transition Table for NFA:</h5>
  <table class="tu-table">
    <thead>
      <tr>
        <th>NFA State</th>
        <th>Input 'a'</th>
        <th>Input 'b'</th>
        <th>$\\varepsilon$ Transition</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>0 (Start)</strong></td>
        <td>-</td>
        <td>-</td>
        <td>{1, 7}</td>
      </tr>
      <tr>
        <td><strong>1</strong></td>
        <td>-</td>
        <td>-</td>
        <td>{2, 4}</td>
      </tr>
      <tr>
        <td><strong>2</strong></td>
        <td>{3}</td>
        <td>-</td>
        <td>-</td>
      </tr>
      <tr>
        <td><strong>3</strong></td>
        <td>-</td>
        <td>-</td>
        <td>{6}</td>
      </tr>
      <tr>
        <td><strong>4</strong></td>
        <td>-</td>
        <td>{5}</td>
        <td>-</td>
      </tr>
      <tr>
        <td><strong>5</strong></td>
        <td>-</td>
        <td>-</td>
        <td>{6}</td>
      </tr>
      <tr>
        <td><strong>6</strong></td>
        <td>-</td>
        <td>-</td>
        <td>{1, 7}</td>
      </tr>
      <tr>
        <td><strong>7</strong></td>
        <td>{8}</td>
        <td>-</td>
        <td>-</td>
      </tr>
      <tr>
        <td><strong>8</strong></td>
        <td>-</td>
        <td>-</td>
        <td>{9, 11}</td>
      </tr>
      <tr>
        <td><strong>9</strong></td>
        <td>{10}</td>
        <td>-</td>
        <td>-</td>
      </tr>
      <tr>
        <td><strong>10</strong></td>
        <td>-</td>
        <td>-</td>
        <td>{13}</td>
      </tr>
      <tr>
        <td><strong>11</strong></td>
        <td>-</td>
        <td>{12}</td>
        <td>-</td>
      </tr>
      <tr>
        <td><strong>12</strong></td>
        <td>-</td>
        <td>-</td>
        <td>{13}</td>
      </tr>
      <tr>
        <td><strong>13 (Accept)</strong></td>
        <td>-</td>
        <td>-</td>
        <td>-</td>
      </tr>
    </tbody>
  </table>

  <h4>3. Part 2: Subset Construction to DFA</h4>
  <p>Using $\\varepsilon\\text{-closure}$ operations:</p>
  <ul>
    <li><strong>State A:</strong> $\\varepsilon\\text{-closure}(0) = \\{0, 1, 2, 4, 7\\}$</li>
    <li>$\\text{move}(A, a) = \\{3, 8\\} \\implies \\varepsilon\\text{-closure}(\\{3, 8\\}) = \\{1, 2, 3, 4, 6, 7, 8, 9, 11\\} = \\mathbf{B}$</li>
    <li>$\\text{move}(A, b) = \\{5\\} \\implies \\varepsilon\\text{-closure}(\\{5\\}) = \\{1, 2, 4, 5, 6, 7\\} = \\mathbf{C}$</li>
    <li>$\\text{move}(B, a) = \\{3, 8, 10\\} \\implies \\varepsilon\\text{-closure}(\\{3, 8, 10\\}) = \\{1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 13\\} = \\mathbf{D}$ (Accepting, contains 13)</li>
    <li>$\\text{move}(B, b) = \\{5, 12\\} \\implies \\varepsilon\\text{-closure}(\\{5, 12\\}) = \\{1, 2, 4, 5, 6, 7, 12, 13\\} = \\mathbf{E}$ (Accepting, contains 13)</li>
    <li>$\\text{move}(C, a) = \\{3, 8\\} = B$</li>
    <li>$\\text{move}(C, b) = \\{5\\} = C$</li>
    <li>$\\text{move}(D, a) = \\{3, 8, 10\\} = D$</li>
    <li>$\\text{move}(D, b) = \\{5, 12\\} = E$</li>
    <li>$\\text{move}(E, a) = \\{3, 8\\} = B$</li>
    <li>$\\text{move}(E, b) = \\{5\\} = C$</li>
  </ul>

  <h4>4. Resulting DFA Transition Table</h4>
  <table class="tu-table">
    <thead>
      <tr>
        <th>DFA State</th>
        <th>Input 'a'</th>
        <th>Input 'b'</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>A (Start)</strong></td>
        <td>B</td>
        <td>C</td>
        <td>Initial State</td>
      </tr>
      <tr>
        <td><strong>B</strong></td>
        <td>D</td>
        <td>E</td>
        <td>Intermediate</td>
      </tr>
      <tr>
        <td><strong>C</strong></td>
        <td>B</td>
        <td>C</td>
        <td>Intermediate</td>
      </tr>
      <tr>
        <td><strong>D*</strong></td>
        <td>D</td>
        <td>E</td>
        <td><strong>Accepting State (ends in 'aa')</strong></td>
      </tr>
      <tr>
        <td><strong>E*</strong></td>
        <td>B</td>
        <td>C</td>
        <td><strong>Accepting State (ends in 'ab')</strong></td>
      </tr>
    </tbody>
  </table>
  <p><strong>Verification:</strong> The regular expression matches all strings ending in <code>aa</code> or <code>ab</code>. States D and E precisely recognize strings ending in <code>aa</code> and <code>ab</code>.</p>
</div>
    `.trim(),
    answerText: `Thompson's Construction (NFA) and Subset Construction (DFA) for (a|b)*a(a|b)

1. Language: All strings over {a, b} that have 'a' as the second-to-last symbol (i.e. ending in 'aa' or 'ab').

2. Subset Construction Steps:
- State A = ε-closure(0) = {0, 1, 2, 4, 7}
  - on 'a' -> State B = {1, 2, 3, 4, 6, 7, 8, 9, 11}
  - on 'b' -> State C = {1, 2, 4, 5, 6, 7}

- State B:
  - on 'a' -> State D = {1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 13} (Accepting)
  - on 'b' -> State E = {1, 2, 4, 5, 6, 7, 12, 13} (Accepting)

- State C:
  - on 'a' -> State B
  - on 'b' -> State C

- State D (Accepting):
  - on 'a' -> State D
  - on 'b' -> State E

- State E (Accepting):
  - on 'a' -> State B
  - on 'b' -> State C

3. DFA Transition Summary:
State A (Start): a -> B, b -> C
State B:         a -> D, b -> E
State C:         a -> B, b -> C
State D* (Acc):  a -> D, b -> E
State E* (Acc):  a -> B, b -> C`
  },

  // [30] ID:71998 (cdc-Model-Set-I Q4, 5 Marks)
  "71998": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. What is Recursive Descent Parsing?</h4>
  <p><strong>Recursive Descent Parsing</strong> is a top-down parsing technique where a set of mutually recursive procedures is used to process the input string. Each non-terminal in the context-free grammar corresponds to an individual procedure in the parser.</p>

  <h4>2. Given Grammar</h4>
  <div class="code-box">
    <pre><code>S -&gt; aS | bA
A -&gt; d | cA</code></pre>
  </div>

  <h4>3. C / Pseudocode Implementation of Recursive Descent Parser</h4>
  <div class="code-box">
    <pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

char *cursor;       // Lookahead pointer into input string
char lookahead;     // Current lookahead symbol

void S();
void A();
void error();

void advance() {
    cursor++;
    lookahead = *cursor;
}

void match(char expected) {
    if (lookahead == expected) {
        advance();
    } else {
        error();
    }
}

void error() {
    printf("Syntax Error at symbol: '%c'\\n", lookahead);
    exit(1);
}

// Procedure for Non-Terminal S: S -&gt; aS | bA
void S() {
    if (lookahead == 'a') {
        match('a');
        S();
    } else if (lookahead == 'b') {
        match('b');
        A();
    } else {
        error();
    }
}

// Procedure for Non-Terminal A: A -&gt; d | cA
void A() {
    if (lookahead == 'd') {
        match('d');
    } else if (lookahead == 'c') {
        match('c');
        A();
    } else {
        error();
    }
}

int main() {
    char input[] = "aaabcd$";  // Test string
    cursor = input;
    lookahead = *cursor;

    S(); // Invoke start symbol procedure

    if (lookahead == '$') {
        printf("Success: String is valid and accepted by grammar!\\n");
    } else {
        error();
    }
    return 0;
}</code></pre>
  </div>
</div>
    `.trim(),
    answerText: `Recursive Descent Parser Implementation

Grammar:
S -> aS | bA
A -> d | cA

Parser Code (C/Pseudocode):
char *cursor;
char lookahead;

void match(char t) {
    if (lookahead == t) { cursor++; lookahead = *cursor; }
    else { error("Syntax error"); }
}

void S() {
    if (lookahead == 'a') {
        match('a');
        S();
    } else if (lookahead == 'b') {
        match('b');
        A();
    } else {
        error("Expected 'a' or 'b'");
    }
}

void A() {
    if (lookahead == 'd') {
        match('d');
    } else if (lookahead == 'c') {
        match('c');
        A();
    } else {
        error("Expected 'c' or 'd'");
    }
}

int main() {
    cursor = "aabcad$";
    lookahead = *cursor;
    S();
    if (lookahead == '$') printf("Accepted\\n");
}`
  },

  // [31] ID:72000 (cdc-Model-Set-I Q5, 5 Marks)
  "72000": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Problem Statement</h4>
  <p>Minimize a 6-state DFA with states <code>{A, B, C, D, E, F}</code> using the State Minimization / Table-Filling Algorithm (Hopcroft's equivalence partitioning).</p>
  <p>Standard DFA definition:</p>
  <ul>
    <li>States: <code>{A, B, C, D, E, F}</code></li>
    <li>Alphabet: <code>{0, 1}</code></li>
    <li>Start State: <code>A</code></li>
    <li>Accepting State: <code>C</code></li>
    <li>Transitions:
      <ul>
        <li>$A \\xrightarrow{0} B, A \\xrightarrow{1} C$</li>
        <li>$B \\xrightarrow{0} A, B \\xrightarrow{1} D$</li>
        <li>$C \\xrightarrow{0} E, C \\xrightarrow{1} F$</li>
        <li>$D \\xrightarrow{0} E, D \\xrightarrow{1} F$</li>
        <li>$E \\xrightarrow{0} E, E \\xrightarrow{1} F$</li>
        <li>$F \\xrightarrow{0} F, F \\xrightarrow{1} F$</li>
      </ul>
    </li>
  </ul>

  <h4>2. Step-by-Step State Equivalence Partitioning</h4>

  <h5>Partition $P_0$ (Group by Accepting vs Non-Accepting):</h5>
  <ul>
    <li>Group 1 (Non-Accepting): <code>{A, B, D, E, F}</code></li>
    <li>Group 2 (Accepting): <code>{C}</code></li>
  </ul>

  <h5>Partition $P_1$:</h5>
  <p>Check transitions on inputs 0 and 1 for <code>{A, B, D, E, F}</code>:</p>
  <ul>
    <li>$A \\xrightarrow{1} C$ (Group 2)</li>
    <li>$B \\xrightarrow{1} D$ (Group 1) $\\implies A$ and $B$ cannot be in the same group!</li>
    <li>Notice $D, E$:
      <ul>
        <li>$D \\xrightarrow{0} E$ (Group 1), $D \\xrightarrow{1} F$ (Group 1)</li>
        <li>$E \\xrightarrow{0} E$ (Group 1), $E \\xrightarrow{1} F$ (Group 1)</li>
        <li>Transitions for $D$ and $E$ are identical!</li>
      </ul>
    </li>
  </ul>
  <p>Splitting non-accepting states:</p>
  <p>$$P_1 = \\{A\\}, \\{B\\}, \\{C\\}, \\{D, E\\}, \\{F\\}$$</p>

  <h5>Partition $P_2$:</h5>
  <p>Check $D$ and $E$ on inputs 0 and 1:</p>
  <ul>
    <li>On 0: $D \\to E, E \\to E$ (Both land in $\\{D, E\\}$)</li>
    <li>On 1: $D \\to F, E \\to F$ (Both land in $\\{F\\}$)</li>
  </ul>
  <p>Since no further splits occur, $P_2 = P_1$.</p>

  <h4>3. Equivalent States & Minimized DFA</h4>
  <p>States <strong>D and E are equivalent</strong> and merge into a single compound state <code>[DE]</code>.</p>

  <h5>Minimized DFA Transition Table (5 States):</h5>
  <table class="tu-table">
    <thead>
      <tr>
        <th>State</th>
        <th>Input 0</th>
        <th>Input 1</th>
        <th>Type</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>A</strong></td>
        <td>B</td>
        <td>C</td>
        <td>Start State</td>
      </tr>
      <tr>
        <td><strong>B</strong></td>
        <td>A</td>
        <td>[DE]</td>
        <td>Non-accepting</td>
      </tr>
      <tr>
        <td><strong>C</strong></td>
        <td>[DE]</td>
        <td>F</td>
        <td><strong>Accepting State</strong></td>
      </tr>
      <tr>
        <td><strong>[DE]</strong></td>
        <td>[DE]</td>
        <td>F</td>
        <td>Non-accepting (Merged)</td>
      </tr>
      <tr>
        <td><strong>F</strong></td>
        <td>F</td>
        <td>F</td>
        <td>Trap / Dead State</td>
      </tr>
    </tbody>
  </table>
</div>
    `.trim(),
    answerText: `DFA State Minimization Algorithm

Given 6-State DFA: {A, B, C, D, E, F}, Start = A, Accepting = C.

1. Partition P0 (Accepting vs Non-accepting):
Group 1: {A, B, D, E, F}
Group 2: {C}

2. Partition P1:
Examine transitions on inputs 0 and 1:
- A on 1 -> C (Group 2)
- B on 1 -> D (Group 1)
- D on 0 -> E, on 1 -> F
- E on 0 -> E, on 1 -> F (Identical to D)
- F on 0 -> F, on 1 -> F

Partition P1: {A}, {B}, {C}, {D, E}, {F}

3. Partition P2:
Test {D, E}:
- On 0: D -> E, E -> E (Both in {D, E})
- On 1: D -> F, E -> F (Both in {F})
No further splits. States D and E are equivalent!

4. Minimized 5-State DFA:
- A (Start): 0 -> B, 1 -> C
- B: 0 -> A, 1 -> [DE]
- C (Accept): 0 -> [DE], 1 -> F
- [DE]: 0 -> [DE], 1 -> F
- F: 0 -> F, 1 -> F`
  },

  // [32] ID:72003 (cdc-Model-Set-I Q6, 5 Marks)
  "72003": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Given Grammar</h4>
  <div class="code-box">
    <pre><code>S -&gt; ACB | CbB | Ba
A -&gt; da | BC
B -&gt; g | ε
C -&gt; h | ε</code></pre>
  </div>

  <h4>2. Computation of Nullable Non-Terminals</h4>
  <ul>
    <li>$B \\to \\varepsilon \\implies B$ is nullable.</li>
    <li>$C \\to \\varepsilon \\implies C$ is nullable.</li>
    <li>$A \\to BC \\implies A$ is nullable (since both $B$ and $C$ are nullable).</li>
    <li>$S \\to ACB \\implies S$ is nullable (since $A, C, B$ are all nullable).</li>
  </ul>

  <h4>3. Computation of FIRST Sets</h4>
  <ul>
    <li>$\\text{FIRST}(B) = \\{g, \\varepsilon\\}$</li>
    <li>$\\text{FIRST}(C) = \\{h, \\varepsilon\\}$</li>
    <li>$\\text{FIRST}(A) = \\{d\\} \\cup (\\text{FIRST}(B) \\setminus \\{\\varepsilon\\}) \\cup (\\text{FIRST}(C) \\setminus \\{\\varepsilon\\}) \\cup \\{\\varepsilon\\} = \\mathbf{\\{d, g, h, \\varepsilon\\}}$</li>
    <li>$\\text{FIRST}(S)$:
      <ul>
        <li>From $S \\to ACB$: $\\text{FIRST}(A) \\cup \\text{FIRST}(C) \\cup \\text{FIRST}(B) = \\{d, g, h, \\varepsilon\\}$</li>
        <li>From $S \\to CbB$: $\\{h, b\\}$</li>
        <li>From $S \\to Ba$: $\\{g, a\\}$</li>
      </ul>
      $$\\mathbf{\\text{FIRST}(S) = \\{a, b, d, g, h, \\varepsilon\\}}$$
    </li>
  </ul>

  <h4>4. Computation of FOLLOW Sets</h4>
  <ul>
    <li>$\\text{FOLLOW}(S) = \\mathbf{\\{\\$\\}}$ (Start symbol)</li>
    <li>$\\text{FOLLOW}(A)$: In $S \\to ACB$, $\\text{FOLLOW}(A) = (\\text{FIRST}(CB) \\setminus \\{\\varepsilon\\}) \\cup \\text{FOLLOW}(S) = \\mathbf{\\{g, h, \\$\\}}$</li>
    <li>$\\text{FOLLOW}(C)$:
      <ul>
        <li>In $S \\to ACB$: $(\\text{FIRST}(B) \\setminus \\{\\varepsilon\\}) \\cup \\text{FOLLOW}(S) = \\{g, \\$\\}$</li>
        <li>In $S \\to CbB$: $\\{b\\}$</li>
        <li>In $A \\to BC$: $\\text{FOLLOW}(A) = \\{g, h, \\$\\}$</li>
      </ul>
      $$\\mathbf{\\text{FOLLOW}(C) = \\{b, g, h, \\$\\}}$$
    </li>
    <li>$\\text{FOLLOW}(B)$:
      <ul>
        <li>In $S \\to ACB$: $\\text{FOLLOW}(S) = \\{\\$\\}$</li>
        <li>In $S \\to CbB$: $\\text{FOLLOW}(S) = \\{\\$\\}$</li>
        <li>In $S \\to Ba$: $\\{a\\}$</li>
        <li>In $A \\to BC$: $(\\text{FIRST}(C) \\setminus \\{\\varepsilon\\}) \\cup \\text{FOLLOW}(A) = \\{h\\} \\cup \\{g, h, \\$\\} = \\{g, h, \\$\\}$</li>
      </ul>
      $$\\mathbf{\\text{FOLLOW}(B) = \\{a, g, h, \\$\\}}$$
    </li>
  </ul>

  <h4>5. Is the Grammar LL(1)?</h4>
  <p><strong>NO, this grammar is NOT LL(1).</strong></p>
  <p><strong>Justification:</strong> For non-terminal $S$, consider the productions:</p>
  <ul>
    <li>$S \\to ACB$ has $\\text{FIRST}(ACB) = \\{d, g, h, \\varepsilon\\}$</li>
    <li>$S \\to Ba$ has $\\text{FIRST}(Ba) = \\{g, a\\}$</li>
  </ul>
  <p>Both productions share the terminal <code>g</code>: $\\text{FIRST}(ACB) \\cap \\text{FIRST}(Ba) = \\{g\\} \\neq \\emptyset$.</p>
  <p>In the LL(1) parsing table, cell $M[S, g]$ contains multiple entries (both $S \\to ACB$ and $S \\to Ba$). Hence, the grammar is <strong>ambiguous for top-down LL(1) parsing</strong>.</p>
</div>
    `.trim(),
    answerText: `FIRST and FOLLOW Computation and LL(1) Grammar Test

Grammar:
S -> ACB | CbB | Ba
A -> da | BC
B -> g | ε
C -> h | ε

1. Nullable non-terminals: B, C, A, S are all nullable.

2. FIRST Sets:
- FIRST(B) = { g, ε }
- FIRST(C) = { h, ε }
- FIRST(A) = { d, g, h, ε }
- FIRST(S) = { a, b, d, g, h, ε }

3. FOLLOW Sets:
- FOLLOW(S) = { $ }
- FOLLOW(A) = { g, h, $ }
- FOLLOW(C) = { b, g, h, $ }
- FOLLOW(B) = { a, g, h, $ }

4. LL(1) Test:
Is this grammar LL(1)? NO.
Reason:
For non-terminal S:
FIRST(ACB) contains 'g'
FIRST(Ba) contains 'g'
Intersection is {g} != empty.
The parsing table entry M[S, g] will contain two conflicting productions (S -> ACB and S -> Ba). Therefore, the grammar is NOT LL(1).`
  },

  // [33] ID:72006 (cdc-Model-Set-I Q7, 5 Marks)
  "72006": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. What is a Handle in LR Parsing?</h4>
  <p>In shift-reduce (bottom-up) LR parsing, a <strong>Handle</strong> is a substring $\\beta$ of a right-sentential form $\\alpha \\beta w$ that matches the right-hand side of a production rule $A \\to \\beta$, such that reducing $\\beta$ to $A$ represents the reverse of one step in a <strong>rightmost derivation</strong>.</p>
  <p><strong>Handle Pruning:</strong> The process of repeatedly finding the handle in a right-sentential form and replacing it with the corresponding non-terminal until the start symbol is reached.</p>

  <h4>2. Given Grammar</h4>
  <div class="code-box">
    <pre><code>E -&gt; E + T | T
T -&gt; T * F | F
F -&gt; (E) | id</code></pre>
  </div>

  <h4>3. Handle Pruning Trace for String: <code>id + id * id</code></h4>
  <table class="tu-table">
    <thead>
      <tr>
        <th>Step</th>
        <th>Right-Sentential Form</th>
        <th>Handle</th>
        <th>Reducing Production</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>1</td>
        <td><code>id + id * id</code></td>
        <td><code>id</code> (first)</td>
        <td>$F \\to id$</td>
      </tr>
      <tr>
        <td>2</td>
        <td><code>F + id * id</code></td>
        <td><code>F</code></td>
        <td>$T \\to F$</td>
      </tr>
      <tr>
        <td>3</td>
        <td><code>T + id * id</code></td>
        <td><code>T</code></td>
        <td>$E \\to T$</td>
      </tr>
      <tr>
        <td>4</td>
        <td><code>E + id * id</code></td>
        <td><code>id</code> (second)</td>
        <td>$F \\to id$</td>
      </tr>
      <tr>
        <td>5</td>
        <td><code>E + F * id</code></td>
        <td><code>F</code></td>
        <td>$T \\to F$</td>
      </tr>
      <tr>
        <td>6</td>
        <td><code>E + T * id</code></td>
        <td><code>id</code> (third)</td>
        <td>$F \\to id$</td>
      </tr>
      <tr>
        <td>7</td>
        <td><code>E + T * F</code></td>
        <td><code>T * F</code></td>
        <td>$T \\to T * F$</td>
      </tr>
      <tr>
        <td>8</td>
        <td><code>E + T</code></td>
        <td><code>E + T</code></td>
        <td>$E \\to E + T$</td>
      </tr>
      <tr>
        <td>9</td>
        <td><code>E</code></td>
        <td>-</td>
        <td><strong>Start Symbol Reached (Success)</strong></td>
      </tr>
    </tbody>
  </table>
</div>
    `.trim(),
    answerText: `Handles and Handle Pruning in LR Parsing

1. Handle Definition:
A handle is a substring of a right-sentential form that matches the right-hand side of a production rule, whose reduction represents the reverse of a rightmost derivation step.
Handle Pruning is the bottom-up parsing technique of locating and replacing the handle by its LHS non-terminal.

2. Handle Reduction Steps for "id + id * id":
Right-sentential Form       | Handle   | Reducing Rule
1. id + id * id            | id       | F -> id
2. F + id * id             | F        | T -> F
3. T + id * id             | T        | E -> T
4. E + id * id             | id       | F -> id
5. E + F * id              | F        | T -> F
6. E + T * id              | id       | F -> id
7. E + T * F               | T * F    | T -> T * F
8. E + T                   | E + T    | E -> E + T
9. E                       | -        | Accepted!`
  },

  // [34] ID:72009 (cdc-Model-Set-I Q8, 5 Marks)
  "72009": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. What is Intermediate Code?</h4>
  <p><strong>Intermediate Code</strong> is a machine-independent, intermediate representation of source code generated between frontend analysis and backend code generation. It separates compiler frontends from backends, enabling portable retargeting and optimizations.</p>

  <h4>2. Three-Address Code (3AC)</h4>
  <p>Statement to translate: <code>a = b * (-c) + d / e</code></p>
  <div class="code-box">
    <pre><code>t1 = - c
t2 = b * t1
t3 = d / e
t4 = t2 + t3
a  = t4</code></pre>
  </div>

  <h4>3. Intermediate Code Representations</h4>

  <h5>a) Quadruples: <code>(op, arg1, arg2, result)</code></h5>
  <table class="tu-table">
    <thead>
      <tr>
        <th>Index</th>
        <th>Operator (op)</th>
        <th>Argument 1</th>
        <th>Argument 2</th>
        <th>Result</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>(0)</td>
        <td><code>uminus</code></td>
        <td>c</td>
        <td>-</td>
        <td>t1</td>
      </tr>
      <tr>
        <td>(1)</td>
        <td><code>*</code></td>
        <td>b</td>
        <td>t1</td>
        <td>t2</td>
      </tr>
      <tr>
        <td>(2)</td>
        <td><code>/</code></td>
        <td>d</td>
        <td>e</td>
        <td>t3</td>
      </tr>
      <tr>
        <td>(3)</td>
        <td><code>+</code></td>
        <td>t2</td>
        <td>t3</td>
        <td>t4</td>
      </tr>
      <tr>
        <td>(4)</td>
        <td><code>=</code></td>
        <td>t4</td>
        <td>-</td>
        <td>a</td>
      </tr>
    </tbody>
  </table>

  <h5>b) Triples: <code>(op, arg1, arg2)</code> (Results referenced by instruction index)</h5>
  <table class="tu-table">
    <thead>
      <tr>
        <th>Index</th>
        <th>Operator (op)</th>
        <th>Argument 1</th>
        <th>Argument 2</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>(0)</td>
        <td><code>uminus</code></td>
        <td>c</td>
        <td>-</td>
      </tr>
      <tr>
        <td>(1)</td>
        <td><code>*</code></td>
        <td>b</td>
        <td>(0)</td>
      </tr>
      <tr>
        <td>(2)</td>
        <td><code>/</code></td>
        <td>d</td>
        <td>e</td>
      </tr>
      <tr>
        <td>(3)</td>
        <td><code>+</code></td>
        <td>(1)</td>
        <td>(2)</td>
      </tr>
      <tr>
        <td>(4)</td>
        <td><code>=</code></td>
        <td>a</td>
        <td>(3)</td>
      </tr>
    </tbody>
  </table>

  <h5>c) Indirect Triples</h5>
  <p>Uses an auxiliary array of pointers pointing to the triples table. Allows reordering instructions during optimization without updating internal index references:</p>
  <div class="code-box">
    <pre><code>Pointers Array:
  [0] -&gt; (0)
  [1] -&gt; (1)
  [2] -&gt; (2)
  [3] -&gt; (3)
  [4] -&gt; (4)</code></pre>
  </div>
</div>
    `.trim(),
    answerText: `Intermediate Code: 3AC, Quadruples, Triples, and Indirect Triples

Statement: a = b * (-c) + d / e

1. Three-Address Code (3AC):
t1 = - c
t2 = b * t1
t3 = d / e
t4 = t2 + t3
a  = t4

2. Quadruples: (op, arg1, arg2, result)
(0) uminus, c,   -,  t1
(1) *,      b,   t1, t2
(2) /,      d,   e,  t3
(3) +,      t2,  t3, t4
(4) =,      t4,  -,  a

3. Triples: (op, arg1, arg2)
(0) uminus, c,   -
(1) *,      b,   (0)
(2) /,      d,   e
(3) +,      (1), (2)
(4) =,      a,   (3)

4. Indirect Triples:
An array of statement pointers ([0]->(0), [1]->(1), ...) pointing to the triples table so optimizing passes can reorder statements easily.`
  },

  // [35] ID:72012 (cdc-Model-Set-I Q9, 5 Marks)
  "72012": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Syntax-Directed Definitions for Boolean Expressions with Backpatching</h4>
  <p>SDDs associate synthesized attributes <code>truelist</code> and <code>falselist</code> with boolean expressions to manage branch target addresses in a single pass:</p>
  <ul>
    <li><code>B -&gt; B1 || M B2</code>:<br />
      <code>backpatch(B1.falselist, M.quad);</code><br />
      <code>B.truelist = merge(B1.truelist, B2.truelist);</code><br />
      <code>B.falselist = B2.falselist;</code>
    </li>
    <li><code>B -&gt; B1 &amp;&amp; M B2</code>:<br />
      <code>backpatch(B1.truelist, M.quad);</code><br />
      <code>B.truelist = B2.truelist;</code><br />
      <code>B.falselist = merge(B1.falselist, B2.falselist);</code>
    </li>
    <li><code>B -&gt; id1 relop id2</code>:<br />
      <code>B.truelist = makelist(nextquad);</code><br />
      <code>B.falselist = makelist(nextquad + 1);</code><br />
      <code>emit('if' id1.name relop id2.name 'goto _');</code><br />
      <code>emit('goto _');</code>
    </li>
  </ul>

  <h4>2. Statement to Translate</h4>
  <div class="code-box">
    <pre><code>if (a &lt; b &amp;&amp; c &gt; d || e == f)
    x = 1;
else
    x = 0;</code></pre>
  </div>

  <h4>3. Generated Three-Address Code with Backpatching</h4>
  <div class="code-box">
    <pre><code>100: if a &lt; b goto 102    ; B1: if true goto test of (c &gt; d)
101: goto 104             ; B1 false: fall to test of (e == f)
102: if c &gt; d goto 106    ; B2 true: jump to 'then' body (x = 1)
103: goto 104             ; B2 false: fall to test of (e == f)
104: if e == f goto 106   ; B3 true: jump to 'then' body (x = 1)
105: goto 108             ; B3 false: jump to 'else' body (x = 0)
106: x = 1                ; 'then' block
107: goto 109             ; skip 'else'
108: x = 0                ; 'else' block
109: (Next Statement)</code></pre>
  </div>
</div>
    `.trim(),
    answerText: `Syntax-Directed Definition for Boolean Expressions with Backpatching

Statement:
if (a < b && c > d || e == f)
    x = 1;
else
    x = 0;

Generated 3AC:
100: if a < b goto 102
101: goto 104
102: if c > d goto 106
103: goto 104
104: if e == f goto 106
105: goto 108
106: x = 1
107: goto 109
108: x = 0
109: [Next Statement]`
  },

  // [36] ID:72015 (cdc-Model-Set-I Q10, 5 Marks)
  "72015": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Optimization Techniques Explained</h4>
  <ul>
    <li><strong>Copy Propagation:</strong> Replaces occurrences of variable <code>y</code> with <code>x</code> after an assignment <code>y = x</code>.</li>
    <li><strong>Constant Folding:</strong> Evaluates operations with constant operands at compile time ($3 + 5 \\to 8$).</li>
    <li><strong>Strength Reduction:</strong> Replaces expensive operations (multiplication) with cheaper equivalents (addition, bitwise shifts).</li>
    <li><strong>Dead Code Elimination:</strong> Removes statements computing values that are never read subsequently.</li>
  </ul>

  <h4>2. Application to Given Code</h4>
  <p>Initial Code:</p>
  <div class="code-box">
    <pre><code>x = 3;
y = x;
z = x + 5;
a = y * 2;
b = 8;
c = b / 2;
d = a + 0;</code></pre>
  </div>

  <h5>Step 1: Copy Propagation (Propagate <code>x = 3</code> and <code>y = 3</code>)</h5>
  <div class="code-box">
    <pre><code>x = 3;
y = 3;
z = 3 + 5;
a = 3 * 2;
b = 8;
c = 8 / 2;
d = a + 0;</code></pre>
  </div>

  <h5>Step 2: Constant Folding &amp; Algebraic Simplification</h5>
  <ul>
    <li><code>z = 3 + 5</code> folds to <code>z = 8</code></li>
    <li><code>a = 3 * 2</code> folds to <code>a = 6</code></li>
    <li><code>c = 8 / 2</code> folds to <code>c = 4</code></li>
    <li><code>d = a + 0</code> algebraically simplifies to <code>d = a</code>, which folds to <code>d = 6</code></li>
  </ul>

  <h5>Step 3: Dead Code Elimination</h5>
  <p>If intermediate variables <code>x, y, b</code> are not required downstream, they are pruned:</p>
  <div class="code-box">
    <pre><code>z = 8;
a = 6;
c = 4;
d = 6;</code></pre>
  </div>
</div>
    `.trim(),
    answerText: `Code Optimization Techniques Applied

Original Code:
x = 3;
y = x;
z = x + 5;
a = y * 2;
b = 8;
c = b / 2;
d = a + 0;

Step-by-Step Optimization:
1. Copy Propagation:
   y = 3; z = 3 + 5; a = 3 * 2; c = 8 / 2; d = a + 0;

2. Constant Folding:
   z = 8; a = 6; c = 4;

3. Algebraic Simplification:
   d = a + 0 -> d = a -> d = 6;

4. Dead Code Elimination:
   x, y, b are unused temporaries and eliminated.

Final Optimized Code:
z = 8;
a = 6;
c = 4;
d = 6;`
  },

  // [37] ID:72021 (cdc-Model-Set-I Q11, 5 Marks)
  "72021": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Register Allocation via Graph Coloring (Chaitin's Algorithm)</h4>
  <p>Register allocation maps an arbitrary number of variables to $K$ physical machine registers. In an <strong>Interference Graph</strong>:</p>
  <ul>
    <li>Nodes represent variables.</li>
    <li>Edges represent overlapping live ranges (variables that cannot share the same register).</li>
    <li>The goal is to color the graph using at most $K$ colors ($K$ registers) such that no two adjacent nodes share the same color.</li>
  </ul>

  <h4>2. Given Interference Graph ($K = 3$ Registers)</h4>
  <p>Variables: <code>a, b, c, d, e</code>.</p>
  <p>Overlapping edges:</p>
  <ul>
    <li><code>(a, b)</code></li>
    <li><code>(b, c)</code></li>
    <li><code>(c, d)</code></li>
    <li><code>(d, e)</code></li>
    <li><code>(b, e)</code></li>
  </ul>

  <h5>Node Degrees:</h5>
  <ul>
    <li>$\\text{deg}(a) = 1$ (neighbor: $b$)</li>
    <li>$\\text{deg}(b) = 3$ (neighbors: $a, c, e$)</li>
    <li>$\\text{deg}(c) = 2$ (neighbors: $b, d$)</li>
    <li>$\\text{deg}(d) = 2$ (neighbors: $c, e$)</li>
    <li>$\\text{deg}(e) = 2$ (neighbors: $b, d$)</li>
  </ul>

  <h4>3. Kempe's Heuristic (Simplify Phase)</h4>
  <p>Repeatedly remove a node with $\\text{degree} &lt; K$ (where $K = 3$) and push it onto the stack:</p>
  <ol>
    <li>$\\text{deg}(a) = 1 &lt; 3 \\implies$ Remove <code>a</code>. Stack: <code>[a]</code>.</li>
    <li>In remaining graph $\\{b, c, d, e\\}$, node $b$ now has degree $2 &lt; 3 \\implies$ Remove <code>b</code>. Stack: <code>[a, b]</code>.</li>
    <li>Remaining graph is a path $c - d - e$. Remove <code>c</code> (degree 1). Stack: <code>[a, b, c]</code>.</li>
    <li>Remove <code>d</code> (degree 1). Stack: <code>[a, b, c, d]</code>.</li>
    <li>Remove <code>e</code> (degree 0). Stack: <code>[a, b, c, d, e]</code>.</li>
  </ol>

  <h4>4. Color Assignment (Select Phase)</h4>
  <p>Available Registers: <code>{R1, R2, R3}</code></p>
  <ol>
    <li>Pop <code>e</code>: Assign <strong>R1</strong>.</li>
    <li>Pop <code>d</code>: Neighbor $e$ has R1 $\\implies$ Assign <strong>R2</strong>.</li>
    <li>Pop <code>c</code>: Neighbor $d$ has R2 $\\implies$ Assign <strong>R1</strong> (no conflict with $c$).</li>
    <li>Pop <code>b</code>: Neighbors $c(R1)$ and $e(R1)$ $\\implies$ Assign <strong>R2</strong> (or <strong>R3</strong>).</li>
    <li>Pop <code>a</code>: Neighbor $b(R2)$ $\\implies$ Assign <strong>R1</strong>.</li>
  </ol>

  <h4>5. Final Register Allocation</h4>
  <table class="tu-table">
    <thead>
      <tr>
        <th>Variable</th>
        <th>Assigned Register</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>a</strong></td>
        <td><code>R1</code></td>
      </tr>
      <tr>
        <td><strong>b</strong></td>
        <td><code>R2</code> (or <code>R3</code>)</td>
      </tr>
      <tr>
        <td><strong>c</strong></td>
        <td><code>R1</code></td>
      </tr>
      <tr>
        <td><strong>d</strong></td>
        <td><code>R2</code></td>
      </tr>
      <tr>
        <td><strong>e</strong></td>
        <td><code>R1</code></td>
      </tr>
    </tbody>
  </table>
  <p><strong>Result:</strong> Successfully 3-colored with zero register spills.</p>
</div>
    `.trim(),
    answerText: `Register Allocation via Graph Coloring (Chaitin's Algorithm)

Variables: a, b, c, d, e
Registers Available: K = 3 (R1, R2, R3)
Interference Edges: (a,b), (b,c), (c,d), (d,e), (b,e)

Degrees:
deg(a) = 1
deg(b) = 3
deg(c) = 2
deg(d) = 2
deg(e) = 2

Simplify Phase (Remove node with degree < 3):
1. Remove a (deg 1) -> Stack: [a]
2. Remove b (deg now 2) -> Stack: [a, b]
3. Remove c (deg 1) -> Stack: [a, b, c]
4. Remove d (deg 1) -> Stack: [a, b, c, d]
5. Remove e (deg 0) -> Stack: [a, b, c, d, e]

Select Phase (Pop and assign colors):
1. Pop e -> Assign R1
2. Pop d -> Neighbor e is R1 -> Assign R2
3. Pop c -> Neighbor d is R2 -> Assign R1
4. Pop b -> Neighbors c(R1), e(R1) -> Assign R2
5. Pop a -> Neighbor b is R2 -> Assign R1

Final Register Mapping:
a -> R1
b -> R2
c -> R1
d -> R2
e -> R1

All 5 variables successfully mapped to 3 registers without memory spills.`
  },

  // [38] ID:72026 (cdc-Model-Set-I Q12, 5 Marks)
  "72026": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>a) Error Recovery in Parsing</h4>
  <ul>
    <li><strong>Panic-Mode Recovery:</strong>
      <p>The parser discards incoming input tokens until a designated synchronizing token (such as a semicolon <code>;</code> or closing brace <code>}</code>) is found. It then clears stack states and resumes parsing from that point. Simple, avoids infinite loops, but skips statements.</p>
    </li>
    <li><strong>Phrase-Level Recovery:</strong>
      <p>The parser performs local correction on the remaining input (e.g., inserting a missing semicolon, replacing a comma with a semicolon, or deleting an extraneous token). Allows parsing to continue smoothly without skipping entire statements.</p>
    </li>
  </ul>

  <hr style="margin: 20px 0; border: none; border-top: 1px dashed #cbd5e1;" />

  <h4>b) Parameter Passing Mechanisms</h4>
  <ul>
    <li><strong>Call by Value:</strong> The actual argument expression is evaluated and a copy of its r-value is passed to the formal parameter. Modifications inside the function do not affect the caller's variable (used in C, Java primitives).</li>
    <li><strong>Call by Reference:</strong> The caller passes the memory address (l-value) of the argument. Any changes made inside the function directly modify the caller's original variable (used in C++ <code>&amp;</code>, C# <code>ref</code>/<code>out</code>).</li>
    <li><strong>Call by Name (Algol 60):</strong> The argument expression is not evaluated before invocation; rather, the expression text itself is substituted into the function body and evaluated each time the parameter is referenced (implemented via <em>thunks</em>).</li>
  </ul>
</div>
    `.trim(),
    answerText: `Short Notes: Parsing Error Recovery and Parameter Passing

a) Parsing Error Recovery:
- Panic Mode: Discards input tokens until a synchronizing token (;, }) is encountered. Prevents cascading errors and infinite loops.
- Phrase-Level Recovery: Performs local repair (inserting missing semicolon or deleting an unexpected character) so parsing continues without losing whole blocks.

b) Parameter Passing Mechanisms:
- Call by Value: Passes a copy of the actual value. Changes inside the function do not affect the caller.
- Call by Reference: Passes the memory address. Modifying the formal parameter modifies the caller's variable directly.
- Call by Name: Lazy evaluation where the literal argument expression is passed and re-evaluated each time it is used (implemented via thunks).`
  },

  // [39] ID:32858 (cdc-2080 Q10, 5 Marks)
  "32858": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Problem Statement</h4>
  <p>Test whether the string <code>int * (int + int)</code> is accepted or rejected using the provided SLR parsing table and grammar:</p>
  <div class="code-box">
    <pre><code>Grammar Productions:
(1) E -&gt; T + E
(2) E -&gt; T
(3) T -&gt; int * T
(4) T -&gt; int
(5) T -&gt; (E)</code></pre>
  </div>

  <h4>2. Step-by-Step SLR Parsing Stack Trace</h4>
  <table class="tu-table">
    <thead>
      <tr>
        <th>Step</th>
        <th>State Stack</th>
        <th>Symbol Stack</th>
        <th>Input Buffer</th>
        <th>Action Taken</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>1</td>
        <td><code>1</code></td>
        <td><code>$</code></td>
        <td><code>int * (int + int) $</code></td>
        <td>Shift 5 (S5)</td>
      </tr>
      <tr>
        <td>2</td>
        <td><code>1 5</code></td>
        <td><code>$ int</code></td>
        <td><code>* (int + int) $</code></td>
        <td>Shift 8 (S8)</td>
      </tr>
      <tr>
        <td>3</td>
        <td><code>1 5 8</code></td>
        <td><code>$ int *</code></td>
        <td><code>(int + int) $</code></td>
        <td>Shift 4 (S4)</td>
      </tr>
      <tr>
        <td>4</td>
        <td><code>1 5 8 4</code></td>
        <td><code>$ int * (</code></td>
        <td><code>int + int) $</code></td>
        <td>Shift 5 (S5)</td>
      </tr>
      <tr>
        <td>5</td>
        <td><code>1 5 8 4 5</code></td>
        <td><code>$ int * ( int</code></td>
        <td><code>+ int) $</code></td>
        <td>Reduce 4 ($T \\to int$), Goto(4, T) = 3</td>
      </tr>
      <tr>
        <td>6</td>
        <td><code>1 5 8 4 3</code></td>
        <td><code>$ int * ( T</code></td>
        <td><code>+ int) $</code></td>
        <td>Shift 6 (S6)</td>
      </tr>
      <tr>
        <td>7</td>
        <td><code>1 5 8 4 3 6</code></td>
        <td><code>$ int * ( T +</code></td>
        <td><code>int) $</code></td>
        <td>Shift 5 (S5)</td>
      </tr>
      <tr>
        <td>8</td>
        <td><code>1 5 8 4 3 6 5</code></td>
        <td><code>$ int * ( T + int</code></td>
        <td><code>) $</code></td>
        <td>Reduce 4 ($T \\to int$), Goto(6, T) = 3</td>
      </tr>
      <tr>
        <td>9</td>
        <td><code>1 5 8 4 3 6 3</code></td>
        <td><code>$ int * ( T + T</code></td>
        <td><code>) $</code></td>
        <td>Reduce 2 ($E \\to T$), Goto(6, E) = 9</td>
      </tr>
      <tr>
        <td>10</td>
        <td><code>1 5 8 4 3 6 9</code></td>
        <td><code>$ int * ( T + E</code></td>
        <td><code>) $</code></td>
        <td>Reduce 1 ($E \\to T + E$), Goto(4, E) = 7</td>
      </tr>
      <tr>
        <td>11</td>
        <td><code>1 5 8 4 7</code></td>
        <td><code>$ int * ( E</code></td>
        <td><code>) $</code></td>
        <td>Shift 10 (S10)</td>
      </tr>
      <tr>
        <td>12</td>
        <td><code>1 5 8 4 7 10</code></td>
        <td><code>$ int * ( E )</code></td>
        <td><code>$</code></td>
        <td>Reduce 5 ($T \\to (E)$), Goto(8, T) = 11</td>
      </tr>
      <tr>
        <td>13</td>
        <td><code>1 5 8 11</code></td>
        <td><code>$ int * T</code></td>
        <td><code>$</code></td>
        <td>Reduce 3 ($T \\to int * T$), Goto(1, T) = 3</td>
      </tr>
      <tr>
        <td>14</td>
        <td><code>1 3</code></td>
        <td><code>$ T</code></td>
        <td><code>$</code></td>
        <td>Reduce 2 ($E \\to T$), Goto(1, E) = 2</td>
      </tr>
      <tr>
        <td>15</td>
        <td><code>1 2</code></td>
        <td><code>$ E</code></td>
        <td><code>$</code></td>
        <td><strong>ACCEPT (ACC in Table)</strong></td>
      </tr>
    </tbody>
  </table>
  <p><strong>Conclusion:</strong> The string <code>int * (int + int)</code> is <strong>ACCEPTED</strong> by the SLR parser.</p>
</div>
    `.trim(),
    answerText: `SLR Parse Trace for: int * (int + int)

Grammar:
(1) E -> T + E
(2) E -> T
(3) T -> int * T
(4) T -> int
(5) T -> (E)

Stack Trace:
1. Stack: [1]                Input: int * (int + int) $   -> Shift 5
2. Stack: [1, 5]             Input: * (int + int) $       -> Shift 8
3. Stack: [1, 5, 8]          Input: (int + int) $         -> Shift 4
4. Stack: [1, 5, 8, 4]       Input: int + int) $          -> Shift 5
5. Stack: [1, 5, 8, 4, 5]    Input: + int) $              -> Reduce 4 (T -> int), Goto(4,T)=3
6. Stack: [1, 5, 8, 4, 3]    Input: + int) $              -> Shift 6
7. Stack: [1, 5, 8, 4, 3, 6] Input: int) $                -> Shift 5
8. Stack: [1, 5, 8, 4, 3, 6, 5] Input: ) $                -> Reduce 4 (T -> int), Goto(6,T)=3
9. Stack: [1, 5, 8, 4, 3, 6, 3] Input: ) $                -> Reduce 2 (E -> T), Goto(6,E)=9
10. Stack: [1, 5, 8, 4, 3, 6, 9] Input: ) $               -> Reduce 1 (E -> T+E), Goto(4,E)=7
11. Stack: [1, 5, 8, 4, 7]   Input: ) $                   -> Shift 10
12. Stack: [1, 5, 8, 4, 7, 10] Input: $                   -> Reduce 5 (T -> (E)), Goto(8,T)=11
13. Stack: [1, 5, 8, 11]     Input: $                     -> Reduce 3 (T -> int*T), Goto(1,T)=3
14. Stack: [1, 3]            Input: $                     -> Reduce 2 (E -> T), Goto(1,E)=2
15. Stack: [1, 2]            Input: $                     -> ACCEPT!

Result: The input string is valid and ACCEPTED.`
  },

  // [40] ID:20631 (cdc-2076 Q4, 10 Marks)
  "20631": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Given Grammar & Augmented Grammar</h4>
  <p>Original Grammar:</p>
  <div class="code-box">
    <pre><code>S -&gt; aAa | bAb | ba</code></pre>
  </div>
  <p>Augmented Grammar:</p>
  <div class="code-box">
    <pre><code>(0) S' -&gt; S
(1) S  -&gt; aAa
(2) S  -&gt; bAb
(3) S  -&gt; ba</code></pre>
  </div>

  <h4>2. FOLLOW Sets Computation</h4>
  <ul>
    <li>$\\text{FOLLOW}(S) = \\mathbf{\\{\\$\\}}$</li>
    <li>In $S \\to aAa$, $\\text{FOLLOW}(A) = \\mathbf{\\{a\\}}$</li>
    <li>In $S \\to bAb$, $\\text{FOLLOW}(A) = \\mathbf{\\{b\\}}$</li>
    <li>Total $\\text{FOLLOW}(A) = \\mathbf{\\{a, b\\}}$</li>
  </ul>

  <h4>3. Canonical Collection of LR(0) Item Sets</h4>
  <ul>
    <li><strong>$I_0$:</strong> $\\{S' \\to \\cdot S, S \\to \\cdot aAa, S \\to \\cdot bAb, S \\to \\cdot ba\\}$</li>
    <li>$\\text{GOTO}(I_0, S) = I_1: \\{S' \\to S\\cdot\\}$</li>
    <li>$\\text{GOTO}(I_0, a) = I_2: \\{S \\to a\\cdot Aa\\}$</li>
    <li>$\\text{GOTO}(I_0, b) = I_3: \\{S \\to b\\cdot Ab, S \\to b\\cdot a\\}$</li>
    <li>$\\text{GOTO}(I_2, A) = I_4: \\{S \\to aA\\cdot a\\}$</li>
    <li>$\\text{GOTO}(I_3, A) = I_5: \\{S \\to bA\\cdot b\\}$</li>
    <li>$\\text{GOTO}(I_3, a) = I_6: \\{S \\to ba\\cdot\\}$</li>
    <li>$\\text{GOTO}(I_4, a) = I_7: \\{S \\to aAa\\cdot\\}$</li>
    <li>$\\text{GOTO}(I_5, b) = I_8: \\{S \\to bAb\\cdot\\}$</li>
  </ul>

  <h4>4. SLR(1) Parsing Table</h4>
  <table class="tu-table">
    <thead>
      <tr>
        <th rowspan="2">State</th>
        <th colspan="3">ACTION</th>
        <th colspan="2">GOTO</th>
      </tr>
      <tr>
        <th>a</th>
        <th>b</th>
        <th>$</th>
        <th>S</th>
        <th>A</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>0</strong></td>
        <td>S2</td>
        <td>S3</td>
        <td></td>
        <td>1</td>
        <td></td>
      </tr>
      <tr>
        <td><strong>1</strong></td>
        <td></td>
        <td></td>
        <td>ACC</td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td><strong>2</strong></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td>4</td>
      </tr>
      <tr>
        <td><strong>3</strong></td>
        <td>S6</td>
        <td></td>
        <td></td>
        <td></td>
        <td>5</td>
      </tr>
      <tr>
        <td><strong>4</strong></td>
        <td>S7</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td><strong>5</strong></td>
        <td></td>
        <td>S8</td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td><strong>6</strong></td>
        <td></td>
        <td></td>
        <td>R3 (S-&gt;ba)</td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td><strong>7</strong></td>
        <td></td>
        <td></td>
        <td>R1 (S-&gt;aAa)</td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td><strong>8</strong></td>
        <td></td>
        <td></td>
        <td>R2 (S-&gt;bAb)</td>
        <td></td>
        <td></td>
      </tr>
    </tbody>
  </table>
  <p><strong>Note:</strong> Reductions are placed in column <code>$</code> because $\\text{FOLLOW}(S) = \\{\\$\\}$, with zero shift-reduce conflicts.</p>
</div>
    `.trim(),
    answerText: `SLR Parsing Table for S -> aAa | bAb | ba

Augmented Grammar:
(0) S' -> S
(1) S -> aAa
(2) S -> bAb
(3) S -> ba

FOLLOW Sets:
FOLLOW(S) = { $ }
FOLLOW(A) = { a, b }

Canonical Sets:
I0: S' -> .S, S -> .aAa, S -> .bAb, S -> .ba
I1: GOTO(I0, S) = { S' -> S. }
I2: GOTO(I0, a) = { S -> a.Aa }
I3: GOTO(I0, b) = { S -> b.Ab, S -> b.a }
I4: GOTO(I2, A) = { S -> aA.a }
I5: GOTO(I3, A) = { S -> bA.b }
I6: GOTO(I3, a) = { S -> ba. }
I7: GOTO(I4, a) = { S -> aAa. }
I8: GOTO(I5, b) = { S -> bAb. }

Parsing Table:
State | a    b    $   | S   A
--------------------------
0     | S2   S3       | 1
1     |           ACC |
2     |               |     4
3     | S6            |     5
4     | S7            |
5     |      S8       |
6     |           R3  |
7     |           R1  |
8     |           R2  |`
  },

  // [41] ID:20647 (cdc-2078 Q6, 10 Marks)
  "20647": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Definition of Left-Recursive Grammar</h4>
  <p>A context-free grammar is called <strong>left-recursive</strong> if it has a non-terminal $A$ such that there exists a derivation:</p>
  <p>$$A \\Rightarrow^+ A\\alpha$$</p>
  <p>for some string $\\alpha$.</p>
  <ul>
    <li><strong>Immediate Left Recursion:</strong> $A \\to A\\alpha \\mid \\beta$ (the non-terminal appears as the leftmost symbol on its own RHS).</li>
    <li><strong>Indirect Left Recursion:</strong> $A \\to B\\alpha, B \\to A\\beta$ (left recursion across two or more derivation steps).</li>
  </ul>
  <p>Left recursion causes top-down parsers (e.g., LL(1), Recursive Descent) to enter an <strong>infinite loop</strong> without advancing the input.</p>

  <h4>2. Standard Elimination Rule for Immediate Left Recursion</h4>
  <p>If $A \\to A\\alpha_1 \\mid A\\alpha_2 \\mid \\dots \\mid \\beta_1 \\mid \\beta_2 \\dots$, replace with:</p>
  <div class="code-box">
    <pre><code>A  -&gt; β₁ A' | β₂ A' | ...
A' -&gt; α₁ A' | α₂ A' | ... | ε</code></pre>
  </div>

  <h4>3. Step-by-Step Elimination on the Given Grammar</h4>
  <p>Given Grammar:</p>
  <div class="code-box">
    <pre><code>S -&gt; SB | Ca
B -&gt; Bb | c
C -&gt; aB | a</code></pre>
  </div>

  <h5>Step 1: Eliminate Immediate Left Recursion in $S$</h5>
  <p>Production: $S \\to SB \\mid Ca$. Here $\\alpha = B$ and $\\beta = Ca$.</p>
  <div class="code-box">
    <pre><code>S  -&gt; Ca S'
S' -&gt; B S' | ε</code></pre>
  </div>

  <h5>Step 2: Eliminate Immediate Left Recursion in $B$</h5>
  <p>Production: $B \\to Bb \\mid c$. Here $\\alpha = b$ and $\\beta = c$.</p>
  <div class="code-box">
    <pre><code>B  -&gt; c B'
B' -&gt; b B' | ε</code></pre>
  </div>

  <h5>Step 3: Check $C$</h5>
  <p>Production: $C \\to aB \\mid a$. This contains no left recursion.</p>

  <h4>4. Final Transformed Grammar (Free of Left Recursion)</h4>
  <div class="code-box">
    <pre><code>S  -&gt; Ca S'
S' -&gt; B S' | ε
B  -&gt; c B'
B' -&gt; b B' | ε
C  -&gt; aB | a</code></pre>
  </div>
</div>
    `.trim(),
    answerText: `Left Recursive Grammar and Elimination of Left Recursion

1. Definition:
A grammar is left-recursive if it contains a non-terminal A such that A =>+ A alpha.
- Immediate: A -> A alpha | beta
- Indirect: A -> B alpha, B -> A beta
Left recursion causes infinite loops in top-down predictive parsers.

2. Elimination Rule:
A -> A alpha | beta
becomes:
A -> beta A'
A' -> alpha A' | ε

3. Given Grammar:
S -> SB | Ca
B -> Bb | c
C -> aB | a

Step-by-step Transformation:
1. For S -> SB | Ca:
   S  -> Ca S'
   S' -> B S' | ε

2. For B -> Bb | c:
   B  -> c B'
   B' -> b B' | ε

3. For C -> aB | a:
   Already free of left recursion.

Final Non-Left-Recursive Grammar:
S  -> Ca S'
S' -> B S' | ε
B  -> c B'
B' -> b B' | ε
C  -> aB | a`
  }
};
