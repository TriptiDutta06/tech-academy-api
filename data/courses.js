const courses = [
  // Web Development
  {
    id: 1,
    title: "Full Stack Web Development",
    description: "Master HTML, CSS, JavaScript, and Node.js to build complete, modern web applications from scratch.",
    level: "Beginner",
    category: "Web Development",
    duration: "40 hours",
    instructor: { name: "John Doe", experience: "8+ years" },
    rating: 4.8,
    whatYouWillLearn: ["HTML5 & CSS3", "JavaScript ES6+", "Node.js & Express", "MongoDB", "Cloud Deployment"],
    modules: [
      { id: "m1", title: "Module 1: Introduction", lessons: [{ id: "l1", title: "Web Basics", duration: "10:00" }] },
      { id: "m2", title: "Module 2: Advanced CSS", lessons: [{ id: "l2", title: "Flexbox & Grid", duration: "25:00" }] }
    ]
  },
  {
    id: 2,
    title: "Advanced React Patterns",
    description: "Deep dive into hooks, context, and performance optimization for scalable React applications.",
    level: "Intermediate",
    category: "Web Development",
    duration: "25 hours",
    instructor: { name: "Jane Smith", experience: "5+ years" },
    rating: 4.9,
    whatYouWillLearn: ["Advanced Hooks", "Context API", "Performance Optimization", "Custom Hooks", "HOC & Render Props"],
    modules: [
      { id: "m1", title: "Module 1: Hooks", lessons: [{ id: "l1", title: "useMemo & useCallback", duration: "18:00" }] }
    ]
  },
  {
    id: 3,
    title: "Modern Next.js Portfolio",
    description: "Build a high-performance portfolio site with Next.js, Tailwind CSS, and Framer Motion.",
    level: "Intermediate",
    category: "Web Development",
    duration: "12 hours",
    instructor: { name: "Alex Rivera", experience: "4 years" },
    rating: 4.7
  },
  {
    id: 4,
    title: "Vue.js 3 Masterclass",
    description: "Learn the Composition API, Vuex, and Vue Router to build enterprise-grade applications.",
    level: "Intermediate",
    category: "Web Development",
    duration: "20 hours",
    instructor: { name: "Sarah Chen", experience: "6 years" },
    rating: 4.6
  },
  {
    id: 5,
    title: "Backend API Design with Go",
    description: "Build fast, reliable, and scalable backend services using the Go programming language.",
    level: "Advanced",
    category: "Web Development",
    duration: "18 hours",
    instructor: { name: "Mike Ross", experience: "7 years" },
    rating: 4.8
  },
  {
    id: 6,
    title: "E-commerce with MERN Stack",
    description: "Build a full-featured e-commerce platform with payments, auth, and admin dashboard.",
    level: "Advanced",
    category: "Web Development",
    duration: "35 hours",
    instructor: { name: "David Kim", experience: "10 years" },
    rating: 4.9
  },
  {
    id: 7,
    title: "Responsive Web Design",
    description: "Learn the principles of mobile-first design and modern CSS techniques.",
    level: "Beginner",
    category: "Web Development",
    duration: "10 hours",
    instructor: { name: "Emily White", experience: "3 years" },
    rating: 4.5
  },
  {
    id: 8,
    title: "Angular Architecture",
    description: "Deep dive into RxJS, State Management, and Modular Design in Angular.",
    level: "Advanced",
    category: "Web Development",
    duration: "22 hours",
    instructor: { name: "Thomas Wright", experience: "8 years" },
    rating: 4.7
  },

  // Programming Languages
  {
    id: 9,
    title: "Python for Everyone",
    description: "Start from zero and learn the most popular programming language in the world.",
    level: "Beginner",
    category: "Programming Languages",
    duration: "15 hours",
    instructor: { name: "Chris Evans", experience: "5 years" },
    rating: 4.8
  },
  {
    id: 10,
    title: "Java Masterclass",
    description: "Comprehensive guide to Java, from basic syntax to advanced concurrency and JDBC.",
    level: "Intermediate",
    category: "Programming Languages",
    duration: "45 hours",
    instructor: { name: "Laura Palmer", experience: "12 years" },
    rating: 4.7
  },
  {
    id: 11,
    title: "C++ for Game Dev",
    description: "Learn C++ specifically tailored for game engine development and performance.",
    level: "Advanced",
    category: "Programming Languages",
    duration: "30 hours",
    instructor: { name: "Mark Thorne", experience: "15 years" },
    rating: 4.9
  },
  {
    id: 12,
    title: "Rust Programming Guide",
    description: "Master memory safety, concurrency, and performance with the Rust language.",
    level: "Intermediate",
    category: "Programming Languages",
    duration: "20 hours",
    instructor: { name: "Anna Scott", experience: "4 years" },
    rating: 4.8
  },
  {
    id: 13,
    title: "Modern JavaScript (ES6+)",
    description: "Go beyond the basics and master modern JavaScript features and asynchronous patterns.",
    level: "Intermediate",
    category: "Programming Languages",
    duration: "12 hours",
    instructor: { name: "Leo Das", experience: "6 years" },
    rating: 4.7
  },
  {
    id: 14,
    title: "TypeScript Deep Dive",
    description: "Learn how to use TypeScript to build type-safe and maintainable applications.",
    level: "Intermediate",
    category: "Programming Languages",
    duration: "15 hours",
    instructor: { name: "Sophia Grey", experience: "5 years" },
    rating: 4.8
  },

  // Data Science & Analytics
  {
    id: 15,
    title: "Data Analysis with Python",
    description: "Use Pandas, Numpy, and Matplotlib to analyze and visualize real-world datasets.",
    level: "Beginner",
    category: "Data Science & Analytics",
    duration: "18 hours",
    instructor: { name: "Rachel Green", experience: "6 years" },
    rating: 4.7
  },
  {
    id: 16,
    title: "SQL for Data Science",
    description: "Master complex queries, joins, and database design for data analysis.",
    level: "Intermediate",
    category: "Data Science & Analytics",
    duration: "12 hours",
    instructor: { name: "Joey Tribbiani", experience: "4 years" },
    rating: 4.6
  },
  {
    id: 17,
    title: "Tableau Visualization",
    description: "Create stunning interactive dashboards and tell stories with your data.",
    level: "Beginner",
    category: "Data Science & Analytics",
    duration: "10 hours",
    instructor: { name: "Monica Geller", experience: "5 years" },
    rating: 4.8
  },
  {
    id: 18,
    title: "Statistics for Data Science",
    description: "Understand the mathematical foundations of data analysis and hypothesis testing.",
    level: "Intermediate",
    category: "Data Science & Analytics",
    duration: "20 hours",
    instructor: { name: "Chandler Bing", experience: "7 years" },
    rating: 4.7
  },
  {
    id: 19,
    title: "Big Data with Spark",
    description: "Learn how to process massive datasets using Apache Spark and Python.",
    level: "Advanced",
    category: "Data Science & Analytics",
    duration: "25 hours",
    instructor: { name: "Phoebe Buffay", experience: "5 years" },
    rating: 4.8
  },

  // Machine Learning & AI
  {
    id: 20,
    title: "Machine Learning A-Z",
    description: "Learn to create Machine Learning Algorithms in Python and R.",
    level: "Beginner",
    category: "Machine Learning & AI",
    duration: "40 hours",
    instructor: { name: "Kirill Eremenko", experience: "10 years" },
    rating: 4.9
  },
  {
    id: 21,
    title: "Deep Learning with PyTorch",
    description: "Build neural networks for computer vision and natural language processing.",
    level: "Advanced",
    category: "Machine Learning & AI",
    duration: "30 hours",
    instructor: { name: "Andrew Ng", experience: "20 years" },
    rating: 4.9
  },
  {
    id: 22,
    title: "NLP with Transformers",
    description: "Master BERT, GPT, and other transformer models for advanced text processing.",
    level: "Advanced",
    category: "Machine Learning & AI",
    duration: "22 hours",
    instructor: { name: "Sam Altman", experience: "8 years" },
    rating: 4.8
  },
  {
    id: 23,
    title: "Computer Vision Fundamentals",
    description: "Learn image processing, object detection, and segmentation with OpenCV.",
    level: "Intermediate",
    category: "Machine Learning & AI",
    duration: "20 hours",
    instructor: { name: "Yann LeCun", experience: "25 years" },
    rating: 4.8
  },
  {
    id: 24,
    title: "AI Strategy for Business",
    description: "Learn how to implement AI solutions to drive business value and innovation.",
    level: "Beginner",
    category: "Machine Learning & AI",
    duration: "8 hours",
    instructor: { name: "Satya Nadella", experience: "30 years" },
    rating: 4.7
  },

  // Mobile App Development
  {
    id: 25,
    title: "React Native Complete Guide",
    description: "Build native iOS and Android apps using React and JavaScript.",
    level: "Intermediate",
    category: "Mobile App Development",
    duration: "30 hours",
    instructor: { name: "Max Schwarzmüller", experience: "10 years" },
    rating: 4.8
  },
  {
    id: 26,
    title: "Flutter & Dart Masterclass",
    description: "Create beautiful, fast, and native-quality apps with Google's Flutter framework.",
    level: "Beginner",
    category: "Mobile App Development",
    duration: "35 hours",
    instructor: { name: "Angela Yu", experience: "7 years" },
    rating: 4.9
  },
  {
    id: 27,
    title: "iOS Dev with Swift",
    description: "Learn SwiftUI and UIKit to build modern apps for the Apple ecosystem.",
    level: "Intermediate",
    category: "Mobile App Development",
    duration: "28 hours",
    instructor: { name: "Paul Hudson", experience: "12 years" },
    rating: 4.8
  },
  {
    id: 28,
    title: "Android Dev with Kotlin",
    description: "Master Jetpack Compose and modern Android development patterns.",
    level: "Intermediate",
    category: "Mobile App Development",
    duration: "25 hours",
    instructor: { name: "Philipp Lackner", experience: "6 years" },
    rating: 4.7
  },

  // Cloud Computing & DevOps
  {
    id: 29,
    title: "AWS Cloud Practitioner",
    description: "Master the fundamentals of the AWS cloud and prepare for certification.",
    level: "Beginner",
    category: "Cloud Computing & DevOps",
    duration: "15 hours",
    instructor: { name: "Stephane Maarek", experience: "8 years" },
    rating: 4.9
  },
  {
    id: 30,
    title: "Docker & Kubernetes",
    description: "Learn containerization and orchestration for modern microservices.",
    level: "Intermediate",
    category: "Cloud Computing & DevOps",
    duration: "20 hours",
    instructor: { name: "Nigel Poulton", experience: "15 years" },
    rating: 4.8
  },
  {
    id: 31,
    title: "Terraform Infrastructure",
    description: "Learn Infrastructure as Code (IaC) to automate cloud deployments.",
    level: "Intermediate",
    category: "Cloud Computing & DevOps",
    duration: "12 hours",
    instructor: { name: "Hashi Corp", experience: "5 years" },
    rating: 4.7
  },
  {
    id: 32,
    title: "CI/CD with Jenkins & GitHub",
    description: "Build automated pipelines to deliver software faster and more reliably.",
    level: "Intermediate",
    category: "Cloud Computing & DevOps",
    duration: "15 hours",
    instructor: { name: "James Bond", experience: "7 years" },
    rating: 4.6
  },
  {
    id: 33,
    title: "Azure Fundamentals",
    description: "Get started with Microsoft Azure and learn about its core services.",
    level: "Beginner",
    category: "Cloud Computing & DevOps",
    duration: "10 hours",
    instructor: { name: "Scott Hanselman", experience: "20 years" },
    rating: 4.8
  },

  // UI/UX Design
  {
    id: 34,
    title: "Figma UI Design",
    description: "Master Figma to create high-fidelity prototypes and design systems.",
    level: "Beginner",
    category: "UI/UX Design",
    duration: "12 hours",
    instructor: { name: "Gary Simon", experience: "15 years" },
    rating: 4.8
  },
  {
    id: 35,
    title: "UX Research Methods",
    description: "Learn how to conduct user interviews, surveys, and usability tests.",
    level: "Intermediate",
    category: "UI/UX Design",
    duration: "10 hours",
    instructor: { name: "Don Norman", experience: "40 years" },
    rating: 4.9
  },
  {
    id: 36,
    title: "Design Systems for Scale",
    description: "Build and maintain a scalable design system for large-scale applications.",
    level: "Advanced",
    category: "UI/UX Design",
    duration: "15 hours",
    instructor: { name: "Brad Frost", experience: "12 years" },
    rating: 4.8
  },

  // Cybersecurity
  {
    id: 37,
    title: "Ethical Hacking Course",
    description: "Learn penetration testing and how to secure networks from hackers.",
    level: "Intermediate",
    category: "Cybersecurity",
    duration: "25 hours",
    instructor: { name: "Heath Adams", experience: "10 years" },
    rating: 4.9
  },
  {
    id: 38,
    title: "CompTIA Security+",
    description: "Prepare for the industry-standard cybersecurity certification.",
    level: "Beginner",
    category: "Cybersecurity",
    duration: "20 hours",
    instructor: { name: "Jason Dion", experience: "15 years" },
    rating: 4.8
  },
  {
    id: 39,
    title: "Web Security & OWASP",
    description: "Learn how to defend web applications against common vulnerabilities.",
    level: "Intermediate",
    category: "Cybersecurity",
    duration: "12 hours",
    instructor: { name: "Zaid Sabih", experience: "8 years" },
    rating: 4.7
  },
  {
    id: 40,
    title: "Network Security Basics",
    description: "Understand firewalls, VPNs, and how to protect network infrastructure.",
    level: "Beginner",
    category: "Cybersecurity",
    duration: "15 hours",
    instructor: { name: "Neal Bridges", experience: "12 years" },
    rating: 4.6
  },

  // Additional Courses
  { id: 41, title: "Go Microservices", description: "Build scalable microservices with Go and gRPC.", level: "Advanced", category: "Web Development", duration: "18 hours", instructor: { name: "Jane Doe", experience: "6 years" }, rating: 4.8 },
  { id: 42, title: "SvelteKit for Beginners", description: "Learn the most exciting new web framework.", level: "Beginner", category: "Web Development", duration: "8 hours", instructor: { name: "Rich Harris", experience: "10 years" }, rating: 4.9 },
  { id: 43, title: "Django for Professionals", description: "Advanced Django patterns for production apps.", level: "Advanced", category: "Web Development", duration: "20 hours", instructor: { name: "William Vincent", experience: "8 years" }, rating: 4.7 },
  { id: 44, title: "Laravel 11 Masterclass", description: "The complete guide to the PHP framework.", level: "Intermediate", category: "Web Development", duration: "25 hours", instructor: { name: "Jeffrey Way", experience: "12 years" }, rating: 4.9 },
  { id: 45, title: "SwiftUI Animation", description: "Create stunning animations in your iOS apps.", level: "Intermediate", category: "Mobile App Development", duration: "10 hours", instructor: { name: "Kavsoft", experience: "5 years" }, rating: 4.8 },
  { id: 46, title: "Kubernetes in Practice", description: "Hands-on guide to managing k8s clusters.", level: "Advanced", category: "Cloud Computing & DevOps", duration: "22 hours", instructor: { name: "Kelsey Hightower", experience: "15 years" }, rating: 4.9 },
  { id: 47, title: "Reinforcement Learning", description: "Deep dive into RL algorithms and agents.", level: "Advanced", category: "Machine Learning & AI", duration: "25 hours", instructor: { name: "David Silver", experience: "12 years" }, rating: 4.9 },
  { id: 48, title: "PowerBI Essentials", description: "Business intelligence for non-technical users.", level: "Beginner", category: "Data Science & Analytics", duration: "8 hours", instructor: { name: "Microsoft Press", experience: "20 years" }, rating: 4.6 },
  { id: 49, title: "Product Design Strategy", description: "Bridge the gap between design and business.", level: "Advanced", category: "UI/UX Design", duration: "12 hours", instructor: { name: "Jared Spool", experience: "30 years" }, rating: 4.8 },
  { id: 50, title: "Digital Forensics", description: "Investigate cybercrimes and data breaches.", level: "Advanced", category: "Cybersecurity", duration: "30 hours", instructor: { name: "SANS Institute", experience: "25 years" }, rating: 4.9 },

  // Software Engineering
  { id: 51, title: "Clean Code Principles", description: "Learn to write maintainable, readable, and robust code.", level: "Intermediate", category: "Software Engineering", duration: "15 hours", instructor: { name: "Robert Martin", experience: "30 years" }, rating: 4.9 },
  { id: 52, title: "System Design Interview", description: "Master the art of designing large-scale distributed systems.", level: "Advanced", category: "Software Engineering", duration: "20 hours", instructor: { name: "Alex Xu", experience: "12 years" }, rating: 4.8 },
  { id: 53, title: "Testing with Jest & Cypress", description: "Learn Unit, Integration, and E2E testing for modern web apps.", level: "Intermediate", category: "Software Engineering", duration: "12 hours", instructor: { name: "Kent C. Dodds", experience: "10 years" }, rating: 4.7 },
  { id: 54, title: "Pragmatic Programmer Basics", description: "Foundational mindset for professional software developers.", level: "Beginner", category: "Software Engineering", duration: "10 hours", instructor: { name: "Andy Hunt", experience: "25 years" }, rating: 4.6 },
  { id: 55, title: "Micro-frontends Architecture", description: "Learn how to scale frontend development with micro-frontends.", level: "Advanced", category: "Software Engineering", duration: "18 hours", instructor: { name: "Luca Mezzalira", experience: "15 years" }, rating: 4.7 },

  // Blockchain & Web3
  { id: 56, title: "Solidity Smart Contracts", description: "Build decentralized applications on the Ethereum blockchain.", level: "Intermediate", category: "Blockchain & Web3", duration: "25 hours", instructor: { name: "Patrick Collins", experience: "6 years" }, rating: 4.9 },
  { id: 57, title: "Web3.js & Ethers.js", description: "Interact with the blockchain using JavaScript libraries.", level: "Intermediate", category: "Blockchain & Web3", duration: "12 hours", instructor: { name: "Nader Dabit", experience: "8 years" }, rating: 4.8 },
  { id: 58, title: "NFT Marketplace Project", description: "Build a complete NFT marketplace from scratch.", level: "Advanced", category: "Blockchain & Web3", duration: "30 hours", instructor: { name: "Gregory McCubbin", experience: "5 years" }, rating: 4.7 },
  { id: 59, title: "Blockchain Fundamentals", description: "Understand how Bitcoin, Ethereum, and Distributed Ledgers work.", level: "Beginner", category: "Blockchain & Web3", duration: "10 hours", instructor: { name: "Vitalik Buterin", experience: "12 years" }, rating: 4.9 },

  // Game Development
  { id: 60, title: "Unreal Engine 5 Blueprints", description: "Create high-end games without writing code using Blueprints.", level: "Beginner", category: "Game Development", duration: "40 hours", instructor: { name: "Stephen Ulibarri", experience: "10 years" }, rating: 4.8 },
  { id: 61, title: "Unity 2D Game Dev", description: "Master C# and Unity to build your first 2D platformer.", level: "Beginner", category: "Game Development", duration: "25 hours", instructor: { name: "Rick Davidson", experience: "15 years" }, rating: 4.9 },
  { id: 62, title: "Advanced C++ for Unreal", description: "Optimize your game performance with native C++ in Unreal Engine.", level: "Advanced", category: "Game Development", duration: "35 hours", instructor: { name: "Tom Looman", experience: "12 years" }, rating: 4.7 },
  { id: 63, title: "Blender for Game Assets", description: "Learn 3D modeling and texturing for game engines.", level: "Intermediate", category: "Game Development", duration: "20 hours", instructor: { name: "Grant Abbitt", experience: "20 years" }, rating: 4.8 },

  // DevOps & Security (Extended)
  { id: 64, title: "Prometheus & Grafana", description: "Monitor your infrastructure with industry-standard tools.", level: "Intermediate", category: "Cloud Computing & DevOps", duration: "15 hours", instructor: { name: "Nana Janashia", experience: "10 years" }, rating: 4.7 },
  { id: 65, title: "Terraform Masterclass", description: "Advanced IaC patterns for multi-cloud deployments.", level: "Advanced", category: "Cloud Computing & DevOps", duration: "22 hours", instructor: { name: "TJ Vaddy", experience: "8 years" }, rating: 4.8 },
  { id: 66, title: "Cloud Security with AWS", description: "Protect your cloud infrastructure with AWS security tools.", level: "Advanced", category: "Cybersecurity", duration: "20 hours", instructor: { name: "Neal Davis", experience: "15 years" }, rating: 4.7 },

  // Programming Languages (Extended)
  { id: 67, title: "Effective Java", description: "Learn the best practices for writing clean Java code.", level: "Advanced", category: "Programming Languages", duration: "18 hours", instructor: { name: "Joshua Bloch", experience: "30 years" }, rating: 4.9 },
  { id: 68, title: "Mastering Elixir", description: "Build scalable and fault-tolerant applications with Elixir.", level: "Advanced", category: "Programming Languages", duration: "25 hours", instructor: { name: "José Valim", experience: "15 years" }, rating: 4.8 },
  { id: 69, title: "Scala for Big Data", description: "Learn Scala for high-performance data processing.", level: "Intermediate", category: "Programming Languages", duration: "20 hours", instructor: { name: "Martin Odersky", experience: "25 years" }, rating: 4.7 },

  // AI & Data (Extended)
  { id: 70, title: "PyTorch for Research", description: "Implement state-of-the-art AI papers using PyTorch.", level: "Advanced", category: "Machine Learning & AI", duration: "40 hours", instructor: { name: "Jeremy Howard", experience: "20 years" }, rating: 4.9 },
  { id: 71, title: "R for Statistical Analysis", description: "Master R for data science and statistical computing.", level: "Intermediate", category: "Data Science & Analytics", duration: "22 hours", instructor: { name: "Hadley Wickham", experience: "18 years" }, rating: 4.8 },
  { id: 72, title: "MLOps with TFX", description: "Learn how to build production-ready ML pipelines.", level: "Advanced", category: "Machine Learning & AI", duration: "30 hours", instructor: { name: "Laurence Moroney", experience: "15 years" }, rating: 4.7 },

  // Mobile (Extended)
  { id: 73, title: "Kotlin Multiplatform", description: "Share code between iOS and Android with Kotlin.", level: "Advanced", category: "Mobile App Development", duration: "20 hours", instructor: { name: "John O'Reilly", experience: "10 years" }, rating: 4.6 },
  { id: 74, title: "Flutter for Web & Desktop", description: "Go beyond mobile and build multi-platform apps with Flutter.", level: "Intermediate", category: "Mobile App Development", duration: "18 hours", instructor: { name: "Filip Hracek", experience: "8 years" }, rating: 4.7 },

  // Business of Tech
  { id: 75, title: "Agile & Scrum Masterclass", description: "Learn modern project management for software teams.", level: "Beginner", category: "Software Engineering", duration: "10 hours", instructor: { name: "Jeff Sutherland", experience: "25 years" }, rating: 4.8 }
];

// Ensure ALL courses have structured modules and video URLs
courses.forEach(course => {
  // If no modules, add dummy ones
  if (!course.modules || course.modules.length === 0) {
    course.modules = [
      {
        id: `m1_${course.id}`,
        title: "Module 1: Introduction & Fundamentals",
        lessons: [
          { id: `l1_${course.id}`, title: "Welcome to the Course", duration: "05:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
          { id: `l2_${course.id}`, title: "Setting up your Environment", duration: "12:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
        ]
      },
      {
        id: `m2_${course.id}`,
        title: "Module 2: Core Concepts",
        lessons: [
          { id: `l3_${course.id}`, title: "Understanding the Basics", duration: "15:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
          { id: `l4_${course.id}`, title: "Hands-on Practical", duration: "25:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
        ]
      }
    ];
  } else {
    // If modules exist, ensure every lesson has a videoUrl
    course.modules.forEach(mod => {
      mod.lessons.forEach(lesson => {
        if (!lesson.videoUrl) {
          lesson.videoUrl = "https://www.youtube.com/embed/dQw4w9WgXcQ";
        }
      });
    });
  }

  // Ensure whatYouWillLearn exists
  if (!course.whatYouWillLearn || course.whatYouWillLearn.length === 0) {
    course.whatYouWillLearn = [
      "Master the core principles of the subject",
      "Gain practical hands-on experience",
      "Understand industry best practices",
      "Build real-world projects"
    ];
  }
});

module.exports = courses;
