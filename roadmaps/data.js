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
};
