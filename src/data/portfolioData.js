const portfolioData = {
    personal: {
        name: "Lavkesh Kumar",
        title: "Software Developer || ML Enthusiast",
        email: "21je0509@iitism.ac.in",
        github: "https://github.com/Lavkesh-kumar/",
        linkedin: "https://www.linkedin.com/in/lavkesh-kumar-8ab549237/",
        twitter: "https://x.com/Lavkesh60403871/"
    },
    
    about: {
        bio: "Mathematics and Computing undergraduate at IIT Dhanbad with keen interest in software development, machine learning, statistics and finance. Passionate about building scalable applications and solving complex problems.",
        yearsOfExperience: 1,
        projectsCompleted: 20
    },
    
    skills: {
        languages: ["C/C++", "Python", "SQL", "Java", "JavaScript", "TypeScript"],
        web: ["HTML5 & CSS3", "React.js", "Node.js", "Express.js", "REST APIs"],
        ml: ["PyTorch", "TensorFlow", "scikit-learn", "OpenCV"],
        tools: ["Git & GitHub", "AWS", "AWS CDK", "Linux", "VS Code", "IntelliJ IDEA"],
        concepts: ["DSA", "OOPs", "DBMS", "Machine Learning", "Deep Learning", "NLP"]
    },
    
    experience: [
        {
            title: "SDE Intern",
            company: "Amazon",
            period: "July 2025 - Dec 2025",
            location: "Hyderabad, India"
        },
        {
            title: "AI/ML Intern",
            company: "Edunet Foundation",
            period: "Jan 2025 - Mar 2025",
            location: "Remote"
        },
        {
            title: "Machine Learning Summer School",
            company: "Amazon",
            period: "July 2024 - Aug 2024",
            location: "Remote"
        }
    ],
    
    projects: [
        {
            title: "TravelBizz",
            image: require('../assets/travelBizz.png'),
            technologies: ["Numpy", "Pandas", "Matplotlib", "TensorFlow", "Sklearn", "OpenCV"],
            githubUrl: "https://github.com/Lavkesh-kumar/hackfest_2k23/"
        },
        {
            title: "Clock O' Mentia",
            image: require('../assets/dementia.png'),
            technologies: ["PyTorch", "Sklearn", "Seaborn", "Numpy", "Pandas", "Matplotlib"],
            githubUrl: "https://github.com/Lavkesh-kumar/DEMENTIA-DISEASES-ANALYSIS/"
        },
        {
            title: "AgriSmart",
            image: require('../assets/agrismart.png'),
            technologies: ["XGBoost", "LightGBM", "TabNet", "Flask", "Python", "Data Visualization"],
            githubUrl: "https://github.com/Lavkesh-kumar/Crop-and-Fertilizer-Recommendation-System/"
        }
    ]
};

export default portfolioData;
