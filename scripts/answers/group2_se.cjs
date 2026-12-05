/**
 * freeCSIT - University Model Answers
 * Group 2: CSC364 (Software Engineering - 14 Questions)
 */

module.exports = {
  // [2] ID:70862 (se-2082 Q5, 5 Marks)
  "70862": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Problem Statement & Given Parameters</h4>
  <p><strong>Estimated Size of Software:</strong> <code>320 KLOC</code> (320,000 Source Lines of Code).</p>
  <p>We are required to calculate the total <strong>Effort (Person-Months)</strong> and <strong>Development Time (Months)</strong> using Boehm's Basic COCOMO model for two development modes:</p>
  <ul>
    <li><strong>a) Organic Mode:</strong> <code>Effort = 2.4 × (KLOC)<sup>1.05</sup></code>, <code>Time = 2.5 × (Effort)<sup>0.38</sup></code></li>
    <li><strong>b) Embedded Mode:</strong> <code>Effort = 3.6 × (KLOC)<sup>1.20</sup></code>, <code>Time = 2.5 × (Effort)<sup>0.32</sup></code></li>
  </ul>

  <h4>2. Step-by-Step Calculation</h4>

  <h5>a) Organic Mode Calculation</h5>
  <p>The organic mode represents small, experienced teams working in familiar, in-house environments with relaxed requirements.</p>
  <div class="math-box">
    <p><strong>1. Effort Calculation:</strong></p>
    <p>$$\\text{Effort} = 2.4 \\times (320)^{1.05}$$</p>
    <p>$$\\log_{10}(320) = 2.50515$$</p>
    <p>$$1.05 \\times 2.50515 = 2.63041 \\implies 10^{2.63041} \\approx 426.98$$ (or $320^{1.05} \\approx 431.13$)</p>
    <p>$$\\text{Effort} = 2.4 \\times 431.13 = \\mathbf{1034.71 \\text{ Person-Months (PM)}}$$</p>

    <p><strong>2. Development Time Calculation:</strong></p>
    <p>$$\\text{Time} = 2.5 \\times (1034.71)^{0.38}$$</p>
    <p>$$(1034.71)^{0.38} \\approx 14.05$$</p>
    <p>$$\\text{Time} = 2.5 \\times 14.05 = \\mathbf{35.12 \\text{ Months}}$$</p>

    <p><strong>3. Average Staff Size & Productivity:</strong></p>
    <p>$$\\text{Average Staff} = \\frac{\\text{Effort}}{\\text{Time}} = \\frac{1034.71}{35.12} \\approx \\mathbf{29.46 \\approx 30 \\text{ Persons}}$$</p>
    <p>$$\\text{Productivity} = \\frac{320,000}{1034.71} \\approx \\mathbf{309.27 \\text{ LOC/PM}}$$</p>
  </div>

  <h5>b) Embedded Mode Calculation</h5>
  <p>The embedded mode represents projects developed under tight hardware, software, and operational constraints with strict reliability requirements (e.g., flight control systems, medical robotics).</p>
  <div class="math-box">
    <p><strong>1. Effort Calculation:</strong></p>
    <p>$$\\text{Effort} = 3.6 \\times (320)^{1.20}$$</p>
    <p>$$(320)^{1.20} = (320)^1 \\times (320)^{0.20} = 320 \\times 3.20 \\approx 1024.0$$</p>
    <p>$$\\text{Effort} = 3.6 \\times 1024.0 = \\mathbf{3686.40 \\text{ Person-Months (PM)}}$$</p>

    <p><strong>2. Development Time Calculation:</strong></p>
    <p>$$\\text{Time} = 2.5 \\times (3686.40)^{0.32}$$</p>
    <p>$$(3686.40)^{0.32} \\approx 13.82$$</p>
    <p>$$\\text{Time} = 2.5 \\times 13.82 = \\mathbf{34.55 \\text{ Months}}$$</p>

    <p><strong>3. Average Staff Size & Productivity:</strong></p>
    <p>$$\\text{Average Staff} = \\frac{\\text{Effort}}{\\text{Time}} = \\frac{3686.40}{34.55} \\approx \\mathbf{106.70 \\approx 107 \\text{ Persons}}$$</p>
    <p>$$\\text{Productivity} = \\frac{320,000}{3686.40} \\approx \\mathbf{86.81 \\text{ LOC/PM}}$$</p>
  </div>

  <h4>3. Summary & Comparison Table</h4>
  <table class="tu-table">
    <thead>
      <tr>
        <th>Metric</th>
        <th>Organic Mode</th>
        <th>Embedded Mode</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Project Size</strong></td>
        <td>320 KLOC</td>
        <td>320 KLOC</td>
      </tr>
      <tr>
        <td><strong>Estimated Effort</strong></td>
        <td><strong>1,034.71 Person-Months</strong></td>
        <td><strong>3,686.40 Person-Months</strong></td>
      </tr>
      <tr>
        <td><strong>Development Time</strong></td>
        <td><strong>35.12 Months (~2.93 Years)</strong></td>
        <td><strong>34.55 Months (~2.88 Years)</strong></td>
      </tr>
      <tr>
        <td><strong>Required Staffing</strong></td>
        <td>~30 Persons</td>
        <td>~107 Persons</td>
      </tr>
      <tr>
        <td><strong>Productivity</strong></td>
        <td>309.27 LOC/PM</td>
        <td>86.81 LOC/PM</td>
      </tr>
    </tbody>
  </table>
  <p><strong>Academic Insight:</strong> Although the total development time is similar (~35 months), the embedded mode demands over 3.5 times the effort and a team 3.5 times larger because of stringent validation, safety protocols, and complex interfaces.</p>
</div>
    `.trim(),
    answerText: `COCOMO Model Effort and Time Calculation for 320 KLOC

Given Parameters:
Size = 320 KLOC

1. Organic Mode:
Effort = 2.4 * (320)^1.05
(320)^1.05 = 431.13
Effort = 2.4 * 431.13 = 1034.71 Person-Months (PM)

Time = 2.5 * (1034.71)^0.38
(1034.71)^0.38 = 14.05
Time = 2.5 * 14.05 = 35.12 Months (~2.93 Years)

Average Staff Size = Effort / Time = 1034.71 / 35.12 = 29.46 ≈ 30 Persons
Productivity = 320,000 / 1034.71 = 309.27 LOC/PM

2. Embedded Mode:
Effort = 3.6 * (320)^1.20
(320)^1.20 = 1024.0
Effort = 3.6 * 1024.0 = 3686.40 Person-Months (PM)

Time = 2.5 * (3686.40)^0.32
(3686.40)^0.32 = 13.82
Time = 2.5 * 13.82 = 34.55 Months (~2.88 Years)

Average Staff Size = Effort / Time = 3686.40 / 34.55 = 106.70 ≈ 107 Persons
Productivity = 320,000 / 3686.40 = 86.81 LOC/PM

Comparison Summary:
- Organic Mode: Effort = 1034.71 PM, Time = 35.12 Months, Staff = ~30 Persons.
- Embedded Mode: Effort = 3686.40 PM, Time = 34.55 Months, Staff = ~107 Persons.
Embedded mode requires significantly higher human resources (~3.5x) due to rigid hardware coupling, high reliability standards, and extensive verification overhead.`
  },

  // [3] ID:32878 (se-2080 Q10, 10 Marks)
  "32878": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Introduction to Online Bus Ticketing System</h4>
  <p>An <strong>Online Bus Ticketing System</strong> enables passengers to search inter-city routes, check seat layouts, book seats, execute digital payments (e-Sewa, Khalti, ConnectIPS), and download QR e-tickets, while allowing bus operators and administrators to manage fleet schedules, routes, fares, and view reservation manifests.</p>

  <h4>2. Use Case Diagram</h4>
  <p><strong>System Boundary:</strong> Online Bus Ticketing System</p>
  <p><strong>Actors:</strong></p>
  <ul>
    <li><strong>Passenger (Primary Actor):</strong> Searches routes, selects seats, books tickets, cancels tickets, and tracks buses.</li>
    <li><strong>Bus Operator / Conductor (Secondary Actor):</strong> Updates trip status, verifies passenger tickets, and checks boarding manifests.</li>
    <li><strong>System Administrator (Secondary Actor):</strong> Manages buses, routes, fare policies, and resolves disputes.</li>
    <li><strong>Payment Gateway (External System):</strong> Authorizes and processes electronic transactions.</li>
  </ul>

  <div class="diagram-box">
    <pre>
   +------------------------------------------------------------------------+
   |                  Online Bus Ticketing System                           |
   |                                                                        |
   |   (Search Routes & Buses) &lt;-----------------------+                    |
   |              |                                    |                    |
   |              v &lt;&lt;include&gt;&gt;                        |                    |
   |       (Select Seat)                               |                    |
   |              |                                    |                    |
   |              v &lt;&lt;include&gt;&gt;                        |                    |
   |       (Book Ticket)                               |                    |
   |              |                                    |                    |
   |              +-------&gt; (Make Online Payment) -----+---&gt; [Payment       |
   |              |                ^                   |      Gateway]      |
   |              | &lt;&lt;include&gt;&gt;    | &lt;&lt;extend&gt;&gt;        |                    |
   |              v                |                   |                    |
   |       (Download E-Ticket) (Apply Promo Code)      |                    |
   |                                                   |                    |
   |   (Cancel Booking)                                |                    |
   |          |                                        |                    |
   |          v &lt;&lt;include&gt;&gt;                            |                    |
   |   (Request Refund)                                |                    |
   |                                                   |                    |
   |   (Manage Routes & Fares) &lt;-----------------------+---&gt; [System Admin] |
   |   (Manage Fleet / Buses)  &lt;-----------------------+                    |
   |                                                   |                    |
   |   (Verify Boarding Ticket)&lt;-----------------------+---&gt; [Bus Conductor]|
   |   (View Passenger List)   &lt;-----------------------+                    |
   +------------------------------------------------------------------------+
         ^                                                                  
         |                                                                  
    [Passenger]                                                             
    </pre>
  </div>

  <h4>3. Class Diagram</h4>
  <p>The class diagram represents the static object-oriented structure of the ticketing domain, detailing attributes, operations, visibility, and relationships (association, multiplicity, aggregation/composition).</p>

  <div class="diagram-box">
    <pre>
+---------------------+        1        * +----------------------+
|        Route        |-------------------|       Schedule       |
+---------------------+                   +----------------------+
| - routeId: String   |                   | - scheduleId: String |
| - origin: String    |                   | - departureTime: Time|
| - destination:String|                   | - arrivalTime: Time  |
| - distanceKm: float |                   | - date: Date         |
| - baseFare: double  |                   | - status: String     |
+---------------------+                   +----------------------+
| + getDistance()     |                   | + isAvailable()      |
| + updateFare()      |                   | + cancelTrip()       |
+---------------------+                   +----------------------+
                                                     | 1
                                                     |
                                                     | assigns
                                                     v 1
+---------------------+        1        * +----------------------+
|      Passenger      |                   |         Bus          |
+---------------------+                   +----------------------+
| - passengerId:String|                   | - busNumber: String  |
| - name: String      |                   | - busType: String    |
| - email: String     |                   | - totalSeats: int    |
| - phone: String     |                   | - operatorName:String|
+---------------------+                   +----------------------+
| + register()        |                   | + getLayout()        |
| + login()           |                   | + updateStatus()     |
| + viewBookings()    |                   +----------------------+
+---------------------+                              | 1
           | 1                                       | has (Composition)
           |                                         v 1..*
           | books                        +----------------------+
           v *                            |         Seat         |
+---------------------+                   +----------------------+
|       Ticket        |                   | - seatNumber: String |
+---------------------+                   | - seatType: String   |
| - ticketPnr: String |                   | - isBooked: boolean  |
| - bookingDate: Date |                   | - seatFare: double   |
| - seatNumber: String|                   +----------------------+
| - totalAmount:double|                   | + reserveSeat()      |
| - status: String    |                   | + releaseSeat()      |
+---------------------+                   +----------------------+
| + confirmBooking()  |
| + cancelTicket()    |
| + generateQrCode()  |
+---------------------+
           | 1
           | requires
           v 1
+---------------------+
|       Payment       |
+---------------------+
| - transactionId: Str|
| - paymentMethod: Str|
| - amountPaid: double|
| - paymentStatus: Str|
| - timestamp: DateTime|
+---------------------+
| + processPayment()  |
| + issueRefund()     |
+---------------------+
    </pre>
  </div>

  <h4>4. Design Descriptions & Key Associations</h4>
  <ul>
    <li><strong>Composition between Bus and Seat:</strong> A Bus owns 1 to many Seats (1 to 1..*). If a bus record is removed, its associated seat layout is destroyed.</li>
    <li><strong>Association between Passenger and Ticket:</strong> One Passenger can hold zero to many (1 to *) Tickets over time.</li>
    <li><strong>One-to-One link between Ticket and Payment:</strong> Each confirmed ticket is associated with exactly one validated Payment transaction (1 to 1).</li>
    <li><strong>Schedule Linking Route and Bus:</strong> A Route specifies spatial paths, while Schedule binds a Bus to a specific Route for a designated date and departure time.</li>
  </ul>
</div>
    `.trim(),
    answerText: `Online Bus Ticketing System - Use Case and Class Diagrams

1. Use Case Diagram
Actors:
- Passenger (Primary): Search Routes, Select Seat, Book Ticket, Make Payment, Download Ticket, Cancel Ticket.
- Bus Operator/Conductor: Verify Boarding Ticket, View Passenger Manifest, Update Trip Status.
- System Administrator: Manage Buses, Manage Routes & Fares, Generate Reports.
- Payment Gateway (External): Process Payment, Handle Refunds.

Key Relationships:
- "Book Ticket" <<include>> "Select Seat" and "Make Payment".
- "Make Payment" <<extend>> "Apply Promo Code".
- "Cancel Booking" <<include>> "Request Refund".

2. Class Diagram
Classes & Relationships:
1. Route (routeId, origin, destination, distanceKm, baseFare)
   - Associated with Schedule (1 to *).
2. Schedule (scheduleId, departureTime, arrivalTime, date, status)
   - Links Route and Bus (1 to 1).
3. Bus (busNumber, busType, totalSeats, operatorName)
   - Composition with Seat (1 to 1..*).
4. Seat (seatNumber, seatType, isBooked, seatFare)
5. Passenger (passengerId, name, email, phone)
   - Books Ticket (1 to *).
6. Ticket (ticketPnr, bookingDate, seatNumber, totalAmount, status)
   - Associated with Payment (1 to 1).
7. Payment (transactionId, paymentMethod, amountPaid, paymentStatus, timestamp)

Multiplicity & Integrity:
- Bus has a composition relationship with Seat (seats cannot exist without a bus).
- Ticket has a strict 1-to-1 association with Payment for verified transactions.
- Passenger can have multiple active or past tickets (1 to *).`
  },

  // [4] ID:20697 (se-2076 Q3, 10 Marks)
  "20697": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Definition of Software Risk</h4>
  <p>A <strong>Software Risk</strong> is a potential future problem or unexpected event that may occur during the software development lifecycle, causing adverse impacts on project cost, delivery schedule, software quality, or business objectives. Mathematically, risk involves two characteristics: <strong>Probability (Likelihood)</strong> and <strong>Impact (Loss/Severity)</strong>.</p>

  <h4>2. Types of Risks in Software Projects</h4>
  <p>According to Ian Sommerville and Roger Pressman, software risks are classified into five major categories:</p>

  <ol>
    <li><strong>Project Risks:</strong>
      <p>Threaten the project budget, schedule, resources, or organizational structure.</p>
      <ul>
        <li><em>Schedule Slippage:</em> Inaccurate effort estimation leading to missed delivery milestones.</li>
        <li><em>Resource Unavailability:</em> Delays in acquiring essential development hardware or software licenses.</li>
        <li><em>Management Changes:</em> Organizational restructuring leading to shifted project priorities.</li>
      </ul>
    </li>

    <li><strong>Technical / Product Risks:</strong>
      <p>Threaten the quality, performance, correctness, or implementation feasibility of the software product.</p>
      <ul>
        <li><em>Requirements Ambiguity / Volatility:</em> Rapidly shifting scope or poorly understood business rules.</li>
        <li><em>Technology Novelty:</em> Using unproven third-party frameworks, immature APIs, or complex distributed architectures.</li>
        <li><em>Interface Incompatibility:</em> Difficulties integrating with legacy databases or external payment systems.</li>
      </ul>
    </li>

    <li><strong>Business Risks:</strong>
      <p>Threaten the commercial viability of the software being built.</p>
      <ul>
        <li><em>Market Risk:</em> A competing product launches earlier, rendering the system obsolete.</li>
        <li><em>Sales / Strategic Risk:</em> The product does not fit the overall corporate sales strategy.</li>
        <li><em>Budget Termination:</em> Upper management terminates funding due to economic downturns.</li>
      </ul>
    </li>

    <li><strong>People / Staff Risks:</strong>
      <p>Risks directly related to project personnel.</p>
      <ul>
        <li><em>Staff Turnover:</em> Key architects or lead developers resign mid-project, taking critical domain knowledge.</li>
        <li><em>Skills Deficiency:</em> Team members lack expertise in required technologies (e.g., cloud containerization, cryptography).</li>
        <li><em>Low Morale / Communication Breakdown:</em> Poor team collaboration causing integration bugs.</li>
      </ul>
    </li>

    <li><strong>External & Environmental Risks:</strong>
      <ul>
        <li>Changes in government legal regulations (e.g., GDPR, Nepal Electronic Transactions Act).</li>
        <li>Force majeure events (hardware damage, infrastructure failure, power/connectivity outages).</li>
      </ul>
    </li>
  </ol>

  <h4>3. Risk Management Process Overview</h4>
  <p>The structured risk management lifecycle consists of four iterative stages:</p>
  <div class="diagram-box">
    <pre>
[Risk Identification] --&gt; [Risk Analysis] --&gt; [Risk Planning] --&gt; [Risk Monitoring]
         ^                                                               |
         +---------------------------------------------------------------+
    </pre>
  </div>

  <h4>4. Detailed Explanation of the Risk Analysis Stage</h4>
  <p>The <strong>Risk Analysis Stage</strong> (also called <em>Risk Assessment</em>) evaluates each identified risk to determine its probability of occurrence and the severity of its consequences. The primary goal is to prioritize risks so that management can focus limited resources on high-exposure threats.</p>

  <h5>Step 1: Assessing Risk Probability (Likelihood)</h5>
  <p>The project team assigns a likelihood to each risk using qualitative or quantitative scales:</p>
  <ul>
    <li><strong>Very Low (&lt;10%)</strong></li>
    <li><strong>Low (10% - 30%)</strong></li>
    <li><strong>Moderate (30% - 60%)</strong></li>
    <li><strong>High (60% - 80%)</strong></li>
    <li><strong>Very High (&gt;80%)</strong></li>
  </ul>

  <h5>Step 2: Assessing Risk Impact (Consequence / Severity)</h5>
  <p>The potential damage if the risk materializes is categorized:</p>
  <ul>
    <li><strong>Catastrophic:</strong> Project failure, business termination, severe legal penalties.</li>
    <li><strong>Critical:</strong> Significant schedule delay (&gt;25%) or massive cost overrun.</li>
    <li><strong>Marginal:</strong> Minor delays or minor budget adjustments easily absorbed.</li>
    <li><strong>Negligible:</strong> Trivial impacts causing minor developer inconvenience.</li>
  </ul>

  <h5>Step 3: Calculating Risk Exposure (Quantitative Metric)</h5>
  <p>Risk Exposure (RE) provides a quantitative rating to objectively rank risks:</p>
  <div class="math-box">
    <p>$$\\text{Risk Exposure (RE)} = \\text{Probability of Occurrence } (P) \\times \\text{Cost of Loss } (C)$$</p>
  </div>
  <p><em>Example:</em> If the probability of a database server crash is $P = 0.20$ and the recovery cost is $C = USD 50,000$, then $\\text{RE} = 0.20 \\times 50,000 = USD 10,000$.</p>

  <h5>Step 4: Building the Risk Prioritization Matrix (Grid)</h5>
  <table class="tu-table">
    <thead>
      <tr>
        <th>Likelihood \\ Impact</th>
        <th>Catastrophic</th>
        <th>Critical</th>
        <th>Marginal</th>
        <th>Negligible</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>High / Very High</strong></td>
        <td style="background:#fee2e2; color:#991b1b; font-weight:bold;">CRITICAL ZONE (Priority 1)</td>
        <td style="background:#fef3c7; color:#92400e; font-weight:bold;">HIGH RISK (Priority 2)</td>
        <td>Moderate</td>
        <td>Low</td>
      </tr>
      <tr>
        <td><strong>Moderate</strong></td>
        <td style="background:#fef3c7; color:#92400e; font-weight:bold;">HIGH RISK (Priority 2)</td>
        <td>Moderate</td>
        <td>Moderate</td>
        <td>Low</td>
      </tr>
      <tr>
        <td><strong>Low / Very Low</strong></td>
        <td>Moderate</td>
        <td>Low</td>
        <td>Low</td>
        <td>Negligible</td>
      </tr>
    </tbody>
  </table>
  <p><strong>Outcome:</strong> A prioritized Risk Register that feeds directly into the <em>Risk Planning Stage</em> for Avoidance, Minimization, and Contingency strategies.</p>
</div>
    `.trim(),
    answerText: `Software Risks and Risk Analysis Stage

1. Software Risk Definition:
A software risk is an uncertain future event that, if it occurs, has negative consequences on project schedule, cost, quality, or viability. It combines Probability (likelihood) and Impact (loss).

2. Types of Software Risks:
1. Project Risks: Threaten budget, schedule, and team resources (e.g., estimation errors, resource unavailability).
2. Technical/Product Risks: Threaten functionality, quality, and architecture (e.g., ambiguous requirements, unproven technology).
3. Business Risks: Threaten commercial success (e.g., competitor launching first, loss of management backing).
4. People/Staff Risks: Personnel-related threats (e.g., key developer resignation, skill deficiencies).
5. External Risks: Regulatory compliance changes, legal mandates, or hardware supply chain disruptions.

3. Risk Management Process:
Risk Identification -> Risk Analysis -> Risk Planning -> Risk Monitoring.

4. Risk Analysis Stage in Detail:
Purpose: Quantify and rank identified risks to focus mitigation efforts on the most dangerous threats.

Key Steps:
1. Probability Estimation: Categorized from Very Low (<10%) to Very High (>80%).
2. Impact/Consequence Assessment: Classified into Catastrophic, Critical, Marginal, or Negligible.
3. Risk Exposure Calculation:
   RE = Probability (P) * Cost/Impact (C)
4. Risk Prioritization: Constructing a Risk Matrix (Likelihood vs. Impact) to rank risks into High-Priority (Immediate mitigation), Medium-Priority (Monitoring), and Low-Priority buckets.`
  },

  // [5] ID:20698 (se-2076 Q4, 10 Marks)
  "20698": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Introduction to Software Requirements</h4>
  <p>In Software Engineering, <strong>Requirements Engineering</strong> establishes the services that a customer requires from a system and the constraints under which it operates and is developed. Requirements are broadly classified into three fundamental categories:</p>
  <ol>
    <li><strong>Functional Requirements (FR)</strong></li>
    <li><strong>Non-Functional Requirements (NFR)</strong></li>
    <li><strong>Domain Requirements</strong></li>
  </ol>

  <h4>2. Functional Requirements (FR)</h4>
  <p><strong>Definition:</strong> Functional requirements state what the software system <em>must do</em>. They describe the system's behavioral features, services, calculations, data manipulations, business rules, inputs, outputs, and how the system responds to specific stimuli and abnormal conditions.</p>
  <h5>Key Characteristics:</h5>
  <ul>
    <li>Focuses on system functionality and user capabilities.</li>
    <li>Directly testable through test cases with distinct inputs and expected outputs.</li>
    <li>Modeled using Use Cases, User Stories, and Data Flow Diagrams (DFDs).</li>
  </ul>
  <h5>Examples (Banking System Context):</h5>
  <ul>
    <li><em>FR-1:</em> The system shall allow a customer to transfer funds between accounts upon two-factor OTP authentication.</li>
    <li><em>FR-2:</em> The system shall generate an itemized PDF bank statement at the end of each calendar month.</li>
    <li><em>FR-3:</em> If an incorrect PIN is entered three consecutive times, the ATM system shall temporarily freeze the card.</li>
  </ul>

  <h4>3. Non-Functional Requirements (NFR)</h4>
  <p><strong>Definition:</strong> Non-functional requirements specify <em>how well</em> the system should perform its functions. They define quality attributes, performance benchmarks, architectural characteristics, and operational constraints placed on the system services.</p>

  <h5>Classification of NFRs (Sommerville Taxonomy):</h5>
  <ol>
    <li><strong>Product Requirements:</strong>
      <ul>
        <li><em>Performance:</em> System must respond to account inquiries within 0.5 seconds under 1,000 concurrent requests.</li>
        <li><em>Reliability / Availability:</em> System must achieve 99.95% uptime (MTBF &gt; 1,000 operating hours).</li>
        <li><em>Usability:</em> A novice bank clerk shall complete customer registration within 3 minutes after 1 hour of training.</li>
        <li><em>Security:</em> All stored credentials and network traffic must be encrypted using AES-256 and TLS 1.3.</li>
      </ul>
    </li>
    <li><strong>Organizational Requirements:</strong>
      <ul>
        <li><em>Implementation Standards:</em> The application must be developed using ASP.NET Core 8 and C#.</li>
        <li><em>Delivery:</em> Incremental builds must be delivered every two-week sprint using CI/CD pipelines.</li>
      </ul>
    </li>
    <li><strong>External Requirements:</strong>
      <ul>
        <li><em>Legislative / Regulatory:</em> The system must comply with Nepal Rastra Bank (NRB) IT guidelines and Nepal Electronic Transactions Act.</li>
        <li><em>Ethical / Privacy:</em> Customer transaction histories must not be shared with third parties without explicit consent.</li>
      </ul>
    </li>
  </ol>

  <h4>4. Domain Requirements</h4>
  <p><strong>Definition:</strong> Domain requirements are derived directly from the <em>fundamental environment and operational domain</em> of the application, rather than from specific user requests. They reflect the mathematical models, physical laws, engineering rules, industry standards, or legal frameworks inherent to that industry.</p>
  <h5>Key Characteristics:</h5>
  <ul>
    <li>Failure to satisfy domain requirements makes the software useless or hazardous, even if all user functional requests are met.</li>
    <li>Domain specialists often assume these rules are common knowledge and may omit mentioning them explicitly.</li>
    <li>May manifest as functional rules or non-functional constraints.</li>
  </ul>
  <h5>Examples:</h5>
  <ul>
    <li><em>Train Control System:</em> "Because of train deceleration physics, the train braking system must calculate deceleration distance: $d = v^2 / (2a)$. The train cannot be commanded to stop in less than this distance."</li>
    <li><em>Accounting Software in Nepal:</em> "The system must automatically calculate VAT at 13% and deduct applicable Tax Deducted at Source (TDS) according to the Nepal Inland Revenue Department (IRD) billing guidelines."</li>
    <li><em>Medical Radiation Device:</em> "The radiation dose calculation must take into account tissue density and previous 24-hour absorption limits."</li>
  </ul>

  <h4>5. Comparison Table</h4>
  <table class="tu-table">
    <thead>
      <tr>
        <th>Attribute</th>
        <th>Functional Requirements</th>
        <th>Non-Functional Requirements</th>
        <th>Domain Requirements</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Focus</strong></td>
        <td><em>What</em> the system does (features, behaviors)</td>
        <td><em>How well</em> the system performs (quality, constraints)</td>
        <td>Rules inherent to the application's domain/industry</td>
      </tr>
      <tr>
        <td><strong>Primary Source</strong></td>
        <td>End users, business analysts, clients</td>
        <td>Architects, technical team, regulatory bodies</td>
        <td>Domain experts, industry standards, physics/math laws</td>
      </tr>
      <tr>
        <td><strong>Testability</strong></td>
        <td>Direct Pass/Fail unit and system testing</td>
        <td>Quantitative metric benchmarks (latency, uptime)</td>
        <td>Domain compliance validation & formal verification</td>
      </tr>
      <tr>
        <td><strong>Failure Impact</strong></td>
        <td>Missing feature, localized bug</td>
        <td>System slow, unusable, insecure, or rejected</td>
        <td>System physically dangerous or legally invalid</td>
      </tr>
    </tbody>
  </table>
</div>
    `.trim(),
    answerText: `Functional, Non-Functional, and Domain Requirements

1. Functional Requirements (FR):
Definition: Statements of services the system should provide, how the system should react to particular inputs, and how the system should behave in particular situations.
Focus: "What" the system does.
Examples:
- FR-1: The system shall permit users to transfer money between accounts.
- FR-2: The system shall generate monthly billing reports in PDF format.
- FR-3: The system shall send an SMS verification code during login.

2. Non-Functional Requirements (NFR):
Definition: Constraints on the services or functions offered by the system, including timing constraints, quality attributes, and standards.
Focus: "How well" the system performs.
Taxonomy:
- Product Requirements: Usability, Efficiency (response time < 1 sec), Reliability (99.9% uptime), Portability.
- Organizational Requirements: Standards compliance (C# / .NET), delivery deadlines, documentation.
- External Requirements: Legislative mandates (Nepal Privacy Act, NRB guidelines), ethical considerations.

3. Domain Requirements:
Definition: Requirements that are derived from the application domain of the system rather than from specific user needs. They represent the physics, mathematics, regulations, or nature of the problem domain.
Characteristics:
- If domain requirements are not satisfied, the system cannot function properly in that domain.
Examples:
- Railway System: Braking distance calculation based on train mass and velocity physics: d = v^2 / (2a).
- Tax System: Automatic deduction of 13% VAT and TDS in compliance with Nepal Inland Revenue Department rules.

Summary Comparison:
- Functional: Features & actions (e.g., Book Seat).
- Non-Functional: Quality constraints (e.g., Transaction completed in < 2 seconds).
- Domain: Environment constraints (e.g., Double-entry bookkeeping ledger integrity).`
  },

  // [6] ID:20699 (se-2076 Q5, 10 Marks)
  "20699": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Introduction to Rapid Prototyping</h4>
  <p><strong>Rapid Prototyping</strong> is a software development methodology in which a working model (prototype) of the proposed system is constructed rapidly to demonstrate concepts, explore requirements, validate system architecture, and solicit immediate stakeholder feedback.</p>
  <p>In modern software engineering, rapid prototyping resolves requirement ambiguities early, reducing the risk of developing expensive, unwanted features.</p>

  <h4>2. Prototyping Approaches</h4>
  <ul>
    <li><strong>Evolutionary Prototyping:</strong> The prototype begins with well-understood requirements and is incrementally refined and refactored into the final production system.</li>
    <li><strong>Throwaway Prototyping:</strong> The prototype is developed purely to elicit unclear requirements and explore UI concepts, after which it is discarded and the production system is built using formal specifications.</li>
  </ul>

  <h4>3. Rapid Prototyping Techniques</h4>
  <p>Several software techniques are used to build prototypes rapidly without the overhead of complete production engineering:</p>

  <ol>
    <li><strong>Executable Prototyping with High-Level Dynamic Languages:</strong>
      <p>Using dynamically typed, feature-rich languages (such as Python, JavaScript/Node.js, Ruby) that allow rapid assembly of data models and backend logic.</p>
      <ul>
        <li><em>Why it is rapid:</em> Automatic memory management, concise syntax, and massive package ecosystems (npm, PyPI) allow writing 80% less code than C++ or Java.</li>
        <li><em>Trade-off:</em> Performance and compile-time type safety are compromised in favor of velocity.</li>
      </ul>
    </li>

    <li><strong>Visual Programming and UI / Screen Generators:</strong>
      <p>Tools that generate interactive user interfaces through drag-and-drop canvases and low-code builders.</p>
      <ul>
        <li><em>Mechanisms:</em> Modern frameworks (e.g., Figma, Flutter Flow, Retool) generate functional layouts, forms, buttons, and responsive views without writing manual HTML/CSS.</li>
        <li><em>Application:</em> Allows clients to experience user journeys, menu flows, and dashboard reporting early.</li>
      </ul>
    </li>

    <li><strong>Component-Based Assembly & COTS (Commercial Off-The-Shelf) Reuse:</strong>
      <p>Building prototypes by stitching together pre-existing software components, microservices, and third-party SaaS APIs.</p>
      <ul>
        <li><em>Examples:</em> Integrating Firebase for authentication, Stripe/Khalti for payment, Mapbox for GPS tracking, and Bootstrap for styling instead of building custom services.</li>
        <li><em>Benefit:</em> Enables assembling a full end-to-end prototype in days rather than months.</li>
      </ul>
    </li>

    <li><strong>Database-Centric Fourth-Generation Languages (4GL):</strong>
      <p>Declarative database frameworks that automatically generate CRUD (Create, Read, Update, Delete) screens, search filters, and reports directly from relational schema definitions.</p>
      <ul>
        <li><em>Examples:</em> Ruby on Rails scaffolding, Django Admin, ASP.NET Core dynamic scaffolding.</li>
      </ul>
    </li>

    <li><strong>Paper Prototyping and Storyboarding (Low-Fidelity):</strong>
      <p>Non-code technique where designers sketch UI screens, buttons, and navigation flows on paper, mockups, or whiteboards.</p>
      <ul>
        <li><em>Advantage:</em> Costs practically nothing, can be changed in seconds during an interview, and encourages honest user critique without cognitive attachment to polished visuals.</li>
      </ul>
    </li>
  </ol>

  <h4>4. Advantages and Limitations of Rapid Prototyping</h4>
  <table class="tu-table">
    <thead>
      <tr>
        <th>Advantages</th>
        <th>Limitations / Challenges</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Clarifies ambiguous and shifting user requirements early.</td>
        <td>Client may mistake prototype for the finished product.</td>
      </tr>
      <tr>
        <td>Increases user engagement and stakeholder confidence.</td>
        <td>Developers may be tempted to deploy unmaintainable throwaway code.</td>
      </tr>
      <tr>
        <td>Detects design flaws and interface mismatches before full coding.</td>
        <td>Non-functional aspects (security, scaling) are often ignored.</td>
      </tr>
      <tr>
        <td>Provides tangible proof-of-concept for investors.</td>
        <td>Feature creep if iteration boundaries are not strictly managed.</td>
      </tr>
    </tbody>
  </table>
</div>
    `.trim(),
    answerText: `Rapid Prototyping Techniques in Software Engineering

1. Definition:
Rapid prototyping is a software development approach where an executable model of the system is quickly constructed to clarify requirements, test feasibility, and gather user feedback.

2. Prototyping Approaches:
- Evolutionary Prototyping: Prototype is iteratively enhanced into the final production software.
- Throwaway Prototyping: Prototype is used solely to discover requirements and is discarded once understood.

3. Rapid Prototyping Techniques:
1. High-Level Dynamic Languages: Using languages like Python, JavaScript, or Ruby to build working logic rapidly due to high abstraction, dynamic typing, and extensive libraries.
2. Visual UI Builders & Screen Generators: Utilizing low-code/no-code visual tools (Figma, Retool) to rapidly lay out screens, navigation paths, and user forms.
3. Component-Based Assembly (COTS): Assembling existing off-the-shelf components, open-source libraries, and third-party APIs (Firebase Auth, Khalti payment) to create end-to-end flows quickly.
4. 4GL Database Scaffolding: Frameworks (Django Admin, Rails, ASP.NET Scaffolding) that auto-generate CRUD screens directly from database schemas.
5. Paper Prototyping: Hand-drawn wireframes and storyboards for immediate, low-cost usability validation.

4. Trade-offs:
- Pros: Requirement clarification, reduced risk, early user buy-in.
- Cons: Temptation to push prototype code to production, ignoring non-functional attributes (security, scalability).`
  },

  // [7] ID:20700 (se-2076 Q6, 10 Marks)
  "20700": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. What is Formal Specification?</h4>
  <p><strong>Formal Specification</strong> is the use of mathematical notation, formal logic (first-order predicate calculus, set theory), and rigorous semantics to describe the intended behavior, state space, and properties of a software system without detailing its physical implementation.</p>
  
  <h5>Key Motivations & Characteristics:</h5>
  <ul>
    <li><strong>Unambiguity:</strong> Natural language specifications (English) are prone to ambiguity, contradictions, and misunderstandings; formal specifications have precise mathematical meanings.</li>
    <li><strong>Proof of Correctness:</strong> Allows formal verification and mathematical theorem proving that the code strictly adheres to the specification.</li>
    <li><strong>Critical Systems:</strong> Widely employed in safety-critical, security-critical, and mission-critical domains (aerospace avionics, railway interlocks, nuclear reactors, cryptographic protocols).</li>
  </ul>

  <h5>Classification of Formal Methods:</h5>
  <ul>
    <li><strong>Model-Based Specifications:</strong> Define system state in terms of mathematical objects (sets, functions, sequences). Operations specify state transitions using pre- and post-conditions (e.g., <em>Z notation</em>, <em>VDM</em>, <em>B-Method</em>).</li>
    <li><strong>Algebraic Specifications:</strong> Define system behavior by specifying relationships between operations through axioms and equations (e.g., <em>Larch</em>, <em>OBJ</em>).</li>
  </ul>

  <h4>2. Interface Specification in Detail</h4>
  <p>An <strong>Interface Specification</strong> is a formal contract between software components (subsystems, modules, or services). It precisely defines the services exported by a component and the assumptions under which those services operate, ensuring seamless integration and preventing hidden interface bugs.</p>

  <h5>Core Components of an Interface Specification:</h5>
  <ol>
    <li><strong>Operation Signature:</strong>
      <p>Specifies the name of the operation, input parameter types, and return value types.</p>
      <code>OperationName(param1: Type1, param2: Type2) : ReturnType</code>
    </li>
    <li><strong>Pre-Conditions (<code>pre(op)</code>):</strong>
      <p>Predicates that <em>must be TRUE</em> prior to invoking the operation. The calling module is responsible for guaranteeing the pre-condition.</p>
    </li>
    <li><strong>Post-Conditions (<code>post(op)</code>):</strong>
      <p>Predicates that the operation guarantees to make <em>TRUE upon completion</em>, provided the pre-condition was met. It defines the state change.</p>
    </li>
    <li><strong>Invariants (<code>inv</code>):</strong>
      <p>A condition that must remain true for the module across all observable states (before and after every method call).</p>
    </li>
    <li><strong>Exception Conditions:</strong>
      <p>Specific error states and exceptions raised if pre-conditions are violated.</p>
    </li>
  </ol>

  <h4>3. Concrete Example: Formal Interface Specification of a Bank Account (Z-Style / Hoare Logic)</h4>

  <div class="code-box">
    <pre><code>MODULE: BankAccount

STATE:
  accountNumber : Integer
  balance       : Real
  isActive      : Boolean

INVARIANT:
  inv: balance &gt;= 0.00  -- No negative balance permitted (no overdraft)
       accountNumber &gt; 0

OPERATIONS:

  1. Deposit(amount: Real)
     pre:  isActive == True AND amount &gt; 0.00
     post: balance == balance_old + amount
     exc:  InvalidAmountException if amount &lt;= 0.00
           AccountInactiveException if isActive == False

  2. Withdraw(amount: Real)
     pre:  isActive == True AND amount &gt; 0.00 AND balance &gt;= amount
     post: balance == balance_old - amount
     exc:  InsufficientFundsException if amount &gt; balance
           InvalidAmountException if amount &lt;= 0.00

  3. GetBalance() : Real
     pre:  isActive == True
     post: result == balance AND balance == balance_old (No side effects)</code></pre>
  </div>

  <h4>4. Design by Contract (DbC)</h4>
  <p>Bertrand Meyer formalized interface specification into <strong>Design by Contract (DbC)</strong>:</p>
  <ul>
    <li>The client must satisfy the <strong>pre-condition</strong> (client obligation).</li>
    <li>The supplier guarantees the <strong>post-condition</strong> (supplier benefit).</li>
    <li>Neither party needs to handle what the other is contracted to do, resulting in clean, robust object-oriented code without defensive clutter.</li>
  </ul>
</div>
    `.trim(),
    answerText: `Formal Specification and Interface Specification

1. Formal Specification:
Definition: The use of mathematical notations (set theory, predicate logic) to rigorously define what a system does without ambiguity or implementation bias.
Why used: Eliminates natural language ambiguity, allows mathematical proof of correctness, essential for safety-critical domains (avionics, medical devices).
Types:
- Model-Based: Specifies states and transitions via pre/post conditions (Z, VDM).
- Algebraic: Specifies behavior through axioms and equations (Larch).

2. Interface Specification:
Definition: A formal contract specifying the boundaries and interaction rules between software components/modules.

Core Components:
1. Signature: Method name, input parameters, and return types.
2. Pre-condition (pre): Conditions that must hold true before calling the method (Caller's responsibility).
3. Post-condition (post): Conditions guaranteed to be true after execution (Callee's guarantee).
4. Invariants (inv): System rules that must never be violated at any state.
5. Exceptions: Error handling specifications.

Example (Bank Account Contract):
- Invariant: balance >= 0
- Operation: Withdraw(amount: Real)
  - pre: isActive == True AND amount > 0 AND amount <= balance
  - post: balance == balance_old - amount
  - exceptions: InsufficientFundsException when amount > balance.

Design by Contract (DbC):
Conceptualized by Bertrand Meyer, treating component interactions as binding legal contracts based on pre-conditions, post-conditions, and class invariants.`
  },

  // [8] ID:20701 (se-2076 Q7, 10 Marks)
  "20701": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Introduction to Software Architecture</h4>
  <p><strong>Software Architecture</strong> is the high-level structure of a system, comprising software elements, the externally visible properties of those elements, and the relationships among them. The architectural design process links requirements engineering to detailed design.</p>

  <h4>2. Activities of the Architectural Design Process</h4>
  <p>According to standard software engineering practices (Sommerville), the architectural design process involves four core interrelated activities:</p>

  <ol>
    <li><strong>System Structuring:</strong>
      <p>The system is decomposed into a set of principal subsystems, and the structural communications between these subsystems are defined.</p>
      <ul>
        <li>Subsystems represent independent operational units (e.g., Billing Subsystem, Inventory Subsystem).</li>
        <li>Common structural styles include: Repository model, Client-Server model, and Layered model.</li>
      </ul>
    </li>

    <li><strong>Control Modeling:</strong>
      <p>Establishes the control relationships between parts of the system. It governs how execution flow is coordinated.</p>
      <ul>
        <li><em>Centralized Control:</em> One subsystem has overall control (e.g., Call-Return model, Manager model).</li>
        <li><em>Event-Driven Control:</em> Subsystems respond to external events generated by other subsystems (e.g., Broadcast model, Interrupt-driven systems).</li>
      </ul>
    </li>

    <li><strong>Modular Decomposition:</strong>
      <p>Identified subsystems are further broken down into discrete modules, classes, and sub-packages.</p>
      <ul>
        <li>Models include Object-Oriented decomposition and Function-Oriented (Data Flow) decomposition.</li>
      </ul>
    </li>

    <li><strong>Domain-Specific Architecture Evaluation:</strong>
      <p>Evaluating trade-offs among non-functional requirements (e.g., security vs. performance, maintainability vs. latency) using frameworks like ATAM (Architecture Tradeoff Analysis Method).</p>
    </li>
  </ol>

  <h4>3. The Abstract Machine Model (Layered Architecture)</h4>
  <p>The <strong>Abstract Machine Model</strong> (commonly known as <em>Layered Architecture</em>) organizes a software system into a hierarchy of layers. Each layer provides a set of services that form an "abstract machine" for the layer directly above it.</p>

  <div class="diagram-box">
    <pre>
+-------------------------------------------------------+
|        Layer 4: User Interface & Presentation         |  (Top Layer)
+-------------------------------------------------------+
                           |
                           v (uses services of)
+-------------------------------------------------------+
|        Layer 3: Core Business Logic & Rules           |
+-------------------------------------------------------+
                           |
                           v (uses services of)
+-------------------------------------------------------+
|        Layer 2: Middleware & Data Access Layer        |
+-------------------------------------------------------+
                           |
                           v (uses services of)
+-------------------------------------------------------+
|        Layer 1: OS, Hardware & Database Engine        |  (Bottom Layer)
+-------------------------------------------------------+
    </pre>
  </div>

  <h5>Key Principles:</h5>
  <ul>
    <li><strong>Separation of Concerns:</strong> Lower layers provide general-purpose services (e.g., database storage, networking); upper layers provide application-specific logic.</li>
    <li><strong>Strict Layering:</strong> Layer $N$ only invokes services provided by Layer $N-1$.</li>
    <li><strong>Information Hiding:</strong> A layer can be completely replaced or refactored (e.g., switching from Oracle to PostgreSQL) without impacting upper layers, as long as the exposed abstract interface remains intact.</li>
  </ul>

  <h5>Advantages and Disadvantages:</h5>
  <table class="tu-table">
    <thead>
      <tr>
        <th>Advantages</th>
        <th>Disadvantages</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Modularity & Maintainability:</strong> Clear boundaries make debugging and updates straightforward.</td>
        <td><strong>Performance Overhead:</strong> Requests must pass through multiple layers, introducing latency.</td>
      </tr>
      <tr>
        <td><strong>Reusability & Portability:</strong> Lower layers can be reused across different applications.</td>
        <td><strong>Difficulty in Layer Assignment:</strong> Complex features may span multiple layers awkwardly.</td>
      </tr>
    </tbody>
  </table>
</div>
    `.trim(),
    answerText: `Architectural Design Process Activities and Abstract Machine Model

1. Architectural Design Overview:
The stage in software design that identifies the major structural subsystems and their interaction frameworks.

2. Activities of Architectural Design:
1. System Structuring: Partitioning the whole system into major autonomous subsystems (Client-Server, Repository, Pipe & Filter).
2. Control Modeling: Establishing how control flows between components (Centralized Manager vs. Event-Driven Broadcast).
3. Modular Decomposition: Breaking subsystems into cohesive modules and classes.
4. Evaluation: Assessing architectural candidates against quality attributes (ATAM).

3. Abstract Machine Model (Layered Architecture):
Concept: Organizes software into hierarchical layers where each layer provides an abstract machine to the layer above it.

Structure:
- Layer 4 (Top): User Interface / Presentation Layer.
- Layer 3: Application / Business Logic Layer.
- Layer 2: Middleware / Data Access Layer.
- Layer 1 (Bottom): OS, Database, and Hardware Infrastructure.

Benefits:
- High maintainability and separation of concerns.
- Layer replacement without impacting upper layers (e.g., swapping database engines).
Drawbacks:
- Performance penalty due to multi-layer request routing.`
  },

  // [9] ID:20702 (se-2076 Q8, 10 Marks)
  "20702": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. What is Modular Decomposition?</h4>
  <p><strong>Modular Decomposition</strong> is the process of breaking a complex software subsystem into smaller, self-contained, and manageable units called <strong>modules</strong>. Each module encapsulates a specific sub-function, data structure, or behavior.</p>

  <h5>Guiding Principles of Modularization:</h5>
  <ul>
    <li><strong>High Cohesion:</strong> All elements within a module work closely together to perform a single, well-defined task.</li>
    <li><strong>Low Coupling:</strong> Modules have minimal interdependencies, communicating through well-defined, minimal interfaces.</li>
    <li><strong>Information Hiding (David Parnas):</strong> A module conceals its internal implementation details and data structures from other modules.</li>
  </ul>

  <h4>2. Object-Oriented Model of Decomposition</h4>
  <p>In the <strong>Object-Oriented (OO) Model of Decomposition</strong>, the system is decomposed into a collection of interacting, autonomous entities called <strong>Objects</strong>. Each object encapsulates both <strong>State (data attributes)</strong> and <strong>Behavior (methods/operations)</strong>.</p>

  <div class="diagram-box">
    <pre>
   +-------------------------------------------------------------+
   |                       Object-Oriented View                  |
   |                                                             |
   |    +--------------------+            +------------------+   |
   |    |    StudentObject   |            |   CourseObject   |   |
   |    +--------------------+            +------------------+   |
   |    | - studentId        |            | - courseCode     |   |
   |    | - gpa              |            | - credits        |   |
   |    +--------------------+            +------------------+   |
   |    | + enroll()         |---enrolled-| + getSyllabus()  |   |
   |    | + payFee()         |   in       | + assignGrade()  |   |
   |    +--------------------+            +------------------+   |
   +-------------------------------------------------------------+
    </pre>
  </div>

  <h5>Core Pillars of OO Decomposition:</h5>
  <ol>
    <li><strong>Abstraction:</strong> Modeling essential domain characteristics while filtering out irrelevant background details.</li>
    <li><strong>Encapsulation:</strong> Bundling state and methods together and restricting direct external modification via access specifiers (private, protected, public).</li>
    <li><strong>Inheritance:</strong> Reusing common properties through hierarchical generalizations (e.g., <code>Professor</code> and <code>Student</code> inherit from <code>Person</code>).</li>
    <li><strong>Polymorphism:</strong> Allowing different objects to respond to the same message in specialized ways (e.g., <code>shape.draw()</code> behaves differently for <code>Circle</code> and <code>Rectangle</code>).</li>
  </ol>

  <h4>3. Comparison: Object-Oriented vs. Function-Oriented Decomposition</h4>
  <table class="tu-table">
    <thead>
      <tr>
        <th>Aspect</th>
        <th>Object-Oriented Decomposition</th>
        <th>Function-Oriented (Data Flow) Decomposition</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Primary Unit</strong></td>
        <td>Objects & Classes (Data + Methods bundled)</td>
        <td>Functions / Procedures (Data & Functions separated)</td>
      </tr>
      <tr>
        <td><strong>State Management</strong></td>
        <td>Decentralized; each object manages its own private state</td>
        <td>Centralized; shared global data structures pass through functions</td>
      </tr>
      <tr>
        <td><strong>Change Impact</strong></td>
        <td>Local; internal modifications don't affect other objects</td>
        <td>Cascading; changing a data structure breaks many functions</td>
      </tr>
      <tr>
        <td><strong>Real-World Mapping</strong></td>
        <td>Direct mapping to real-world domain entities</td>
        <td>Abstract mapping to algorithmic transformation steps</td>
      </tr>
    </tbody>
  </table>

  <h4>4. Steps in OO Decomposition</h4>
  <ol>
    <li>Identify candidate classes from requirements nouns (e.g., Customer, Order, Product).</li>
    <li>Define attributes and responsibilities for each class.</li>
    <li>Establish relationships (association, multiplicity, inheritance, aggregation).</li>
    <li>Define message-passing protocols through interfaces.</li>
  </ol>
</div>
    `.trim(),
    answerText: `Modular Decomposition and Object-Oriented Decomposition

1. Modular Decomposition:
The process of dividing software into independent, cohesive modules to manage complexity.
Key Goals:
- High Cohesion: Focused on a single responsibility.
- Low Coupling: Minimal dependency between modules.
- Information Hiding: Internal data and algorithms are hidden behind public interfaces.

2. Object-Oriented Model of Decomposition:
Decomposes a system into collaborating autonomous objects encapsulating both data (state) and methods (behavior).

Pillars:
1. Abstraction: Emphasizing essential features.
2. Encapsulation: Bundling data and code, hiding internal variables.
3. Inheritance: Generalization/specialization hierarchies.
4. Polymorphism: Same interface, different underlying implementations.

Comparison with Functional Decomposition:
- OO: Data and operations packaged together; change impact is localized; models real-world domain concepts.
- Functional: Functions operate on separate data streams; changing shared data structures cascades through all functions.`
  },

  // [10] ID:20703 (se-2076 Q9, 10 Marks)
  "20703": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Importance of Use Case Diagrams in Object-Oriented Development</h4>
  <p>In Object-Oriented Development (OOD) and the Unified Software Development Process (UP), <strong>Use Case Diagrams</strong> serve as the primary requirement-modeling artifact. They offer several advantages:</p>
  <ul>
    <li><strong>User-Centric Boundary Definition:</strong> Clearly defines the boundary of the system and depicts which external entities (actors) interact with it.</li>
    <li><strong>Drives Subsequent OO Phases (Use-Case Driven Process):</strong>
      <ul>
        <li>Each use case drives the discovery of domain classes (Boundary, Control, and Entity classes in CRC modeling).</li>
        <li>Forms the direct baseline for constructing UML Sequence Diagrams, Collaboration Diagrams, and Statecharts.</li>
      </ul>
    </li>
    <li><strong>Basis for Verification & Acceptance Testing:</strong> Each use case scenario directly translates into system test cases with clear acceptance criteria.</li>
    <li><strong>Project Planning & Sprint Estimation:</strong> Use cases form natural planning units for incremental delivery sprints.</li>
  </ul>

  <h4>2. Use Case Diagram for Library Management System</h4>
  <p><strong>System Boundary:</strong> Library Management System (LMS)</p>
  <p><strong>Actors:</strong></p>
  <ul>
    <li><strong>Member (Student / Faculty):</strong> Searches catalog, borrows books, returns books, pays fines.</li>
    <li><strong>Librarian:</strong> Issues books, returns books, catalogues new books, manages overdue items.</li>
    <li><strong>System Administrator:</strong> Manages accounts, updates library policies, generates system reports.</li>
  </ul>

  <div class="diagram-box">
    <pre>
   +------------------------------------------------------------------------+
   |                      Library Management System                         |
   |                                                                        |
   |   (Search Book Catalog) &lt;-----------------------+                      |
   |              |                                  |                      |
   |              v &lt;&lt;extend&gt;&gt;                       |                      |
   |       (Reserve Book)                            |                      |
   |                                                 |                      |
   |   (Borrow / Issue Book) &lt;-----------------------+---&gt; [Librarian]      |
   |              |                                  |          ^           |
   |              v &lt;&lt;include&gt;&gt;                      |          |           |
   |       (Verify Member ID)                        |          |           |
   |                                                 |          |           |
   |   (Return Book) &lt;-------------------------------+----------+           |
   |          |                                                             |
   |          v &lt;&lt;extend&gt;&gt;                                                  |
   |   (Pay Overdue Fine)                                                   |
   |                                                                        |
   |   (Renew Book Loan)                                                    |
   |                                                                        |
   |   (Add / Update Books) &lt;----------------------------- [Librarian]      |
   |   (Generate Overdue Notice) &lt;------------------------ [Librarian]      |
   |                                                                        |
   |   (Manage Member Accounts) &lt;------------------------- [System Admin]   |
   |   (Generate System Reports)&lt;------------------------- [System Admin]   |
   +------------------------------------------------------------------------+
         ^                                                                  
         |                                                                  
     [Member]                                                               
    </pre>
  </div>

  <h4>3. Detailed Relationships in the Diagram</h4>
  <ul>
    <li><strong><code>&lt;&lt;include&gt;&gt;</code> Relationship:</strong> The <em>(Borrow Book)</em> use case unconditionally includes <em>(Verify Member ID)</em>. Borrowing cannot proceed without verifying the borrower's identity.</li>
    <li><strong><code>&lt;&lt;extend&gt;&gt;</code> Relationship:</strong> The <em>(Pay Overdue Fine)</em> use case extends <em>(Return Book)</em> conditionally—only when the book is returned past its due date.</li>
    <li><strong>Secondary Actor Interaction:</strong> The <em>Librarian</em> participates in <em>(Borrow Book)</em> and <em>(Return Book)</em> to perform physical check-in and check-out.</li>
  </ul>
</div>
    `.trim(),
    answerText: `Importance of Use Case Diagram and Library System Use Case Diagram

1. Importance in Object-Oriented Development:
- Defines System Scope: Sets the boundary between the software and external actors.
- Drives Architecture: Forms the basis of Use-Case Driven Design (identifying classes, sequence diagrams, and test scenarios).
- Communication Bridge: Serves as a shared, understandable diagram between non-technical stakeholders and developers.
- Acceptance Testing: Every use case represents a concrete testable feature.

2. Library Management System Use Case Diagram:
Actors:
- Member (Student/Teacher)
- Librarian
- System Administrator

Use Cases & Relationships:
1. Search Catalog (Member, Librarian)
2. Reserve Book <<extend>> Search Catalog
3. Borrow Book (Member & Librarian) <<include>> Verify Member ID
4. Return Book (Member & Librarian)
5. Pay Overdue Fine <<extend>> Return Book (executed only if overdue)
6. Renew Book Loan (Member)
7. Add/Update Books (Librarian)
8. Generate Overdue Notices (Librarian)
9. Manage Member Accounts (Administrator)
10. Generate System Audit Reports (Administrator)`
  },

  // [11] ID:20704 (se-2076 Q10, 10 Marks)
  "20704": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. What is Cleanroom Software Development?</h4>
  <p><strong>Cleanroom Software Development</strong> is a software engineering methodology developed by Harlan Mills and his colleagues at IBM. It is derived from semiconductor manufacturing cleanrooms, where particulate impurities are prevented rather than cleaned up after fabrication.</p>
  <p>In software, Cleanroom emphasizes <strong>defect prevention rather than defect detection</strong>. It replaces traditional developer unit-testing and debugging with mathematical verification of formal specifications and certifies software reliability through statistical usage testing.</p>

  <h4>2. Core Characteristics of Cleanroom Software Development</h4>
  <ol>
    <li><strong>Formal Specification Using Box Structures:</strong>
      <p>Cleanroom models software systems as state machines using three hierarchical box structures:</p>
      <ul>
        <li><strong>Black Box:</strong> Defines external system behavior purely in terms of input stimulus history and responses, hiding state.</li>
        <li><strong>State Box:</strong> Encapsulates state data and history transitions necessary to maintain behavior between stimuli.</li>
        <li><strong>Clear Box:</strong> Replaces state transitions with detailed procedural algorithms and control structures.</li>
      </ul>
    </li>

    <li><strong>Rigorous Mathematical Correctness Verification:</strong>
      <p>Developers <strong>do not compile or execute code for unit testing</strong>. Instead, software designs and implementations are mathematically verified using formal correctness proofs and structured inspections before any compilation occurs.</p>
    </li>

    <li><strong>Independent Statistical Usage Testing:</strong>
      <p>Testing is conducted exclusively by an independent certification team. They test the software against an <strong>Operational Usage Profile</strong> (a statistical probability model representing how end-users actually execute the software in production).</p>
    </li>

    <li><strong>Statistical Quality Certification (Reliability Modeling):</strong>
      <p>Rather than counting bug counts, Cleanroom certifies the system's <strong>Mean Time to Failure (MTTF)</strong> based on statistical failure rates observed during operational testing.</p>
    </li>

    <li><strong>Incremental Development:</strong>
      <p>The system is developed in small, pipeline increments. Each increment is formally verified, certified, and integrated continuously.</p>
    </li>
  </ol>

  <h4>3. Cleanroom Development Process Lifecycle</h4>
  <div class="diagram-box">
    <pre>
[Requirements Definition]
          |
          v
[Box Structure Formal Specification]
          |
          v
[Formal Correctness Verification &amp; Code Review] &lt;-- (NO UNIT TESTING BY DEVELOPERS)
          |
          v
[First Compilation]
          |
          v
[Statistical Usage Testing (Operational Profiles)]
          |
          v
[Reliability Certification (MTTF Certified)]
    </pre>
  </div>

  <h4>4. Cleanroom vs. Traditional Software Development</h4>
  <table class="tu-table">
    <thead>
      <tr>
        <th>Feature</th>
        <th>Cleanroom Software Development</th>
        <th>Traditional Development</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Primary Goal</strong></td>
        <td>Zero-defect software via defect prevention</td>
        <td>Defect detection and removal through testing</td>
      </tr>
      <tr>
        <td><strong>Developer Testing</strong></td>
        <td>None (Prohibited); relies on formal verification</td>
        <td>Extensive unit testing and debugging by programmers</td>
      </tr>
      <tr>
        <td><strong>Testing Approach</strong></td>
        <td>Statistical usage testing based on user profiles</td>
        <td>White-box path testing, functional boundary testing</td>
      </tr>
      <tr>
        <td><strong>Quality Metric</strong></td>
        <td>Mathematically certified MTTF (Reliability)</td>
        <td>Defect density (bugs found / KLOC)</td>
      </tr>
    </tbody>
  </table>
</div>
    `.trim(),
    answerText: `Cleanroom Software Development

1. Definition:
Cleanroom software development (pioneered by Harlan Mills at IBM) is a software development methodology focused on defect prevention rather than defect removal. Borrowed from semiconductor cleanrooms, its goal is zero-defect software.

2. Key Characteristics:
1. Formal Specification with Box Structures:
   - Black Box: External view (stimulus -> response).
   - State Box: Internal state and stimulus history.
   - Clear Box: Algorithmic procedural implementation.
2. Formal Verification Instead of Unit Testing: Developers verify correctness mathematically via team reviews; they do not write unit tests or debug.
3. Incremental Development: System delivered in certified functional increments.
4. Statistical Usage Testing: Conducted by an independent team using operational profiles that model realistic user usage.
5. Reliability Certification: Software quality is certified as Mean Time To Failure (MTTF) using mathematical reliability growth models.

3. Cleanroom vs. Traditional:
- Cleanroom: Defect prevention, formal correctness proofs, statistical profile testing, zero-defect target.
- Traditional: Defect removal, code-and-fix debugging, developer unit tests, bug-count tracking.`
  },

  // [12] ID:20705 (se-2076 Q11, 10 Marks)
  "20705": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Introduction to Path Testing</h4>
  <p><strong>Path Testing</strong> is a fundamental structural (white-box) testing technique whose objective is to design test cases that ensure <strong>every independent execution path</strong> through a program's control flow graph is traversed at least once.</p>

  <h4>2. Cyclomatic Complexity (McCabe's Metric)</h4>
  <p>Thomas McCabe introduced <strong>Cyclomatic Complexity</strong>, $V(G)$, to quantify the logical complexity of a program and establish an upper bound on the number of linearly independent paths needed for full branch coverage.</p>
  <p>Cyclomatic complexity can be computed in three equivalent ways:</p>
  <ol>
    <li>$$V(G) = E - N + 2P$$ (where $E$ = number of edges, $N$ = number of nodes, $P$ = connected components, typically $P=1$).</li>
    <li>$$V(G) = P_{\\text{pred}} + 1$$ (where $P_{\\text{pred}}$ is the number of predicate/decision nodes).</li>
    <li>$$V(G) = \\text{Number of closed enclosed regions} + 1$$.</li>
  </ol>

  <h4>3. Step-by-Step Example</h4>
  <p>Consider the following C/C++ function that calculates student exam grading:</p>
  <div class="code-box">
    <pre><code>// Function to evaluate student result
void EvaluateResult(int marks, int attendance) {
  1:  if (attendance &lt; 75) {
  2:      printf("Not Eligible: Low Attendance\\n");
      } else {
  3:      if (marks &gt;= 40) {
  4:          printf("Passed\\n");
          } else {
  5:          printf("Failed\\n");
          }
      }
  6:  printf("Evaluation Finished\\n");
}</code></pre>
  </div>

  <h4>4. Control Flow Graph (CFG) Construction</h4>
  <div class="diagram-box">
    <pre>
          (Start: Node 1)
             /        \\
 (attendance &lt; 75)    (attendance &gt;= 75)
           /            \\
          v              v
      (Node 2)        (Node 3)
         |              /   \\
         |    (marks&gt;=40)   (marks&lt;40)
         |          /           \\
         |         v             v
         |     (Node 4)       (Node 5)
         \\        |              /
          \\       +------+------+
           \\             |
            v            v
             (Node 6: Exit)
    </pre>
  </div>

  <h4>5. Computation of Cyclomatic Complexity</h4>
  <ul>
    <li>Number of Nodes ($N$) = 6 (Nodes: 1, 2, 3, 4, 5, 6)</li>
    <li>Number of Edges ($E$) = 7: (1-&gt;2, 1-&gt;3, 3-&gt;4, 3-&gt;5, 4-&gt;6, 5-&gt;6, 2-&gt;6)</li>
    <li>Number of Predicate Nodes ($P_{\\text{pred}}$) = 2 (Node 1 and Node 3)</li>
  </ul>
  <div class="math-box">
    <p>$$V(G) = E - N + 2 = 7 - 6 + 2 = \\mathbf{3}$$</p>
    <p>$$V(G) = P_{\\text{pred}} + 1 = 2 + 1 = \\mathbf{3}$$</p>
  </div>
  <p>Therefore, there are exactly <strong>3 linearly independent paths</strong> that form the basis set.</p>

  <h4>6. Deriving the Linearly Independent Basis Paths & Test Cases</h4>
  <table class="tu-table">
    <thead>
      <tr>
        <th>Path ID</th>
        <th>Path Node Sequence</th>
        <th>Input Test Data</th>
        <th>Expected Output</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Path 1</strong></td>
        <td><code>1 -&gt; 2 -&gt; 6</code></td>
        <td><code>marks = 80, attendance = 60</code></td>
        <td>"Not Eligible: Low Attendance", "Evaluation Finished"</td>
      </tr>
      <tr>
        <td><strong>Path 2</strong></td>
        <td><code>1 -&gt; 3 -&gt; 4 -&gt; 6</code></td>
        <td><code>marks = 65, attendance = 85</code></td>
        <td>"Passed", "Evaluation Finished"</td>
      </tr>
      <tr>
        <td><strong>Path 3</strong></td>
        <td><code>1 -&gt; 3 -&gt; 5 -&gt; 6</code></td>
        <td><code>marks = 32, attendance = 85</code></td>
        <td>"Failed", "Evaluation Finished"</td>
      </tr>
    </tbody>
  </table>

  <h4>7. Benefits of Path Testing</h4>
  <ul>
    <li>Guarantees 100% statement coverage and 100% branch coverage.</li>
    <li>Identifies dead code and unreachable branches.</li>
    <li>Ensures that edge conditions in composite conditionals are systematically validated.</li>
  </ul>
</div>
    `.trim(),
    answerText: `Path Testing and Cyclomatic Complexity with Example

1. Introduction to Path Testing:
A white-box structural testing technique that designs test cases to execute every independent execution path through a program at least once.

2. McCabe's Cyclomatic Complexity:
Formula:
V(G) = E - N + 2P
or
V(G) = Predicate Nodes + 1

3. Concrete Example Code:
void Evaluate(int marks, int attendance) {
  1: if (attendance < 75)
  2:     printf("Low Attendance");
     else {
  3:     if (marks >= 40)
  4:         printf("Passed");
         else
  5:         printf("Failed");
     }
  6: printf("Done");
}

4. Control Flow Graph (CFG) Metrics:
Nodes (N) = 6
Edges (E) = 7
Predicate Nodes = 2 (Nodes 1 and 3)
V(G) = 7 - 6 + 2 = 3

5. Basis Paths & Test Cases:
- Path 1: 1 -> 2 -> 6 (attendance = 60, marks = 80) -> Output: "Low Attendance"
- Path 2: 1 -> 3 -> 4 -> 6 (attendance = 85, marks = 65) -> Output: "Passed"
- Path 3: 1 -> 3 -> 5 -> 6 (attendance = 85, marks = 32) -> Output: "Failed"

6. Summary:
Executing these 3 test cases achieves 100% statement and branch coverage.`
  },

  // [13] ID:20706 (se-2076 Q12, 10 Marks)
  "20706": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>a. Reliability Validation</h4>
  <p><strong>Software Reliability</strong> is defined as the probability of failure-free software operation for a specified period of time in a specified operational environment. <strong>Reliability Validation</strong> is the systematic process of demonstrating and measuring that a system meets its specified quantitative reliability targets.</p>

  <h5>Key Reliability Metrics:</h5>
  <ul>
    <li><strong>Mean Time To Failure (MTTF):</strong> The average elapsed operational time between consecutive system failures.</li>
    <li><strong>Probability of Failure on Demand (POFOD):</strong> The likelihood that a system will fail when a service request is made (vital for emergency shutdown and safety-critical systems).</li>
    <li><strong>Rate of Occurrence of Failures (ROCOF):</strong> The number of failures occurring per unit time.</li>
    <li><strong>Availability (A):</strong> Proportion of time the system is operational: $A = \\frac{\\text{MTTF}}{\\text{MTTF} + \\text{MTTR}}$.</li>
  </ul>

  <h5>The Reliability Validation Process:</h5>
  <ol>
    <li><strong>Operational Profile Construction:</strong> Formulate a probability distribution representing how actual users generate inputs and transactions in production.</li>
    <li><strong>Statistical Testing:</strong> Execute test cases sampled randomly according to the operational profile.</li>
    <li><strong>Failure Recording & Reliability Growth Modeling:</strong> Log failure timestamps and apply mathematical models (e.g., Musa or Jelinski-Moranda reliability models) to certify when the required reliability threshold is reached.</li>
  </ol>

  <hr style="margin: 20px 0; border: none; border-top: 1px dashed #cbd5e1;" />

  <h4>b. Reverse Engineering</h4>
  <p><strong>Reverse Engineering</strong> is the process of analyzing an existing software system to identify its components and interrelationships, and to create representations of the system at a higher level of abstraction (e.g., recovering design models, sequence diagrams, and architecture from compiled binaries or legacy source code).</p>

  <div class="diagram-box">
    <pre>
      [Requirements] &lt;=============================+
            |                                       |
            v                                       |
        [Design]   &lt;=================+              |
            |                        |              | (Reverse
            v                        | (Reverse     |  Engineering)
         [Code]    ------------------+  Engineering)|
            |                                       |
            +---------------------------------------+
    </pre>
  </div>

  <h5>Core Objectives of Reverse Engineering:</h5>
  <ul>
    <li><strong>Program Comprehension:</strong> Enabling new developers to understand large, undocumented legacy software.</li>
    <li><strong>Redocumentation:</strong> Generating automated UML class diagrams, call graphs, and database ERDs directly from source code.</li>
    <li><strong>Software Migration & Modernization:</strong> Extracting business rules from monolithic COBOL/VB6 code to migrate to microservices (.NET / Java).</li>
    <li><strong>Security Analysis & Malware Detection:</strong> Disassembling and analyzing malicious binaries to discover attack vectors.</li>
  </ul>

  <h5>Difference between Reverse Engineering, Re-engineering, and Forward Engineering:</h5>
  <table class="tu-table">
    <thead>
      <tr>
        <th>Concept</th>
        <th>Description</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Forward Engineering</strong></td>
        <td>Traditional process: Requirements $\\rightarrow$ Design $\\rightarrow$ Implementation $\\rightarrow$ Testing.</td>
      </tr>
      <tr>
        <td><strong>Reverse Engineering</strong></td>
        <td>Analysis process: Code $\\rightarrow$ Design Extraction $\\rightarrow$ Specification Recovery.</td>
      </tr>
      <tr>
        <td><strong>Re-engineering</strong></td>
        <td>Examination and modification: Reverse engineering legacy code $\\rightarrow$ Refactoring $\\rightarrow$ Forward engineering modern system.</td>
      </tr>
    </tbody>
  </table>
</div>
    `.trim(),
    answerText: `Short Notes: Reliability Validation and Reverse Engineering

a. Reliability Validation:
Definition: The process of verifying whether software meets its specified quantitative reliability criteria under expected operational usage.
Metrics:
- MTTF (Mean Time To Failure): Average operational time before a failure occurs.
- MTTR (Mean Time To Repair): Average time needed to fix a failure.
- POFOD (Probability of Failure on Demand): Probability that a request fails (critical for safety systems).
- Availability: A = MTTF / (MTTF + MTTR).
Validation Approach:
Constructing an Operational Profile (realistic usage distribution) and conducting statistical testing to measure failure rates against target reliability models.

b. Reverse Engineering:
Definition: The process of analyzing a software system to recover its architecture, design specifications, and business rules from source code or binaries.
Objectives:
1. Program Comprehension: Understanding legacy systems lacking documentation.
2. Redocumentation: Auto-generating class diagrams, dependency graphs, and database schemas.
3. Modernization: Preparing legacy systems for cloud migration or microservice refactoring.
4. Vulnerability Assessment: Identifying security flaws in compiled software.
Distinction:
- Forward Engineering: Requirements -> Design -> Code.
- Reverse Engineering: Code -> Design Recovery.
- Re-engineering: Reverse Engineering -> Modernization/Refactoring -> Forward Engineering.`
  },

  // [14] ID:20555 (se-2079 Q9, 10 Marks)
  "20555": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Introduction to Online Movie Ticketing System</h4>
  <p>An <strong>Online Movie Ticketing System</strong> (such as QFX Cinemas or Fcube) enables customers to browse currently showing movies, select showtimes and cinema halls, pick reserved seats from a visual seat map, make digital payments, and receive QR e-tickets via email/SMS.</p>

  <h4>2. Use Case Diagram</h4>
  <p><strong>Actors:</strong></p>
  <ul>
    <li><strong>Customer / Moviegoer:</strong> Browses movies, books tickets, selects seats, cancels bookings.</li>
    <li><strong>Theater Administrator:</strong> Manages movies, auditoriums, showtimes, ticket pricing.</li>
    <li><strong>Payment Gateway:</strong> Authenticates online banking / digital wallet transactions.</li>
  </ul>

  <div class="diagram-box">
    <pre>
   +------------------------------------------------------------------------+
   |                    Online Movie Ticketing System                       |
   |                                                                        |
   |   (Browse Movies &amp; Schedules) &lt;-------------------+                    |
   |              |                                    |                    |
   |              v &lt;&lt;include&gt;&gt;                        |                    |
   |       (Select Showtime)                           |                    |
   |              |                                    |                    |
   |              v &lt;&lt;include&gt;&gt;                        |                    |
   |       (Select Hall Seats)                         |                    |
   |              |                                    |                    |
   |              v &lt;&lt;include&gt;&gt;                        |                    |
   |       (Book Movie Ticket)                         |                    |
   |              |                                    |                    |
   |              +-------&gt; (Process Payment) ---------+---&gt; [Payment       |
   |              |                ^                   |      Gateway]      |
   |              | &lt;&lt;include&gt;&gt;    | &lt;&lt;extend&gt;&gt;        |                    |
   |              v                |                   |                    |
   |       (Generate QR E-Ticket) (Apply Food Coupon)  |                    |
   |                                                   |                    |
   |   (Cancel Booking)                                |                    |
   |                                                   |                    |
   |   (Manage Movies &amp; Shows) &lt;-----------------------+---&gt; [Theater Admin]|
   |   (Manage Hall Pricing)   &lt;-----------------------+                    |
   +------------------------------------------------------------------------+
         ^                                                                  
         |                                                                  
    [Customer]                                                              
    </pre>
  </div>

  <h4>3. Sequence Diagram for "Book Movie Ticket" Scenario</h4>
  <p>The sequence diagram illustrates the temporal, object-level message exchange required to book a movie ticket.</p>

  <div class="diagram-box">
    <pre>
Actor     :UI/WebPage      :BookingController      :SeatService      :PaymentGateway   :TicketService
  |             |                   |                    |                  |                 |
  |--selectSeat(showId, seatNo)---&gt; |                    |                  |                 |
  |             |                   |--lockSeat()-------&gt;|                  |                 |
  |             |                   |&lt;--seatLocked-------|                  |                 |
  |             |&lt;--showSummary-----|                    |                  |                 |
  |             |                   |                    |                  |                 |
  |--confirmPayment(details)-------&gt;|                    |                  |                 |
  |             |                   |--makePayment(amt)--------------------&gt;|                 |
  |             |                   |                    |                  |--deduct()       |
  |             |                   |&lt;--paymentSuccess(txnId)---------------|                 |
  |             |                   |                                       |                 |
  |             |                   |--confirmBooking(seatNo)--------------&gt;|                 |
  |             |                   |--createTicket(bookingInfo)-----------------------------&gt;|
  |             |                   |                    |                  |                 |--generateQR()
  |             |                   |&lt;--ticketReady(pnr, qrCode)-----------------------------|
  |             |&lt;--displayTicket---|                    |                  |                 |
  |&lt;--eTicket---|                   |                    |                  |                 |
    </pre>
  </div>

  <h4>4. Message Flow Explanation:</h4>
  <ol>
    <li><strong>Seat Selection & Lock:</strong> The customer picks a seat. The <code>BookingController</code> requests <code>SeatService</code> to temporarily lock the seat for 10 minutes to prevent double booking.</li>
    <li><strong>Payment Authorization:</strong> The customer provides payment credentials. The controller forwards authorization to the external <code>PaymentGateway</code>.</li>
    <li><strong>Ticket Generation:</strong> Upon successful transaction verification, the seat lock is converted into a confirmed reservation, and <code>TicketService</code> generates an e-ticket with an encoded QR code.</li>
  </ol>
</div>
    `.trim(),
    answerText: `Online Movie Ticketing System - Use Case and Sequence Diagrams

1. Use Case Diagram
Actors:
- Customer (Primary)
- Theater Admin
- Payment Gateway (External)

Use Cases:
- Browse Movies
- Select Showtime
- Select Hall Seats <<include>> Select Showtime
- Book Movie Ticket <<include>> Select Hall Seats, Process Payment, Generate QR E-Ticket
- Apply Food Coupon <<extend>> Process Payment
- Manage Movies & Shows (Admin)
- Manage Hall Pricing (Admin)

2. Sequence Diagram (Booking Flow):
Objects Involved:
- Customer (Actor)
- :UI/WebPage
- :BookingController
- :SeatService
- :PaymentGateway
- :TicketService

Step-by-Step Interactions:
1. Customer -> UI: selectSeat(showId, seatNo)
2. UI -> BookingController: lockSeat(seatNo)
3. BookingController -> SeatService: lockSeatTemporarily()
4. SeatService --> BookingController: seatLocked (10-min countdown)
5. Customer -> UI: confirmPayment(paymentDetails)
6. UI -> BookingController: processPayment(amount)
7. BookingController -> PaymentGateway: authorizePayment(amount)
8. PaymentGateway --> BookingController: paymentSuccess(transactionId)
9. BookingController -> SeatService: confirmSeatBooking(seatNo)
10. BookingController -> TicketService: generateTicket(bookingData)
11. TicketService --> BookingController: ticketReady(PNR, QRcode)
12. BookingController --> UI: renderTicketConfirmation()`
  },

  // [15] ID:20549 (se-2079 Q12, 10 Marks)
  "20549": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Problem Statement & Given Parameters</h4>
  <p><strong>Project Estimated Size:</strong> <code>400 KLOC</code> (400,000 Source Lines of Code).</p>
  <p>We are required to compute the <strong>Effort (Person-Months)</strong> and <strong>Development Time (Months)</strong> using Boehm's Basic COCOMO model for:</p>
  <ul>
    <li><strong>a) Organic Mode</strong></li>
    <li><strong>b) Semidetached Mode</strong></li>
  </ul>

  <h4>2. Standard COCOMO Model Formulas</h4>
  <table class="tu-table">
    <thead>
      <tr>
        <th>Development Mode</th>
        <th>Effort Equation (PM)</th>
        <th>Time Equation (Months)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Organic</strong></td>
        <td>$$\\text{Effort} = 2.4 \\times (\\text{KLOC})^{1.05}$$</td>
        <td>$$\\text{Time} = 2.5 \\times (\\text{Effort})^{0.38}$$</td>
      </tr>
      <tr>
        <td><strong>Semidetached</strong></td>
        <td>$$\\text{Effort} = 3.0 \\times (\\text{KLOC})^{1.12}$$</td>
        <td>$$\\text{Time} = 2.5 \\times (\\text{Effort})^{0.35}$$</td>
      </tr>
      <tr>
        <td><strong>Embedded</strong></td>
        <td>$$\\text{Effort} = 3.6 \\times (\\text{KLOC})^{1.20}$$</td>
        <td>$$\\text{Time} = 2.5 \\times (\\text{Effort})^{0.32}$$</td>
      </tr>
    </tbody>
  </table>

  <h4>3. Step-by-Step Calculations</h4>

  <h5>a) Organic Mode Calculation</h5>
  <p>The organic mode is suitable for relatively small, straightforward projects where the software team has good domain experience.</p>
  <div class="math-box">
    <p><strong>1. Effort Calculation:</strong></p>
    <p>$$\\text{Effort} = 2.4 \\times (400)^{1.05}$$</p>
    <p>Using logarithmic calculation:</p>
    <p>$$\\log_{10}(400) = 2.60206$$</p>
    <p>$$1.05 \\times 2.60206 = 2.73216 \\implies 10^{2.73216} \\approx 539.71$$ (exact: $400^{1.05} \\approx 544.73$)</p>
    <p>$$\\text{Effort} = 2.4 \\times 544.73 = \\mathbf{1307.35 \\text{ Person-Months (PM)}}$$</p>

    <p><strong>2. Development Time (Duration) Calculation:</strong></p>
    <p>$$\\text{Time} = 2.5 \\times (1307.35)^{0.38}$$</p>
    <p>$$(1307.35)^{0.38} \\approx 15.34$$</p>
    <p>$$\\text{Time} = 2.5 \\times 15.34 = \\mathbf{38.35 \\text{ Months (\\approx 3.20 Years)}}$$</p>

    <p><strong>3. Average Staff Size:</strong></p>
    <p>$$\\text{Average Staff} = \\frac{\\text{Effort}}{\\text{Time}} = \\frac{1307.35}{38.35} \\approx \\mathbf{34.09 \\approx 34 \\text{ Persons}}$$</p>
  </div>

  <h5>b) Semidetached Mode Calculation</h5>
  <p>The semidetached mode represents intermediate projects where team members possess mixed experience levels and the software involves a blend of rigid and flexible requirements (e.g., transaction processing systems, operating system utilities).</p>
  <div class="math-box">
    <p><strong>1. Effort Calculation:</strong></p>
    <p>$$\\text{Effort} = 3.0 \\times (400)^{1.12}$$</p>
    <p>$$1.12 \\times \\log_{10}(400) = 1.12 \\times 2.60206 = 2.91431 \\implies 10^{2.91431} \\approx 820.94$$ (exact: $400^{1.12} \\approx 815.72$)</p>
    <p>$$\\text{Effort} = 3.0 \\times 815.72 = \\mathbf{2447.16 \\text{ Person-Months (PM)}}$$</p>

    <p><strong>2. Development Time (Duration) Calculation:</strong></p>
    <p>$$\\text{Time} = 2.5 \\times (2447.16)^{0.35}$$</p>
    <p>$$(2447.16)^{0.35} \\approx 15.42$$</p>
    <p>$$\\text{Time} = 2.5 \\times 15.42 = \\mathbf{38.55 \\text{ Months (\\approx 3.21 Years)}}$$</p>

    <p><strong>3. Average Staff Size:</strong></p>
    <p>$$\\text{Average Staff} = \\frac{\\text{Effort}}{\\text{Time}} = \\frac{2447.16}{38.55} \\approx \\mathbf{63.48 \\approx 64 \\text{ Persons}}$$</p>
  </div>

  <h4>4. Comparative Analysis Table</h4>
  <table class="tu-table">
    <thead>
      <tr>
        <th>Metric</th>
        <th>Organic Mode</th>
        <th>Semidetached Mode</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Codebase Size</strong></td>
        <td>400 KLOC</td>
        <td>400 KLOC</td>
      </tr>
      <tr>
        <td><strong>Effort (Person-Months)</strong></td>
        <td><strong>1,307.35 PM</strong></td>
        <td><strong>2,447.16 PM</strong></td>
      </tr>
      <tr>
        <td><strong>Development Time</strong></td>
        <td><strong>38.35 Months (~3.20 Years)</strong></td>
        <td><strong>38.55 Months (~3.21 Years)</strong></td>
      </tr>
      <tr>
        <td><strong>Average Team Size</strong></td>
        <td>~34 Engineers</td>
        <td>~64 Engineers</td>
      </tr>
      <tr>
        <td><strong>Productivity</strong></td>
        <td>305.96 LOC/PM</td>
        <td>163.45 LOC/PM</td>
      </tr>
    </tbody>
  </table>
  <p><strong>Academic Finding:</strong> Semidetached mode requires nearly double the effort (2,447 PM vs 1,307 PM) and double the staffing (64 vs 34 engineers) for the same codebase volume due to higher interface complexity and mixed developer expertise.</p>
</div>
    `.trim(),
    answerText: `COCOMO Effort and Development Time for 400 KLOC

Given:
Size = 400 KLOC

1. Organic Mode:
Formulae:
- Effort = 2.4 * (KLOC)^1.05
- Time = 2.5 * (Effort)^0.38

Calculation:
- Effort = 2.4 * (400)^1.05 = 2.4 * 544.73 = 1307.35 Person-Months (PM)
- Time = 2.5 * (1307.35)^0.38 = 2.5 * 15.34 = 38.35 Months (~3.20 Years)
- Average Staffing = 1307.35 / 38.35 = 34.09 ≈ 34 Persons
- Productivity = 400,000 / 1307.35 = 305.96 LOC/PM

2. Semidetached Mode:
Formulae:
- Effort = 3.0 * (KLOC)^1.12
- Time = 2.5 * (Effort)^0.35

Calculation:
- Effort = 3.0 * (400)^1.12 = 3.0 * 815.72 = 2447.16 Person-Months (PM)
- Time = 2.5 * (2447.16)^0.35 = 2.5 * 15.42 = 38.55 Months (~3.21 Years)
- Average Staffing = 2447.16 / 38.55 = 63.48 ≈ 64 Persons
- Productivity = 400,000 / 2447.16 = 163.45 LOC/PM

Summary:
- Organic: Effort = 1,307.35 PM, Time = 38.35 Months, Staff = 34.
- Semidetached: Effort = 2,447.16 PM, Time = 38.55 Months, Staff = 64.`
  }
};
