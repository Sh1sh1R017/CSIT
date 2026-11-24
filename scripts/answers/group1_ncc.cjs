/**
 * freeCSIT - University Model Answers
 * Group 1: CSC367 (.NET Centric Computing / NCC)
 */

module.exports = {
  // [1] ID:20590 (ncc-2078 Q6, 10 Marks)
  "20590": {
    hasAnswer: true,
    answerHtml: `
<div class="tu-model-answer">
  <h4>1. Introduction to HTTP Protocol</h4>
  <p>The <strong>Hypertext Transfer Protocol (HTTP)</strong> is an application-level, stateless, request-response protocol running over TCP/IP (typically on port 80 for HTTP and port 443 for HTTPS). In modern .NET web architectures (such as ASP.NET Core Web APIs and MVC), HTTP serves as the fundamental communication mechanism between client applications (browsers, mobile apps) and the web server (Kestrel, IIS).</p>
  <p>Communication occurs through two distinct messages:</p>
  <ul>
    <li><strong>HTTP Request Message:</strong> Sent by the client to initiate an operation on the server resource.</li>
    <li><strong>HTTP Response Message:</strong> Sent by the server back to the client providing the status code and requested data or confirmation.</li>
  </ul>

  <h4>2. HTTP Request Message Format</h4>
  <p>An HTTP request message consists of four distinct components:</p>
  <ol>
    <li><strong>Request Line (Start Line):</strong> Contains the HTTP Method, Request-URI (target resource), and the HTTP Protocol Version.</li>
    <li><strong>Request Headers:</strong> Name-value pairs providing metadata about the request, client capabilities, content type, and authentication credentials.</li>
    <li><strong>Empty Line (CRLF - Carriage Return Line Feed):</strong> A blank line (<code>\\r\\n</code>) signaling the termination of headers.</li>
    <li><strong>Message Body (Payload):</strong> Optional body containing data sent to the server (common in POST, PUT, PATCH requests).</li>
  </ol>

  <div class="diagram-box">
    <pre>
+--------------------------------------------------------+
| METHOD  Request-URI  HTTP-Version (CRLF)               | &lt;-- Request Line
+--------------------------------------------------------+
| Header-Name: Header-Value (CRLF)                       | &lt;-- Request Headers
| Header-Name: Header-Value (CRLF)                       |
+--------------------------------------------------------+
| (CRLF)                                                 | &lt;-- Empty Line
+--------------------------------------------------------+
| [Optional Entity / Message Body - JSON / Form Data]    | &lt;-- Message Body
+--------------------------------------------------------+
    </pre>
  </div>

  <h5>Key HTTP Request Methods:</h5>
  <ul>
    <li><code>GET</code>: Retrieves data from server (no request body).</li>
    <li><code>POST</code>: Submits new resource data to the server.</li>
    <li><code>PUT</code>: Replaces an entire existing resource.</li>
    <li><code>DELETE</code>: Removes a specified resource.</li>
    <li><code>PATCH</code>: Applies partial modifications to a resource.</li>
  </ul>

  <h5>HTTP Request Example (.NET Web API Context):</h5>
  <div class="code-box">
    <pre><code>POST /api/v1/students HTTP/1.1
Host: api.freecsit.edu.np
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64)
Content-Type: application/json; charset=utf-8
Content-Length: 84
Accept: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Connection: keep-alive

{
  "studentId": "CSIT-2082-01",
  "fullName": "Aayush Sharma",
  "semester": 6,
  "cgpa": 3.85
}</code></pre>
  </div>

  <h4>3. HTTP Response Message Format</h4>
  <p>An HTTP response message sent by the web server to the client consists of:</p>
  <ol>
    <li><strong>Status Line (Start Line):</strong> Contains the HTTP Protocol Version, numeric Status Code, and Reason Phrase.</li>
    <li><strong>Response Headers:</strong> Key-value metadata providing server information, cache policies, content type, length, and cookies.</li>
    <li><strong>Empty Line (CRLF):</strong> Blank line separating headers from the body.</li>
    <li><strong>Response Body (Entity Body):</strong> The payload containing requested resource data (HTML, JSON, XML, or binary data).</li>
  </ol>

  <div class="diagram-box">
    <pre>
+--------------------------------------------------------+
| HTTP-Version  Status-Code  Reason-Phrase (CRLF)        | &lt;-- Status Line
+--------------------------------------------------------+
| Header-Name: Header-Value (CRLF)                       | &lt;-- Response Headers
| Header-Name: Header-Value (CRLF)                       |
+--------------------------------------------------------+
| (CRLF)                                                 | &lt;-- Empty Line
+--------------------------------------------------------+
| [Response Entity Body - HTML / JSON / Image / PDF]     | &lt;-- Response Body
+--------------------------------------------------------+
    </pre>
  </div>

  <h5>Standard HTTP Status Code Categories:</h5>
  <ul>
    <li><strong>1xx (Informational):</strong> Request received, continuing process (e.g., <code>100 Continue</code>).</li>
    <li><strong>2xx (Success):</strong> Action successfully received and accepted (e.g., <code>200 OK</code>, <code>201 Created</code>, <code>204 No Content</code>).</li>
    <li><strong>3xx (Redirection):</strong> Further action needed to complete request (e.g., <code>301 Moved Permanently</code>, <code>304 Not Modified</code>).</li>
    <li><strong>4xx (Client Error):</strong> Request contains incorrect syntax or cannot be fulfilled (e.g., <code>400 Bad Request</code>, <code>401 Unauthorized</code>, <code>403 Forbidden</code>, <code>404 Not Found</code>).</li>
    <li><strong>5xx (Server Error):</strong> Server failed to fulfill an apparently valid request (e.g., <code>500 Internal Server Error</code>, <code>502 Bad Gateway</code>, <code>503 Service Unavailable</code>).</li>
  </ul>

  <h5>HTTP Response Example (.NET Web API Context):</h5>
  <div class="code-box">
    <pre><code>HTTP/1.1 201 Created
Date: Sun, 24 Nov 2026 09:30:00 GMT
Server: Kestrel (.NET 8.0)
Content-Type: application/json; charset=utf-8
Content-Length: 128
Location: https://api.freecsit.edu.np/api/v1/students/CSIT-2082-01
Cache-Control: no-cache, no-store
ETag: "w/3a8f9c0e21"

{
  "status": "success",
  "message": "Student record registered successfully.",
  "data": {
    "studentId": "CSIT-2082-01",
    "createdAt": "2026-11-24T09:30:00Z"
  }
}</code></pre>
  </div>

  <h4>4. Comparative Summary</h4>
  <table class="tu-table">
    <thead>
      <tr>
        <th>Aspect</th>
        <th>HTTP Request Message</th>
        <th>HTTP Response Message</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Initiator</strong></td>
        <td>Client (Browser, App, Postman)</td>
        <td>Server (ASP.NET Core Kestrel, NGINX)</td>
      </tr>
      <tr>
        <td><strong>First Line</strong></td>
        <td>Request Line: <code>[Method] [URI] [HTTP-Version]</code></td>
        <td>Status Line: <code>[HTTP-Version] [Status Code] [Reason]</code></td>
      </tr>
      <tr>
        <td><strong>Core Headers</strong></td>
        <td><code>Host</code>, <code>User-Agent</code>, <code>Accept</code>, <code>Authorization</code></td>
        <td><code>Server</code>, <code>Date</code>, <code>Set-Cookie</code>, <code>Location</code></td>
      </tr>
      <tr>
        <td><strong>Body Content</strong></td>
        <td>Payload to be processed (e.g., JSON form submission)</td>
        <td>Requested resource or confirmation status message</td>
      </tr>
    </tbody>
  </table>
</div>
    `.trim(),
    answerText: `1. Introduction to HTTP Protocol
The Hypertext Transfer Protocol (HTTP) is an application-level, stateless, request-response protocol running over TCP/IP (port 80 for HTTP and port 443 for HTTPS). In modern .NET web architectures (ASP.NET Core Web APIs and MVC), HTTP is the fundamental communication protocol between client applications and web servers (Kestrel, IIS).

Communication occurs through two distinct messages:
- HTTP Request Message: Sent by the client to initiate an operation on a server resource.
- HTTP Response Message: Sent by the server providing the status code and requested data or confirmation.

2. HTTP Request Message Format
An HTTP request consists of four components:
1. Request Line (Start Line): Method, Request-URI, and HTTP Version.
2. Request Headers: Name-value pairs providing request metadata, content type, and authentication credentials.
3. Empty Line (CRLF): Blank line separating headers from message body.
4. Message Body (Payload): Optional body containing data sent to the server (e.g., JSON in POST/PUT).

Format Structure:
[METHOD] [Request-URI] [HTTP-Version] CRLF
[Header-Name]: [Header-Value] CRLF
CRLF
[Entity / Message Body]

HTTP Request Example (.NET Web API Context):
POST /api/v1/students HTTP/1.1
Host: api.freecsit.edu.np
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64)
Content-Type: application/json; charset=utf-8
Content-Length: 84
Accept: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Connection: keep-alive

{
  "studentId": "CSIT-2082-01",
  "fullName": "Aayush Sharma",
  "semester": 6,
  "cgpa": 3.85
}

3. HTTP Response Message Format
An HTTP response consists of four components:
1. Status Line (Start Line): HTTP Version, numeric Status Code, and Reason Phrase.
2. Response Headers: Metadata on server software, cache policies, content type, and cookies.
3. Empty Line (CRLF): Blank line separating headers from body.
4. Response Body: The payload containing requested resource data.

Format Structure:
[HTTP-Version] [Status-Code] [Reason-Phrase] CRLF
[Header-Name]: [Header-Value] CRLF
CRLF
[Response Entity Body]

HTTP Status Code Categories:
- 1xx: Informational (e.g., 100 Continue)
- 2xx: Success (e.g., 200 OK, 201 Created, 204 No Content)
- 3xx: Redirection (e.g., 301 Moved Permanently, 304 Not Modified)
- 4xx: Client Error (e.g., 400 Bad Request, 401 Unauthorized, 404 Not Found)
- 5xx: Server Error (e.g., 500 Internal Server Error, 503 Service Unavailable)

HTTP Response Example:
HTTP/1.1 201 Created
Date: Sun, 24 Nov 2026 09:30:00 GMT
Server: Kestrel (.NET 8.0)
Content-Type: application/json; charset=utf-8
Content-Length: 128
Location: https://api.freecsit.edu.np/api/v1/students/CSIT-2082-01
Cache-Control: no-cache, no-store

{
  "status": "success",
  "message": "Student record registered successfully.",
  "data": {
    "studentId": "CSIT-2082-01",
    "createdAt": "2026-11-24T09:30:00Z"
  }
}`
  }
};
