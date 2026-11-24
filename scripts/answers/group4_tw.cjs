/**
 * freeCSIT - University Model Answers
 * Group 4: CSC379 (Technical Writing - 10 Questions)
 */

module.exports = {
  // [42] ID:71443 (tw-2082 Q7, 5 Marks)
  "71443": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Project Overview & Work Breakdown Structure (WBS)</h4>
  <p><strong>Project:</strong> Cross-Platform Mobile Application Development (12-Week Timeline)</p>
  <p>The project consists of five sequential and overlapping phases with defined dependencies and deliverables:</p>

  <table class="tu-table">
    <thead>
      <tr>
        <th>Phase ID</th>
        <th>Phase Name</th>
        <th>Duration</th>
        <th>Timeline</th>
        <th>Predecessor</th>
        <th>Key Deliverable / Milestone</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>P1</strong></td>
        <td>Requirement Gathering</td>
        <td>2 Weeks</td>
        <td>Weeks 1 – 2</td>
        <td>None</td>
        <td><strong>M1:</strong> Software Requirement Specification (SRS) Signed</td>
      </tr>
      <tr>
        <td><strong>P2</strong></td>
        <td>UI/UX Design</td>
        <td>2 Weeks</td>
        <td>Weeks 3 – 4</td>
        <td>P1</td>
        <td><strong>M2:</strong> Interactive Figma Prototype Approved</td>
      </tr>
      <tr>
        <td><strong>P3</strong></td>
        <td>Development (Frontend + Backend)</td>
        <td>5 Weeks</td>
        <td>Weeks 4 – 8</td>
        <td>P2 (Fast-tracked)</td>
        <td><strong>M3:</strong> Feature-Complete Alpha Build</td>
      </tr>
      <tr>
        <td><strong>P4</strong></td>
        <td>Testing &amp; QA</td>
        <td>2 Weeks</td>
        <td>Weeks 9 – 10</td>
        <td>P3</td>
        <td><strong>M4:</strong> Zero Critical Bugs / Beta Release</td>
      </tr>
      <tr>
        <td><strong>P5</strong></td>
        <td>Deployment &amp; Launch</td>
        <td>1 Week</td>
        <td>Weeks 11 – 12</td>
        <td>P4</td>
        <td><strong>M5:</strong> Production App Store &amp; Play Store Go-Live</td>
      </tr>
    </tbody>
  </table>

  <h4>2. 12-Week Gantt Chart</h4>
  <div class="diagram-box">
    <pre>
Activity / Week         1   2   3   4   5   6   7   8   9  10  11  12  Milestone
--------------------------------------------------------------------------------------
P1: Requirements       [=======]                                       ◆ M1 (End Wk 2)
P2: UI/UX Design               [=======]                               ◆ M2 (End Wk 4)
P3: Core Development               [===================]               ◆ M3 (End Wk 8)
P4: QA &amp; Testing                                       [=======]       ◆ M4 (End Wk 10)
P5: Deployment                                                 [===]   ◆ M5 (End Wk 12)
--------------------------------------------------------------------------------------
Legend: [===] Active Work Period    ◆ Milestone Event
    </pre>
  </div>

  <h4>3. Dependencies & Critical Path</h4>
  <ul>
    <li><strong>Finish-to-Start (FS):</strong> UI/UX design (P2) depends on the approved requirements (P1). Testing (P4) depends on development (P3).</li>
    <li><strong>Fast-Track Overlap:</strong> Backend API architecture begins in Week 4 as soon as core wireframes in P2 are locked.</li>
    <li><strong>Critical Path:</strong> <code>P1 -&gt; P2 -&gt; P3 -&gt; P4 -&gt; P5</code> (Total Duration: 12 Weeks). Any delay in development directly postpones app launch.</li>
  </ul>
</div>
    `.trim(),
    answerText: `12-Week Mobile App Project Gantt Chart

1. Work Breakdown Structure:
- Phase 1: Requirement Gathering (Weeks 1-2, 2 weeks) -> Milestone M1: SRS Approved
- Phase 2: UI/UX Design (Weeks 3-4, 2 weeks) -> Milestone M2: Prototype Approved
- Phase 3: Development (Weeks 4-8, 5 weeks) -> Milestone M3: Alpha Build
- Phase 4: Testing & QA (Weeks 9-10, 2 weeks) -> Milestone M4: Beta Signoff
- Phase 5: Deployment (Weeks 11-12, 1 week + buffer) -> Milestone M5: Store Go-Live

2. Gantt Chart:
Phase / Week       W1  W2  W3  W4  W5  W6  W7  W8  W9 W10 W11 W12  Milestone
Requirements      [======]                                         ◆ M1 (Wk 2)
UI/UX Design              [======]                                 ◆ M2 (Wk 4)
Development                   [==================]                 ◆ M3 (Wk 8)
Testing & QA                                      [======]         ◆ M4 (Wk 10)
Deployment                                                [======] ◆ M5 (Wk 12)

3. Critical Path: P1 -> P2 -> P3 -> P4 -> P5 (12 Weeks total)`
  },

  // [43] ID:20744 (tw-2075 Q1, 10 Marks)
  "20744": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <div class="letter-box">
    <p><strong>HIMALAYAN INFOTECH SOLUTIONS</strong><br />
    New Road, P.O. Box: 44600, Kathmandu, Nepal<br />
    Email: procurement@himalayaninfotech.com.np | Phone: +977-1-4245678</p>

    <p style="text-align: right;"><strong>Date:</strong> 24 November 2026</p>

    <p><strong>The Sales &amp; Export Director</strong><br />
    Beijing Great Wall Computer Technology Co., Ltd.<br />
    Haidian High-Tech Industrial Park, Beijing 100085, P.R. China</p>

    <p><strong>SUBJECT: INQUIRY AND PROPOSAL FOR REGULAR SUPPLY OF ASSEMBLED COMPUTERS AND PERIPHERAL COMPONENTS</strong></p>

    <p>Dear Sir/Madam,</p>

    <p>We are a leading IT hardware retailer and distributor operating in the commercial computer hub of New Road, Kathmandu. Due to the increasing demand for high-performance desktop systems in academic institutions and IT software firms across Nepal, we are seeking a reputable manufacturer for the long-term, bulk procurement of assembled desktop computers, motherboards, solid-state drives, and related accessories.</p>

    <p>We kindly request your formal product catalog, export price list (FOB Beijing / CIF Kolkata), and minimum order quantities (MOQ) for the following initial consignment:</p>
    <ul>
      <li>50 Units: Assembled Desktop PCs (Intel Core i5/i7 13th Gen, 16GB DDR5, 512GB NVMe SSD).</li>
      <li>100 Units: Micro-ATX Motherboards (B760 Chipset).</li>
      <li>200 Units: 512GB / 1TB M.2 PCIe Gen4 NVMe Solid-State Drives.</li>
      <li>100 Units: 650W 80-Plus Bronze Certified Power Supply Units (PSUs).</li>
    </ul>

    <p><strong>Payment Modality:</strong><br />
    To establish a secure business relationship, we propose payment via an <strong>Irrevocable, Confirmed Letter of Credit (L/C at Sight)</strong> opened through our commercial bank (Nepal Investment Mega Bank Ltd., Kathmandu) to your designated bank in Beijing. For ongoing reorders, we are willing to transition to Telegraphic Transfer (T/T: 30% advance deposit and 70% upon bill of lading presentation).</p>

    <p><strong>Transaction Issues &amp; Quality Safeguards:</strong><br />
    Given the cross-border transit logistics between China and Nepal, we wish to proactively address potential operational challenges:</p>
    <ol>
      <li><strong>Transit Transit Time &amp; Customs Documentation:</strong> Shipments routed via the Kerung/Tatopani land ports or CIF Kolkata port require precise commercial invoices, packing lists, and Certificates of Origin (COO) to avoid customs clearance delays.</li>
      <li><strong>Defective Components &amp; Warranty (RMA):</strong> We require a 24-month replacement warranty on motherboards and processors, with a 2% spare parts allowance included in each shipment to service warranty claims locally.</li>
      <li><strong>Transit Damage &amp; Insurance:</strong> Goods must be packaged in moisture-proof, anti-static export wooden crates, fully insured under Marine Cargo Insurance (All Risks).</li>
    </ol>

    <p>We look forward to receiving your quotation and proforma invoice by 5 December 2026 so we can initiate our initial purchase order.</p>

    <p>Yours sincerely,</p>

    <p style="margin-top: 24px;">
      <em>[Signature]</em><br />
      <strong>Shishir Sharma</strong><br />
      Managing Director<br />
      Himalayan Infotech Solutions, Kathmandu
    </p>
  </div>
</div>
    `.trim(),
    answerText: `Business Inquiry Letter for Supply of Computers

HIMALAYAN INFOTECH SOLUTIONS
New Road, Kathmandu, Nepal
Email: procurement@himalayaninfotech.com.np
Phone: +977-1-4245678

Date: 24 November 2026

The Sales & Export Director
Beijing Great Wall Computer Technology Co., Ltd.
Haidian High-Tech District, Beijing, China

SUBJECT: INQUIRY AND PROPOSAL FOR REGULAR SUPPLY OF ASSEMBLED COMPUTERS AND HARDWARE ACCESSORIES

Dear Sir/Madam,

We are an established IT retailer and hardware solutions provider situated in New Road, Kathmandu. With rising demand for quality computing equipment from colleges and software companies in Nepal, we wish to establish a long-term partnership with your firm for regular imports.

We request your export quotation and product catalog for an initial consignment comprising:
1. 50 Units: Assembled PCs (Core i5/i7, 16GB DDR5, 512GB SSD).
2. 100 Units: Motherboards (B760 Chipset).
3. 200 Units: 512GB/1TB NVMe SSDs.
4. 100 Units: 650W Power Supply Units.

Payment Modality:
We propose payment through an Irrevocable Letter of Credit (L/C at sight) opened through our bank, Nepal Investment Mega Bank, Kathmandu. For repeat orders, we are open to Telegraphic Transfer (30% deposit, 70% against Bill of Lading).

Business Transaction Safeguards & Logistics:
1. Documentation: Complete Certificates of Origin and invoices to expedite Tatopani/Kerung customs clearance.
2. Warranty & RMA: A 24-month warranty with 2% buffer spare parts in each container for prompt local customer support.
3. Packaging: Shock-proof, anti-static industrial packaging insured under All Risks transit coverage.

We anticipate your proforma invoice and terms by 5 December 2026.

Yours sincerely,
Shishir Sharma
Managing Director
Himalayan Infotech Solutions`
  },

  // [44] ID:20745 (tw-2075 Q2, 10 Marks)
  "20745": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <div class="article-box">
    <h3>TRANSFORMING PEDAGOGY: THE CATALYTIC ROLE OF COMPUTERS IN HIGHER EDUCATION</h3>
    <p><em>By Shishir Sharma | Education &amp; Technology Feature | The Kathmandu Chronicle</em></p>

    <h4>The Digital Renaissance on Campus</h4>
    <p>The landscape of tertiary education across the globe is undergoing an unprecedented paradigm shift. Blackboards and static textbooks, once the undisputed cornerstones of university lecture halls, are rapidly making way for interactive smart screens, cloud-based virtual laboratories, and AI-assisted learning environments. In higher education, the computer is no longer merely a typewriter or a calculator; it has evolved into a catalytic cognitive tool that democratizes knowledge, accelerates academic research, and reshapes pedagogical delivery.</p>

    <h4>Democratizing Access to Global Research and Virtual Learning</h4>
    <p>Perhaps the most profound impact of digital computing in higher education is the eradication of geographic and socioeconomic barriers. University students in developing nations can now access the exact same open-courseware, IEEE digital libraries, and MIT laboratory simulations as their peers in Cambridge or Stanford. Platforms such as Moodle, Canvas, and Google Scholar have transformed university libraries from dusty archives into dynamic, real-time knowledge ecosystems. Students can review recorded lectures at their own pace, participate in asynchronous discussion forums, and submit coursework from remote rural valleys.</p>

    <h4>Empowering Scientific Simulation and Data-Driven Research</h4>
    <p>In technical disciplines—ranging from computer science and mechanical engineering to computational chemistry and genomics—computers have expanded the boundaries of empirical inquiry. Complex computational phenomena that previously required million-dollar industrial labs can now be modeled through finite element analysis, MATLAB simulations, and machine learning models running on high-performance compute clusters. Undergraduates now analyze petabytes of climate data, simulate compiler pipelines, and model protein folding directly from their laptops.</p>

    <h4>Bridging Academia and the Modern Workforce</h4>
    <p>Modern industry demands digital literacy, agile collaboration, and proficiency in specialized software. By embedding software version control (Git), collaborative cloud documentation, and computational problem-solving into university degree programs, higher education institutions ensure that graduates transition seamlessly into software engineering firms, financial institutions, and international research laboratories.</p>

    <h4>Navigating Challenges: The Digital Divide and Academic Integrity</h4>
    <p>Despite these monumental advantages, university administrators face critical challenges. In nations like Nepal, the disparity in high-speed internet connectivity between metropolitan capitals and provincial colleges threatens to exacerbate educational inequality. Furthermore, the advent of generative AI requires universities to rethink evaluation strategies—shifting away from rote memorization toward interactive defense, live code reviews, and critical problem formulation.</p>

    <h4>Conclusion</h4>
    <p>Computers have fundamentally redefined the purpose of higher education from passive rote absorption to proactive, exploratory discovery. For universities to thrive in the 21st century, institutional investment in digital infrastructure, faculty training, and blended learning curricula is not an optional luxury—it is an existential imperative.</p>
  </div>
</div>
    `.trim(),
    answerText: `Newspaper Article: Use of Computer in Higher Education

HEADLINE: TRANSFORMING PEDAGOGY: THE CATALYTIC ROLE OF COMPUTERS IN HIGHER EDUCATION
By: Shishir Sharma | The Education Feature

The Digital Renaissance on Campus:
The landscape of university education is undergoing an unprecedented shift. Chalkboards and static textbooks are yielding ground to cloud learning environments, interactive coding canvases, and simulated research laboratories. The computer is no longer a luxury; it is the central cognitive engine of modern academic life.

Democratizing Knowledge and Virtual Classrooms:
Computers have eliminated geographic barriers. A student in a rural campus in Nepal can access the exact same IEEE research papers, digital libraries, and MIT OpenCourseWare as students in Cambridge or Stanford. Learning management systems (Moodle, Canvas) provide 24/7 access to curriculum materials, recorded video lectures, and peer discussions.

Empowering Scientific Simulation and Research:
In scientific and engineering disciplines, computers enable simulations that would otherwise be cost-prohibitive. Undergraduates model compiler architectures, analyze genomic sequences, and simulate fluid dynamics on personal workstations, gaining hands-on experimental insights previously restricted to elite institutes.

Workforce Readiness:
By utilizing collaborative version control (GitHub), IDEs, and data visualization tools, university students acquire the real-world skills demanded by high-tech industries.

Challenges to Overcome:
The digital divide remains a pressing concern. Reliable broadband and updated computer labs must be made accessible to regional colleges to prevent educational stratification. Moreover, generative AI necessitates redesigning assessments toward interactive problem-solving rather than rote regurgitation.

Conclusion:
Computers have elevated higher education from passive reception to active exploration. Embracing digital computing is an absolute imperative for academic relevance in the modern era.`
  },

  // [45] ID:20746 (tw-2075 Q3, 10 Marks)
  "20746": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>A Comparative Analysis of Social Media Communication: Facebook, Twitter, and Google+</h4>
  <p><em>(Note: All eight mandatory transitional expressions—<strong>in brief</strong>, <strong>whereas</strong>, <strong>however</strong>, <strong>though</strong>, <strong>even though</strong>, <strong>at first</strong>, <strong>in general</strong>, <strong>finally</strong>—are highlighted in bold below.)</em></p>

  <p><strong>At first</strong>, the emergence of social networking platforms was viewed merely as a casual pastime for university students to exchange photographs and brief personal updates. <strong>However</strong>, over the past two decades, platforms such as Facebook, Twitter (now X), and the historically notable Google+ have evolved into indispensable channels for interpersonal, corporate, and political communication.</p>

  <p>Facebook revolutionized social communication by creating an all-encompassing virtual community where individuals share multimedia posts, organize community events, and participate in interest groups. <strong>Whereas</strong> Facebook excels at fostering multidirectional personal connections and closed peer networks, Twitter adopted an asymmetric broadcast model predicated on brevity and velocity. Twitter’s character limit forces users to communicate with concise precision, making it the premier platform for breaking news, academic discourse, and immediate public debate. <strong>Even though</strong> Google+ attempted to challenge Facebook's supremacy through its innovative "Circles" feature for compartmentalized sharing, it struggled to build sustained user engagement, <strong>though</strong> its clean interface and tight integration with Google services were praised by early tech adopters.</p>

  <p><strong>In general</strong>, while Facebook provides high media versatility, its algorithmic content curation often traps users within polarized echo chambers. Twitter, conversely, allows direct communication with global thought leaders and journalists; nevertheless, the open nature of the platform frequently invites toxic trolling, misinformation, and coordinated bot campaigns. <strong>In brief</strong>, Facebook champions deep social ties, Twitter thrives on rapid information dissemination, and Google+ represented an early attempt at privacy-conscious organizational grouping.</p>

  <p><strong>Finally</strong>, the trajectory of digital communication demonstrates that no single platform fulfills every communicative requirement. Modern users navigate a multifaceted ecosystem, choosing structured social groups on Facebook for community cohesion while relying on Twitter for real-time intellectual and civic engagement.</p>
</div>
    `.trim(),
    answerText: `Comparative Analysis of Facebook, Twitter, and Google+ for Communication

At first, social networking platforms were regarded as casual hobbies for sharing photographs and personal trivia. However, over the past two decades, platforms such as Facebook, Twitter, and Google+ matured into essential conduits for political, journalistic, and corporate communication.

Whereas Facebook was designed to foster rich multidirectional personal connections among friends and families, Twitter adopted an asymmetric broadcast model centered around brevity and speed. Twitter's character constraints compel users to deliver crisp, impactful dispatches, making it the epicenter of breaking journalism. Even though Google+ attempted to challenge Facebook by introducing "Circles" for granular audience targeting, it failed to retain a mainstream audience, though its technical integration with YouTube and Google Docs was admired by developers.

In general, each platform presents distinct trade-offs: Facebook provides rich community group features but suffers from privacy concerns and algorithm manipulation; Twitter offers unfiltered access to global experts but struggles with harassment and rapid misinformation. In brief, Facebook prioritizes interpersonal community networks, Twitter accelerates real-time public discourse, and Google+ explored compartmentalized circle-based sharing.

Finally, effective modern communication requires utilizing the right platform for the right audience: leveraging Facebook for sustained community engagement and Twitter for immediate public broadcast.`
  },

  // [46] ID:20747 (tw-2075 Q4, 10 Marks)
  "20747": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Introduction to Visual Communication in Academic Writing</h4>
  <p>In academic, technical, and scientific writing, text alone is often insufficient to convey large volumes of empirical data, complex architectural relationships, or statistical trends. <strong>Tables, illustrations, and graphic presentations</strong> are visual aids that transform dense numerical and conceptual information into immediately comprehensible insights.</p>

  <h4>2. Importance of Visual Aids in Academic Writing</h4>
  <ol>
    <li><strong>High Data Density &amp; Conciseness:</strong> A well-designed table or chart can present hundreds of data points in a fraction of the space required by descriptive paragraphs, conserving word count and cognitive bandwidth.</li>
    <li><strong>Pattern &amp; Trend Recognition:</strong> Line graphs and scatter plots enable readers to detect correlations, anomalies, peaks, and exponential trends instantly.</li>
    <li><strong>Enhanced Credibility &amp; Rigor:</strong> Visual presentations provide empirical evidence for academic arguments, allowing readers to verify experimental conclusions independently.</li>
    <li><strong>Structural Clarification:</strong> Complex procedural workflows, system architectures, and compiler pipelines cannot be visualized clearly without flowcharts and architectural diagrams.</li>
  </ol>

  <h4>3. Categories of Visual Elements with Academic Examples</h4>

  <h5>a) Tables (Precise Numerical &amp; Categorical Data)</h5>
  <p>Used when readers need to look up exact values, compare specific attributes, or review tabular benchmarks.</p>
  <table class="tu-table">
    <caption><em>Table 1: Benchmark Comparison of Parsing Algorithms</em></caption>
    <thead>
      <tr>
        <th>Parser Type</th>
        <th>Grammar Class</th>
        <th>Time Complexity</th>
        <th>Backtracking</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>LL(1)</td>
        <td>Non-left-recursive, deterministic</td>
        <td>$O(n)$</td>
        <td>No</td>
      </tr>
      <tr>
        <td>LR(1)</td>
        <td>Broad context-free grammars</td>
        <td>$O(n)$</td>
        <td>No</td>
      </tr>
      <tr>
        <td>Recursive Descent</td>
        <td>General context-free</td>
        <td>$O(2^n)$ worst</td>
        <td>Yes (if arbitrary)</td>
      </tr>
    </tbody>
  </table>

  <h5>b) Charts &amp; Graphs (Statistical Trends &amp; Proportions)</h5>
  <ul>
    <li><strong>Line Charts:</strong> Best for continuous variables over time (e.g., CPU memory usage vs. workload latency).</li>
    <li><strong>Bar Charts:</strong> Ideal for comparing discrete categories (e.g., student pass percentages across six CSIT semesters).</li>
    <li><strong>Scatter Plots:</strong> Essential for showing bivariate correlation (e.g., software defect density vs. cyclomatic complexity).</li>
  </ul>

  <h5>c) Illustrations, Schematics &amp; Flowcharts (Processes &amp; Architecture)</h5>
  <ul>
    <li>Flowcharts documenting algorithmic decision trees.</li>
    <li>UML Class and Sequence diagrams illustrating object interactions.</li>
  </ul>

  <h4>4. Best Practices for Academic Visual Presentation</h4>
  <ul>
    <li><strong>Every graphic must be introduced and discussed in the text:</strong> "As illustrated in Figure 2, the latency peaks at 1,000 requests..." Never insert an orphan graphic.</li>
    <li><strong>Clear Numbering and Captions:</strong> Use numbered titles (e.g., <em>Table 1</em>, <em>Figure 3</em>) with self-explanatory descriptive captions.</li>
    <li><strong>Label Units Explicitly:</strong> Every axis must include the measurement unit (e.g., <em>Time (ms)</em>, <em>Throughput (req/s)</em>).</li>
  </ul>
</div>
    `.trim(),
    answerText: `Importance of Tables, Illustrations, and Graphic Presentation in Academic Writing

1. Importance:
- High Information Density: Conveys extensive datasets concisely without cluttering prose.
- Rapid Cognitive Grasp: Human visual perception spots trends, correlations, and outliers far faster in graphs than in paragraphs.
- Structural Clarity: Complex software architectures, compiler pipelines, and algorithmic logic are best communicated visually.
- Verification & Credibility: Provides clear empirical proof for thesis arguments.

2. Types of Visual Aids and Examples:
1. Tables: Used for exact value lookups and direct feature comparisons.
   Example: Comparing LL(1), SLR(1), and LR(1) parsers across memory usage, grammar support, and table size.
2. Charts and Graphs:
   - Line Graphs: Time-series performance metrics (e.g., Response Time vs Concurrent Users).
   - Bar Charts: Categorical comparisons (e.g., Benchmark throughput of different database engines).
   - Pie Charts: Proportions of a whole (e.g., Budget allocation across project phases).
3. Illustrations and Schematics:
   - UML Diagrams: Class diagrams, ER diagrams, and flowcharts modeling architectural relationships.

3. Standard Academic Conventions:
- Always reference every visual aid in the body text (e.g., "See Table 1").
- Provide numbered, self-contained captions (e.g., "Figure 2: Memory footprint comparison").
- Clearly label axes and measurement units.`
  },

  // [47] ID:20748 (tw-2075 Q5, 10 Marks)
  "20748": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Introduction to Sentence Structures in Technical Writing</h4>
  <p>In technical and academic writing, sentence variety is vital for maintaining clarity, avoiding monotony, and expressing logical relationships accurately. English sentences are classified into three fundamental structural types based on their clause combinations:</p>
  <ol>
    <li><strong>Simple Sentence</strong></li>
    <li><strong>Compound Sentence</strong></li>
    <li><strong>Complex Sentence</strong></li>
  </ol>

  <h4>2. Simple Sentence</h4>
  <p><strong>Definition:</strong> A simple sentence contains <strong>one independent clause</strong> (a complete thought containing a subject and a predicate) and no dependent (subordinate) clauses.</p>
  <h5>Three Concrete Examples:</h5>
  <ul>
    <li><em>Example 1:</em> The compiler optimizes the intermediate three-address code.</li>
    <li><em>Example 2:</em> Cloud servers provide scalable on-demand compute resources for students.</li>
    <li><em>Example 3:</em> Cryptographic hash functions guarantee data integrity.</li>
  </ul>

  <h4>3. Compound Sentence</h4>
  <p><strong>Definition:</strong> A compound sentence consists of <strong>two or more independent clauses</strong> joined together by a coordinating conjunction (FANBOYS: <em>For, And, Nor, But, Or, Yet, So</em>), a semicolon, or a conjunctive adverb (e.g., <em>however</em>, <em>therefore</em>).</p>
  <h5>Three Concrete Examples:</h5>
  <ul>
    <li><em>Example 1:</em> The frontend sends an asynchronous HTTP request, <strong>and</strong> the backend returns a JSON payload.</li>
    <li><em>Example 2:</em> The relational database achieved high query throughput, <strong>but</strong> it required substantial RAM memory.</li>
    <li><em>Example 3:</em> The unit tests failed unexpectedly; <strong>therefore</strong>, the deployment pipeline halted automatically.</li>
  </ul>

  <h4>4. Complex Sentence</h4>
  <p><strong>Definition:</strong> A complex sentence consists of <strong>one independent clause</strong> and <strong>at least one dependent (subordinate) clause</strong> joined by a subordinating conjunction (e.g., <em>although</em>, <em>because</em>, <em>since</em>, <em>if</em>, <em>when</em>, <em>while</em>).</p>
  <h5>Three Concrete Examples:</h5>
  <ul>
    <li><em>Example 1:</em> <strong>Because</strong> the grammar contains left recursion, the top-down parser enters an infinite loop.</li>
    <li><em>Example 2:</em> The operating system allocates extra virtual memory <strong>whenever</strong> physical RAM usage exceeds ninety percent.</li>
    <li><em>Example 3:</em> <strong>Although</strong> the embedded software passed all unit test cases, it exhibited latency under heavy hardware loads.</li>
  </ul>

  <h4>5. Comparison Summary</h4>
  <table class="tu-table">
    <thead>
      <tr>
        <th>Sentence Type</th>
        <th>Clause Composition</th>
        <th>Connectors Used</th>
        <th>Primary Function in Technical Writing</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Simple</strong></td>
        <td>1 Independent Clause</td>
        <td>None</td>
        <td>Stating direct facts, definitions, and conclusions clearly</td>
      </tr>
      <tr>
        <td><strong>Compound</strong></td>
        <td>2+ Independent Clauses</td>
        <td>Coordinating conjunctions (and, but, so), semicolons</td>
        <td>Showing balance, contrast, or direct parallel coordination</td>
      </tr>
      <tr>
        <td><strong>Complex</strong></td>
        <td>1 Independent + 1+ Dependent Clauses</td>
        <td>Subordinating conjunctions (because, although, if, when)</td>
        <td>Expressing cause-and-effect, conditional logic, and qualification</td>
      </tr>
    </tbody>
  </table>
</div>
    `.trim(),
    answerText: `Sentence Structures: Simple, Compound, and Complex

1. Simple Sentence:
Definition: Contains a single independent clause with a subject and a predicate, expressing a complete thought.
Examples:
1. The compiler generates optimized machine code.
2. The server authenticates user credentials via JWT tokens.
3. Microservices communicate over lightweight HTTP protocols.

2. Compound Sentence:
Definition: Contains two or more independent clauses joined by coordinating conjunctions (FANBOYS: for, and, nor, but, or, yet, so) or a semicolon.
Examples:
1. The user submitted the registration form, and the server created a new database record.
2. The algorithm has low memory overhead, but its time complexity is exponential.
3. The server CPU usage reached 95 percent; therefore, the load balancer spawned two new instances.

3. Complex Sentence:
Definition: Contains one independent clause and at least one dependent (subordinate) clause linked by a subordinating conjunction (because, although, if, when, since).
Examples:
1. Because the grammar contains ambiguous rules, the LR parser reports shift-reduce conflicts.
2. If the payment gateway returns an authorization token, the system confirms the booking.
3. Although the prototype proved the concept, it lacked robust error recovery.`
  },

  // [48] ID:20749 (tw-2075 Q6, 10 Marks)
  "20749": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. What is Technical Communication?</h4>
  <p><strong>Technical Communication</strong> is the discipline of transmitting complex, specialized, scientific, or procedural information clearly, accurately, and usable to a targeted audience so that they can perform a task, understand a process, or make an informed decision.</p>

  <h4>2. Differences Between Technical and Other Types of Communication</h4>
  <table class="tu-table">
    <thead>
      <tr>
        <th>Attribute</th>
        <th>Technical Communication</th>
        <th>Literary / Creative Writing</th>
        <th>General / Social Communication</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Primary Purpose</strong></td>
        <td>To inform, instruct, or persuade to action</td>
        <td>To entertain, provoke emotion, and express artistic vision</td>
        <td>To build social bonds and express casual thoughts</td>
      </tr>
      <tr>
        <td><strong>Audience</strong></td>
        <td>Specific, targeted users (engineers, technicians, clients)</td>
        <td>General public, literary readers</td>
        <td>Friends, family, acquaintances</td>
      </tr>
      <tr>
        <td><strong>Tone &amp; Style</strong></td>
        <td>Objective, factual, concise, neutral</td>
        <td>Subjective, figurative, emotional, metaphorical</td>
        <td>Informal, colloquial, emotional</td>
      </tr>
      <tr>
        <td><strong>Structure</strong></td>
        <td>Standardized formats (SRS, manuals, reports, headings)</td>
        <td>Flexible artistic structures (novels, poems)</td>
        <td>Spontaneous and conversational</td>
      </tr>
      <tr>
        <td><strong>Ambiguity</strong></td>
        <td>Zero tolerance; absolute clarity required</td>
        <td>Encouraged for artistic interpretation</td>
        <td>Common and resolved informally in conversation</td>
      </tr>
    </tbody>
  </table>

  <h4>3. Key Features That Make Communication "Technical"</h4>
  <ol>
    <li><strong>Clarity and Unambiguity:</strong>
      <p>Technical writing leaves no room for multiple interpretations. A technician following an assembly guide must have zero doubt about each step.</p>
    </li>
    <li><strong>Conciseness (Economy of Words):</strong>
      <p>Delivers maximum relevant information in the fewest possible words, eliminating verbose filler and conversational fluff.</p>
    </li>
    <li><strong>Accuracy and Factual Precision:</strong>
      <p>Facts, numerical measurements, specifications, and code snippets must be 100% correct. Inaccurate technical writing can cause physical harm, equipment destruction, or financial loss.</p>
    </li>
    <li><strong>Audience Awareness (User-Centered Design):</strong>
      <p>The vocabulary and depth must match the reader's background knowledge (e.g., a technical API reference for software engineers vs. a simplified user guide for end consumers).</p>
    </li>
    <li><strong>Structured Document Design:</strong>
      <p>Utilizes bold section headings, bulleted lists, technical tables, and visual schematics to allow rapid skimming and non-linear information retrieval.</p>
    </li>
    <li><strong>Objective, Professional Tone:</strong>
      <p>Avoids emotional hyperbole, personal bias, and slang; adopts active voice and imperative mood for instructions.</p>
    </li>
  </ol>
</div>
    `.trim(),
    answerText: `Technical Communication: Definition, Distinctions, and Key Features

1. Definition:
Technical communication is the practice of conveying specialized, scientific, or procedural information to a specific audience to enable decision-making or task completion.

2. Distinction from Other Forms of Communication:
- Purpose: Technical = Inform/Instruct; Literary = Entertain/Evoke emotion; General = Socialize.
- Tone: Technical = Objective, precise, factual; Literary = Subjective, artistic, metaphorical.
- Structure: Technical = Highly standardized (headings, bullet points, tables); Literary = Artistic freedom.
- Ambiguity: Technical has zero tolerance for ambiguity because errors cause financial or physical damage.

3. Features Making Communication "Technical":
1. Accuracy: Absolute precision in facts, measurements, and code.
2. Clarity: Direct, unambiguous wording leaving no room for misinterpretation.
3. Conciseness: Maximum information with minimal verbal clutter.
4. Audience Adaptation: Calibrating terminology for either expert developers or non-technical end-users.
5. Structural Scannability: Use of headings, tables, numbered procedures, and diagrams.
6. Objectivity: Impartial, professional tone focused on evidence.`
  },

  // [49] ID:20469 (tw-2078 Q6, 5 Marks)
  "20469": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <div class="letter-box">
    <p><strong>Date:</strong> 24 November 2026</p>

    <p><strong>To:</strong><br />
    The Chief Executive Officer / Managing Director<br />
    Apex Technology Solutions Pvt. Ltd.<br />
    Tinkune, Kathmandu, Nepal</p>

    <p><strong>SUBJECT: PROPOSAL TO REVIEW AND ENHANCE PERFORMANCE INCENTIVES FOR TECHNICAL AND OPERATIONS EMPLOYEES</strong></p>

    <p>Dear Sir/Madam,</p>

    <p>I am writing to you on behalf of the software engineering and technical operations teams to submit a formal proposal regarding the enhancement of employee incentive packages. Over the past twelve months, our team has consistently surpassed operational milestones, delivering three enterprise client systems ahead of schedule and sustaining 99.9% uptime across our production cloud services.</p>

    <p>Given the rising cost of living in the Kathmandu valley and the intense competition for senior software engineers in Nepal’s IT market, introducing an enhanced, merit-based incentive structure would yield substantial organizational benefits:</p>

    <ul>
      <li><strong>Project Delivery Bonuses:</strong> Quarterly milestone completion bonuses tied directly to on-time, zero-critical-defect project deliverables.</li>
      <li><strong>Skills &amp; Certification Sponsorship:</strong> Subsidizing professional cloud and cybersecurity certifications (e.g., AWS, Azure, CISSP) for dedicated engineers.</li>
      <li><strong>Annual Performance Profit-Sharing:</strong> Allocating a modest percentage of company net profits to high-performing contributors.</li>
    </ul>

    <p>Investing in these incentives will directly reduce costly employee turnover, boost workplace morale, and attract top-tier engineering talent to Apex Technology Solutions. I welcome the opportunity to meet with you and the HR department to discuss a sustainable, performance-backed implementation plan.</p>

    <p>Thank you for your continuous support of employee well-being and growth.</p>

    <p>Yours sincerely,</p>

    <p style="margin-top: 20px;">
      <em>[Signature]</em><br />
      <strong>Shishir Sharma</strong><br />
      Lead Software Engineer &amp; Employee Representative<br />
      Apex Technology Solutions
    </p>
  </div>
</div>
    `.trim(),
    answerText: `Formal Letter to Employer Requesting Increased Employee Incentives

Date: 24 November 2026

To:
The Managing Director
Apex Technology Solutions Pvt. Ltd.
Kathmandu, Nepal

SUBJECT: PROPOSAL TO REVIEW AND ENHANCE EMPLOYEE INCENTIVE STRUCTURE

Dear Sir/Madam,

I am writing on behalf of the software engineering and development staff to propose a review and enhancement of employee incentive schemes. Over the past year, our teams have successfully delivered three enterprise systems ahead of schedule and maintained 99.9% system availability.

In light of increasing inflation and strong market competition for skilled software engineers in Nepal, we recommend implementing:
1. Project Milestone Bonuses: Tied directly to on-time, high-quality deliverables.
2. Certification Sponsorship: Reimbursing costs for professional certifications (AWS, Azure, CISSP).
3. Annual Performance Profit-Sharing: Rewarding exemplary contributors from yearly company revenue gains.

These measures will directly curb team turnover, raise morale, and enhance productivity across our engineering department. I look forward to discussing this proposal at your earliest convenience.

Yours sincerely,
Shishir Sharma
Lead Software Engineer & Employee Representative`
  },

  // [50] ID:20472 (tw-2078 Q7, 5 Marks)
  "20472": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <div class="report-box">
    <div class="report-header">
      <h3>INCIDENT REPORT: PRIMARY DATABASE SERVER OUTAGE &amp; RECOVERY</h3>
      <p><strong>TO:</strong> Chief Technology Officer (CTO) &amp; Academic IT Director<br />
      <strong>FROM:</strong> Shishir Sharma (Systems Administrator / CSIT Lab Lead)<br />
      <strong>DATE:</strong> 24 November 2026<br />
      <strong>INCIDENT REF:</strong> INC-2026-1124-DB<br />
      <strong>SEVERITY LEVEL:</strong> Level 1 (Critical Service Disruption)</p>
    </div>

    <h4>1. Executive Summary</h4>
    <p>On Monday, 24 November 2026, at 09:15 AM NPT, the central student portal database server (PostgreSQL Primary Cluster) suffered a complete kernel crash, rendering the semester examination registration portal inaccessible during peak registration hours. Total system downtime was <strong>48 minutes</strong>. Full service was restored by 10:03 AM following database failover to the hot-standby replica. <strong>Zero student transaction data was lost.</strong></p>

    <h4>2. Incident Timeline</h4>
    <ul>
      <li><strong>09:15 AM:</strong> Automated monitoring fired alerts indicating 100% disk I/O saturation and unresponsive database port 5432.</li>
      <li><strong>09:20 AM:</strong> Systems team attempted service restart; PostgreSQL process was terminated due to out-of-disk space in <code>/var/lib/postgresql/data</code>.</li>
      <li><strong>09:32 AM:</strong> Root cause isolated: An unpruned backup script filled the root filesystem partition with redundant dump files.</li>
      <li><strong>09:40 AM:</strong> Standby replica promoted to master role; DNS records pointed to the secondary node.</li>
      <li><strong>10:03 AM:</strong> Portal health checks passed; public registration services reopened to students.</li>
    </ul>

    <h4>3. Root Cause Analysis (RCA)</h4>
    <p>A scheduled midnight automated backup cron job malfunctioned due to a missing log-rotation parameter, writing continuous uncompressed 40GB dump files to the root operating system partition rather than the mounted external network drive (NAS), exhausting disk inodes and triggering kernel shutdown.</p>

    <h4>4. Corrective &amp; Preventive Actions (CAPA)</h4>
    <ol>
      <li><strong>Immediate Action:</strong> Cleared stale dump files, expanded disk volume by 500GB, and validated data consistency across all tables.</li>
      <li><strong>Automated Disk Monitoring:</strong> Configured Prometheus / Grafana alerts to trigger emergency notifications at 80% disk threshold.</li>
      <li><strong>Strict Backup Separation:</strong> Hard-coded storage quotas and rerouted all backup processes exclusively to isolated AWS S3 cold storage.</li>
    </ol>
  </div>
</div>
    `.trim(),
    answerText: `Workplace / College Incident Report

INCIDENT REPORT: CAMPUS DATABASE SERVER OUTAGE AND RESTORATION
TO: Chief Technology Officer & IT Director
FROM: Shishir Sharma, Systems Lead
DATE: 24 November 2026
INCIDENT ID: INC-2026-1124-DB
SEVERITY: Critical (Level 1)

1. Executive Summary:
On 24 November 2026, at 09:15 AM, the primary college examination database server experienced a total outage during online registration due to disk storage exhaustion. Total downtime was 48 minutes. Failover to the replica server restored full operations at 10:03 AM with zero data loss.

2. Incident Timeline:
- 09:15 AM: Monitoring alert triggered: 100% disk I/O saturation.
- 09:20 AM: PostgreSQL daemon crashed due to out-of-space error.
- 09:32 AM: Stale backup dump files identified as the source of disk saturation.
- 09:40 AM: Standby replica promoted to active master.
- 10:03 AM: Service verified healthy and reopened to students.

3. Root Cause:
A backup cron script lacked rotation flags and wrote continuous raw database dumps to the local root partition instead of the external NAS storage.

4. Corrective and Preventive Actions (CAPA):
- Automated alerts configured to trigger at 80% storage capacity.
- Backup scripts updated with retention caps and migrated to cloud storage.
- Storage partition doubled to 500GB.`
  },

  // [51] ID:20479 (tw-2078 Q11, 5 Marks)
  "20479": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <div class="resume-box">
    <div class="resume-header">
      <h2>SHISHIR SHARMA</h2>
      <p>Kathmandu, Nepal | +977-9800000000 | shishir.csit@email.com<br />
      LinkedIn: linkedin.com/in/shishir-csit | GitHub: github.com/Sh1sh1R017</p>
    </div>

    <h4>PROFESSIONAL SUMMARY</h4>
    <p>Dedicated and results-oriented B.Sc. CSIT graduate with extensive technical expertise in full-stack web development (.NET Core, React, TypeScript), database management, and cloud systems. Proven ability to design scalable web architectures, optimize algorithms, and build responsive academic and commercial portals.</p>

    <h4>TECHNICAL SKILLS</h4>
    <ul>
      <li><strong>Programming Languages:</strong> C#, TypeScript, JavaScript, Python, C++, SQL.</li>
      <li><strong>Frameworks &amp; Web Technologies:</strong> ASP.NET Core, React.js, Node.js, HTML5, CSS3, RESTful APIs.</li>
      <li><strong>Databases &amp; ORMs:</strong> Microsoft SQL Server, PostgreSQL, Entity Framework Core, MongoDB.</li>
      <li><strong>Developer Tools &amp; DevOps:</strong> Git/GitHub, Docker, Linux, Vite, Postman, CI/CD Actions.</li>
    </ul>

    <h4>EDUCATION</h4>
    <p><strong>Bachelor of Science in Computer Science and Information Technology (B.Sc. CSIT)</strong><br />
    Tribhuvan University (TU), Kathmandu, Nepal | <em>Graduation: 2026</em><br />
    Distinction Aggregate (CGPA: 3.82 / 4.00)</p>

    <h4>KEY TECHNICAL PROJECTS</h4>
    <p><strong>1. freeCSIT - Academic Study &amp; Question Bank Portal</strong> <em>(React, TypeScript, Vite)</em></p>
    <ul>
      <li>Architected an offline-capable study portal serving 530+ verified TU board examination questions and 240+ curated video lectures.</li>
      <li>Implemented interactive Google Drive embedded previews and client-side dynamic text-scaling controls.</li>
    </ul>

    <p><strong>2. Inter-City Online Bus Reservation System</strong> <em>(ASP.NET Core, React, SQL Server)</em></p>
    <ul>
      <li>Developed full-stack reservation platform featuring real-time seat locks and digital payment gateway integration.</li>
      <li>Optimized database indexing, reducing search query latency by 45%.</li>
    </ul>

    <h4>CERTIFICATIONS &amp; HONORS</h4>
    <ul>
      <li>Microsoft Certified: Azure Fundamentals (AZ-900)</li>
      <li>Dean's Merit Scholarship Recipient for Academic Excellence, TU B.Sc. CSIT</li>
    </ul>
  </div>
</div>
    `.trim(),
    answerText: `Chronological Resume

SHISHIR SHARMA
Kathmandu, Nepal | +977-9800000000 | shishir.csit@email.com
LinkedIn: linkedin.com/in/shishir-csit | GitHub: github.com/Sh1sh1R017

PROFESSIONAL SUMMARY:
High-achieving B.Sc. CSIT graduate with robust expertise in full-stack software development (.NET Core, React, TypeScript), relational databases, and software engineering methodologies.

TECHNICAL SKILLS:
- Languages: C#, TypeScript, JavaScript, Python, C++, SQL
- Frameworks & Libraries: ASP.NET Core, React 19, Entity Framework Core, Node.js
- Databases: MS SQL Server, PostgreSQL, SQLite
- Tools & Platforms: Git/GitHub, Docker, Postman, Vite, Linux

EDUCATION:
Bachelor of Science in Computer Science & Information Technology (B.Sc. CSIT)
Tribhuvan University (TU), Nepal (2022 - 2026)
Aggregate: Distinction (CGPA: 3.82)

PROJECTS:
1. freeCSIT Study Portal (React, TypeScript, Vite):
   - Created an offline-capable educational portal mirroring 530 solved board exam questions, 246 video lectures, and cloud library integration.
2. Online Bus Ticketing System (ASP.NET Core, SQL Server, React):
   - Designed full-stack booking system with real-time seat reservation locks and digital payment processing.

CERTIFICATIONS:
- Microsoft Certified: Azure Fundamentals (AZ-900)
- Merit Award for Top Academic Standing, TU CSIT`
  }
};
