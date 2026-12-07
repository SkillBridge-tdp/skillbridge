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
