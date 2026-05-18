// Sample Jobs Data
const jobsData = [
    {
        id: 1,
        title: "Senior Frontend Developer",
        company: "Tech Innovators Inc.",
        category: "Technology",
        location: "San Francisco, CA",
        salary: "$120,000 - $150,000",
        salaryMin: 120000,
        salaryMax: 150000,
        type: "Full-time",
        description: "We're looking for an experienced Frontend Developer to join our growing team. Must have 5+ years of experience with React and modern web technologies.",
        requirements: ["React", "JavaScript", "CSS", "Git", "REST APIs"],
        posted: "2 days ago"
    },
    {
        id: 2,
        title: "Full Stack Developer",
        company: "Digital Solutions Ltd.",
        category: "Technology",
        location: "New York, NY",
        salary: "$100,000 - $130,000",
        salaryMin: 100000,
        salaryMax: 130000,
        type: "Full-time",
        description: "Join our dynamic team as a Full Stack Developer. We're building scalable applications with Node.js and React. 3+ years of experience required.",
        requirements: ["Node.js", "React", "MongoDB", "Express", "AWS"],
        posted: "3 days ago"
    },
    {
        id: 3,
        title: "Backend Engineer",
        company: "Cloud Systems Inc.",
        category: "Technology",
        location: "Austin, TX",
        salary: "$110,000 - $140,000",
        salaryMin: 110000,
        salaryMax: 140000,
        type: "Full-time",
        description: "Build robust backend systems with Python and PostgreSQL. We need someone with 4+ years of backend development experience.",
        requirements: ["Python", "PostgreSQL", "Docker", "Kubernetes", "Redis"],
        posted: "1 day ago"
    },
    {
        id: 4,
        title: "Financial Analyst",
        company: "FinanceHub Corp",
        category: "Finance",
        location: "Chicago, IL",
        salary: "$80,000 - $110,000",
        salaryMin: 80000,
        salaryMax: 110000,
        type: "Full-time",
        description: "Analyze financial data and create reports for our investment portfolio. CFA or similar certification preferred.",
        requirements: ["Financial Analysis", "Excel", "SQL", "Python", "Bloomberg Terminal"],
        posted: "4 days ago"
    },
    {
        id: 5,
        title: "UX/UI Designer",
        company: "Design Studio Pro",
        category: "Marketing",
        location: "Los Angeles, CA",
        salary: "$85,000 - $115,000",
        salaryMin: 85000,
        salaryMax: 115000,
        type: "Full-time",
        description: "Create beautiful and intuitive user interfaces for web and mobile applications. Portfolio required.",
        requirements: ["Figma", "Adobe XD", "User Research", "Prototyping", "CSS"],
        posted: "5 days ago"
    },
    {
        id: 6,
        title: "Registered Nurse",
        company: "City Medical Center",
        category: "Healthcare",
        location: "Seattle, WA",
        salary: "$65,000 - $85,000",
        salaryMin: 65000,
        salaryMax: 85000,
        type: "Full-time",
        description: "Join our healthcare team as an RN. We offer competitive benefits and flexible scheduling.",
        requirements: ["RN License", "CPR Certification", "Patient Care", "Medical Knowledge"],
        posted: "6 days ago"
    },
    {
        id: 7,
        title: "Sales Manager",
        company: "Enterprise Sales Inc.",
        category: "Sales",
        location: "Denver, CO",
        salary: "$70,000 - $120,000",
        salaryMin: 70000,
        salaryMax: 120000,
        type: "Full-time",
        description: "Lead a dynamic sales team and drive revenue growth. 5+ years of sales management experience required.",
        requirements: ["Sales Management", "CRM", "Team Leadership", "Negotiation", "Business Development"],
        posted: "1 week ago"
    },
    {
        id: 8,
        title: "Data Scientist",
        company: "AI Analytics Ltd.",
        category: "Technology",
        location: "Boston, MA",
        salary: "$130,000 - $170,000",
        salaryMin: 130000,
        salaryMax: 170000,
        type: "Full-time",
        description: "Develop machine learning models to solve complex business problems. PhD in CS, Math, or related field preferred.",
        requirements: ["Python", "Machine Learning", "TensorFlow", "SQL", "Statistics"],
        posted: "2 days ago"
    },
    {
        id: 9,
        title: "Marketing Manager",
        company: "Brand Creative Agency",
        category: "Marketing",
        location: "Miami, FL",
        salary: "$75,000 - $105,000",
        salaryMin: 75000,
        salaryMax: 105000,
        type: "Full-time",
        description: "Manage marketing campaigns and develop brand strategies. 3+ years of marketing experience required.",
        requirements: ["Digital Marketing", "Social Media", "Google Analytics", "Content Strategy", "Email Marketing"],
        posted: "3 days ago"
    },
    {
        id: 10,
        title: "Mobile Developer (iOS)",
        company: "App Developers Hub",
        category: "Technology",
        location: "Portland, OR",
        salary: "$100,000 - $140,000",
        salaryMin: 100000,
        salaryMax: 140000,
        type: "Full-time",
        description: "Build amazing iOS applications with Swift. 4+ years of iOS development experience required.",
        requirements: ["Swift", "iOS SDK", "Xcode", "Objective-C", "App Store"],
        posted: "4 days ago"
    }
];

// User Profile Data (for demonstration)
const userProfile = {
    name: "John Doe",
    title: "Senior Software Developer",
    location: "San Francisco, CA",
    bio: "Passionate developer with 5+ years of experience building web applications. Skilled in JavaScript, React, and Node.js.",
    avatar: "https://via.placeholder.com/150",
    skills: ["JavaScript", "React", "Node.js", "MongoDB", "REST APIs"],
    education: {
        degree: "Bachelor of Science in Computer Science",
        school: "University of California, Berkeley",
        year: 2018
    },
    experience: [
        {
            title: "Senior Software Developer",
            company: "Tech Innovators Inc.",
            period: "2021 - Present",
            description: "Led development of scalable web applications, mentored junior developers, and improved system performance by 40%."
        },
        {
            title: "Full Stack Developer",
            company: "Digital Solutions Ltd.",
            period: "2019 - 2021",
            description: "Developed and maintained multiple client-facing web applications using React and Node.js."
        },
        {
            title: "Junior Developer",
            company: "StartUp Co.",
            period: "2018 - 2019",
            description: "Built responsive web pages and contributed to backend API development."
        }
    ]
};
