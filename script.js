
/* ==========================================
   WORTHLY 2.0
   PROFESSIONAL SALARY INTELLIGENCE ENGINE
========================================== */


/* ==========================================
   1. CAREER DATABASE
========================================== */

const industries = {

    technology: {
        name: "Technology & IT",
        roles: {
            frontend: ["Frontend Developer", 6, ["javascript", "html", "css", "react", "typescript", "git"]],
            backend: ["Backend Developer", 7, ["python", "java", "node.js", "sql", "api", "database", "git"]],
            fullstack: ["Full Stack Developer", 7.5, ["javascript", "react", "node.js", "html", "css", "sql"]],
            aiml: ["AI / ML Engineer", 8, ["python", "machine learning", "tensorflow", "pytorch", "statistics"]],
            data: ["Data Analyst", 5.5, ["sql", "excel", "python", "power bi", "tableau", "statistics"]],
            datascience: ["Data Scientist", 8, ["python", "machine learning", "sql", "statistics", "pandas"]],
            cyber: ["Cybersecurity Analyst", 6.5, ["networking", "linux", "python", "security", "siem"]],
            devops: ["DevOps Engineer", 8, ["linux", "docker", "kubernetes", "aws", "git", "ci/cd"]],
            softwarearchitect: ["Software Architect", 18, ["system design", "java", "python", "cloud computing", "architecture"]]
        }
    },

    management: {
        name: "Management & Leadership",
        roles: {
            projectmanager: ["Project Manager", 9, ["project management", "agile", "scrum", "leadership", "communication"]],
            productmanager: ["Product Manager", 12, ["product strategy", "analytics", "roadmapping", "user research", "communication"]],
            businessmanager: ["Business Manager", 9, ["business strategy", "leadership", "financial analysis", "operations"]],
            operationsmanager: ["Operations Manager", 8, ["operations", "process optimization", "leadership", "analytics"]],
            generalmanager: ["General Manager", 15, ["leadership", "business strategy", "financial planning", "operations"]],
            programmanager: ["Program Manager", 14, ["program management", "project management", "leadership", "risk management"]],
            ceo: ["Chief Executive Officer", 30, ["leadership", "business strategy", "financial planning", "decision making"]]
        }
    },

    finance: {
        name: "Finance & Accounting",
        roles: {
            accountant: ["Accountant", 4.5, ["accounting", "excel", "taxation", "financial reporting"]],
            financialanalyst: ["Financial Analyst", 7, ["financial modeling", "excel", "valuation", "financial analysis"]],
            investmentbanker: ["Investment Banking Analyst", 12, ["financial modeling", "valuation", "excel", "accounting"]],
            auditor: ["Auditor", 5.5, ["auditing", "accounting", "taxation", "compliance"]],
            financeManager: ["Finance Manager", 12, ["financial planning", "accounting", "leadership", "financial analysis"]],
            riskanalyst: ["Risk Analyst", 7, ["risk management", "statistics", "financial analysis", "excel"]],
            investmentAnalyst: ["Investment Analyst", 9, ["valuation", "financial modeling", "research", "financial analysis"]]
        }
    },

    marketing: {
        name: "Marketing & Advertising",
        roles: {
            digitalmarketing: ["Digital Marketing Specialist", 5, ["seo", "sem", "google analytics", "social media", "content marketing"]],
            marketingmanager: ["Marketing Manager", 9, ["marketing strategy", "branding", "seo", "analytics", "campaign management"]],
            brandmanager: ["Brand Manager", 9, ["branding", "marketing strategy", "market research", "communication"]],
            contentstrategist: ["Content Strategist", 6, ["content marketing", "seo", "copywriting", "research"]],
            growthmanager: ["Growth Manager", 10, ["growth marketing", "analytics", "seo", "marketing strategy"]],
            performanceMarketer: ["Performance Marketer", 7, ["google ads", "meta ads", "analytics", "sem", "campaign management"]],
            socialmedia: ["Social Media Manager", 5, ["social media", "content marketing", "branding", "analytics"]]
        }
    },

    business: {
        name: "Business & Consulting",
        roles: {
            businessanalyst: ["Business Analyst", 7, ["business analysis", "sql", "excel", "requirements analysis"]],
            consultant: ["Management Consultant", 10, ["business strategy", "research", "problem solving", "financial analysis"]],
            strategyconsultant: ["Strategy Consultant", 13, ["business strategy", "market research", "financial modeling", "analytics"]],
            entrepreneur: ["Entrepreneur / Founder", 8, ["business strategy", "leadership", "sales", "financial planning"]],
            businessarchitect: ["Business Architect", 14, ["business strategy", "process optimization", "architecture", "leadership"]]
        }
    },

    design: {
        name: "Design & Creative",
        roles: {
            uiux: ["UI/UX Designer", 5.5, ["figma", "wireframing", "prototyping", "user research", "ui design"]],
            graphicdesigner: ["Graphic Designer", 4, ["photoshop", "illustrator", "branding", "typography", "visual design"]],
            productdesigner: ["Product Designer", 8, ["figma", "prototyping", "user research", "ui design", "design systems"]],
            motiondesigner: ["Motion Designer", 5, ["animation", "after effects", "visual design", "video editing"]],
            artdirector: ["Art Director", 10, ["branding", "visual design", "leadership", "creative direction"]]
        }
    },

    healthcare: {
        name: "Healthcare & Life Sciences",
        roles: {
            doctor: ["Medical Doctor", 9, ["clinical practice", "diagnosis", "patient care", "medical research"]],
            pharmacist: ["Pharmacist", 4, ["pharmacology", "medication management", "clinical knowledge", "patient care"]],
            healthcaremanager: ["Healthcare Administrator", 7, ["healthcare management", "leadership", "operations", "healthcare compliance"]],
            clinicalresearcher: ["Clinical Researcher", 6, ["clinical research", "research", "data analysis", "scientific writing"]],
            biotechnologist: ["Biotechnologist", 5, ["biotechnology", "molecular biology", "research", "laboratory techniques"]]
        }
    },

    engineering: {
        name: "Core Engineering",
        roles: {
            mechanical: ["Mechanical Engineer", 5, ["autocad", "solidworks", "manufacturing", "mechanical design"]],
            civil: ["Civil Engineer", 4.5, ["autocad", "structural design", "construction", "project management"]],
            electrical: ["Electrical Engineer", 5, ["circuit design", "matlab", "electrical systems", "power systems"]],
            electronics: ["Electronics Engineer", 5.5, ["embedded systems", "c", "circuit design", "microcontrollers"]],
            chemical: ["Chemical Engineer", 5.5, ["chemical processes", "process engineering", "thermodynamics", "quality control"]],
            industrial: ["Industrial Engineer", 6, ["process optimization", "manufacturing", "quality control", "operations"]]
        }
    },

    sales: {
        name: "Sales & Business Development",
        roles: {
            salesexecutive: ["Sales Executive", 4.5, ["sales", "negotiation", "communication", "crm"]],
            salesmanager: ["Sales Manager", 9, ["sales strategy", "leadership", "negotiation", "crm"]],
            businessdevelopment: ["Business Development Manager", 8, ["business development", "sales", "negotiation", "market research"]],
            accountmanager: ["Account Manager", 7, ["client management", "communication", "sales", "crm"]],
            enterpriseSales: ["Enterprise Sales Manager", 12, ["enterprise sales", "negotiation", "sales strategy", "crm"]]
        }
    },

    hr: {
        name: "Human Resources",
        roles: {
            hrmanager: ["HR Manager", 8, ["recruitment", "employee relations", "hr strategy", "leadership"]],
            recruiter: ["Talent Acquisition Specialist", 5, ["recruitment", "talent sourcing", "communication", "interviewing"]],
            hrbusiness: ["HR Business Partner", 9, ["hr strategy", "employee relations", "leadership", "performance management"]],
            trainingmanager: ["Learning & Development Manager", 8, ["training", "leadership", "curriculum development", "communication"]]
        }
    },

    education: {
        name: "Education & Research",
        roles: {
            teacher: ["Teacher / Educator", 4, ["teaching", "curriculum development", "communication", "classroom management"]],
            researcher: ["Research Scientist", 7, ["research", "data analysis", "statistics", "scientific writing"]],
            professor: ["University Professor", 8, ["teaching", "research", "academic writing", "curriculum development"]],
            educationmanager: ["Education Manager", 7, ["leadership", "education management", "curriculum development", "operations"]]
        }
    },

    operations: {
        name: "Operations & Supply Chain",
        roles: {
            supplychain: ["Supply Chain Manager", 9, ["supply chain", "logistics", "procurement", "inventory management"]],
            logistics: ["Logistics Manager", 7, ["logistics", "transportation", "inventory management", "operations"]],
            procurement: ["Procurement Manager", 8, ["procurement", "negotiation", "supply chain", "vendor management"]],
            qualitymanager: ["Quality Manager", 7, ["quality control", "quality assurance", "process optimization", "compliance"]]
        }
    }

};


// ==========================================
// 2. ADDITIONAL SKILL DICTIONARY
// ==========================================

const skillDictionary = [

    "javascript", "typescript", "python", "java", "c", "c++",
    "html", "css", "react", "node.js", "next.js", "express",
    "sql", "mysql", "postgresql", "mongodb", "database",
    "api", "git", "github", "docker", "kubernetes", "aws",
    "azure", "linux", "machine learning", "deep learning",
    "tensorflow", "pytorch", "pandas", "numpy", "statistics",
    "data analysis", "power bi", "tableau", "excel",
    "networking", "cybersecurity", "security", "siem",
    "penetration testing", "figma", "wireframing",
    "prototyping", "user research", "ui design",
    "product strategy", "roadmapping", "communication",
    "problem solving", "agile", "rest api", "ci/cd",
    "cloud computing", "data structures", "algorithms",
    "system design", "architecture", "project management",
    "program management", "scrum", "leadership",
    "risk management", "business strategy",
    "financial analysis", "financial modeling", "valuation",
    "accounting", "taxation", "auditing", "financial reporting",
    "financial planning", "investment analysis",
    "seo", "sem", "google analytics", "social media",
    "content marketing", "branding", "market research",
    "campaign management", "copywriting", "growth marketing",
    "google ads", "meta ads", "business analysis",
    "requirements analysis", "photoshop", "illustrator",
    "typography", "visual design", "design systems",
    "clinical practice", "diagnosis", "patient care",
    "pharmacology", "medical research", "healthcare management",
    "healthcare compliance", "clinical research",
    "biotechnology", "molecular biology", "laboratory techniques",
    "autocad", "solidworks", "manufacturing", "mechanical design",
    "thermodynamics", "structural design", "construction",
    "circuit design", "matlab", "electrical systems",
    "power systems", "embedded systems", "microcontrollers",
    "chemical processes", "process engineering", "quality control",
    "sales", "negotiation", "crm", "lead generation",
    "sales strategy", "team management", "business development",
    "client management", "enterprise sales", "recruitment",
    "employee relations", "hr strategy", "performance management",
    "talent sourcing", "interviewing", "training",
    "teaching", "curriculum development", "classroom management",
    "research", "scientific writing", "experimentation",
    "academic writing", "education management", "supply chain",
    "logistics", "procurement", "inventory management",
    "transportation", "planning", "process optimization",
    "decision making", "vendor management", "quality assurance",
    "creative direction", "animation", "after effects",
    "video editing", "client relations", "presentation",
    "strategic planning", "budgeting", "forecasting"

];


// ==========================================
// 3. DOM ELEMENTS
// ==========================================

const form = document.getElementById("salaryForm");

const industrySelect = document.getElementById("industry");
const roleSelect = document.getElementById("jobRole");

const portfolioInput = document.getElementById("portfolio");
const uploadArea = document.getElementById("uploadArea");
const fileStatus = document.getElementById("fileStatus");

const analyzeBtn = document.getElementById("analyzeBtn");

const placeholder = document.getElementById("placeholder");
const results = document.getElementById("results");

let portfolioText = "";
let salaryChart = null;


// ==========================================
// 4. POPULATE INDUSTRIES
// ==========================================

function initializeIndustries() {

    Object.entries(industries).forEach(([key, industry]) => {

        const option = document.createElement("option");

        option.value = key;
        option.textContent = industry.name;

        industrySelect.appendChild(option);

    });

}

initializeIndustries();


// ==========================================
// 5. DYNAMIC ROLE SELECTION
// ==========================================

industrySelect.addEventListener("change", function() {

    const selectedIndustry = this.value;

    roleSelect.innerHTML =
        '<option value="">Choose your specialization</option>';

    roleSelect.disabled = !selectedIndustry;

    if (!selectedIndustry) return;

    const roles = industries[selectedIndustry].roles;

    Object.entries(roles).forEach(([key, data]) => {

        const option = document.createElement("option");

        option.value = key;
        option.textContent = data[0];

        roleSelect.appendChild(option);

    });

});


// ==========================================
// 6. PORTFOLIO SKILL DETECTION
// ==========================================

function detectSkills(text) {

    const content = text.toLowerCase();

    return skillDictionary.filter(skill => {

        const escaped = skill.replace(
            /[.*+?^${}()|[\]\\]/g,
            "\\$&"
        );

        const pattern = new RegExp(
            `(^|[^a-z0-9+#])${escaped}($|[^a-z0-9+#])`,
            "i"
        );

        return pattern.test(content);

    });

}


// ==========================================
// 7. PORTFOLIO EXTRACTION
// ==========================================

async function extractPortfolio(file) {

    const extension = file.name.split(".").pop().toLowerCase();

    if (extension === "txt") {

        return await file.text();

    }

    if (extension === "pdf") {

        if (!window.pdfjsLib) {
            throw new Error("PDF reader library failed to load.");
        }

        pdfjsLib.GlobalWorkerOptions.workerSrc =
            "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

        const buffer = await file.arrayBuffer();

        const pdf = await pdfjsLib.getDocument({
            data: new Uint8Array(buffer)
        }).promise;

        let text = "";

        for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {

            const page = await pdf.getPage(pageNumber);

            const content = await page.getTextContent();

            text += content.items
                .map(item => item.str)
                .join(" ") + "\n";

        }

        return text;

    }

    if (extension === "docx") {

        if (!window.mammoth) {
            throw new Error("DOCX reader library failed to load.");
        }

        const buffer = await file.arrayBuffer();

        const result = await mammoth.extractRawText({
            arrayBuffer: buffer
        });

        return result.value;

    }

    throw new Error("Only PDF, DOCX and TXT files are supported.");

}


// ==========================================
// 8. FILE UPLOAD HANDLING
// ==========================================

async function handleFile(file) {

    if (!file) return;

    portfolioText = "";

    if (file.size > 10 * 1024 * 1024) {

        fileStatus.className = "file-status error";
        fileStatus.textContent = "File exceeds the 10 MB limit.";

        return;

    }

    fileStatus.className = "file-status";
    fileStatus.textContent = "Reading your portfolio...";

    try {

        const text = await extractPortfolio(file);

        if (!text.trim()) {
            throw new Error("No readable text found. Scanned PDFs may need OCR.");
        }

        portfolioText = text;

        const detected = detectSkills(text);

        const skillsField = document.getElementById("skills");

        const existing = skillsField.value
            .split(",")
            .map(skill => skill.trim())
            .filter(Boolean);

        const combined = [
            ...new Set([...existing, ...detected])
        ];

        skillsField.value = combined.join(", ");

        fileStatus.className = "file-status success";

        fileStatus.textContent =
            `✓ ${file.name} · ${detected.length} skills detected · ${Math.round(text.length)} characters extracted`;

    }

    catch (error) {

        portfolioText = "";

        fileStatus.className = "file-status error";

        fileStatus.textContent = error.message;

    }

}

portfolioInput.addEventListener("change", function() {

    handleFile(this.files[0]);

});


// ==========================================
// 9. DRAG AND DROP
// ==========================================

uploadArea.addEventListener("dragover", event => {

    event.preventDefault();

    uploadArea.classList.add("dragover");

});

uploadArea.addEventListener("dragleave", () => {

    uploadArea.classList.remove("dragover");

});

uploadArea.addEventListener("drop", event => {

    event.preventDefault();

    uploadArea.classList.remove("dragover");

    const file = event.dataTransfer.files[0];

    if (!file) return;

    const transfer = new DataTransfer();

    transfer.items.add(file);

    portfolioInput.files = transfer.files;

    portfolioInput.dispatchEvent(new Event("change"));

});


// ==========================================
// 10. GET PROFILE
// ==========================================

function getProfile() {

    const skills = document.getElementById("skills").value
        .split(",")
        .map(skill => skill.trim().toLowerCase())
        .filter(Boolean);

    return {

        name: document.getElementById("fullName").value.trim(),

        industry: industrySelect.value,

        role: roleSelect.value,

        experience: Number(
            document.getElementById("experience").value
        ),

        qualification:
            document.getElementById("qualification").value,

        city:
            document.getElementById("city").value,

        company:
            document.getElementById("company").value,

        seniority:
            document.getElementById("seniority").value,

        skills: [...new Set(skills)],

        proficiency:
            document.getElementById("proficiency").value,

        projects:
            document.getElementById("projects").value.trim(),

        certifications:
            document.getElementById("certifications").value.trim(),

        portfolio: portfolioText

    };

}


// ==========================================
// 11. VALIDATION
// ==========================================

function validateProfile(profile) {

    if (!profile.industry) {
        return "Please select an industry.";
    }

    if (!profile.role) {
        return "Please select a professional specialization.";
    }

    if (
        !Number.isFinite(profile.experience) ||
        profile.experience < 0 ||
        profile.experience > 50
    ) {
        return "Enter valid experience between 0 and 50 years.";
    }

    if (profile.skills.length === 0) {
        return "Please enter at least one professional skill.";
    }

    if (profile.skills.some(skill => skill.length > 60)) {
        return "Please check your skills list.";
    }

    return null;

}


// ==========================================
// 12. ROLE DATA
// ==========================================

function getRoleData(profile) {

    return industries[profile.industry].roles[profile.role];

}


// ==========================================
// 13. EXPERIENCE LEVEL
// ==========================================

function getSeniority(profile) {

    if (profile.seniority !== "auto") {
        return profile.seniority;
    }

    const years = profile.experience;

    if (years < 2) return "junior";

    if (years < 5) return "mid";

    if (years < 10) return "senior";

    return "lead";

}


// ==========================================
// 14. EXPERIENCE MULTIPLIER
// ==========================================

function experienceMultiplier(years) {

    if (years < 1) return 0.72;

    if (years < 2) return 0.86;

    if (years < 3) return 1.00;

    if (years < 5) return 1.17;

    if (years < 8) return 1.42;

    if (years < 12) return 1.68;

    return 1.90;

}


// ==========================================
// 15. SENIORITY MULTIPLIER
// ==========================================

function seniorityMultiplier(level) {

    const values = {
        junior: 0.95,
        mid: 1.00,
        senior: 1.08,
        lead: 1.15
    };

    return values[level] || 1;

}


// ==========================================
// 16. LOCATION MULTIPLIER
// ==========================================

function locationMultiplier(city) {

    const values = {

        metro: 1.12,
        tier2: 0.94,
        other: 0.84

    };

    return values[city] || 1;

}


// ==========================================
// 17. COMPANY MULTIPLIER
// ==========================================

function companyMultiplier(company) {

    const values = {

        startup: 0.92,
        mid: 1,
        mnc: 1.12,
        remote: 1.20

    };

    return values[company] || 1;

}


// ==========================================
// 18. QUALIFICATION MULTIPLIER
// ==========================================

function qualificationMultiplier(qualification) {

    const values = {

        highschool: 0.94,
        diploma: 0.96,
        bachelor: 1,
        master: 1.06,
        phd: 1.08,
        professional: 1.05

    };

    return values[qualification] || 1;

}


// ==========================================
// 19. PROFICIENCY MULTIPLIER
// ==========================================

function proficiencyMultiplier(level) {

    const values = {

        beginner: 0.90,
        intermediate: 1,
        advanced: 1.10,
        expert: 1.18

    };

    return values[level] || 1;

}


// ==========================================
// 20. SKILL ANALYSIS
// ==========================================

function analyzeSkills(profile) {

    const roleData = getRoleData(profile);

    const requiredSkills = roleData[2];

    const matched = requiredSkills.filter(skill =>
        profile.skills.includes(skill)
    );

    const missing = requiredSkills.filter(skill =>
        !profile.skills.includes(skill)
    );

    const extra = profile.skills.filter(skill =>
        !requiredSkills.includes(skill)
    );

    const coverage = matched.length / requiredSkills.length;

    return {

        matched,
        missing,
        extra,

        coverage,

        score: Math.round(coverage * 100),

        total: requiredSkills.length

    };

}


// ==========================================
// 21. PROJECT ANALYSIS
// ==========================================

function analyzeProjects(profile) {

    const text = (
        profile.projects + " " +
        profile.portfolio
    ).toLowerCase();

    const hasProjects = text.length > 80;

    const hasInternship =
        /\bintern(ship)?\b/.test(text);

    const hasGithub =
        /github|repository|gitlab/.test(text);

    const hasDeployment =
        /deployed|production|live project|launched/.test(text);

    const hasMetrics =
        /\d+\s*(%|users|clients|customers|downloads|hours)/i.test(text);

    const hasLeadership =
        /managed|led |leadership|team leader|supervised/.test(text);

    const hasCertifications =
        profile.certifications.trim().length > 0;

    let score = 0;

    if (hasProjects) score += 25;

    if (hasInternship) score += 15;

    if (hasGithub) score += 10;

    if (hasDeployment) score += 15;

    if (hasMetrics) score += 15;

    if (hasLeadership) score += 10;

    if (hasCertifications) score += 10;

    return {

        score,

        hasProjects,
        hasInternship,
        hasGithub,
        hasDeployment,
        hasMetrics,
        hasLeadership,
        hasCertifications

    };

}


// ==========================================
// 22. PROFILE SCORE
// ==========================================

function calculateProfileScore(profile, skills, projects) {

    const experienceScore =
        Math.min(profile.experience / 8, 1) * 25;

    const skillScore =
        skills.coverage * 30;

    const projectScore =
        projects.score * 0.25;

    const qualificationScores = {

        highschool: 8,
        diploma: 11,
        bachelor: 16,
        master: 19,
        phd: 20,
        professional: 18

    };

    const proficiencyScores = {

        beginner: 4,
        intermediate: 8,
        advanced: 12,
        expert: 15

    };

    const total =
        experienceScore +
        skillScore +
        projectScore +
        qualificationScores[profile.qualification] +
        proficiencyScores[profile.proficiency];

    return Math.round(Math.min(100, total));

}


// ==========================================
// 23. SALARY ENGINE
// ==========================================

function calculateSalary(profile, skills, projects) {

    const roleData = getRoleData(profile);

    const baseSalary = roleData[1];

    const seniority = getSeniority(profile);

    const factors = {

        experience: experienceMultiplier(profile.experience),

        seniority: seniorityMultiplier(seniority),

        location: locationMultiplier(profile.city),

        company: companyMultiplier(profile.company),

        qualification: qualificationMultiplier(profile.qualification),

        proficiency: proficiencyMultiplier(profile.proficiency),

        skills: 0.90 + skills.coverage * 0.20,

        projects: 1 + (projects.score / 100) * 0.08

    };

    let estimate = baseSalary;

    Object.values(factors).forEach(factor => {

        estimate *= factor;

    });

    // The salary band represents a broad illustrative
    // scenario range, not statistical confidence.

    const lower = estimate * 0.80;

    const upper = estimate * 1.20;

    return {

        estimate,
        lower,
        upper,
        baseSalary,
        factors,
        seniority

    };

}


// ==========================================
// 24. FORMAT CURRENCY
// ==========================================

function formatLPA(value) {

    return "₹" + value.toFixed(2) + " LPA";

}

function formatRupees(value) {

    return "₹" + Math.round(value).toLocaleString("en-IN");

}


// ==========================================
// 25. DISPLAY SALARY
// ==========================================

function renderSalary(profile, salary, score) {

    document.getElementById("salaryValue").textContent =
        formatLPA(salary.estimate);

    document.getElementById("salaryRange").textContent =
        formatLPA(salary.lower) + " – " + formatLPA(salary.upper);

    document.getElementById("monthlySalary").textContent =
        formatRupees(salary.estimate * 100000 / 12);

    document.getElementById("profileScore").textContent =
        score + "/100";

    document.getElementById("resultSubtitle").textContent =
        `${profile.name || "Professional"} · ${industries[profile.industry].name} · ${getRoleData(profile)[0]}`;

    document.getElementById("reportDate").textContent =
        new Date().toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });

}


// ==========================================
// 26. PROFILE SCORE DISPLAY
// ==========================================

function renderScore(score) {

    document.getElementById("scoreNumber").textContent = score;

    document.getElementById("scoreCircle").style.setProperty(
        "--score",
        score + "%"
    );

    let title;
    let description;

    if (score < 35) {

        title = "Profile needs development";

        description =
            "Focus on relevant skills, practical projects and professional evidence.";

    }

    else if (score < 55) {

        title = "Developing profile";

        description =
            "You have a foundation. Strengthen your experience and demonstrate your skills.";

    }

    else if (score < 75) {

        title = "Promising profile";

        description =
            "Your profile demonstrates several relevant strengths. Continue building evidence.";

    }

    else {

        title = "Strong profile indicators";

        description =
            "Your profile scores well across the selected assessment categories.";

    }

    document.getElementById("scoreTitle").textContent = title;

    document.getElementById("scoreDescription").textContent =
        description;

}


// ==========================================
// 27. SKILL DISPLAY
// ==========================================

function renderSkills(skills) {

    const container = document.getElementById("skillResults");

    container.innerHTML = "";

    document.getElementById("skillSummary").textContent =
        `${skills.matched.length} of ${skills.total} benchmark skills matched · ${skills.extra.length} additional skills supplied`;

    function createChip(skill, missing = false) {

        const chip = document.createElement("span");

        chip.className = missing
            ? "skill-chip missing"
            : "skill-chip";

        chip.textContent = missing
            ? "+ " + skill
            : "✓ " + skill;

        container.appendChild(chip);

    }

    skills.matched.forEach(skill => createChip(skill));

    skills.missing.forEach(skill => createChip(skill, true));

    skills.extra.forEach(skill => createChip(skill));

}


// ==========================================
// 28. PROFILE FACTORS
// ==========================================

function renderFactors(profile, skills, projects) {

    const factors = [

        {
            name: "Role-specific skill coverage",
            score: skills.score
        },

        {
            name: "Professional experience",
            score: Math.min(
                100,
                Math.round(profile.experience / 8 * 100)
            )
        },

        {
            name: "Project and achievement evidence",
            score: projects.score
        },

        {
            name: "Educational qualification",
            score: {
                highschool: 35,
                diploma: 50,
                bachelor: 70,
                master: 85,
                phd: 90,
                professional: 80
            }[profile.qualification]
        },

        {
            name: "Self-reported proficiency",
            score: {
                beginner: 35,
                intermediate: 60,
                advanced: 82,
                expert: 95
            }[profile.proficiency]
        }

    ];

    const container = document.getElementById("factorResults");

    container.innerHTML = "";

    factors.forEach(factor => {

        const row = document.createElement("div");

        row.className = "factor-row";

        const top = document.createElement("div");

        top.className = "factor-top";

        const name = document.createElement("span");

        name.textContent = factor.name;

        const value = document.createElement("span");

        value.textContent = factor.score + "%";

        top.append(name, value);

        const progress = document.createElement("div");

        progress.className = "progress";

        const fill = document.createElement("div");

        fill.className = "progress-fill";

        fill.style.width = factor.score + "%";

        progress.appendChild(fill);

        row.append(top, progress);

        container.appendChild(row);

    });

}


// ==========================================
// 29. CAREER RECOMMENDATIONS
// ==========================================

function renderRecommendations(profile, skills, projects) {

    const container = document.getElementById("recommendations");

    container.innerHTML = "";

    const suggestions = [];

    if (skills.missing.length > 0) {

        suggestions.push({

            title: "Strengthen role-specific skills",

            description:
                "Consider developing " +
                skills.missing.slice(0, 3).join(", ") +
                " based on your selected professional role."

        });

    }

    if (profile.experience < 2) {

        suggestions.push({

            title: "Build practical experience",

            description:
                "Seek relevant internships, assignments and practical work opportunities."

        });

    }

    if (!projects.hasProjects) {

        suggestions.push({

            title: "Build a demonstrable portfolio",

            description:
                "Showcase projects or professional accomplishments that demonstrate your capabilities."

        });

    }

    if (!projects.hasMetrics) {

        suggestions.push({

            title: "Quantify professional achievements",

            description:
                "Where possible, include measurable outcomes such as revenue, cost savings, users or efficiency improvements."

        });

    }

    if (!projects.hasLeadership && profile.industry === "management") {

        suggestions.push({

            title: "Demonstrate leadership experience",

            description:
                "Include examples of team management, strategic decisions and organizational outcomes."

        });

    }

    if (!projects.hasCertifications) {

        suggestions.push({

            title: "Consider relevant professional certifications",

            description:
                "Explore recognized credentials that are relevant to your industry and specialization."

        });

    }

    if (suggestions.length === 0) {

        suggestions.push({

            title: "Continue professional specialization",

            description:
                "Build deeper expertise, demonstrate measurable results and strengthen your industry experience."

        });

    }

    suggestions.forEach((item, index) => {

        const row = document.createElement("div");

        row.className = "recommendation";

        const icon = document.createElement("div");

        icon.className = "recommendation-icon";

        icon.textContent = String(index + 1).padStart(2, "0");

        const content = document.createElement("div");

        const title = document.createElement("strong");

        title.textContent = item.title;

        const description = document.createElement("p");

        description.textContent = item.description;

        content.append(title, description);

        row.append(icon, content);

        container.appendChild(row);

    });

}


// ==========================================
// 30. SALARY COMPARISON CHART
// ==========================================

function renderChart(salary, role) {

    const canvas = document.getElementById("salaryChart");

    if (salaryChart) {

        salaryChart.destroy();

    }

    salaryChart = new Chart(canvas, {

        type: "bar",

        data: {

            labels: [
                "Role baseline",
                "Your estimated value"
            ],

            datasets: [{

                data: [
                    salary.baseSalary,
                    salary.estimate
                ],

                backgroundColor: [
                    "rgba(139,152,174,.45)",
                    "rgba(113,170,255,.9)"
                ],

                borderRadius: 8,

                barThickness: 34

            }]

        },

        options: {

            indexAxis: "y",

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {
                    display: false
                },

                tooltip: {

                    callbacks: {

                        label: context =>
                            " ₹" + context.parsed.x.toFixed(2) + " LPA"

                    }

                }

            },

            scales: {

                x: {

                    beginAtZero: true,

                    grid: {
                        color: "rgba(255,255,255,.07)"
                    },

                    ticks: {

                        color: "#8d9bb1",

                        callback: value => "₹" + value + "L"

                    }

                },

                y: {

                    grid: {
                        display: false
                    },

                    ticks: {
                        color: "#dce6f5"
                    }

                }

            }

        }

    });

}


// ==========================================
// 31. MAIN ANALYSIS FUNCTION
// ==========================================

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const profile = getProfile();

    const validationError = validateProfile(profile);

    if (validationError) {

        alert(validationError);

        return;

    }

    analyzeBtn.disabled = true;

    analyzeBtn.innerHTML = "<span>Analyzing professional profile...</span>";

    try {

        await new Promise(resolve => setTimeout(resolve, 600));

        // Analyze skills.

        const skills = analyzeSkills(profile);

        // Analyze project evidence.

        const projects = analyzeProjects(profile);

        // Calculate profile score.

        const score = calculateProfileScore(
            profile,
            skills,
            projects
        );

        // Calculate salary.

        const salary = calculateSalary(
            profile,
            skills,
            projects
        );

        // Display results.

        placeholder.hidden = true;

        results.hidden = false;

        renderSalary(profile, salary, score);

        renderScore(score);

        renderSkills(skills);

        renderFactors(profile, skills, projects);

        renderRecommendations(profile, skills, projects);

        renderChart(salary, profile.role);

        document.getElementById("resultsPanel").scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }

    catch (error) {

        console.error(error);

        alert("Analysis failed: " + error.message);

    }

    finally {

        analyzeBtn.disabled = false;

        analyzeBtn.innerHTML =
            '<span>Generate my salary valuation</span><span class="arrow">→</span>';

    }

});


// ==========================================
// 32. RESET APPLICATION
// ==========================================

document.getElementById("resetBtn").addEventListener("click", function() {

    form.reset();

    portfolioText = "";

    portfolioInput.value = "";

    roleSelect.innerHTML =
        '<option value="">Select an industry first</option>';

    roleSelect.disabled = true;

    fileStatus.className = "file-status";

    fileStatus.textContent = "No document uploaded.";

    results.hidden = true;

    placeholder.hidden = false;

    if (salaryChart) {

        salaryChart.destroy();

        salaryChart = null;

    }

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// ==========================================
// 33. INITIALIZATION
// ==========================================

console.log("WORTHLY 2.0 initialized successfully.");
console.log("Career industries:", Object.keys(industries).length);

