import type { AnalysisResult } from '../types/analysis';

export const SAMPLE_JOB_DESCRIPTION = `Senior Full-Stack Software Engineer
TechCorp Global • San Francisco, CA (Hybrid)

About the Role:
We are seeking an experienced Senior Full-Stack Engineer to architect, build, and scale high-throughput cloud web applications. You will collaborate with cross-functional product teams to deliver resilient microservices and responsive user interfaces.

Requirements & Qualifications:
• 4+ years of professional software engineering experience with TypeScript, React, and Node.js.
• Strong experience designing and optimizing relational databases (PostgreSQL/SQL) and RESTful/GraphQL APIs.
• Hands-on proficiency with containerization (Docker, Kubernetes) and AWS cloud infrastructure (ECS, Lambda, S3, RDS).
• Proven track record with CI/CD deployment pipelines (GitHub Actions) and automated testing suites (Jest, Cypress, Playwright).
• Experience leading technical initiatives, mentoring junior engineers, and driving quantifiable performance/latency improvements.
• Strong understanding of system design, caching strategies (Redis), and ATS/security compliance standards.`;

export const SAMPLE_RESUME_TEXT = `Alex Johnson
Senior Software Engineer
alex.johnson@email.com | (555) 234-5678 | San Francisco, CA | linkedin.com/in/alexj-dev | github.com/alexj-code

SUMMARY
Full-Stack Engineer with 5+ years of experience building modern web applications using React, TypeScript, and Node.js. Skilled in database design and API development.

EXPERIENCE
Software Engineer | Apex Cloud Solutions | 2022 – Present
• Worked on the frontend React application and improved load time.
• Responsible for building backend Node.js APIs and SQL databases for client projects.
• Helped team migrate codebase to TypeScript and fixed multiple bug tickets.
• Participated in agile meetings and reviewed pull requests.

Associate Developer | Nexus Digital Lab | 2020 – 2022
• Developed features for customer-facing web portals using JavaScript and CSS.
• Collaborated with design team to implement responsive layouts.
• Managed database queries and maintained documentation.

EDUCATION
B.S. in Computer Science | University of California, Davis | 2016 – 2020

SKILLS
Languages: TypeScript, JavaScript, Python, SQL, HTML5, CSS3
Frameworks & Libraries: React, Node.js, Express, Tailwind CSS, Next.js, Redux
Databases: PostgreSQL, MongoDB, MySQL
Tools: Git, Webpack, Vite, Postman, Linux`;

export function getMockAnalysis(fileName: string, fileSize: number, hasJobDescription: boolean): AnalysisResult {
  return {
    id: `eval_${Date.now().toString(36)}`,
    overallScore: hasJobDescription ? 78 : 82,
    verdict: 'Strong foundation with room to improve',
    summary: hasJobDescription
      ? 'Your resume demonstrates solid full-stack engineering fundamentals with good section clarity. However, ATS parsing flags multi-column elements, your experience bullets lack quantified business metrics, and high-priority infrastructure keywords (Docker, AWS, CI/CD, Kubernetes) from the target job posting are absent.'
      : 'Your resume has good structural flow and standard ATS readability. To maximize callback rates, consider eliminating dual-column skill tables and replacing generic responsibility statements with quantified business outcomes (STAR method).',
    categories: {
      atsFormatting: {
        score: 82,
        status: 'good',
        summary: 'Generally clean hierarchy; minor table and multi-column formatting detected.',
        issues: [
          {
            id: 'ats_1',
            category: 'layout',
            severity: 'warning',
            title: 'Multi-column skill layout detected',
            explanation: 'Some legacy ATS parsers (Taleo, iCIMS) read columns horizontally left-to-right across columns, jumbling category headers with tool names.',
            recommendation: 'Use single-column categorized bullet lists or inline comma-separated skills instead of visual tabular columns.',
          },
          {
            id: 'ats_2',
            category: 'typography',
            severity: 'good',
            title: 'Standard sans-serif font family',
            explanation: 'Detected system-safe font hierarchy with clean size variation (10.5pt body / 14pt headings).',
            recommendation: 'Maintain standard 0.5" to 0.75" margins and clean line height.',
          },
          {
            id: 'ats_3',
            category: 'graphics',
            severity: 'good',
            title: 'No unparseable embedded graphics or text boxes',
            explanation: 'Resume text is fully selectable and does not contain canvas rasterizations or floating shapes.',
            recommendation: 'Continue avoiding icon-only contact labels or infographic skill rating bars.',
          },
        ],
      },
      keywordMatch: {
        score: hasJobDescription ? 68 : null,
        matchRate: hasJobDescription ? 68 : null,
        status: hasJobDescription ? 'warning' : 'unavailable',
        matched: hasJobDescription
          ? ['React', 'TypeScript', 'Node.js', 'SQL', 'PostgreSQL', 'REST APIs', 'Tailwind CSS', 'Git', 'System Design']
          : [],
        missing: hasJobDescription
          ? ['Docker', 'AWS', 'CI/CD', 'Kubernetes', 'GraphQL', 'Jest', 'Cypress', 'Redis']
          : [],
        suggestedSkills: hasJobDescription
          ? ['Microservices Architecture', 'Automated Testing (Jest/Cypress)', 'AWS ECS/Lambda', 'Continuous Integration (GitHub Actions)']
          : [],
      },
      bulletQuality: {
        score: 74,
        status: 'warning',
        summary: 'Bullets describe tasks rather than measurable achievements and impact.',
        bullets: [
          {
            id: 'b_1',
            original: 'Worked on the frontend React application and improved load time.',
            issue: 'Vague action verb ("Worked on") and lacks measurable metrics or technical specifics on what was done.',
            issueTag: 'No Measurable Result',
            rewrite: 'Architected and optimized frontend React code-splitting and asset lazy-loading, reducing Core Web Vitals LCP by 42% and page load time by 1.4s across 120k monthly users.',
            reasoning: 'Replaces passive phrasing with a strong verb ("Architected"), identifies the exact mechanism (code-splitting/lazy-loading), and quantifies the business impact (42% LCP reduction).',
            impact: 'High',
          },
          {
            id: 'b_2',
            original: 'Responsible for building backend Node.js APIs and SQL databases for client projects.',
            issue: 'Uses passive duty-based phrasing ("Responsible for") without demonstrating scale, latency, or throughput.',
            issueTag: 'Weak Action Verb',
            rewrite: 'Engineered 14+ scalable Node.js/Express REST microservices integrated with PostgreSQL, processing 8.5M+ monthly API calls with 99.95% uptime.',
            reasoning: 'Highlights engineering scale, API throughput numbers, and system reliability metrics.',
            impact: 'High',
          },
          {
            id: 'b_3',
            original: 'Helped team migrate codebase to TypeScript and fixed multiple bug tickets.',
            issue: 'Understates leadership and scope ("Helped team", "multiple bug tickets").',
            issueTag: 'Too Vague',
            rewrite: 'Spearheaded legacy JavaScript-to-TypeScript migration across 45,000+ LOC, eliminating runtime type errors by 65% and accelerating PR review cycles by 25%.',
            reasoning: 'Quantifies lines of code (LOC), error reduction rate, and developer productivity improvements.',
            impact: 'Medium',
          },
        ],
      },
      sectionCompleteness: {
        score: 91,
        status: 'good',
        present: ['Contact Information', 'Professional Summary', 'Work Experience', 'Education', 'Technical Skills', 'Projects & Links'],
        missing: ['Certifications'],
        details: [
          { name: 'Contact Information', found: true, notes: 'Email, phone, location, LinkedIn, and GitHub links found.' },
          { name: 'Professional Summary', found: true, notes: 'Concise 2-sentence positioning statement.' },
          { name: 'Work Experience', found: true, notes: 'Chronological timeline detected.' },
          { name: 'Education', found: true, notes: 'Degree, major, university, and graduation year verified.' },
          { name: 'Technical Skills', found: true, notes: 'Languages, frameworks, databases, and tooling listed.' },
          { name: 'Certifications / Cloud Badges', found: false, notes: 'AWS / Cloud certifications recommended for target senior engineer role.' },
        ],
      },
    },
    topFixes: [
      {
        id: 'fix_1',
        rank: 1,
        title: 'Inject Measurable Metrics (STAR Method) into Experience Bullets',
        explanation: '3 out of 4 bullets list passive job responsibilities rather than quantified outcomes. Adding metrics (latency % decrease, revenue impact, LOC migrated) elevates recruiter scoring immediately.',
        impact: 'High',
        category: 'Bullets',
      },
      {
        id: 'fix_2',
        rank: 2,
        title: hasJobDescription
          ? 'Add Missing Cloud & DevOps Keywords (Docker, AWS, CI/CD)'
          : 'Incorporate Cloud Infrastructure & Testing Keywords',
        explanation: hasJobDescription
          ? 'The job description heavily stresses Docker, AWS, and CI/CD pipelines. Currently, your resume has 0 mentions of containerization or automated test suites (Jest/Cypress).'
          : 'High-performing resumes in this tier explicitly highlight cloud deployment (AWS/GCP), containerization (Docker), and automated testing coverage.',
        impact: 'High',
        category: 'Keywords',
      },
      {
        id: 'fix_3',
        rank: 3,
        title: 'Flatten Multi-Column Layouts into Single-Column ATS Lists',
        explanation: 'Certain enterprise ATS parsers drop or scramble two-column text blocks. Reformat skills into inline categorized rows to ensure 100% text extraction integrity.',
        impact: 'Medium',
        category: 'ATS',
      },
    ],
    metadata: {
      fileName: fileName || 'Resume_Alex_Johnson.pdf',
      fileSizeBytes: fileSize || 1024 * 180,
      analyzedAt: new Date().toISOString(),
      hasJobDescription,
      jobTitle: hasJobDescription ? 'Senior Full-Stack Software Engineer' : undefined,
      wordCount: 485,
      estimatedReadTimeMinutes: 1.5,
    },
  };
}
