// Roadmap content. To add a roadmap: add a new key here, then link its card to roadmaps/roadmap.html?r=<key>
window.ROADMAPS = {
  backend: {
    title: "Backend Development",
    blurb: "From how the web works to a deployed, authenticated API with a database behind it. Pick one language (Python, Go or Node.js) in stop 2 and stay with it.",
    length: "26 weeks",
    pace: "8 to 10 hours a week",
    milestones: [
      {
        title: "How the web works",
        weeks: "Weeks 1 to 2",
        goal: "Know what happens between typing a URL and seeing a page, and be comfortable in a terminal.",
        topics: [
          "HTTP requests, responses, headers and status codes",
          "DNS, TCP and what a server actually is",
          "JSON as the language APIs speak",
          "Linux command line: files, pipes, permissions",
          "Git: commit, branch, push, pull request"
        ],
        project: {
          title: "Bookmark manager CLI",
          brief: "A command-line tool to save, list, search and delete links. Store them in a JSON file. Push it to GitHub with a proper README.",
          done: ["add, list, search and delete commands work", "data survives between runs", "at least 5 meaningful commits"]
        }
      },
      {
        title: "One language, properly",
        weeks: "Weeks 3 to 5",
        goal: "Pick Python, Go or Node.js and get fluent enough to write a 300-line program without looking things up every minute.",
        topics: [
          "Variables, functions, loops, error handling",
          "Lists, dictionaries and when to use which",
          "Reading and writing files, parsing JSON",
          "Modules and packages, installing dependencies",
          "Writing unit tests"
        ],
        project: {
          title: "Expense tracker CLI",
          brief: "Log expenses with category and date, then print a monthly summary. Cover the core logic with tests.",
          done: ["monthly totals per category", "input validation with clear errors", "tests for the calculation logic"]
        }
      },
      {
        title: "Databases and SQL",
        weeks: "Weeks 6 to 8",
        goal: "Design tables, write queries that join them, and understand why indexes matter.",
        topics: [
          "Tables, primary keys, foreign keys, normalization",
          "SELECT, JOIN, GROUP BY, subqueries",
          "Indexes and reading EXPLAIN output",
          "Transactions and ACID",
          "PostgreSQL installed locally, plus one GUI client"
        ],
        project: {
          title: "Library database",
          brief: "Design the schema for a college library: books, members, loans, fines. Seed it with sample data and answer 15 questions in SQL.",
          done: ["schema with proper keys and constraints", "seed script anyone can run", "15 queries saved in a queries.sql file"]
        }
      },
      {
        title: "Building REST APIs",
        weeks: "Weeks 9 to 12",
        goal: "Ship a real CRUD API backed by your database, with validation and sensible errors.",
        topics: [
          "Routing and the REST conventions (resources, verbs, status codes)",
          "A web framework: FastAPI or Django, Gin or Fiber, Express",
          "Request validation and consistent error responses",
          "Pagination, filtering and sorting",
          "Auto-generated API docs (OpenAPI / Swagger)"
        ],
        project: {
          title: "Task manager API",
          brief: "Users create projects and tasks. Every endpoint is documented and tested with a REST client.",
          done: ["full CRUD for projects and tasks", "pagination on list endpoints", "Swagger docs page works"]
        }
      },
      {
        title: "Authentication and security",
        weeks: "Weeks 13 to 15",
        goal: "Make the API safe to put on the internet and know what can go wrong.",
        topics: [
          "Password hashing with bcrypt or argon2",
          "Sessions versus JWTs",
          "Role-based access (user, admin)",
          "OWASP Top 10: injection, broken access control, secrets in code",
          "Environment variables and rate limiting"
        ],
        project: {
          title: "Secure the task manager",
          brief: "Add signup, login and roles to your API. A user must never be able to read or edit another user's tasks.",
          done: ["passwords stored hashed", "protected routes reject bad tokens", "a test that proves user A cannot touch user B's data"]
        }
      },
      {
        title: "Caching and background work",
        weeks: "Weeks 16 to 19",
        goal: "Make things fast, and move slow work out of the request.",
        topics: [
          "Redis basics and cache invalidation",
          "N+1 queries and how to spot them",
          "Background jobs and queues",
          "Load testing with k6 or wrk",
          "Logging and error monitoring"
        ],
        project: {
          title: "URL shortener with analytics",
          brief: "Shorten links, redirect fast using a Redis cache, and count clicks in a background job.",
          done: ["redirects served from cache", "click counts recorded without slowing the redirect", "load test results written in the README"]
        }
      },
      {
        title: "Docker, CI and deployment",
        weeks: "Weeks 20 to 22",
        goal: "Anyone can run your project with one command, and every push is tested automatically.",
        topics: [
          "Dockerfile and docker compose for app plus database",
          "GitHub Actions: run tests on every push",
          "Deploying to Render, Railway or a small VPS",
          "Config per environment, health check endpoint",
          "Reading production logs when something breaks"
        ],
        project: {
          title: "Ship the URL shortener",
          brief: "Containerize it, add a CI pipeline, and deploy it to a public URL you can put on your resume.",
          done: ["docker compose up runs everything", "CI badge is green on the repo", "live link works"]
        }
      },
      {
        title: "Capstone and getting hired",
        weeks: "Weeks 23 to 26",
        goal: "One substantial project that shows everything above, and the material to talk about it.",
        topics: [
          "System design basics: load balancers, queues, read replicas",
          "Architecture diagram for your capstone",
          "Data structures and algorithms practice (a few problems a week)",
          "Resume bullets that state what you built and the result",
          "Mock interview with a friend or senior"
        ],
        project: {
          title: "Capstone: internship board API",
          brief: "Companies post internships, students apply, admins moderate. Use auth, a relational database, caching, a background job for email notifications, CI and a live deployment.",
          done: ["architecture diagram in the README", "deployed with CI", "demo video or walkthrough under 3 minutes"]
        }
      }
    ]
  }
,
  frontend: {
    title: "Frontend Development",
    blurb: "Build interfaces people actually use: solid HTML and CSS, real JavaScript, then React, and finally a deployed project that talks to a backend.",
    length: "28 weeks",
    pace: "8 to 10 hours a week",
    milestones: [
      { title: "HTML and CSS that holds up", weeks: "Weeks 1 to 3",
        goal: "Lay out any page by hand, on any screen size, without reaching for a framework.",
        topics: ["Semantic HTML and why it matters for accessibility","The box model, positioning and the cascade","Flexbox and Grid","Responsive design with media queries, mobile first","Forms and basic accessibility (labels, focus, contrast)"],
        project: { title: "Personal profile page", brief: "A one-page site about you with projects, skills and contact. No frameworks, no templates.",
          done: ["looks right at 360px, 768px and 1280px","keyboard navigable","passes a Lighthouse accessibility check above 90"] } },
      { title: "JavaScript fundamentals", weeks: "Weeks 4 to 7",
        goal: "Make pages react to the user and fetch live data.",
        topics: ["Types, functions, scope and closures","Arrays and objects: map, filter, reduce","The DOM and events","Promises, async/await and fetch","ES modules and error handling"],
        project: { title: "Weather or quiz app", brief: "Fetch data from a public API, render it, and handle loading and failure states properly.",
          done: ["search works and shows results","a visible loading state and a readable error message","no frameworks used"] } },
      { title: "Tooling and shipping", weeks: "Weeks 8 to 9",
        goal: "Work like a developer: a build tool, version control, and a live URL.",
        topics: ["npm and package.json","Vite for dev server and builds","Git branching and pull requests","Browser DevTools: network, console, performance","Deploying to Vercel or GitHub Pages"],
        project: { title: "Rebuild and deploy the app", brief: "Move your previous app into Vite using modules and deploy it with a public link.",
          done: ["runs with npm run dev","deployed link in the README","code split into modules"] } },
      { title: "React", weeks: "Weeks 10 to 14",
        goal: "Think in components and state, and build multi-page apps.",
        topics: ["Components, props and JSX","State and the main hooks (useState, useEffect, useRef)","Rendering lists and handling forms","Lifting state and context","Client-side routing with React Router"],
        project: { title: "Movie browser", brief: "Search movies, filter by genre, open a details page and keep a watchlist.",
          done: ["at least 3 routes","watchlist persists after refresh","components split sensibly"] } },
      { title: "Styling at scale", weeks: "Weeks 15 to 17",
        goal: "Build consistent UIs fast and make them pleasant to use.",
        topics: ["Tailwind or CSS Modules","Design tokens: colors, spacing and type scale","Dark mode","Transitions and small animations","Accessibility audit with a screen reader"],
        project: { title: "Clone a pricing or landing page", brief: "Recreate a real product page closely, responsive, with a working dark mode.",
          done: ["matches the reference at three screen sizes","dark mode toggle works","Lighthouse performance above 90"] } },
      { title: "Data, state and auth", weeks: "Weeks 18 to 21",
        goal: "Connect to a real backend and manage server data cleanly.",
        topics: ["Data fetching with TanStack Query","Global state with Zustand or Redux Toolkit","Login flow with tokens and protected routes","Form validation with zod","Loading, empty and error states everywhere"],
        project: { title: "Dashboard on your own API", brief: "Build a dashboard against the Task Manager API from the Backend roadmap, or any public API with auth.",
          done: ["login and logout","a protected route","every list handles loading, empty and error"] } },
      { title: "TypeScript and testing", weeks: "Weeks 22 to 24",
        goal: "Catch bugs before users do.",
        topics: ["TypeScript types, interfaces and generics basics","Typing props, state and API responses","Component tests with Vitest and Testing Library","One end-to-end test with Playwright","ESLint and Prettier in the project"],
        project: { title: "Migrate the dashboard to TypeScript", brief: "Convert the project, fix what the compiler finds and add tests for the key flows.",
          done: ["no any types left","10 or more tests passing","tests run in CI"] } },
      { title: "Capstone and portfolio", weeks: "Weeks 25 to 28",
        goal: "One polished product and a portfolio that shows it.",
        topics: ["Next.js basics: routing and server rendering","Core Web Vitals and code splitting","Image and font optimization","Portfolio site with your three best projects","Resume bullets and a mock interview"],
        project: { title: "Capstone: job board frontend", brief: "Listings, filters, saved jobs and an application form, deployed, with a short case study of the decisions you made.",
          done: ["deployed with a custom or Vercel domain","Lighthouse above 90 on all four scores","case study written in the README"] } }
    ]
  },
  python: {
    title: "Python",
    blurb: "A beginner-friendly path from your first script to useful automation, then a choice between web, data and ML.",
    length: "20 weeks",
    pace: "6 to 8 hours a week",
    milestones: [
      { title: "Setup and basics", weeks: "Weeks 1 to 2",
        goal: "Run Python on your machine and write small programs that make decisions.",
        topics: ["Installing Python, virtual environments and an editor","Variables, numbers, strings and input","if, elif, else and comparison logic","for and while loops","Reading error messages"],
        project: { title: "Number guessing game and unit converter", brief: "Two small CLI programs that ask for input, validate it and repeat until the user quits.",
          done: ["handles wrong input without crashing","both programs in one GitHub repo","a README with how to run them"] } },
      { title: "Data structures and functions", weeks: "Weeks 3 to 4",
        goal: "Organize data and split code into reusable pieces.",
        topics: ["Lists, tuples, sets and dictionaries","List and dict comprehensions","Defining functions, arguments and return values","*args, **kwargs and scope","Sorting and searching built-ins"],
        project: { title: "Contact book CLI", brief: "Add, search, edit and delete contacts, held in a dictionary while the program runs.",
          done: ["every action is its own function","search is case-insensitive","no duplicate contacts allowed"] } },
      { title: "Files, errors and modules", weeks: "Weeks 5 to 6",
        goal: "Make programs that keep their data and fail gracefully.",
        topics: ["Reading and writing text, CSV and JSON files","try, except and raising your own errors","Splitting code into modules and packages","pip and requirements.txt","The logging module and pathlib"],
        project: { title: "Expense tracker with reports", brief: "Save expenses to a CSV file and print a monthly summary by category.",
          done: ["data persists between runs","bad rows in the file are reported, not fatal","code split across at least 3 modules"] } },
      { title: "OOP and testing", weeks: "Weeks 7 to 9",
        goal: "Model real things as classes and prove the code works.",
        topics: ["Classes, objects and methods","Inheritance and when to avoid it","Dataclasses and special methods","Type hints","Testing with pytest"],
        project: { title: "Library management system", brief: "Books, members and loans as classes, with rules like loan limits and late fees.",
          done: ["at least 4 classes","15 or more pytest tests pass","type hints on public functions"] } },
      { title: "Automation and scripting", weeks: "Weeks 10 to 12",
        goal: "Use Python to do boring work for you.",
        topics: ["requests and calling APIs","BeautifulSoup for scraping a page politely","Regular expressions","os, shutil and automating files","Scheduling and sending an email"],
        project: { title: "Internship listings scraper", brief: "Collect internship postings from a public page or API into a CSV and flag new ones since the last run.",
          done: ["runs from one command","new listings are highlighted","respects the site's robots.txt"] } },
      { title: "Pick a path", weeks: "Weeks 13 to 17",
        goal: "Go deeper in one direction: web backend, data analysis or machine learning.",
        topics: ["Web: FastAPI or Django with SQLite","Data: pandas and matplotlib","ML: scikit-learn basics","Pick one and finish its official tutorial","Read other people's code in that area on GitHub"],
        project: { title: "One project in your chosen path", brief: "Web: turn the library system into a REST API. Data: analyze a Kaggle dataset and write up findings. ML: train a model and report its accuracy honestly.",
          done: ["code on GitHub with a README","one clear result or demo","you can explain every part in two minutes"] } },
      { title: "Portfolio and job-ready", weeks: "Weeks 18 to 20",
        goal: "Make your work easy for a recruiter to trust.",
        topics: ["Clean up three best repos and pin them","DSA practice in Python, a few problems a week","Resume bullets stating what you built and the result","LinkedIn and GitHub profile cleanup","Mock interview"],
        project: { title: "Capstone: pick your best project and finish it", brief: "Add tests, docs and a short demo video to your strongest project from this roadmap.",
          done: ["tests passing","setup works from a fresh clone","demo under 3 minutes"] } }
    ]
  }
};

(function(){
var R = window.ROADMAPS;
function M(t,w,l,g,tp,pt,pb,pd){ return {title:t,weeks:w,level:l,goal:g,topics:tp,project:{title:pt,brief:pb,done:pd}}; }
function X(title,blurb,length,pace,ms){ return {title:title,blurb:blurb,length:length,pace:pace,milestones:ms}; }
var B="Beginner", I="Intermediate", A="Advanced";

/* ---- levels and an advanced stop for the three roadmaps above ---- */
function lv(k,a){ R[k].milestones.forEach(function(m,i){ m.level=a[i]; }); }
R.backend.milestones.splice(7,0, M("Scale and architecture","Weeks 23 to 25",A,
 "Understand how backends survive real traffic and how big systems are split up.",
 ["Message queues with RabbitMQ or Kafka","Monolith versus microservices, and when not to split","Database replication, partitioning and read replicas","Metrics, tracing and alerting with Prometheus and Grafana"],
 "Split the URL shortener in two","Separate the redirect service from the analytics service and connect them with a queue.",
 ["two services deploy independently","analytics keeps working when the redirect service is busy","a Grafana dashboard shows request rate and errors"]));
R.backend.milestones[8].weeks="Weeks 26 to 29"; R.backend.length="29 weeks";
lv("backend",[B,B,I,I,I,I,I,A,A]);

R.frontend.milestones.splice(7,0, M("Performance and architecture","Weeks 25 to 27",A,
 "Keep large apps fast and maintainable.",
 ["Rendering strategies: CSR, SSR, SSG and streaming","Bundle analysis, lazy loading and caching headers","Design systems and a shared component library","Monorepos with pnpm or Turborepo"],
 "Build a component library","Extract 10 components from your projects into a documented package with Storybook.",
 ["published to npm or a private registry","every component has a Storybook page","used by two of your own apps"]));
R.frontend.milestones[8].weeks="Weeks 28 to 31"; R.frontend.length="31 weeks";
lv("frontend",[B,B,B,I,I,I,I,A,A]);

R.python.milestones.splice(6,0, M("Advanced Python","Weeks 18 to 20",A,
 "Write faster, cleaner and concurrent Python.",
 ["Iterators, generators and decorators","asyncio and when threads or processes fit better","Profiling with cProfile and fixing the slow part","Packaging your code and publishing to PyPI"],
 "Async downloader package","A command-line tool that fetches many URLs concurrently, with retries and a progress bar, packaged for pip install.",
 ["installable with pip","measurably faster than a sequential version","tests and type checks pass in CI"]));
R.python.milestones[7].weeks="Weeks 21 to 22"; R.python.length="22 weeks";
lv("python",[B,B,B,I,I,I,A,A]);

/* ---- JavaScript ---- */
R.javascript = X("JavaScript","Learn the language first, then use it on both sides of the stack, and finish with real-time apps and TypeScript.","28 weeks","8 to 10 hours a week",[
 M("The core language","Weeks 1 to 4",B,"Read and write plain JavaScript confidently.",
  ["Values, types and type coercion","Functions, scope, closures and this","Array and object methods: map, filter, reduce, destructuring","The DOM, events and event delegation"],
  "Interactive quiz","A quiz with a timer, score and saved high score, all in vanilla JS.",["no libraries","state kept in one object","works on mobile"]),
 M("Async and the browser","Weeks 5 to 7",B,"Handle anything that takes time.",
  ["Callbacks, promises and async/await","fetch, JSON and error handling","ES modules, localStorage and URL parameters","The event loop and why setTimeout(0) is not instant"],
  "GitHub profile finder","Search a username, show repos and stats from the GitHub API, handle rate limits and unknown users.",["loading and error states","debounced search","split into modules"]),
 M("Node.js","Weeks 8 to 10",I,"Run JavaScript on a server.",
  ["Node runtime, fs, path and process","npm, package.json and semantic versioning","Building an HTTP server, then moving to Express","Middleware, routing and environment variables"],
  "Notes API","A REST API with full CRUD, stored in a JSON file first, then moved to a database in the next stop.",["all CRUD routes tested with a REST client","central error handler","config from .env"]),
 M("Databases, auth and testing","Weeks 11 to 14",I,"Make the API real and trustworthy.",
  ["PostgreSQL or MongoDB with Prisma or Mongoose","Password hashing and JWT auth","Validation with zod","Tests with Vitest or Jest and supertest"],
  "Blog API with accounts","Users sign up, write posts and edit only their own posts.",["auth on write routes","ownership check tested","15 or more tests passing"]),
 M("React front end","Weeks 15 to 19",I,"Build the client for your API.",
  ["Components, props, state and hooks","Routing and forms","Data fetching and caching with TanStack Query","Global state only when needed"],
  "React client for the blog","Login, feed, post editor and profile pages against your own API.",["token handling done safely","optimistic UI on likes or edits","deployed"]),
 M("TypeScript and architecture","Weeks 20 to 23",A,"Make large codebases safe to change.",
  ["TypeScript types, generics and utility types","Sharing types between client and server","Layered structure: routes, services, repositories","Next.js server components and API routes"],
  "Migrate the full stack to TypeScript","Convert both client and server and share one set of types.",["strict mode on, no any","one shared types package","build fails on type errors in CI"]),
 M("Real time, performance and deployment","Weeks 24 to 28",A,"Ship something live and understand what makes Node fast or slow.",
  ["WebSockets and Server-Sent Events","Profiling and memory leaks in Node","Worker threads and the cluster module","Docker, CI and deployment"],
  "Capstone: real-time chat app","Rooms, presence, message history and rate limiting, containerized and deployed.",["handles 100 simulated users","load test results documented","CI deploys on merge"])
]);

/* ---- DevOps ---- */
R.devops = X("DevOps Engineering","From Linux and Git to containers, cloud, Kubernetes and the practices that keep systems running.","30 weeks","8 to 10 hours a week",[
 M("Linux, networking and scripting","Weeks 1 to 4",B,"Be comfortable on a server with nothing but a terminal.",
  ["Shell, permissions, processes and systemd","SSH keys and securing a server","TCP/IP, DNS, HTTP, ports and firewalls","Bash scripting"],
  "Hardened VPS with a health script","Set up a small cloud server with key-only SSH and a firewall, plus a script that reports disk, memory and service status.",["password login disabled","script runs from cron","every step written in a README"]),
 M("Git and CI","Weeks 5 to 6",B,"Automate the checks that run on every push.",
  ["Git branching, rebasing and pull requests","GitHub Actions workflows, jobs and secrets","Linting and automated tests in the pipeline","Caching dependencies"],
  "Pipeline for a sample app","A workflow that lints, tests and builds an app on every pull request.",["pipeline fails on a broken test","build time reduced with caching","branch protection on main"]),
 M("Containers","Weeks 7 to 10",I,"Package anything so it runs the same everywhere.",
  ["Docker images, layers and small builds","Volumes, networks and docker compose","Registries and image tagging","Container security basics: non-root, minimal base images"],
  "Containerize a three-tier app","Web, API and database in compose, with images published to a registry from CI.",["one command starts everything","image under 200 MB","non-root user"]),
 M("Cloud and infrastructure as code","Weeks 11 to 15",I,"Create infrastructure from code, not clicks.",
  ["AWS core: IAM, VPC, EC2, S3, RDS","Terraform resources, variables and modules","Remote state and workspaces","Cost basics and tagging"],
  "Terraform a full environment","A VPC with public and private subnets, a server and a managed database, created and destroyed with one command.",["no manual console changes","state stored remotely","least-privilege IAM roles"]),
 M("Kubernetes","Weeks 16 to 21",I,"Run and scale containers in a cluster.",
  ["Pods, Deployments, Services and Ingress","ConfigMaps, Secrets and persistent volumes","Helm charts","Autoscaling and rolling updates"],
  "Deploy to Kubernetes with Helm","Run the three-tier app on kind or minikube using your own Helm chart with autoscaling.",["rolling update with zero downtime","secrets not in plain YAML","HPA scales under load"]),
 M("Observability and reliability","Weeks 22 to 25",A,"Know something is wrong before users do.",
  ["Prometheus metrics and Grafana dashboards","Central logs with Loki or the ELK stack","Alerts, SLIs and SLOs","Incident response and blameless postmortems"],
  "Monitoring stack with alerts","Dashboards and alerts for your cluster app, plus a written postmortem of a failure you cause on purpose.",["alert fires and reaches Slack or email","dashboard shows latency and error rate","postmortem written"]),
 M("GitOps, security and platform","Weeks 26 to 30",A,"Run delivery as a reliable platform.",
  ["GitOps with Argo CD or Flux","Secrets management with Vault or cloud secret stores","Image scanning and policy as code","Backup, disaster recovery and cost control"],
  "Capstone: end-to-end delivery platform","A merge triggers tests, a scan, a build and an automatic deploy to Kubernetes, with monitoring and a recovery plan.",["fully automated from commit to production","vulnerability scan blocks bad images","restore tested from backup"])
]);

/* ---- Cybersecurity ---- */
R.cybersecurity = X("Cybersecurity","Learn how systems work, how they break and how to defend them. Everything here is practiced only on labs and systems you have permission to test.","30 weeks","8 to 10 hours a week",[
 M("Foundations","Weeks 1 to 4",B,"Understand the systems before attacking them, and the legal limits.",
  ["Confidentiality, integrity, availability; ethics and the law","Networking: TCP/IP, DNS, HTTP, TLS","Linux and Windows command line","Cryptography basics: hashing, symmetric, asymmetric"],
  "Home lab and packet analysis","Run Kali and a deliberately vulnerable VM in an isolated network and capture traffic in Wireshark.",["isolated lab network","one HTTP login captured and explained","write-up published"]),
 M("Web application security","Weeks 5 to 8",B,"Find and fix the common web bugs.",
  ["OWASP Top 10","SQL injection and XSS by hand","CSRF, broken authentication and access control","Burp Suite basics"],
  "PortSwigger labs and write-ups","Complete 20 Web Security Academy labs and write up your method for five of them.",["20 labs solved","5 written write-ups","one bug explained with its fix"]),
 M("Recon and scanning","Weeks 9 to 11",I,"Map a target before touching it.",
  ["Nmap scanning and service detection","Enumeration of web, SMB and DNS","OSINT techniques","Vulnerability scanners and reading their results"],
  "Practice pentest report","Scan a lab machine and deliver a short report with findings ranked by risk.",["findings with evidence","risk rating for each","clear remediation steps"]),
 M("Exploitation and privilege escalation","Weeks 12 to 16",I,"Turn a foothold into full control, on authorized labs.",
  ["Metasploit and manual exploitation","Linux and Windows privilege escalation","Password attacks and cracking with hashcat","Pivoting and tunneling basics"],
  "Ten lab machines rooted","Solve 10 TryHackMe or Hack The Box machines and document each one.",["10 write-ups","each shows the vulnerability and the fix","one done without Metasploit"]),
 M("Defense and detection","Weeks 17 to 20",I,"Spot attacks and respond to them.",
  ["Log analysis and a SIEM such as Wazuh or Splunk","IDS with Suricata or Snort","MITRE ATT&CK framework","Incident response steps"],
  "Detect your own attack","Attack your lab, then write detection rules that catch it.",["3 working detection rules","alert evidence screenshots","timeline of the attack"]),
 M("Advanced: Active Directory, cloud and malware","Weeks 21 to 26",A,"Handle enterprise targets and unknown binaries.",
  ["Active Directory attacks: Kerberoasting, pass-the-hash, BloodHound","Cloud security: AWS IAM and S3 misconfigurations","Malware analysis basics and Ghidra","Python for security tooling"],
  "Active Directory attack chain","Build an AD lab and document a full path from a low-privilege user to domain admin, then the fixes.",["lab built from scratch","each hop explained","hardening checklist"]),
 M("Career and proof","Weeks 27 to 30",A,"Turn skills into credentials and a track record.",
  ["Certification path: Security+, eJPT, then OSCP","CTF competitions","Responsible disclosure and bug bounty programs","Writing reports for non-technical readers"],
  "Capstone: CTF and public write-ups","Play 3 CTFs with a team and publish a portfolio of write-ups.",["3 CTFs played","portfolio page live","one certification booked"])
]);

/* ---- Machine Learning ---- */
R.ml = X("Machine Learning","Math and Python first, then classical ML, deep learning, transformers, deployment and one area you go deep in.","36 weeks","10 hours a week",[
 M("Math and Python for ML","Weeks 1 to 5",B,"Get the tools and the math you will use daily.",
  ["Python with NumPy and pandas","Linear algebra: vectors, matrices, dot product","Probability and statistics: distributions, mean, variance, Bayes","Calculus: derivatives and gradients"],
  "Exploratory analysis","Pick a public dataset, clean it and answer five questions with charts.",["missing values handled and explained","5 clear charts","notebook runs top to bottom"]),
 M("Classical machine learning","Weeks 6 to 10",B,"Train and honestly evaluate models.",
  ["Linear and logistic regression","Decision trees and random forests","Train, validation and test splits; cross-validation","Metrics: accuracy, precision, recall, F1, ROC-AUC"],
  "Predict house prices or customer churn","Compare three models with proper validation and no data leakage.",["baseline model first","cross-validated scores","error analysis written"]),
 M("Practical ML","Weeks 11 to 13",I,"Handle messy real-world data.",
  ["Feature engineering and encoding","Clustering and PCA","Pipelines and hyperparameter tuning","Gradient boosting with XGBoost or LightGBM; class imbalance"],
  "Kaggle competition entry","Submit to a beginner competition and improve your score over three iterations.",["leaderboard score recorded","pipeline reproducible","what worked and failed written"]),
 M("Deep learning","Weeks 14 to 19",I,"Understand neural networks and train them with PyTorch.",
  ["Neurons, backpropagation and gradient descent","PyTorch tensors, autograd and training loops","CNNs for images","Regularization, dropout, learning rate schedules"],
  "Image classifier","Train a CNN, then compare it with a fine-tuned pretrained model.",["training curves plotted","accuracy better than your baseline","one network written from scratch"]),
 M("NLP, transformers and LLM apps","Weeks 20 to 25",A,"Build with modern language models.",
  ["Tokenization and embeddings","Attention and the transformer architecture","Hugging Face and fine-tuning","LLM APIs, prompting and retrieval-augmented generation"],
  "Document Q&A with retrieval","A tool that answers questions over your own PDFs and shows its sources.",["answers cite their source passage","evaluated on 20 test questions","hallucination cases listed"]),
 M("MLOps","Weeks 26 to 30",A,"Take a model from notebook to production.",
  ["Experiment tracking with MLflow","Serving with FastAPI and Docker","Data and model versioning","Monitoring data drift and latency"],
  "Deploy a model with monitoring","Serve one of your models behind an API with logging and a drift check.",["API in a container","every run tracked","drift alert tested"]),
 M("Specialize and contribute","Weeks 31 to 36",A,"Go deep in one area: vision, NLP, recommenders or reinforcement learning.",
  ["Read papers with a structured method","Reproduce results from a paper","Choose a track and a sub-problem","Write about what you learned"],
  "Capstone: reproduce a paper","Reimplement a published result and write up where yours differs and why.",["code public with a README","results table compared with the paper","blog post published"])
]);

/* ---- Blockchain ---- */
R.blockchain = X("Blockchain","Understand the technology, write smart contracts, ship decentralized apps and learn to secure them.","26 weeks","8 to 10 hours a week",[
 M("How blockchains work","Weeks 1 to 3",B,"Know what a block, a hash and consensus really are.",
  ["Hash functions and Merkle trees","Public key cryptography, wallets and signatures","Transactions, blocks and the chain","Proof of work versus proof of stake"],
  "Toy blockchain","Build a small blockchain with mining and chain validation in Python or JavaScript.",["tampering is detected","proof of work implemented","tests included"]),
 M("Solidity and the EVM","Weeks 4 to 7",B,"Write and test your first smart contracts.",
  ["Accounts, gas and the Ethereum Virtual Machine","Solidity types, mappings, events and modifiers","Remix, then Hardhat or Foundry","Unit testing contracts"],
  "Voting contract","One vote per address, with deadlines and results, fully tested.",["double voting blocked","events emitted","90 percent test coverage"]),
 M("Decentralized apps","Weeks 8 to 11",I,"Connect a front end to a contract.",
  ["ethers.js or viem","Wallet connection with MetaMask","Testnets such as Sepolia","Storing files on IPFS"],
  "Crowdfunding dapp","Create campaigns, accept contributions and refund if the goal is missed.",["deployed on a testnet","works with a real wallet","errors shown in plain language"]),
 M("Token standards and DeFi","Weeks 12 to 15",I,"Use the standard building blocks.",
  ["ERC-20 and ERC-721 with OpenZeppelin","How automated market makers work","Price oracles with Chainlink","Upgradeable contracts and proxies"],
  "Token with staking","An ERC-20 token plus a staking contract that pays rewards over time.",["rewards math tested","owner powers documented","verified on a block explorer"]),
 M("Smart contract security","Weeks 16 to 20",A,"Find the bugs that lose real money.",
  ["Reentrancy, overflow, access control and front-running","Static analysis with Slither","Fuzzing and invariant tests","Reading audit reports"],
  "Ethernaut and a mini audit","Solve 15 Ethernaut levels and audit one small open-source contract.",["15 levels written up","audit report with severity ratings","fixes proposed"]),
 M("Layer 2 and advanced topics","Weeks 21 to 26",A,"Build cheaper, faster and more complex systems.",
  ["Rollups: optimistic and zero-knowledge","Gas optimization","Account abstraction and meta transactions","Cross-chain messaging; an introduction to Solana and Rust"],
  "Capstone: protocol on a Layer 2","Design, test and deploy a small protocol to an L2 testnet with docs and a security review.",["gas report included","test suite with fuzzing","architecture doc and self-audit"])
]);

/* ---- Golang ---- */
R.golang = X("Golang","From Go syntax to concurrent, production-grade services and how the runtime works.","26 weeks","8 to 10 hours a week",[
 M("Language basics","Weeks 1 to 3",B,"Write clear, idiomatic Go.",
  ["Types, slices, maps, structs and pointers","Functions, methods and multiple return values","Errors as values","Packages and Go modules"],
  "CLI todo app","Add, list and complete tasks, saved to a JSON file.",["clean package layout","errors handled, never ignored","gofmt and go vet pass"]),
 M("Interfaces and the standard library","Weeks 4 to 6",B,"Use Go the way the standard library does.",
  ["Interfaces and composition","io.Reader, io.Writer and bufio","encoding/json, os, flag","Table-driven tests and benchmarks"],
  "Log analyzer","Parse large log files and report top errors and slowest requests.",["streams the file without loading it all","table-driven tests","benchmark included"]),
 M("Concurrency","Weeks 7 to 10",I,"Use goroutines and channels without data races.",
  ["Goroutines, channels and select","sync.WaitGroup and Mutex","context for cancellation and timeouts","Worker pools and pipelines; the race detector"],
  "Concurrent web crawler","Crawl a site with a worker pool and a rate limit, stopping cleanly on cancel.",["no races under go test -race","configurable concurrency","graceful cancel with context"]),
 M("Web services","Weeks 11 to 15",I,"Build and run an HTTP API.",
  ["net/http and a router such as chi","Middleware, logging with slog and config","PostgreSQL with pgx or sqlc and migrations","Validation and clear error responses"],
  "REST API with Postgres","A CRUD service with migrations, tests and structured logs.",["integration tests against a real database","graceful shutdown","Dockerfile included"]),
 M("Production Go","Weeks 16 to 20",A,"Make services fast, observable and connected.",
  ["gRPC and Protocol Buffers","Profiling with pprof and benchmarking","Generics and when to use them","Prometheus metrics and tracing"],
  "Two services over gRPC","Split the API into two services that talk over gRPC, with metrics.",["proto files versioned","pprof used to fix one bottleneck","metrics endpoint exposed"]),
 M("Internals and capstone","Weeks 21 to 26",A,"Understand the runtime and build something hard.",
  ["The scheduler, garbage collector and escape analysis","Design patterns that fit Go","Distributed systems basics: replication and consistency","Reading and contributing to open source Go projects"],
  "Capstone: key-value store","An in-memory store with a write-ahead log for durability, an HTTP API and benchmarks.",["recovers data after a crash","benchmarks published","design doc in the README"])
]);

/* ---- Rust ---- */
R.rust = X("Rust","Ownership first, then traits, concurrency, real-world services and systems-level work.","32 weeks","8 to 10 hours a week",[
 M("Ownership and basics","Weeks 1 to 4",B,"Understand why the borrow checker says what it says.",
  ["Cargo, variables, types and control flow","Ownership, moves and borrowing","References, slices and strings","Reading compiler errors"],
  "minigrep","Your own grep that searches files with options for case and line numbers.",["no unnecessary clones","handles missing files cleanly","tests for the search function"]),
 M("Structs, enums and errors","Weeks 5 to 8",B,"Model data and handle failure explicitly.",
  ["Structs, impl blocks and enums","Pattern matching, Option and Result","The ? operator and custom errors","Modules, collections and testing"],
  "Todo app with persistence","A CLI task manager that saves to a file and reports typed errors.",["custom error enum","no unwrap in non-test code","unit tests"]),
 M("Traits, generics and lifetimes","Weeks 9 to 13",I,"Write reusable code the compiler can verify.",
  ["Traits and generics","Lifetimes","Iterators and closures","Box, Rc, Arc and RefCell"],
  "LRU cache","A generic cache with a documented API and property tests.",["generic over key and value","O(1) get and put","docs with examples"]),
 M("Concurrency and async","Weeks 14 to 18",I,"Write concurrent code that is safe by construction.",
  ["Threads and channels","Arc, Mutex, Send and Sync","async/await and Tokio","Cancellation and timeouts"],
  "Chat server with Tokio","Multiple clients, rooms and a clean shutdown.",["handles 1000 connections in a test","no deadlocks","graceful shutdown"]),
 M("Real-world Rust","Weeks 19 to 24",A,"Use the ecosystem to ship software.",
  ["serde and clap","axum for HTTP and sqlx for databases","anyhow, thiserror and tracing","WebAssembly basics"],
  "REST API with axum and sqlx","A typed API with migrations, tests and structured logs.",["compile-time checked queries","integration tests","Docker image under 50 MB"]),
 M("Systems and unsafe Rust","Weeks 25 to 32",A,"Go below the safe abstractions.",
  ["unsafe, raw pointers and FFI","Memory layout and performance profiling","Declarative and procedural macros","Embedded or OS development with no_std"],
  "Capstone: mini Redis or a shell","Build a small Redis-compatible server or a Unix shell with pipes and job control.",["speaks the real protocol or runs real commands","benchmarked","every unsafe block justified in a comment"])
]);

/* ---- Network Engineering ---- */
R.network = X("Network Engineering","From IP addressing to enterprise routing, security and network automation.","32 weeks","8 to 10 hours a week",[
 M("Networking fundamentals","Weeks 1 to 4",B,"Understand how data moves between devices.",
  ["OSI and TCP/IP models","IPv4 addressing and subnetting, including VLSM","Ethernet, MAC addresses and ARP","DNS, DHCP and common ports; Cisco Packet Tracer"],
  "Design a campus network","Plan the addressing and topology for a college with 5 departments and document it.",["no wasted subnets","topology diagram","IP plan table"]),
 M("Switching and routing","Weeks 5 to 12",B,"Cover the CCNA core.",
  ["VLANs, trunking and inter-VLAN routing","Spanning Tree and EtherChannel","Static routing and OSPF","ACLs and NAT"],
  "Multi-site lab","Three sites connected with OSPF, NAT to the internet and ACLs limiting access.",["all sites reach each other","guest VLAN cannot reach servers","configs saved"]),
 M("Network services and security","Weeks 13 to 16",I,"Secure and support the network.",
  ["DHCP, DNS and NTP services","Wireless networking","Firewalls, VPN and IPsec","AAA, port security and 802.1X"],
  "Secure office with a VPN","Build a small office network with a firewall and a site-to-site VPN in GNS3 or EVE-NG.",["VPN carries traffic between sites","firewall rules documented","port security enabled"]),
 M("Enterprise routing","Weeks 17 to 22",I,"Run routing at larger scale.",
  ["EIGRP and route redistribution","BGP basics and path selection","IPv6 addressing and routing","QoS and an introduction to MPLS"],
  "Three-AS BGP lab","Simulate a small ISP setup with BGP between three autonomous systems.",["routes filtered by policy","failover tested","IPv6 working end to end"]),
 M("Automation and cloud networking","Weeks 23 to 27",A,"Stop configuring devices by hand.",
  ["Python with Netmiko or NAPALM","Ansible for network devices","REST, NETCONF and YANG","AWS VPC networking and Wireshark in depth"],
  "Automate config backups","A script that backs up 10 device configs nightly and flags any drift from a golden config.",["runs unattended","diff report on change","credentials not in code"]),
 M("Advanced design and operations","Weeks 28 to 32",A,"Design and troubleshoot big networks.",
  ["SD-WAN concepts","Data center design with VXLAN and EVPN","A structured troubleshooting method","Monitoring with SNMP, Zabbix and NetFlow; CCNP preparation"],
  "Capstone: enterprise design","A full design document and working lab for a company with two campuses and a data center.",["redundant links tested","monitoring dashboard","design document with rationale"])
]);

/* ---- Developer Relations ---- */
R.devrel = X("Developer Relations","Help developers succeed with a product through content, community, events and feedback. You need to be able to build, not only talk.","30 weeks","8 hours a week",[
 M("Foundations","Weeks 1 to 3",B,"Understand the role and choose your technical area.",
  ["Advocacy, community, content and developer experience","Pick one area: web, cloud, data or AI","Learn it by building small things","Learning in public"],
  "Build a tool and write about it","Make something small, publish the code and a post explaining how.",["working repo","post with real code","shared where developers will see it"]),
 M("Technical writing and content","Weeks 4 to 8",B,"Explain technical things clearly.",
  ["Tutorials that readers can finish","Docs structure: guide, reference, concept","Code samples that run","Short video and screen recording"],
  "Five tutorials","Publish five tutorials for beginners and test each by watching someone follow it.",["each tutorial tested by a reader","code runs from a clean machine","feedback incorporated"]),
 M("Speaking and community","Weeks 9 to 13",I,"Bring developers together.",
  ["Lightning talks and live demos","Running meetups and workshops","Community spaces: Discord, forums and moderation","Hackathons as a mentor"],
  "Host a workshop","Organize a campus session or online workshop for at least 20 people.",["20 attendees","feedback form results","recording or slides shared"]),
 M("Developer experience","Weeks 14 to 18",I,"Make a product easy to start with.",
  ["Time to first hello world","SDKs, quickstarts and error messages","Issue triage and support","Collecting and sharing user feedback"],
  "Onboarding audit","Pick an open-source project, time your own first setup and submit fixes to its docs.",["problems logged with timestamps","3 documentation PRs sent","summary shared with maintainers"]),
 M("Strategy and measurement","Weeks 19 to 24",A,"Show that DevRel work moves a business.",
  ["Metrics: activation, retention, time to first call","Ambassador and champions programs","Content strategy and distribution","Turning feedback into product changes"],
  "DevRel plan for a developer tool","Write a six-month strategy for a real tool, with goals, programs and how you would measure each.",["measurable goals","budget estimate","risks listed"]),
 M("Career and leadership","Weeks 25 to 30",A,"Become someone teams want to hire.",
  ["Conference proposals and keynotes","Working with product, engineering and marketing","Maintaining open source","Portfolio and interviews for DevRel roles"],
  "Capstone: public body of work","Give a conference or online talk and keep a portfolio of content, events and measurable results.",["talk delivered","portfolio live","references from two community members"])
]);
})();
