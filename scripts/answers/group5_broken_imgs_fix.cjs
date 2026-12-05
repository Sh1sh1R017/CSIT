/**
 * freeCSIT - University Model Answers
 * Group 5: Self-contained replacements for 3 questions whose original HamroCSIT image-only answers
 * had minimal text and whose wp-content/uploads URLs broke (HTTP 404) after HamroCSIT migrated to R2.
 */

module.exports = {
  // ID: 70864 (se-2082 Q7, 5 Marks)
  "70864": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. System Overview &amp; Key Assumptions</h4>
  <p>An <strong>Online Food Delivery System</strong> (similar to Foodmandu or Pathao Food) connects hungry customers with local restaurants and delivery riders in real time.</p>
  <h5>Assumptions:</h5>
  <ul>
    <li>Customers browse menus, place orders, and pay either online (via third-party Payment Gateway) or Cash on Delivery (COD).</li>
    <li>Restaurants must accept incoming orders before a Delivery Rider is dispatched.</li>
    <li>Real-time location tracking uses an external Map / GPS Service, and order notifications use an external SMS/Push Gateway.</li>
  </ul>

  <h4>2. Context Model (Level-0 Context Diagram)</h4>
  <p>A <strong>Context Model</strong> defines the boundary between the software system and the external entities/systems it exchanges information with.</p>
  <div class="diagram-box">
    <pre>
   +-------------------+                               +------------------------+
   |                   |--- Search, Order, Payment ---&gt;|                        |
   |     Customer      |                               |   Restaurant System /  |
   |                   |&lt;-- Menu, ETA, E-Receipt ------|        Partner         |
   +-------------------+                               +------------------------+
             |                                                      ^
             | Order Request /                                      | Order Alerts &amp;
             | Live Tracking                                        | Prep Status
             v                                                      v
+-------------------------+     Authorize Txn     +---------------------------------+
|   Payment Gateway       |&lt;=====================&gt;|                                 |
| (eSewa / Khalti / Card) |                       |  ONLINE FOOD DELIVERY SYSTEM    |
+-------------------------+                       |         (System Core)           |
                                                  +---------------------------------+
+-------------------------+     Route &amp; ETA                 ^             |
|   Map / GPS Service     |&lt;================================+             | Dispatch &amp;
+-------------------------+                                               v Pickup Details
                                                              +-----------------------+
                                                              |    Delivery Rider     |
                                                              +-----------------------+
    </pre>
  </div>

  <h4>3. Use Case Diagram</h4>
  <p><strong>Actors:</strong> Customer, Restaurant Partner, Delivery Rider, System Admin, and Payment Gateway (External).</p>
  <div class="diagram-box">
    <pre>
   +---------------------------------------------------------------------------+
   |                        Online Food Delivery System                        |
   |                                                                           |
   |    (Browse Restaurants &amp; Menu) &lt;--------------------+                     |
   |                |                                    |                     |
   |                v &lt;&lt;include&gt;&gt;                        |                     |
   |         (Place Food Order)                          |                     |
   |                |                                    |                     |
   |                +-------&gt; (Make Payment) ------------+----&gt; [Payment       |
   |                |               ^                    |       Gateway]      |
   |                |               | &lt;&lt;extend&gt;&gt;         |                     |
   |                |        (Apply Promo Code)          |                     |
   |                v &lt;&lt;include&gt;&gt;                        |                     |
   |      (Track Order &amp; Rider)                          |                     |
   |                                                     |                     |
   |    (Manage Menu &amp; Prices)  &lt;------------------------+----&gt; [Restaurant    |
   |    (Accept/Reject Order)   &lt;------------------------+       Partner]      |
   |                                                     |                     |
   |    (Accept Delivery Task)  &lt;------------------------+----&gt; [Delivery      |
   |    (Update Delivery Status)&lt;------------------------+       Rider]        |
   |                                                     |                     |
   |    (Manage Users &amp; Disputes)&lt;-----------------------+----&gt; [System Admin] |
   +---------------------------------------------------------------------------+
          ^
          |
     [Customer]
    </pre>
  </div>

  <h4>4. Relationship Explanation</h4>
  <ul>
    <li><strong><code>&lt;&lt;include&gt;&gt;</code>:</strong> <em>Place Food Order</em> unconditionally includes <em>Make Payment</em> and <em>Track Order</em> once confirmed.</li>
    <li><strong><code>&lt;&lt;extend&gt;&gt;</code>:</strong> <em>Apply Promo Code</em> extends <em>Make Payment</em> conditionally only if the customer enters a valid voucher.</li>
    <li><strong>Role Separation:</strong> Restaurants manage food availability and preparation status; Delivery Riders strictly accept assignments and update transit milestones.</li>
  </ul>
</div>
    `.trim(),
    answerText: `Context Model and Use Case Diagram for Online Food Delivery System

1. Assumptions:
- Customers browse menus, place orders, and pay online or via Cash on Delivery.
- Restaurants accept orders and update preparation status before delivery riders pick up food.
- External systems include Payment Gateways (eSewa/Khalti/Cards) and Map/GPS services for live routing.

2. Context Model (System Boundary & External Entities):
External Entities interacting with "Online Food Delivery System":
- Customer -> Sends Search Queries, Food Orders, Reviews; Receives Menus, Order Confirmation, Live ETA.
- Restaurant Partner -> Sends Menu Updates, Order Acceptance; Receives New Order Alerts, Payout Summaries.
- Delivery Rider -> Sends GPS Location, Delivery Confirmation; Receives Pickup/Drop-off Assignments.
- Payment Gateway -> Exchanges Transaction Authorization & Settlement Receipts.
- Map / GPS Service -> Provides Distance, Routing & Real-Time Location Coordinates.

3. Use Case Diagram:
Actors: Customer, Restaurant Partner, Delivery Rider, Payment Gateway, System Admin.
Use Cases:
- Customer: Browse Restaurants & Menu, Place Food Order (<<include>> Make Payment, Track Order & Rider), Apply Promo Code (<<extend>> Make Payment), Rate Delivery.
- Restaurant Partner: Manage Menu & Prices, Accept/Reject Order, Update Prep Status.
- Delivery Rider: Accept Delivery Task, Navigate Route, Update Delivery Status (Picked Up / Delivered).
- System Admin: Manage Users & Restaurants, Resolve Disputes, Generate Revenue Reports.`
  },

  // ID: 50450 (se-2081 Q2, 10 Marks)
  "50450": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. System Overview &amp; Assumptions</h4>
  <p>An <strong>Online Book Recommendation System</strong> suggests personalized books to readers using collaborative filtering, content similarity (genres, authors, keywords), and user ratings/reading history.</p>
  <h5>Assumptions:</h5>
  <ul>
    <li>Registered readers can search books, maintain wishlists/reading histories, submit star ratings/reviews, and receive curated recommendations.</li>
    <li>Guests can only browse public catalogs and search; personalized recommendations require user authentication.</li>
    <li>A Librarian / Content Admin maintains the book catalog, genres, and metadata tags.</li>
  </ul>

  <h4>2. Use Case Diagram</h4>
  <div class="diagram-box">
    <pre>
   +------------------------------------------------------------------------+
   |                  Online Book Recommendation System                     |
   |                                                                        |
   |   (Register / Login) &lt;-----------------------------+                   |
   |                                                    |                   |
   |   (Search &amp; Browse Books) &lt;------------------------+                   |
   |           |                                        |                   |
   |           v &lt;&lt;extend&gt;&gt;                             |                   |
   |   (View Book Details &amp; Reviews)                    |                   |
   |                                                    |                   |
   |   (Rate &amp; Review Book) &lt;---------------------------+                   |
   |           |                                        |                   |
   |           v &lt;&lt;include&gt;&gt;                            |                   |
   |   (Update User Preferences)                        |                   |
   |                                                    |                   |
   |   (Get Personalized Recommendations) &lt;-------------+                   |
   |           |                                                            |
   |           v &lt;&lt;include&gt;&gt;                                                |
   |   (Run Similarity / CF Engine)                                         |
   |                                                                        |
   |   (Manage Book Catalog &amp; Genres) &lt;------------------- [Content Admin]  |
   |   (Moderate User Reviews)        &lt;------------------- [Content Admin]  |
   +------------------------------------------------------------------------+
         ^
         |
     [Reader]
    </pre>
  </div>

  <h4>3. Class Diagram</h4>
  <div class="diagram-box">
    <pre>
+-----------------------+        1        * +-----------------------+
|        Reader         |-------------------|        Rating         |
+-----------------------+                   +-----------------------+
| - userId: String      |                   | - ratingId: String    |
| - name: String        |                   | - score: int (1..5)   |
| - email: String       |                   | - reviewText: String  |
| - favGenres: List     |                   | - createdAt: Date     |
+-----------------------+                   +-----------------------+
| + login()             |                               | *
| + rateBook()          |                               | evaluates
| + viewHistory()       |                               v 1
+-----------------------+                   +-----------------------+
           | 1                              |         Book          |
           | requests                       +-----------------------+
           v *                              | - isbn: String        |
+-----------------------+                   | - title: String       |
| RecommendationEngine  |---recommends----&gt; | - author: String      |
+-----------------------+       0..*        | - genre: String       |
| - algorithm: String   |                   | - avgRating: float    |
| - minConfidence: float|                   +-----------------------+
+-----------------------+                   | + getDetails()        |
| + getContentBased()   |                   | + updateAvgRating()   |
| + getCollaborative()  |                   +-----------------------+
| + rankResults()       |                               | 1
+-----------------------+                               | belongs to
                                                        v 1..*
                                            +-----------------------+
                                            |         Genre         |
                                            +-----------------------+
                                            | - genreId: String     |
                                            | - name: String        |
                                            +-----------------------+
    </pre>
  </div>

  <h4>4. Sequence Diagram (Scenario: Generate Personalized Recommendations)</h4>
  <div class="diagram-box">
    <pre>
Reader       :WebUI       :RecController       :UserProfileDB       :BookCatalogDB       :MLMatcher
  |             |                |                    |                    |                  |
  |--openHome()-&gt;                |                    |                    |                  |
  |             |--fetchRecs(uid)-&gt;                   |                    |                  |
  |             |                |--getHistory(uid)--&gt;|                    |                  |
  |             |                |&lt;--ratings &amp; genres-|                    |                  |
  |             |                |                    |                    |                  |
  |             |                |--getAllBooksMetadata()-----------------&gt;|                  |
  |             |                |&lt;--candidateBooks[]----------------------|                  |
  |             |                |                                         |                  |
  |             |                |--computeSimilarity(history, candidates)-------------------&gt;|
  |             |                |                                         |   [Cosine/CF]    |
  |             |                |&lt;--topRankedBookIds[]---------------------------------------|
  |             |&lt;--renderRecList(books)              |                    |                  |
  |&lt;--display---|                |                    |                    |                  |
    </pre>
  </div>
</div>
    `.trim(),
    answerText: `Use Case, Class, and Sequence Diagrams for Online Book Recommendation System

Assumptions:
- Registered readers can browse books, submit 1-5 star ratings/reviews, manage preferred genres, and receive personalized recommendations.
- Content Administrators maintain the catalog, genres, and review moderation.

1. Use Case Diagram:
Actors: Reader (Primary), Content Admin.
Use Cases:
- Reader: Register/Login, Search & Browse Books (<<extend>> View Details & Reviews), Rate & Review Book (<<include>> Update User Preferences), Get Personalized Recommendations (<<include>> Run Similarity/CF Engine).
- Content Admin: Manage Book Catalog & Genres, Moderate Reviews.

2. Class Diagram:
- Reader (userId, name, email, favGenres): login(), rateBook(), viewHistory() -> 1-to-* with Rating.
- Rating (ratingId, score, reviewText, createdAt) -> *-to-1 with Book.
- Book (isbn, title, author, genre, avgRating): getDetails(), updateAvgRating() -> 1-to-1..* with Genre.
- Genre (genreId, name).
- RecommendationEngine (algorithm, minConfidence): getContentBased(), getCollaborative(), rankResults() -> recommends Book(s) for Reader.

3. Sequence Diagram (Generating Recommendations):
Reader -> WebUI: openHome()
WebUI -> RecController: fetchRecs(uid)
RecController -> UserProfileDB: getHistory(uid) -> returns ratings & genres
RecController -> BookCatalogDB: getAllBooksMetadata() -> returns candidateBooks[]
RecController -> MLMatcher: computeSimilarity(history, candidates) -> returns topRankedBookIds[]
RecController --> WebUI: renderRecList(books)
WebUI --> Reader: display personalized shelves`
  },

  // ID: 32847 (cdc-2080 Q3, 10 Marks)
  "32847": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Given Grammar &amp; Augmented Grammar</h4>
  <p>Original Grammar:</p>
  <div class="code-box">
    <pre><code>S -&gt; AaAb
A -&gt; BbBa | ε
B -&gt; ε</code></pre>
  </div>
  <p>Numbered Augmented Productions:</p>
  <div class="code-box">
    <pre><code>(0) S' -&gt; S
(1) S  -&gt; AaAb
(2) A  -&gt; BbBa
(3) A  -&gt; ε
(4) B  -&gt; ε</code></pre>
  </div>

  <h4>2. Helper FIRST Sets</h4>
  <ul>
    <li><code>FIRST(B) = { ε }</code></li>
    <li><code>FIRST(A) = { b, ε }</code> (since $B \\Rightarrow^* \\varepsilon$, $A \\to BbBa$ starts with terminal $b$)</li>
    <li><code>FIRST(S) = { a, b }</code></li>
  </ul>

  <h4>3. Canonical Collection of CLR(1) Item Sets ($I_0$ to $I_{13}$)</h4>
  <p>Each LR(1) item has the form <code>[A -&gt; α • β, lookahead]</code>:</p>

  <div class="code-box">
    <pre><code>I₀ = CLOSURE({ [S' -&gt; •S, $] }):
  [S' -&gt; •S, $]
  [S  -&gt; •AaAb, $]
  [A  -&gt; •BbBa, a]      (since FIRST(aAb$) = {a})
  [A  -&gt; •, a]
  [B  -&gt; •, b]          (since FIRST(bBaa) = {b})

Transitions from I₀:
  I₁ = GOTO(I₀, S) = { [S' -&gt; S•, $] }
  I₂ = GOTO(I₀, A) = { [S -&gt; A•aAb, $] }
  I₃ = GOTO(I₀, B) = { [A -&gt; B•bBa, a] }

Transitions from I₂:
  I₄ = GOTO(I₂, a) = CLOSURE({ [S -&gt; Aa•Ab, $] }):
       [S -&gt; Aa•Ab, $]
       [A -&gt; •BbBa, b]  (since FIRST(b$) = {b})
       [A -&gt; •, b]
       [B -&gt; •, b]      (since FIRST(bBab) = {b})

Transitions from I₃:
  I₅ = GOTO(I₃, b) = CLOSURE({ [A -&gt; Bb•Ba, a] }):
       [A -&gt; Bb•Ba, a]
       [B -&gt; •, a]      (since FIRST(aa) = {a})

Transitions from I₄:
  I₆ = GOTO(I₄, A) = { [S -&gt; AaA•b, $] }
  I₇ = GOTO(I₄, B) = { [A -&gt; B•bBa, b] }

Transitions from I₅:
  I₈ = GOTO(I₅, B) = { [A -&gt; BbB•a, a] }

Transitions from I₆:
  I₉ = GOTO(I₆, b) = { [S -&gt; AaAb•, $] }

Transitions from I₇:
  I₁₀ = GOTO(I₇, b) = CLOSURE({ [A -&gt; Bb•Ba, b] }):
        [A -&gt; Bb•Ba, b]
        [B -&gt; •, a]     (since FIRST(ab) = {a})

Transitions from I₈:
  I₁₁ = GOTO(I₈, a) = { [A -&gt; BbBa•, a] }

Transitions from I₁₀:
  I₁₂ = GOTO(I₁₀, B) = { [A -&gt; BbB•a, b] }

Transitions from I₁₂:
  I₁₃ = GOTO(I₁₂, a) = { [A -&gt; BbBa•, b] }</code></pre>
  </div>

  <h4>4. CLR(1) Parsing Table</h4>
  <table class="tu-table">
    <thead>
      <tr>
        <th rowspan="2">State</th>
        <th colspan="3">ACTION</th>
        <th colspan="3">GOTO</th>
      </tr>
      <tr>
        <th>a</th>
        <th>b</th>
        <th>$</th>
        <th>S</th>
        <th>A</th>
        <th>B</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>I₀</strong></td>
        <td>R3 (A-&gt;ε)</td>
        <td>R4 (B-&gt;ε)</td>
        <td></td>
        <td>1</td>
        <td>2</td>
        <td>3</td>
      </tr>
      <tr>
        <td><strong>I₁</strong></td>
        <td></td>
        <td></td>
        <td><strong>ACC</strong></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td><strong>I₂</strong></td>
        <td>S4</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td><strong>I₃</strong></td>
        <td></td>
        <td>S5</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td><strong>I₄</strong></td>
        <td></td>
        <td class="conflict-cell">R3 / R4 (Conflict!)</td>
        <td></td>
        <td></td>
        <td>6</td>
        <td>7</td>
      </tr>
      <tr>
        <td><strong>I₅</strong></td>
        <td>R4 (B-&gt;ε)</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td>8</td>
      </tr>
      <tr>
        <td><strong>I₆</strong></td>
        <td></td>
        <td>S9</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td><strong>I₇</strong></td>
        <td></td>
        <td>S10</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td><strong>I₈</strong></td>
        <td>S11</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td><strong>I₉</strong></td>
        <td></td>
        <td></td>
        <td>R1 (S-&gt;AaAb)</td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td><strong>I₁₀</strong></td>
        <td>R4 (B-&gt;ε)</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td>12</td>
      </tr>
      <tr>
        <td><strong>I₁₁</strong></td>
        <td>R2 (A-&gt;BbBa)</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td><strong>I₁₂</strong></td>
        <td>S13</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td><strong>I₁₃</strong></td>
        <td></td>
        <td>R2 (A-&gt;BbBa)</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
    </tbody>
  </table>

  <h4>5. Conflict Analysis &amp; Grammar Verdict</h4>
  <p>In state <strong>I₄</strong>, on lookahead terminal <code>b</code>, both <code>[A -&gt; •, b]</code> (Reduce by $A \\to \\varepsilon$, <strong>R3</strong>) and <code>[B -&gt; •, b]</code> (Reduce by $B \\to \\varepsilon$, <strong>R4</strong>) are active simultaneously. This creates a <strong>Reduce-Reduce Conflict</strong> at cell <code>ACTION[I₄, b]</code>.</p>
  <p><strong>Conclusion:</strong> Because of the Reduce-Reduce conflict in state <strong>I₄</strong>, the given grammar is <strong>NOT LR(1)</strong> (and hence not CLR(1) or LALR(1)).</p>
</div>
    `.trim(),
    answerText: `LR(1) Canonical Collection & Parsing Table for S -> AaAb, A -> BbBa | ε, B -> ε

1. Augmented Grammar:
(0) S' -> S
(1) S  -> AaAb
(2) A  -> BbBa
(3) A  -> ε
(4) B  -> ε

2. FIRST Sets:
FIRST(B) = { ε }
FIRST(A) = { b, ε }
FIRST(S) = { a, b }

3. Canonical LR(1) Item Sets:
I0: [S' -> .S, $], [S -> .AaAb, $], [A -> .BbBa, a], [A -> ., a], [B -> ., b]
I1 (GOTO I0, S): [S' -> S., $]
I2 (GOTO I0, A): [S -> A.aAb, $]
I3 (GOTO I0, B): [A -> B.bBa, a]
I4 (GOTO I2, a): [S -> Aa.Ab, $], [A -> .BbBa, b], [A -> ., b], [B -> ., b]
I5 (GOTO I3, b): [A -> Bb.Ba, a], [B -> ., a]
I6 (GOTO I4, A): [S -> AaA.b, $]
I7 (GOTO I4, B): [A -> B.bBa, b]
I8 (GOTO I5, B): [A -> BbB.a, a]
I9 (GOTO I6, b): [S -> AaAb., $]
I10 (GOTO I7, b): [A -> Bb.Ba, b], [B -> ., a]
I11 (GOTO I8, a): [A -> BbBa., a]
I12 (GOTO I10, B): [A -> BbB.a, b]
I13 (GOTO I12, a): [A -> BbBa., b]

4. LR(1) Parsing Table:
State | a      b       $    | S  A  B
I0    | R3     R4      -    | 1  2  3
I1    | -      -       ACC  |
I2    | S4     -       -    |
I3    | -      S5      -    |
I4    | -      R3/R4   -    |    6  7   <-- Reduce-Reduce Conflict!
I5    | R4     -       -    |       8
I6    | -      S9      -    |
I7    | -      S10     -    |
I8    | S11    -       -    |
I9    | -      -       R1   |
I10   | R4     -       -    |       12
I11   | R2     -       -    |
I12   | S13    -       -    |
I13   | -      R2      -    |

5. Verdict:
State I4 contains a Reduce-Reduce Conflict on terminal 'b' between A -> ε (R3) and B -> ε (R4). Therefore, this grammar is NOT LR(1).`
  }
};
