const express = require('express');
const cors = require('cors');
const app = express();

// This tells the backend it is allowed to talk to your Live Server frontend
app.use(cors());

// This is our "database" of reading materials for your specific job roles
const interviewMaterials = {
  "frontend": {
    roleTitle: "Frontend Developer Prep",
    lessons: [
      { 
        id: 1, 
        title: "Lesson 1: HTML Deep Dive", 
        text: `
          <h3>1. Semantic HTML</h3>
          <p>Semantic HTML means using tags that accurately describe their purpose. This is crucial for interviews!</p>
          <ul>
            <li><strong>&lt;header&gt;</strong> - Defines a header for a document or section.</li>
            <li><strong>&lt;nav&gt;</strong> - Defines a set of navigation links.</li>
            <li><strong>&lt;article&gt;</strong> - Defines independent, self-contained content.</li>
            <li><strong>&lt;section&gt;</strong> - Defines a section in a document.</li>
          </ul>
          <h3>2. Web Accessibility (a11y)</h3>
          <p>Interviewers will ask how you make websites accessible to people with disabilities. Always mention the <code>alt</code> attribute on images, using proper semantic tags, and ensuring high color contrast.</p>
          <h3>3. The DOM (Document Object Model)</h3>
          <p>The DOM is an object-oriented representation of the web page. It allows programming languages like JavaScript to interact with the page. Think of it as a tree structure where every HTML element is a branch or leaf.</p>
        `, 
        image: "https://images.unsplash.com/photo-1621839673705-6617adf9e890?q=80&w=600&auto=format&fit=crop" 
      },
      { 
        id: 2, 
        title: "Lesson 2: Advanced CSS", 
        text: `
          <h3>1. CSS Flexbox</h3>
          <p>Flexbox is a one-dimensional layout method for arranging items in rows or columns. The most common interview question is "How do you center a div?"</p>
          <pre style="background:#eee; padding:10px; border-radius:5px;"><code>
.container {
  display: flex;
  justify-content: center; /* Centers horizontally */
  align-items: center; /* Centers vertically */
}
          </code></pre>
          <h3>2. CSS Grid</h3>
          <p>Grid is a two-dimensional layout system. It can handle both columns and rows simultaneously, making it perfect for complex website layouts like photo galleries or dashboard screens.</p>
          <h3>3. Responsive Design & Media Queries</h3>
          <p>You must know how to make websites look good on mobile phones. We do this using media queries, which apply different CSS rules based on the screen size.</p>
        `, 
        image: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?q=80&w=600&auto=format&fit=crop" 
      },
      { 
        id: 3, 
        title: "Lesson 3: JS & React Essentials", 
        text: `
          <h3>1. Let vs Const vs Var</h3>
          <p>Never use <code>var</code> in modern JavaScript. Use <code>let</code> for variables that will change, and <code>const</code> for variables that will stay the same.</p>
          <h3>2. Arrow Functions</h3>
          <p>Arrow functions provide a shorter syntax for writing function expressions. They are heavily used in React.</p>
          <h3>3. React Hooks</h3>
          <p>If you apply for a React role, you must know these two hooks:</p>
          <ul>
            <li><strong>useState:</strong> Allows you to add state (memory) to your components.</li>
            <li><strong>useEffect:</strong> Allows you to perform side effects, like fetching data from a backend server!</li>
          </ul>
        `, 
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=600&auto=format&fit=crop" 
      },
      { 
        id: 4, 
        title: "Lesson 4: API Fetching in React", 
        text: `
          <h3>1. What is Fetch?</h3>
          <p>Fetch is how your frontend talks to your backend.</p>
          <h3>2. Handling Errors</h3>
          <p>Always use try/catch blocks or .catch() to handle server errors!</p>
        `, 
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=600" 
      },
      { 
        id: 5, 
        title: "Lesson 5: Web Performance & Optimization", 
        text: `
          <h3>1. Core Web Vitals</h3>
          <p>Google uses Core Web Vitals to rank websites based on how fast and smooth they feel. In an interview, you must know these three metrics:</p>
          <ul>
            <li><strong>Largest Contentful Paint (LCP):</strong> Measures loading performance. How long does it take for the biggest image or text block to appear?</li>
            <li><strong>First Input Delay (FID):</strong> Measures interactivity. When a user clicks a button, how long does the browser take to respond?</li>
            <li><strong>Cumulative Layout Shift (CLS):</strong> Measures visual stability. Does the text suddenly jump down the screen while you are reading because an image finally loaded?</li>
          </ul>

          <h3>2. Lazy Loading & Code Splitting</h3>
          <p>If you build a massive React application, sending 100% of the JavaScript to the user's phone on the very first click will cause a huge delay. <strong>Code Splitting</strong> breaks your app into smaller chunks. <strong>Lazy Loading</strong> ensures the browser only downloads the code and images for the specific page the user is currently looking at, significantly speeding up the initial load time.</p>

          <h3>3. The Critical Rendering Path</h3>
          <p>Interviewers love asking what happens between receiving HTML and showing pixels on the screen. The browser must parse the HTML to build the <strong>DOM</strong> (Document Object Model), parse the CSS to build the <strong>CSSOM</strong> (CSS Object Model), combine them into a Render Tree, calculate the Layout (where things go), and finally Paint the pixels on the screen.</p>
        `, 
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop" 
      },
      { 
        id: 6, 
        title: "Lesson 6: Async JavaScript & The Event Loop", 
        text: `
          <h3>1. The Event Loop</h3>
          <p>JavaScript is "single-threaded," meaning it can only do one thing at a time. So how does it fetch data from a server without freezing the whole website? It uses the <strong>Event Loop</strong>. When a time-consuming task starts, JavaScript hands it off to the browser (Web APIs) and keeps running the rest of the code. When the task finishes, it gets pushed to a Callback Queue, and the Event Loop brings it back to the main thread.</p>

          <h3>2. Promises</h3>
          <p>A Promise is an object representing the eventual completion (or failure) of an asynchronous operation. In an interview, know the three states of a Promise:</p>
          <ul>
            <li><strong>Pending:</strong> The request was sent, but we don't have the data yet.</li>
            <li><strong>Fulfilled:</strong> The operation completed successfully (e.g., the data arrived).</li>
            <li><strong>Rejected:</strong> The operation failed (e.g., the server is down).</li>
          </ul>

          <h3>3. Async / Await</h3>
          <p>Instead of chaining <code>.then()</code> and <code>.catch()</code> to handle Promises, modern JavaScript uses <code>async</code> and <code>await</code>. It makes asynchronous code look and behave like synchronous code, making it much easier to read and debug.</p>
        `, 
        image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=600&auto=format&fit=crop" 
      },
      { 
        id: 7, 
        title: "Lesson 7: Testing the Frontend", 
        text: `
          <h3>1. Unit vs Integration vs E2E</h3>
          <p><strong>Unit tests</strong> check one function or component in isolation. <strong>Integration tests</strong> verify that several pieces work together (e.g., form + API handler). <strong>End-to-end (E2E)</strong> tests drive a real browser and simulate user flows. Interview tip: explain the testing pyramid—many unit tests, fewer integration tests, and a small set of E2E tests for critical paths.</p>
          <h3>2. Jest and React Testing Library</h3>
          <p>Jest is the default test runner in many React projects. <strong>React Testing Library</strong> encourages testing what users see and do (buttons, labels, roles) rather than implementation details. Be ready to describe how you query by role or label and how you simulate clicks with <code>userEvent</code>.</p>
          <h3>3. Mocking Fetch and Timers</h3>
          <p>Never hit real production APIs in unit tests. Use Jest mocks or MSW (Mock Service Worker) to stub network responses. Also know how to test components that use <code>setTimeout</code> or <code>useEffect</code> with fake timers so tests stay fast and deterministic.</p>
          <h3>4. Accessibility in Tests</h3>
          <p>Teams increasingly run automated a11y checks (e.g., axe) in CI. Mention that semantic HTML and ARIA labels not only help users but also make components easier to test with accessible queries.</p>
        `, 
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=600&auto=format&fit=crop" 
      },
      { 
        id: 8, 
        title: "Lesson 8: TypeScript for UI Developers", 
        text: `
          <h3>1. Why TypeScript on the Frontend</h3>
          <p>TypeScript adds static types to JavaScript. On large React codebases, types catch mistakes before runtime—wrong props, null access, and mismatched API shapes. Many job descriptions now list TypeScript as a must-have.</p>
          <h3>2. Interfaces, Types, and Generics</h3>
          <p>Know when to use <code>interface</code> vs <code>type</code> for object shapes. Be comfortable with <code>Pick</code>, <code>Omit</code>, and union types (<code>'idle' | 'loading' | 'error'</code>). For lists and API wrappers, a quick generic example (<code>ApiResponse&lt;T&gt;</code>) impresses interviewers.</p>
          <h3>3. Typing React Components</h3>
          <p>Functional components use <code>React.FC</code> or explicit props interfaces. Children, optional props, and event handlers (<code>React.ChangeEvent&lt;HTMLInputElement&gt;</code>) are common interview topics.</p>
          <h3>4. Strict Mode and tsconfig</h3>
          <p>Understand <code>strict</code>, <code>noImplicitAny</code>, and why turning strictness on gradually improves quality. Be able to explain how you’d migrate a legacy JS file to TS (rename, add types, fix errors incrementally).</p>
        `, 
        image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?q=80&w=600&auto=format&fit=crop" 
      },
      { 
        id: 9, 
        title: "Lesson 9: State Management Patterns", 
        text: `
          <h3>1. Local State vs Global State</h3>
          <p>Use component state for UI that only one subtree cares about. Reach for shared solutions when many distant components need the same data or when prop drilling becomes painful.</p>
          <h3>2. Context API</h3>
          <p>React Context is built-in and great for theme, auth user, or locale. Interview caveat: frequent updates to Context can re-render many consumers—know to split contexts or memoize values when performance matters.</p>
          <h3>3. Redux / Zustand Mindset</h3>
          <p>Redux emphasizes a single predictable store and explicit actions. Be ready to contrast it with lighter stores like Zustand or Jotai. Key phrase: “unidirectional data flow” and “debugging with time-travel” in Redux DevTools.</p>
          <h3>4. Server State vs Client State</h3>
          <p>Data from APIs (server state) is different from UI toggles (client state). Libraries like TanStack Query focus on caching, refetching, and invalidation—mentioning them shows you understand real-world data fetching, not only global counters.</p>
        `, 
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop" 
      },
      { 
        id: 10, 
        title: "Lesson 10: Modern Build Tooling", 
        text: `
          <h3>1. Why Bundlers Exist</h3>
          <p>Browsers don’t natively resolve npm packages or TypeScript. Bundlers (Webpack, Vite, esbuild) transform your source into optimized assets: tree-shaking removes dead code, code splitting loads routes lazily, and hashes enable cache busting.</p>
          <h3>2. Vite vs Webpack</h3>
          <p>Vite uses native ES modules in dev for instant cold starts; production builds often use Rollup. Webpack remains common in older apps. Compare dev experience, config complexity, and plugin ecosystems.</p>
          <h3>3. Environment Variables</h3>
          <p>Frontend env vars are embedded at build time (e.g., <code>VITE_</code> or <code>REACT_APP_</code> prefixes). Never put secrets in client-side env files—they are visible in the bundle. Use them for public API base URLs and feature flags only.</p>
          <h3>4. Source Maps and Debugging Production</h3>
          <p>Source maps map minified code back to originals. Know that enabling them for end users can expose source—teams often upload maps to error trackers (Sentry) instead of serving them publicly.</p>
        `, 
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop" 
      },
      { id: 11, title: "Lesson 11: Web Components & Shadow DOM", text: `<h3>1. Custom Elements</h3><p>Define reusable tags with encapsulated behavior—useful for design systems that must work across React, Vue, or plain HTML pages.</p><h3>2. Shadow DOM</h3><p>Scoped styles and DOM trees prevent accidental CSS collisions. Interview angle: contrast with CSS Modules and how events cross shadow boundaries.</p><h3>3. Slots & Composition</h3><p>Named slots let consumers inject markup while the component owns the outer structure—similar mental model to React children props.</p>`, image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=600&auto=format&fit=crop" },
      { id: 12, title: "Lesson 12: Forms, Validation UX, and Progressive Enhancement", text: `<h3>1. Native Constraints</h3><p>Use <code>required</code>, <code>pattern</code>, and meaningful <code>type</code> values before reaching for heavy libraries—better accessibility defaults.</p><h3>2. Controlled vs Uncontrolled</h3><p>In React, controlled inputs simplify validation but can be verbose; know when an uncontrolled pattern with refs is acceptable.</p><h3>3. Progressive Enhancement</h3><p>Core flows should work without JavaScript where possible; layer enhancements for richer UX.</p>`, image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop" },
      { id: 13, title: "Lesson 13: Internationalization (i18n) on the Web", text: `<h3>1. Locale-Aware Formatting</h3><p>Dates, numbers, and currencies should use <code>Intl</code> APIs instead of hard-coded formats.</p><h3>2. RTL Layouts</h3><p>Logical CSS properties (<code>margin-inline</code>) and testing in right-to-left languages prevent broken layouts.</p><h3>3. Message Extraction</h3><p>Know how JSON or ICU message formats integrate with libraries like react-i18next for scalable translations.</p>`, image: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=600&auto=format&fit=crop" },
      { id: 14, title: "Lesson 14: Animation & Motion UX", text: `<h3>1. CSS Transitions vs Keyframes</h3><p>Transitions handle state changes; keyframes choreograph multi-step motion. Prefer GPU-friendly properties (<code>transform</code>, <code>opacity</code>).</p><h3>2. Reduced Motion</h3><p>Respect <code>prefers-reduced-motion</code>—interviewers expect you to mention inclusive animation policies.</p><h3>3. FLIP Technique</h3><p>Measure first/last layout to animate expensive DOM moves with minimal layout thrash.</p>`, image: "https://images.unsplash.com/photo-1618005188914-d684655c5f68?q=80&w=600&auto=format&fit=crop" },
      { id: 15, title: "Lesson 15: Design Systems & Component Libraries", text: `<h3>1. Tokens First</h3><p>Color, spacing, and typography tokens keep Figma and code aligned—changes propagate predictably.</p><h3>2. Versioning UI Packages</h3><p>Semantic versioning for internal component libraries prevents silent breaks across product teams.</p><h3>3. Documentation & Storybook</h3><p>Living docs with prop tables and accessibility notes accelerate adoption and onboarding.</p>`, image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=600&auto=format&fit=crop" },
      { id: 16, title: "Lesson 16: Networking for Frontend Devs", text: `<h3>1. Fetch vs Axios</h3><p>Fetch is built-in; Axios adds interceptors and nicer defaults—know when each is justified.</p><h3>2. Timeouts & Retries</h3><p>Combine <code>AbortController</code> with exponential backoff patterns for flaky mobile networks.</p><h3>3. Upload Progress</h3><p>Understand how <code>XMLHttpRequest</code> or chunked uploads surface progress when fetch cannot.</p>`, image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=600&auto=format&fit=crop" },
      { id: 17, title: "Lesson 17: Progressive Web Apps (PWA)", text: `<h3>1. Web App Manifest</h3><p>Icons, theme colors, and display modes make installable experiences feel native.</p><h3>2. Service Worker Caching</h3><p>Cache strategies (network-first, cache-first) should match asset volatility—stale-while-revalidate is common for APIs.</p><h3>3. Background Sync</h3><p>Queue writes when offline and flush when connectivity returns—great talking point for field apps.</p>`, image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=600&auto=format&fit=crop" },
      { id: 18, title: "Lesson 18: Frontend Observability & Real User Monitoring", text: `<h3>1. Error Boundaries + Reporting</h3><p>Pipe uncaught errors to services like Sentry with release tags and source maps for actionable stack traces.</p><h3>2. Web Vitals in the Field</h3><p>Collect LCP/CLS/INP from real users—not only lab Lighthouse scores—to prioritize performance work.</p><h3>3. Feature Usage Analytics</h3><p>Privacy-conscious event naming and sampling keep analytics trustworthy and compliant.</p>`, image: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=600&auto=format&fit=crop" },
      { id: 19, title: "Lesson 19: Micro-frontends & Module Federation", text: `<h3>1. When to Split</h3><p>Independent deploys for large orgs can justify micro-frontends; small teams may drown in integration overhead.</p><h3>2. Runtime Integration</h3><p>Webpack Module Federation or single-spa enables shared shells with lazy-loaded remotes—know the trade-offs in versioning and shared dependencies.</p><h3>3. Design Consistency</h3><p>Shared token packages and cross-team lint rules prevent visual drift between remotes.</p>`, image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=600&auto=format&fit=crop" },
      { id: 20, title: "Lesson 20: Career Patterns for UI Engineers", text: `<h3>1. Portfolio Storytelling</h3><p>Frame projects around problems, constraints, metrics, and what you would improve next—not only screenshots.</p><h3>2. System Design for UI</h3><p>Practice explaining data flow, caching, auth, and rendering strategy for complex dashboards.</p><h3>3. Collaboration Skills</h3><p>Design critique, RFC writing, and kind code review feedback differentiate senior frontend candidates.</p>`, image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600&auto=format&fit=crop" }
    ]
  },
  "backend": {
    roleTitle: "Backend Developer Prep",
    lessons: [
      { 
        id: 1, 
        title: "Lesson 1: Java & Spring Boot", 
        text: `
          <h3>1. The MVC Pattern</h3>
          <p>Model-View-Controller (MVC) is the core of Spring Boot. The <strong>Model</strong> handles data, the <strong>View</strong> handles what the user sees, and the <strong>Controller</strong> processes the incoming requests.</p>
          <h3>2. Important Annotations</h3>
          <p>Interviewers will ask you to explain Spring annotations. Be ready to define:</p>
          <ul>
            <li><code>@RestController</code> - Marks the class as a web controller handling REST requests.</li>
            <li><code>@GetMapping</code> - Maps HTTP GET requests to a specific handler method.</li>
            <li><code>@Autowired</code> - Used for automatic dependency injection.</li>
          </ul>
        `, 
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop" 
      },
      { 
        id: 2, 
        title: "Lesson 2: Databases & SQL", 
        text: `
          <h3>1. CRUD Operations</h3>
          <p>CRUD stands for <strong>Create, Read, Update, and Delete</strong>. These are the four basic functions of persistent storage. In SQL, they map to INSERT, SELECT, UPDATE, and DELETE.</p>
          <h3>2. Relational vs Non-Relational</h3>
          <p>You must be able to explain the difference:</p>
          <ul>
            <li><strong>Relational (SQL):</strong> MySQL, PostgreSQL. Data is stored in strict tables with rows and columns. Best for complex queries.</li>
            <li><strong>Non-Relational (NoSQL):</strong> MongoDB. Data is stored as flexible JSON-like documents. Best for rapid scaling.</li>
          </ul>
        `, 
        image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=600&auto=format&fit=crop" 
      },
      { 
        id: 3, 
        title: "Lesson 3: Data Structures & Algos", 
        text: `
          <h3>1. Why Algorithms Matter</h3>
          <p>Backend developers process heavy data logic. You need to know how to store and search data efficiently.</p>
          <h3>2. Graph Traversal</h3>
          <p>Be prepared to discuss search algorithms. For example, if an interviewer asks how to find the shortest path in an unweighted network (like a social media friends list), you should explain how to implement a <strong>Breadth-First Search (BFS)</strong> algorithm using a Queue data structure.</p>
          <h3>3. Big O Notation</h3>
          <p>Always analyze your code's efficiency. Know the difference between O(1) constant time, O(n) linear time, and O(n^2) quadratic time.</p>
        `, 
        image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=600&auto=format&fit=crop" 
      },
      { 
        id: 4, 
        title: "Lesson 4: Advanced APIs (GraphQL & WebSockets)", 
        text: `
          <h3>1. The Problem with REST</h3>
          <p>While REST APIs are the industry standard, they have two major flaws that interviewers will ask you about: <strong>Over-fetching</strong> (downloading too much data just to get a user's name) and <strong>Under-fetching</strong> (having to make 5 different API calls to gather all the data needed for one page).</p>
          
          <h3>2. How GraphQL Solves This</h3>
          <p>GraphQL is a query language for your API. Instead of having multiple endpoints (like \`/users\` and \`/posts\`), you have one single endpoint. The frontend sends a specific query asking *exactly* for what it needs (e.g., "Give me the user's name and their last 3 post titles"), and the backend returns exactly that data—nothing more, nothing less. This saves massive amounts of bandwidth.</p>

          <h3>3. WebSockets for Real-Time Data</h3>
          <p>Standard HTTP requests are unidirectional: the client asks, the server answers, and the connection closes. But what if you are building a live chat app or a stock market ticker? You cannot afford to open a new connection every second.</p>
          <p><strong>WebSockets</strong> create a persistent, bidirectional connection. Once opened, both the server and the client can send messages back and forth instantly at any time without the overhead of HTTP headers.</p>
        `, 
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=600&auto=format&fit=crop" 
      },
      { 
        id: 5, 
        title: "Lesson 5: Cloud & Serverless Computing", 
        text: `
          <h3>1. IaaS vs. PaaS</h3>
          <p>Backend developers need to know where their code lives. <strong>IaaS (Infrastructure as a Service)</strong> like AWS EC2 gives you a blank virtual computer; you install the OS, the updates, and the security. <strong>PaaS (Platform as a Service)</strong> like Heroku or Vercel handles all the setup for you—you just push your code and it runs.</p>

          <h3>2. Serverless Architecture</h3>
          <p>Don't let the name fool you—there are still servers! "Serverless" (like AWS Lambda) just means you don't have to manage them. Instead of paying for a server to run 24/7, you upload a single function. When a user clicks a button, the cloud provider spins up a server for a fraction of a second, runs your function, sends the result, and shuts down. You only pay for the exact milliseconds your code ran.</p>

          <h3>3. Object Storage</h3>
          <p>Where do you save user profile pictures or PDF uploads? You do not save them in a SQL database! You save them in an <strong>Object Storage</strong> service like Amazon S3. S3 gives you a simple URL for every file, which you then save into your database to reference later.</p>
        `, 
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop" 
      },
      { 
        id: 6, 
        title: "Lesson 6: Designing Robust REST APIs", 
        text: `
          <h3>1. Resource Naming and HTTP Verbs</h3>
          <p>Use nouns for resources (<code>/orders</code>, <code>/orders/:id</code>), not verbs. Align HTTP methods with intent: GET for reads, POST for creates, PUT/PATCH for updates, DELETE for removal. Explain <strong>idempotency</strong>—why repeated DELETEs or GETs should be safe expectations.</p>
          <h3>2. Status Codes and Error Bodies</h3>
          <p>Don’t return 200 with an error JSON. Use 400 for bad client input, 401/403 for auth issues, 404 for missing resources, 409 for conflicts, 422 for validation errors, 500 for unexpected failures. Include a consistent error shape: code, message, optional field-level errors.</p>
          <h3>3. Pagination, Filtering, and Sorting</h3>
          <p>List endpoints should support <code>limit</code>/<code>offset</code> or cursor-based pagination for large tables. Mention filtering query params and indexes on filtered columns to avoid full table scans.</p>
          <h3>4. Versioning and Deprecation</h3>
          <p>Discuss URL versioning (<code>/v1/users</code>) vs headers. When changing contracts, add new fields as optional first, document breaking changes, and plan sunset dates for old clients.</p>
        `, 
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=600&auto=format&fit=crop" 
      },
      { 
        id: 7, 
        title: "Lesson 7: Authentication Deep Dive", 
        text: `
          <h3>1. Sessions vs JWT</h3>
          <p><strong>Server-side sessions</strong> store state in memory or Redis; the client holds only a session ID cookie. <strong>JWTs</strong> are self-contained tokens signed by the server—stateless for horizontal scaling but harder to revoke instantly. Know trade-offs: size, XSS storage risks, and refresh token rotation.</p>
          <h3>2. Password Hashing</h3>
          <p>Never store plaintext passwords. Use slow adaptive hashes (bcrypt, Argon2). Peppering and salting, rate limiting login endpoints, and lockout policies are interview favorites.</p>
          <h3>3. OAuth2 and OpenID Connect</h3>
          <p>OAuth2 delegates authorization (“can this app access my Google calendar?”). OpenID Connect adds identity (who the user is). Be ready to outline authorization code flow with PKCE for public clients.</p>
          <h3>4. API Keys and Service-to-Service Auth</h3>
          <p>Distinguish user auth from machine auth. Mention mTLS or signed requests for internal microservices and scoped API keys for third-party integrations.</p>
        `, 
        image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=600&auto=format&fit=crop" 
      },
      { 
        id: 8, 
        title: "Lesson 8: Caching, Queues, and Resilience", 
        text: `
          <h3>1. Caching Layers</h3>
          <p><strong>CDN caches</strong> static assets. <strong>Application caches</strong> (Redis) store hot database rows or computed results. Discuss TTL, cache invalidation (“hardest problem in CS”), and cache-aside vs write-through patterns.</p>
          <h3>2. Message Queues</h3>
          <p>Queues decouple producers and consumers—email sending, image processing, or order fulfillment. Compare queues (RabbitMQ, SQS) with logs/Kafka for event streaming. Mention at-least-once delivery and idempotent consumers.</p>
          <h3>3. Circuit Breakers and Retries</h3>
          <p>When a dependency fails, retries with exponential backoff reduce thundering herds. Circuit breakers fail fast while a service is unhealthy. Be able to sketch how this protects your database during outages.</p>
          <h3>4. Rate Limiting</h3>
          <p>Protect APIs with token bucket or sliding window limits per user or IP. Explain how this complements authentication and prevents abuse.</p>
        `, 
        image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=600&auto=format&fit=crop" 
      },
      { 
        id: 9, 
        title: "Lesson 9: Observability and Production Readiness", 
        text: `
          <h3>1. Structured Logging</h3>
          <p>Logs should be JSON with correlation IDs tracing a request across services. Log levels (debug/info/warn/error) and avoiding sensitive data in logs are must-know topics.</p>
          <h3>2. Metrics</h3>
          <p>Instrument latency histograms, error rates, and saturation (CPU, connections). Compare counters vs gauges. Interviewers may ask how you’d alert on SLOs (e.g., 99th percentile latency).</p>
          <h3>3. Distributed Tracing</h3>
          <p>Tools like OpenTelemetry attach spans across HTTP calls and DB queries so you can find slow hops in a microservices graph.</p>
          <h3>4. Health Checks and Graceful Shutdown</h3>
          <p>Expose <code>/health</code> and <code>/ready</code> for orchestrators. On deploy, drain connections and stop accepting new work before exiting—prevents dropped requests during rollouts.</p>
        `, 
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop" 
      },
      { id: 10, title: "Lesson 10: PostgreSQL Internals for Interviews", text: `<h3>1. MVCC Snapshot Isolation</h3><p>Understand how Postgres implements concurrency with tuple visibility—explains weird read phenomena vs locks.</p><h3>2. Vacuum & Autovacuum</h3><p>Dead tuples accumulate; vacuum reclaims space and updates statistics for the planner.</p><h3>3. EXPLAIN ANALYZE</h3><p>Practice reading plans: seq scans, index scans, nested loops, and hash joins.</p>`, image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=600&auto=format&fit=crop" },
      { id: 11, title: "Lesson 11: MongoDB Schema Design", text: `<h3>1. Embedding vs Referencing</h3><p>Embed for one-to-few, reference for high-cardinality relationships or large documents.</p><h3>2. Indexes & Compound Keys</h3><p>Order matters for equality + range predicates; explain covered queries when possible.</p><h3>3. Change Streams</h3><p>React to data changes for event-driven workflows without heavy polling.</p>`, image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=600&auto=format&fit=crop" },
      { id: 12, title: "Lesson 12: gRPC & Protocol Buffers", text: `<h3>1. IDL-First APIs</h3><p>Protobuf schemas generate typed clients and enforce backward-compatible field evolution.</p><h3>2. Streaming RPCs</h3><p>Server streaming, client streaming, and bidirectional channels excel for low-latency data feeds.</p><h3>3. When Not to Use gRPC</h3><p>Browser support historically required gateways—contrast with JSON REST for public APIs.</p>`, image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=600&auto=format&fit=crop" },
      { id: 13, title: "Lesson 13: Background Jobs & Schedulers", text: `<h3>1. Cron vs Queue Workers</h3><p>Scheduled sweeps differ from durable work queues with retries and dead-letter handling.</p><h3>2. Idempotent Jobs</h3><p>Assume duplicates—use natural keys or dedupe tokens so retries are safe.</p><h3>3. Backpressure</h3><p>Limit concurrency per tenant to protect databases during traffic spikes.</p>`, image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop" },
      { id: 14, title: "Lesson 14: Data Migrations at Scale", text: `<h3>1. Expand-Contract Pattern</h3><p>Add nullable columns, dual-write, backfill, then remove legacy paths—zero-downtime discipline.</p><h3>2. Online Schema Changes</h3><p>Tools like gh-ost or native online DDL vary by engine—know your database's story.</p><h3>3. Rollback Planning</h3><p>Reversible migrations and feature flags reduce panic during failed deploys.</p>`, image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=600&auto=format&fit=crop" },
      { id: 15, title: "Lesson 15: Kotlin & Spring (Interview Angle)", text: `<h3>1. Null Safety</h3><p>Kotlin's type system eliminates many NPEs—contrast with Java optional patterns.</p><h3>2. Coroutines</h3><p>Structured concurrency for non-blocking IO without callback pyramids.</p><h3>3. Spring Boot 3+</h3><p>Jakarta namespace, native images with GraalVM, and observability hooks are hot interview topics.</p>`, image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop" },
      { id: 16, title: "Lesson 16: Elasticsearch & Search Relevance", text: `<h3>1. Inverted Indexes</h3><p>How text tokens map to documents—basis for fast full-text queries.</p><h3>2. Analyzers & Tokenizers</h3><p>Language-specific stemming and synonyms affect recall/precision.</p><h3>3. Operational Concerns</h3><p>Shard sizing, refresh intervals, and cluster health during rebalancing.</p>`, image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=600&auto=format&fit=crop" },
      { id: 17, title: "Lesson 17: Payment-Like Correctness Patterns", text: `<h3>1. Idempotency Keys</h3><p>Clients send keys so duplicate posts do not double-charge or duplicate records.</p><h3>2. Ledger Thinking</h3><p>Append-only balances with compensating entries vs destructive updates for auditability.</p><h3>3. Outbox + Exactly-Once Illusion</h3><p>Pair transactional outbox with at-least-once consumers and idempotent handlers.</p>`, image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=600&auto=format&fit=crop" },
      { id: 18, title: "Lesson 18: Threat Modeling for APIs", text: `<h3>1. STRIDE Basics</h3><p>Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege—quick mental checklist.</p><h3>2. Trust Boundaries</h3><p>Identify where data crosses from user-controlled to server-trusted zones.</p><h3>3. Abuse Cases</h3><p>Beyond functional requirements: scraping, credential stuffing, and resource exhaustion scenarios.</p>`, image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=600&auto=format&fit=crop" },
      { id: 19, title: "Lesson 19: Greenfield vs Legacy Integration", text: `<h3>1. Anti-Corruption Layer</h3><p>Translate legacy models into your domain to avoid leaking archaic concepts everywhere.</p><h3>2. Strangler Fig Continued</h3><p>Route slices of traffic to new services while old stack handles remainder.</p><h3>3. Contract Tests Across Eras</h3><p>Protect consumers when modernizing XML/SOAP or monolith endpoints.</p>`, image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=600&auto=format&fit=crop" },
      { id: 20, title: "Lesson 20: Backend Career Storytelling", text: `<h3>1. Own the Bottleneck</h3><p>Describe how you measured, profiled, and fixed latency or cost issues with numbers.</p><h3>2. Reliability Narratives</h3><p>Postmortems, SLOs, and incident tooling show mature operations thinking.</p><h3>3. Security Mindset</h3><p>Call out secrets hygiene, dependency updates, and least-privilege DB users.</p>`, image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600&auto=format&fit=crop" }
    ]
  },
  "fullstack": {
    roleTitle: "Full Stack Developer Prep",
    lessons: [
      { 
        id: 1, 
        title: "Lesson 1: System Architecture", 
        text: `
          <h3>1. The Client-Server Model</h3>
          <p>Full stack developers must understand the entire flow. The browser (Frontend) acts as the Client. It sends HTTP requests over the internet to the Server (Backend), which queries the Database and sends back a response.</p>
          <h3>2. RESTful APIs</h3>
          <p>REST is a set of rules for how the frontend and backend communicate. The most important HTTP methods to know are:</p>
          <ul>
            <li><strong>GET:</strong> Retrieve data.</li>
            <li><strong>POST:</strong> Send new data to the server.</li>
            <li><strong>PUT:</strong> Update existing data.</li>
            <li><strong>DELETE:</strong> Remove data.</li>
          </ul>
        `, 
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop" 
      },
      { 
        id: 2, 
        title: "Lesson 2: Security & Authentication", 
        text: `
          <h3>1. JSON Web Tokens (JWT)</h3>
          <p>How does a website know you are logged in? When you enter a password, the backend generates a JWT and sends it to the frontend. The frontend saves this token and attaches it to every future request.</p>
          <h3>2. CORS (Cross-Origin Resource Sharing)</h3>
          <p>As a full stack dev, you will encounter CORS errors constantly. It is a security feature in browsers that blocks web pages from making requests to a different domain than the one that served the web page, unless the server explicitly allows it.</p>
        `, 
        image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=600&auto=format&fit=crop" 
      },
      { 
        id: 3, 
        title: "Lesson 3: Docker & CI/CD Pipelines", 
        text: `
          <h3>1. Containerization with Docker</h3>
          <p>The most common problem in software engineering is: <em>"Well, the code works on my machine!"</em> This happens because developers have different operating systems and software versions installed.</p>
          <p><strong>Docker</strong> solves this by packaging the code, the database, and the operating system into a single, standardized <strong>Container</strong>. If the container runs on your laptop, it is guaranteed to run exactly the same way on the production servers.</p>

          <h3>2. Continuous Integration (CI)</h3>
          <p>When multiple developers are working on the same Full Stack app, their code changes can break things. Continuous Integration means that every time a developer pushes code to GitHub, an automated server (like GitHub Actions or Jenkins) immediately downloads the code, builds it, and runs all the automated test scripts to ensure nothing is broken.</p>

          <h3>3. Continuous Deployment (CD)</h3>
          <p>Once the CI pipeline confirms the code passes all tests, Continuous Deployment takes over. It automatically takes that new, approved code and deploys it live to the cloud servers (like AWS, Azure, or Vercel) without a human ever having to drag and drop files. This allows teams to release updates 50 times a day safely!</p>
        `, 
        image: "https://images.unsplash.com/photo-1605745341112-85968b19335b?q=80&w=600&auto=format&fit=crop" 
      },
      { 
        id: 4, 
        title: "Lesson 4: Rendering Strategies (CSR vs SSR)", 
        text: `
          <h3>1. Client-Side Rendering (CSR)</h3>
          <p>This is how standard React works. The server sends a nearly empty HTML file to the browser, along with a massive JavaScript file. The user's phone or computer has to download all that JavaScript and execute it before they can see any text or images. <strong>Pros:</strong> Very fast page transitions once loaded. <strong>Cons:</strong> Slow initial load time and terrible for SEO (Search Engine Optimization) because Google's bots see an empty page.</p>

          <h3>2. Server-Side Rendering (SSR)</h3>
          <p>Using frameworks like Next.js, Full Stack developers can render the React components on the <em>backend server</em>. The server generates a fully formed HTML page with all the text and images already in place, and sends that to the browser. <strong>Pros:</strong> Perfect for SEO and incredibly fast initial load times. <strong>Cons:</strong> The server has to do a lot more work for every single request.</p>

          <h3>3. Static Site Generation (SSG)</h3>
          <p>The absolute fastest way to serve a website. At the exact moment you deploy your code, the server builds all the HTML pages once. When a user requests a page, the server just hands them the pre-built HTML file. This is perfect for blogs or reading materials (like this exact mock test app!) where the text doesn't change every second.</p>
        `, 
        image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=600&auto=format&fit=crop" 
      },
      { 
        id: 5, 
        title: "Lesson 5: Data Modeling End-to-End", 
        text: `
          <h3>1. From UI Fields to Schema</h3>
          <p>Walk through translating a signup form into tables or collections: normalized user table, separate profile table for optional data, and constraints (unique email, not null on password hash).</p>
          <h3>2. ORMs and Migrations</h3>
          <p>ORMs (Prisma, TypeORM, Sequelize, Hibernate) map objects to SQL. <strong>Migrations</strong> version your schema—never edit production by hand. Be ready to explain up/down migrations and zero-downtime column additions.</p>
          <h3>3. Foreign Keys and Indexes</h3>
          <p>Explain referential integrity and when to index foreign keys and frequent filter columns. Discuss N+1 query problems and how eager loading fixes them in ORMs.</p>
          <h3>4. Soft Deletes and Auditing</h3>
          <p>Many apps use <code>deleted_at</code> instead of hard deletes for compliance. Audit columns (<code>created_at</code>, <code>updated_at</code>, “who changed this?”) support debugging and analytics pipelines.</p>
        `, 
        image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=600&auto=format&fit=crop" 
      },
      { 
        id: 6, 
        title: "Lesson 6: Error Handling Across the Stack", 
        text: `
          <h3>1. Consistent Error Contracts</h3>
          <p>Agree on a JSON shape for failures both from APIs and from the frontend when surfacing toasts. Map backend codes to user-friendly messages without leaking stack traces.</p>
          <h3>2. React Error Boundaries</h3>
          <p>Error boundaries catch render errors in child components so one broken widget doesn’t white-screen the app. They don’t catch event handler or async errors—those need try/catch or global handlers.</p>
          <h3>3. Validation: Client vs Server</h3>
          <p>Client validation improves UX; <strong>server validation is mandatory for security</strong>. Never trust the browser—duplicate critical rules (types, lengths, permissions) on the backend.</p>
          <h3>4. Logging and User Support</h3>
          <p>Return a correlation or error ID users can send to support. Link logs on the server with that ID for faster triage on full-stack bugs.</p>
        `, 
        image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=600&auto=format&fit=crop" 
      },
      { 
        id: 7, 
        title: "Lesson 7: Environments and Deployment", 
        text: `
          <h3>1. Dev, Staging, Production</h3>
          <p>Staging mirrors production configuration to catch integration issues before users do. Discuss feature flags for gradual rollouts instead of long-lived staging-only branches.</p>
          <h3>2. Environment Variables per Tier</h3>
          <p>Database URLs, API keys, and feature toggles differ per environment. Twelve-factor app principles: config in env, not in code. Store secrets in vaults or managed secret managers.</p>
          <h3>3. Build and Release Pipelines</h3>
          <p>CI runs tests and lint; CD deploys artifacts. Mention blue/green or canary deploys to reduce downtime. Full-stack devs should understand how frontend builds (static) and backend builds (containers) differ.</p>
          <h3>4. Post-Deploy Checks</h3>
          <p>Smoke tests hitting health endpoints and critical user flows after release catch bad configs early. Rollback strategy should be documented and rehearsed.</p>
        `, 
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop" 
      },
      { 
        id: 8, 
        title: "Lesson 8: API Documentation & Collaboration", 
        text: `
          <h3>1. OpenAPI (Swagger)</h3>
          <p>OpenAPI specs describe endpoints, params, and schemas. Tools generate interactive docs and even client SDKs. Interviewers like hearing you keep docs close to code (annotations or schema-first).</p>
          <h3>2. Contract Testing</h3>
          <p>When frontend and backend teams split work, consumer-driven contract tests (e.g., Pact) ensure the API won’t break the UI’s expectations during refactors.</p>
          <h3>3. Design Reviews and RFCs</h3>
          <p>Before large features, short RFCs (problem, proposal, rollout) align both sides on data shapes and UX edge cases—reduces thrash and rework.</p>
          <h3>4. Mock Servers During Development</h3>
          <p>Frontends can develop against mocked APIs from the OpenAPI file while backends catch up—parallelizes sprints if contracts stay stable.</p>
        `, 
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600&auto=format&fit=crop" 
      },
      { id: 9, title: "Lesson 9: Monorepos & Shared Packages", text: `<h3>1. Workspace Tools</h3><p>Npm/pnpm/yarn workspaces coordinate multiple packages with hoisted dependencies and local linking.</p><h3>2. Shared UI + API Types</h3><p>Publish internal packages for DTOs consumed by both client and server to prevent drift.</p><h3>3. CI Implications</h3><p>Affected-package detection (Nx/Turborepo) keeps pipelines fast as repos grow.</p>`, image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=600&auto=format&fit=crop" },
      { id: 10, title: "Lesson 10: Auth Across SPAs and APIs", text: `<h3>1. Cookie Sessions + CSRF</h3><p>Same-site cookies with anti-CSRF tokens remain a solid pattern for first-party SPAs.</p><h3>2. Bearer Tokens in SPAs</h3><p>Prefer short-lived access tokens + refresh via backend proxy to avoid long-lived tokens in JS.</p><h3>3. Role-Based UI Gates</h3><p>Hide buttons in UI but always enforce authorization on the server.</p>`, image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=600&auto=format&fit=crop" },
      { id: 11, title: "Lesson 11: Realtime Full-Stack Features", text: `<h3>1. WebSockets vs SSE</h3><p>Bi-directional channels vs one-way server push—pick based on who initiates messages.</p><h3>2. Scaling Socket Servers</h3><p>Sticky sessions or pub/sub backplanes (Redis) synchronize multiple nodes.</p><h3>3. Backpressure & Heartbeats</h3><p>Detect dead connections and avoid buffering unbounded events in memory.</p>`, image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=600&auto=format&fit=crop" },
      { id: 12, title: "Lesson 12: File Uploads End-to-End", text: `<h3>1. Presigned URLs</h3><p>Browser uploads directly to object storage reduce load on your API.</p><h3>2. Virus Scanning & Validation</h3><p>Check MIME types server-side, scan in async workers, and enforce size limits at the edge.</p><h3>3. Progress UX</h3><p>Chunked uploads and resumable protocols improve reliability on mobile networks.</p>`, image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop" },
      { id: 13, title: "Lesson 13: Multi-Tenancy Basics", text: `<h3>1. Row-Level Security</h3><p>Tag rows with tenant IDs and enforce with DB policies or middleware guards.</p><h3>2. Schema-per-Tenant</h3><p>Stronger isolation, higher ops overhead—common in regulated industries.</p><h3>3. Testing Tenant Leaks</h3><p>Automated tests should prove users cannot access other tenants' IDs.</p>`, image: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=600&auto=format&fit=crop" },
      { id: 14, title: "Lesson 14: Analytics Pipelines You Can Describe", text: `<h3>1. Event Taxonomy</h3><p>Consistent naming (verb_object) keeps warehouses queryable.</p><h3>2. ETL vs ELT</h3><p>Transform before or after load—modern warehouses often prefer ELT with dbt.</p><h3>3. Privacy</h3><p>PII minimization, consent flags, and retention windows belong in full-stack design talks.</p>`, image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop" },
      { id: 15, title: "Lesson 15: Mobile-Web Parity & Responsive APIs", text: `<h3>1. Payload Shaping</h3><p>Mobile clients may need slimmer DTOs—version endpoints or use GraphQL thoughtfully.</p><h3>2. Optimistic Sync</h3><p>Queue mutations offline and reconcile when the device reconnects.</p><h3>3. Push Notifications</h3><p>Understand device tokens, provider APIs, and user preference centers.</p>`, image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=600&auto=format&fit=crop" },
      { id: 16, title: "Lesson 16: Accessibility Across the Stack", text: `<h3>1. Server-Rendered Labels</h3><p>Ensure forms remain usable if JS fails—progressive enhancement still matters.</p><h3>2. Media Alternatives</h3><p>Transcripts, captions, and alt text often touch both storage and CDN delivery.</p><h3>3. Role-Based Accessible Components</h3><p>Share accessible primitives via your design system package.</p>`, image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=600&auto=format&fit=crop" },
      { id: 17, title: "Lesson 17: Cost-Aware Full-Stack Design", text: `<h3>1. Database Dollars</h3><p>Indexes and query shapes directly affect cloud bills at scale.</p><h3>2. Egress Fees</h3><p>API chatter and large JSON payloads cost money—compress and paginate.</p><h3>3. Serverless Cold Starts</h3><p>Balance memory settings and bundle size for responsive APIs.</p>`, image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop" },
      { id: 18, title: "Lesson 18: Leading Small Full-Stack Teams", text: `<h3>1. Vertical Slices</h3><p>Let engineers own features across UI, API, and data to reduce handoffs.</p><h3>2. Definition of Done</h3><p>Include monitoring, docs, and rollback notes—not only merged PRs.</p><h3>3. Mentoring</h3><p>Pair juniors on cross-layer bugs to build T-shaped skills quickly.</p>`, image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600&auto=format&fit=crop" },
      { id: 19, title: "Lesson 19: Platform Engineering Touchpoints", text: `<h3>1. Internal Developer Platforms</h3><p>Golden paths for scaffolding services and preview environments accelerate teams.</p><h3>2. Service Catalogs</h3><p>Discoverability of APIs and ownership metadata reduce tribal knowledge.</p><h3>3. Guardrails</h3><p>Policy-as-code ensures every repo gets baseline security scanning.</p>`, image: "https://images.unsplash.com/photo-1605745341112-85968b19335b?q=80&w=600&auto=format&fit=crop" },
      { id: 20, title: "Lesson 20: Capstone: Shipping a Vertical Slice", text: `<h3>1. From Ticket to Metrics</h3><p>Trace a feature from UX sketch through schema migration, API, UI, tests, and dashboards.</p><h3>2. Launch Checklist</h3><p>Feature flags, observability, runbooks, and customer comms belong on the same page.</p><h3>3. Retrospective Habits</h3><p>Document learnings to improve the next slice's estimate and risk profile.</p>`, image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=600&auto=format&fit=crop" }
    ]
  },
  "dataanalyst": {
    roleTitle: "Data Analyst Prep",
    lessons: [
      { id: 1, title: "Lesson 1: Python for Analytics", text: `<h3>1. Why Python</h3><p>Python is the default glue language for analytics: rich libraries, readable syntax, and strong notebook workflows for exploration.</p><h3>2. Core Building Blocks</h3><p>Be comfortable with lists, dicts, comprehensions, and virtual environments so you can reproduce analyses on a new machine.</p><h3>3. Interview Angle</h3><p>Be ready to explain how you would load a CSV, profile columns, and isolate issues like mixed types or locale-specific dates.</p>`, image: "https://images.unsplash.com/photo-1526379095098-400c3730c5d0?q=80&w=600&auto=format&fit=crop" },
      { id: 2, title: "Lesson 2: SQL for Analysts", text: `<h3>1. SELECT, FILTER, GROUP</h3><p>Most analyst interviews drill joins, aggregates, and having vs where—practice explaining your query plan in plain language.</p><h3>2. Window Functions</h3><p>Ranking, running totals, and retention cohorts often need <code>ROW_NUMBER</code> or <code>SUM() OVER ()</code> instead of collapsing rows too early.</p><h3>3. Data Quality Checks</h3><p>Count nulls, distincts, and duplicate keys before you trust a dashboard metric.</p>`, image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=600&auto=format&fit=crop" },
      { id: 3, title: "Lesson 3: Statistics & Experiments", text: `<h3>1. Descriptive vs Inferential</h3><p>Summarize what happened (mean, spread) before you claim what will happen next; interviewers watch for over-claiming correlation as causation.</p><h3>2. Hypothesis Tests</h3><p>Know what a p-value is—and what it is not—and why sample size and variance matter for A/B readouts.</p><h3>3. Pitfalls</h3><p>Multiple comparisons, peeking, and novelty effects routinely fool dashboards unless you design experiments carefully.</p>`, image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop" },
      { id: 4, title: "Lesson 4: Cleaning & Transforming Data", text: `<h3>1. Messy Real Data</h3><p>Whitespace, inconsistent enums, duplicated keys, and missing-not-at-random patterns break naive pipelines—document assumptions.</p><h3>2. Pandas Patterns</h3><p><code>astype</code>, <code>fillna</code>, <code>merge</code>, and <code>groupby</code> are daily tools; be able to discuss vectorization vs row-wise apply for performance.</p><h3>3. Reproducibility</h3><p>Pin versions and keep a short data dictionary so stakeholders can trust refreshes.</p>`, image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop" },
      { id: 5, title: "Lesson 5: Visualization & Storytelling", text: `<h3>1. Choose the Right Chart</h3><p>Bars for categories, lines for trends, scatter for relationships—avoid chartjunk that hides the insight.</p><h3>2. Audience Tailoring</h3><p>Executives want decisions and guardrails; analysts want methodology—lead with the “so what.”</p><h3>3. Accessibility</h3><p>Colorblind-safe palettes and clear labels beat decorative 3D effects every time.</p>`, image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop" }
    ]
  },
  "devops": {
    roleTitle: "DevOps Engineer Prep",
    lessons: [
      { id: 1, title: "Lesson 1: CI/CD Fundamentals", text: `<h3>1. Continuous Integration</h3><p>Automated builds and tests on every change catch regressions early—fast feedback is the product.</p><h3>2. Delivery vs Deployment</h3><p>Delivery keeps the app releasable; deployment pushes to production automatically once gates pass.</p><h3>3. Pipeline Hygiene</h3><p>Cache dependencies, parallelize tests, and fail fast on lint—interviewers love concrete pipeline war stories.</p>`, image: "https://images.unsplash.com/photo-1605745341112-85968b19335b?q=80&w=600&auto=format&fit=crop" },
      { id: 2, title: "Lesson 2: Containers with Docker", text: `<h3>1. Images vs Containers</h3><p>An image is the immutable recipe; a container is a running instance with isolated filesystem and process space.</p><h3>2. Dockerfile Best Practices</h3><p>Small layers, multi-stage builds, and .dockerignore keep images secure and quick to pull.</p><h3>3. Local Stacks</h3><p>Docker Compose models dependencies (app, DB, cache) so new engineers onboard in minutes, not days.</p>`, image: "https://images.unsplash.com/photo-1605745341112-85968b19335b?q=80&w=600&auto=format&fit=crop" },
      { id: 3, title: "Lesson 3: Kubernetes Essentials", text: `<h3>1. Pods & Deployments</h3><p>Pods run your workloads; Deployments manage desired replicas and rolling updates.</p><h3>2. Services & Ingress</h3><p>Services give stable endpoints inside the cluster; Ingress routes HTTP traffic from outside.</p><h3>3. Probes</h3><p>Liveness restarts unhealthy containers; readiness removes them from load balancers until dependencies are ready.</p>`, image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?q=80&w=600&auto=format&fit=crop" },
      { id: 4, title: "Lesson 4: AWS Building Blocks", text: `<h3>1. Regions & AZs</h3><p>Design for failure across availability zones; understand blast radius when a dependency is regional.</p><h3>2. IAM & Least Privilege</h3><p>Roles with minimal permissions beat long-lived access keys checked into git.</p><h3>3. S3, EC2, Lambda</h3><p>Know when to lift-and-shift vs serverless vs managed services—cost and operability trade off.</p>`, image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop" },
      { id: 5, title: "Lesson 5: Observability & Incidents", text: `<h3>1. Logs, Metrics, Traces</h3><p>Structured logs, RED/USE metrics, and distributed traces shorten mean time to recovery.</p><h3>2. SLOs & Error Budgets</h3><p>Translate reliability targets into engineering decisions instead of vague “five nines” talk.</p><h3>3. Incident Culture</h3><p>Blameless postmortems and runbooks turn outages into durable learning—not shame.</p>`, image: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=600&auto=format&fit=crop" }
    ]
  },
  "tester": {
    roleTitle: "Software Tester Prep",
    lessons: [
      { id: 1, title: "Lesson 1: Manual Testing Foundations", text: `<h3>1. Black-box Mindset</h3><p>Test against requirements and risk, not implementation details—this mirrors how customers experience the product.</p><h3>2. Techniques</h3><p>Equivalence partitioning and boundary analysis find high-yield defects without exhaustive enumeration.</p><h3>3. Exploratory Testing</h3><p>Charters with time boxes balance creativity with accountability.</p>`, image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=600&auto=format&fit=crop" },
      { id: 2, title: "Lesson 2: Test Planning & Traceability", text: `<h3>1. Test Strategy vs Plan</h3><p>Strategy sets overall approach; the plan schedules scope, environments, and entry/exit criteria.</p><h3>2. Traceability Matrix</h3><p>Map requirements to cases so coverage gaps show up before release—not after production.</p><h3>3. Risk-based Prioritization</h3><p>Spend depth where failures hurt most: payments, auth, migrations.</p>`, image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop" },
      { id: 3, title: "Lesson 3: UI Automation (Selenium)", text: `<h3>1. WebDriver Model</h3><p>Drivers control real browsers; prefer stable locators and explicit waits over brittle sleeps.</p><h3>2. Page Objects</h3><p>Encapsulate selectors and actions to keep suites maintainable when the UI churns.</p><h3>3. Flake Fight</h3><p>Idempotent data, isolated accounts, and deterministic clocks reduce intermittent reds in CI.</p>`, image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=600&auto=format&fit=crop" },
      { id: 4, title: "Lesson 4: API Testing", text: `<h3>1. Contract First</h3><p>Assert status codes, headers, and JSON schema—negative paths matter as much as happy paths.</p><h3>2. Auth & Rate Limits</h3><p>Rotate tokens in tests and verify throttling behavior matches product promises.</p><h3>3. Tooling</h3><p>Collections in Postman/Newman or code-first suites both work; consistency beats heroics.</p>`, image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=600&auto=format&fit=crop" },
      { id: 5, title: "Lesson 5: Performance & Regression", text: `<h3>1. Load vs Stress vs Soak</h3><p>Each answers different risk questions—know which evidence your release gate needs.</p><h3>2. Baselines</h3><p>Compare against a known good build so you can spot latency creep early.</p><h3>3. Regression Suites</h3><p>Automate critical paths first; keep runtime honest so developers actually run them pre-merge.</p>`, image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop" }
    ]
  }
};

// This is the "API Endpoint". When the frontend asks for a role, we send the data!
app.get('/api/materials/:jobRole', (req, res) => {
  const requestedRole = req.params.jobRole;
  const data = interviewMaterials[requestedRole];

  if (data) {
    res.json(data); // Send the data back to the frontend
  } else {
    res.status(404).json({ error: "Role not found in the database!" });
  }
});

// --- NEW MOCK TEST DATABASE ---
const mockTestDatabase = {
  "frontend": [
    { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tool Multi Language", "Hyperlinks and Text Mark Language"], correctIndex: 0 },
    { question: "Which HTML tag is used to create a hyperlink?", options: ["<link>", "<a>", "<href>", "<hyper>"], correctIndex: 1 },
    { question: "Which CSS property is used to change text color?", options: ["text-color", "font-color", "color", "text-style"], correctIndex: 2 },
    { question: "Which CSS property controls the size of text?", options: ["text-size", "font-style", "font-size", "size"], correctIndex: 2 },
    { question: "Which symbol is used for ID selector in CSS?", options: [". (dot)", "# (hash)", "* (asterisk)", "& (ampersand)"], correctIndex: 1 },
    { question: "Which symbol is used for class selector in CSS?", options: ["#", ".", "@", "$"], correctIndex: 1 },
    { question: "Which JavaScript keyword is used to declare a variable?", options: ["var", "int", "string", "declare"], correctIndex: 0 },
    { question: "Which method is used to select an element by ID in JavaScript?", options: ["getElement()", "querySelectorAll()", "getElementById()", "selectById()"], correctIndex: 2 },
    { question: "What does DOM stand for?", options: ["Document Object Model", "Data Object Model", "Document Oriented Method", "Digital Ordinance Model"], correctIndex: 0 },
    { question: "Which CSS property is used to make a website responsive?", options: ["display", "float", "media queries", "position"], correctIndex: 2 },
    { question: "Which of the following is a JavaScript framework?", options: ["Laravel", "Django", "React", "Flask"], correctIndex: 2 },
    { question: "Which HTML tag is used to insert an image?", options: ["<img>", "<image>", "<pic>", "<src>"], correctIndex: 0 },
    { question: "What does CSS stand for?", options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"], correctIndex: 1 },
    { question: "Which property is used to change background color in CSS?", options: ["bgcolor", "color", "background-color", "bg-color"], correctIndex: 2 },
    { question: "Which JavaScript function is used to print something in console?", options: ["print()", "console.log()", "log.console()", "write.console()"], correctIndex: 1 },
    { question: "Which HTML5 element is used for navigation links?", options: ["<navigate>", "<nav>", "<links>", "<menu>"], correctIndex: 1 },
    { question: "Which CSS property is used to control element positioning?", options: ["float", "align", "position", "display"], correctIndex: 2 },
    { question: "Which of the following is NOT a JavaScript data type?", options: ["String", "Boolean", "Float", "Undefined"], correctIndex: 2 },
    { question: "Which HTTP method is commonly used to fetch data?", options: ["PUSH", "GET", "DELETE", "CONNECT"], correctIndex: 1 },
    { question: "Which tool is commonly used for version control?", options: ["Git", "npm", "VS Code", "Chrome"], correctIndex: 0 },
    { question: "Inside which HTML element do we put the JavaScript?", options: ["<javascript>", "<script>", "<js>", "<scripting>"], correctIndex: 1 },
    { question: "What is the correct way to write a JavaScript array?", options: ["var colors = 1 = ('red'), 2 = ('green')", "var colors = 'red', 'green'", "var colors = ['red', 'green']", "var colors = (1:'red', 2:'green')"], correctIndex: 2 },
    { question: "Which React hook is used to manage state in functional components?", options: ["useEffect", "useState", "useContext", "useReducer"], correctIndex: 1 },
    { question: "Which HTML attribute is used to define inline styles?", options: ["font", "style", "class", "styles"], correctIndex: 1 },
    { question: "How do you create a function in JavaScript?", options: ["function myFunction()", "function:myFunction()", "create myFunction()", "def myFunction()"], correctIndex: 0 }
  ],
  "backend": [
    { question: "What does API stand for?", options: ["Application Programming Interface", "Advanced Program Interaction", "Applied Programming Internet", "Application Process Integration"], correctIndex: 0 },
    { question: "Which of the following is a backend programming language?", options: ["HTML", "CSS", "Java", "Bootstrap"], correctIndex: 2 },
    { question: "Which of the following is a Node.js framework?", options: ["Django", "Laravel", "Express", "Spring"], correctIndex: 2 },
    { question: "Which database is a NoSQL database?", options: ["MySQL", "PostgreSQL", "MongoDB", "Oracle"], correctIndex: 2 },
    { question: "Which HTTP method is used to create new data?", options: ["GET", "POST", "DELETE", "PATCH"], correctIndex: 1 },
    { question: "Which HTTP status code means 'Not Found'?", options: ["200", "201", "404", "500"], correctIndex: 2 },
    { question: "What is middleware in backend development?", options: ["A database", "A programming language", "Software that handles requests between client and server", "A frontend library"], correctIndex: 2 },
    { question: "Which of the following is used to manage packages in Node.js?", options: ["pip", "npm", "composer", "gem"], correctIndex: 1 },
    { question: "What does CRUD stand for?", options: ["Create, Read, Update, Delete", "Copy, Remove, Update, Deploy", "Create, Run, Upload, Delete", "Copy, Read, Upload, Download"], correctIndex: 0 },
    { question: "Which of the following is a relational database?", options: ["MongoDB", "Redis", "MySQL", "Cassandra"], correctIndex: 2 },
    { question: "Which status code indicates a successful request?", options: ["200", "404", "403", "500"], correctIndex: 0 },
    { question: "What is JWT used for?", options: ["Styling", "Authentication", "Database management", "Hosting"], correctIndex: 1 },
    { question: "Which of the following is used to handle environment variables in Node.js?", options: ["dotenv", "nodemon", "axios", "mongoose"], correctIndex: 0 },
    { question: "Which of the following is used to connect Node.js to MongoDB?", options: ["axios", "mongoose", "react", "redux"], correctIndex: 1 },
    { question: "What does SQL stand for?", options: ["Structured Query Language", "Simple Query Language", "Standard Question Language", "Sequential Query Logic"], correctIndex: 0 },
    { question: "Which HTTP method is idempotent?", options: ["POST", "PATCH", "GET", "CONNECT"], correctIndex: 2 },
    { question: "What is indexing in databases?", options: ["Sorting data", "Deleting duplicate data", "Improving query performance", "Encrypting data"], correctIndex: 2 },
    { question: "Which of the following is used for real-time communication?", options: ["REST", "WebSocket", "FTP", "SMTP"], correctIndex: 1 },
    { question: "Which of the following is a Python backend framework?", options: ["React", "Angular", "Django", "Vue"], correctIndex: 2 },
    { question: "What is the main purpose of a server?", options: ["Styling web pages", "Storing and processing data", "Designing UI", "Writing HTML"], correctIndex: 1 },
    { question: "What does ACID stand for in databases?", options: ["Atomicity, Consistency, Isolation, Durability", "Access, Control, Integrity, Data", "Atomicity, Control, Isolation, Data", "Access, Consistency, Isolation, Durability"], correctIndex: 0 },
    { question: "In Spring Boot, which annotation maps HTTP GET requests?", options: ["@PostMapping", "@RequestMapping", "@GetMapping", "@HttpGetMapping"], correctIndex: 2 },
    { question: "What does an API gateway do?", options: ["Stores database records", "Routes client requests to backend services", "Renders HTML pages", "Compiles Java code"], correctIndex: 1 },
    { question: "Which of the following is an in-memory data store frequently used for caching?", options: ["PostgreSQL", "Redis", "MongoDB", "SQLite"], correctIndex: 1 },
    { question: "What is the primary purpose of Docker?", options: ["Containerizing applications", "Writing CSS", "Designing database schemas", "Managing domain names"], correctIndex: 0 }
  ],
  "fullstack": [
    { question: "What is CORS used for?", options: ["Styling web pages", "Securing cross-origin requests", "Connecting to databases", "Writing server-side logic"], correctIndex: 1 },
    { question: "Which data format is most commonly used for REST APIs?", options: ["XML", "JSON", "CSV", "YAML"], correctIndex: 1 },
    { question: "What is a JWT?", options: ["Java Web Tool", "JSON Web Token", "JavaScript Web Tracker", "JSON Window Tool"], correctIndex: 1 },
    { question: "What does CI/CD stand for?", options: ["Code Integration / Code Deployment", "Continuous Integration / Continuous Deployment", "Constant Input / Constant Delivery", "Compiled Integration / Compiled Deployment"], correctIndex: 1 },
    { question: "Which tool is commonly used to containerize applications?", options: ["Git", "Docker", "Jenkins", "Webpack"], correctIndex: 1 },
    { question: "What does the 'M' in the MERN stack stand for?", options: ["MySQL", "MariaDB", "MongoDB", "Memcached"], correctIndex: 2 },
    { question: "Which of the following is NOT a relational database?", options: ["PostgreSQL", "Oracle", "MySQL", "MongoDB"], correctIndex: 3 },
    { question: "What is the primary purpose of the Virtual DOM in React?", options: ["To store database records", "To optimize UI rendering performance", "To route backend requests", "To compile CSS"], correctIndex: 1 },
    { question: "What does MVC stand for?", options: ["Model View Controller", "Main Visual Component", "Memory Variable Cache", "Multiple View Configuration"], correctIndex: 0 },
    { question: "Which command is used to initialize a new Node.js project?", options: ["node start", "npm init", "git init", "npm install"], correctIndex: 1 },
    { question: "What is the main advantage of GraphQL over REST?", options: ["It uses less CPU", "It is written in Python", "It prevents over-fetching of data", "It requires no database"], correctIndex: 2 },
    { question: "In Git, which command creates and switches to a new branch?", options: ["git branch new", "git checkout -b", "git switch -c", "Both B and C"], correctIndex: 3 },
    { question: "What is the purpose of a reverse proxy like NGINX?", options: ["To format hard drives", "To direct client requests to the appropriate backend server", "To compile frontend code", "To write SQL queries"], correctIndex: 1 },
    { question: "What is the difference between State and Props in React?", options: ["State is mutable, Props are read-only", "Props are mutable, State is read-only", "They are exactly the same", "State is for backend, Props are for frontend"], correctIndex: 0 },
    { question: "Which SQL clause is used to filter records?", options: ["ORDER BY", "SELECT", "WHERE", "GROUP BY"], correctIndex: 2 },
    { question: "What is Server-Side Rendering (SSR)?", options: ["Rendering HTML on the server before sending it to the browser", "Rendering graphics on a GPU", "Running JavaScript entirely in the browser", "Hosting a database in the cloud"], correctIndex: 0 },
    { question: "Which feature of JavaScript allows it to handle asynchronous operations without blocking the main thread?", options: ["The DOM", "The Event Loop", "CSSOM", "Strict Mode"], correctIndex: 1 },
    { question: "What is a primary key in a database?", options: ["A password to access the database", "A unique identifier for a specific record in a table", "The first column in any table", "A foreign relationship"], correctIndex: 1 },
    { question: "What does SSH stand for?", options: ["Secure Socket HTTP", "Server System Host", "Secure Shell", "System Security Hub"], correctIndex: 2 },
    { question: "Which of the following describes a 'monolithic' architecture?", options: ["A single, unified codebase containing all application logic", "Dozens of small, independent servers", "A frontend-only application", "A database without tables"], correctIndex: 0 },
    { question: "What is the primary purpose of load balancing?", options: ["To make images load faster", "To distribute incoming network traffic across multiple servers", "To balance a budget", "To reduce CSS file size"], correctIndex: 1 },
    { question: "Which tool is commonly used to bundle JavaScript files for the browser?", options: ["Nodemon", "Postman", "Webpack", "Docker"], correctIndex: 2 },
    { question: "What is the standard port for an HTTP connection?", options: ["443", "80", "21", "22"], correctIndex: 1 },
    { question: "Which Git command is used to save your changes to the local repository?", options: ["git push", "git pull", "git commit", "git fetch"], correctIndex: 2 },
    { question: "What is an API endpoint?", options: ["The server's IP address", "A specific URL where an API can be accessed", "The end of a code file", "A type of database index"], correctIndex: 1 }
  ]
};

// --- NEW MOCK TEST API ENDPOINT ---
app.get('/api/mocktest/:role', (req, res) => {
  const role = req.params.role;
  const questions = mockTestDatabase[role];
  if (questions) {
    res.json(questions);
  } else {
    res.status(404).json({ error: "Test not found" });
  }
});
// Turn the server on
app.listen(3000, () => {
  console.log("Backend server is successfully running on http://localhost:3000");
});