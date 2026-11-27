export const profile = {
  name: 'Shantanu Kumar Muduli',
  initials: 'SKM',
  role: 'Software Development Engineer in Test (SDET)',
  focus: 'Automation Testing • API Testing • Quality Engineering',
  email: 'mudulishantanu3@gmail.com',
  phone: '+91 9778871176',
  linkedin: 'linkedin.com/in/shantanu-kumar-muduli-a3224b22b',
  linkedinUrl: 'https://www.linkedin.com/in/shantanu-kumar-muduli-a3224b22b/',
  summary: 'Software Development Engineer in Test (SDET) with 4+ years of experience in Automation Testing, Manual Testing, and API Testing across ERP, Healthcare, Fleet Management, and Document Management systems. Proven expertise in designing and maintaining Java-based automation frameworks using Selenium WebDriver, TestNG, Maven and REST Assured, SOAP resulting in significant regression cycle reduction and improved test coverage. Strong hands-on experience with REST API validation, SQL-based backend testing, and CI/CD pipeline integration using Jenkins. Adept at working in Agile Scrum environments, collaborating with cross-functional teams, mentoring junior testers, and ensuring quality, scalable software delivery.',
}

export const navItems = ['Dashboard', 'Profile', 'Resume', 'Experience', 'Education', 'Projects', 'Skills', 'Contact'] as const
export type Page = (typeof navItems)[number]

export const education = {
  degree: 'Master In Computer Application (MCA)',
  university: 'Under Biju Pattanaik University Of Technology, Rourkela',
  period: 'Oct 2010 – Dec 2013',
  location: 'Bhubaneswar, Odisha',
  grade: 'CGPA 7.1',
  summary: 'Completed comprehensive three-year postgraduate education focused on core computer applications, software engineering principles, object-oriented programming with Java, relational database management with SQL, and operating systems fundamentals.',
}

export const metrics = [
  { value: '4+', label: 'Years in quality engineering', accent: 'experience' },
  { value: '300+', label: 'Test cases maintained', accent: 'testing' },
  { value: '60%', label: 'Regression efficiency gain', accent: 'impact' },
  { value: '50+', label: 'API endpoints validated', accent: 'api' },
]

export const experiences = [
  {
    company: 'HAILIOT TECHNOLOGIES PVT LTD', previous: 'Formerly Epsum Labs Pvt Ltd', role: 'Software Test Engineer', date: 'Jun 2025 – Present', location: 'Bhubaneswar, Odisha',
    bullets: [
      'Planned and carried out 150+ test cases covering functional, regression, smoke, and UAT testing, achieving 95% defect detection efficiency.',
      'Engineered and sustained a Hybrid Automation Framework using Selenium WebDriver, Java, TestNG, and Maven, reducing regression execution cycle time by 60%.',
      'Systematized 50+ UI test scenarios using Page Object Model (POM), explicit waits, resilient locator strategies, and reusable Java utilities.',
      'Validated and automated 50+ REST API endpoints using Postman and RestAssured, verifying status codes, headers, and JSON responses.',
      'Enabled CI/CD automation by integrating test suites with Jenkins pipelines for scheduled and on-demand regression execution.',
      'Verified backend data integrity through SQL-based validation across multiple ERP modules.',
      'Monitored and resolved 150+ defects in close collaboration with developers, performing effective root cause analysis.',
      'Guided junior testers on automation best practices, test design techniques, and Agile Scrum processes.'
    ],
    tags: ['150+ test cases', '95% defect detection', '60% regression reduction', 'Jenkins CI/CD']
  },
  {
    company: 'DIETARY BUSINESS INTELLIGENCE PVT LTD', previous: 'Formerly Jeeva Organic Pvt. Ltd.', role: 'Software Test Engineer', date: 'Nov 2022 – Oct 2024', location: 'Bhubaneswar, Odisha',
    bullets: [
      'Created and maintained 300+ test cases across ERP and Document Management systems, ensuring comprehensive functional and regression coverage.',
      'Strengthened and optimized a Hybrid Automation Framework, improving regression testing efficiency by 60%.',
      'Implemented UI and API test flows using Selenium WebDriver, Java, Postman, and RestAssured.',
      'Performed backend verification using SQL joins and CRUD operations to ensure data accuracy.',
      'Contributed actively to Sprint Planning, Daily Stand-ups, UAT cycles, and Defect Triage meetings in an Agile Scrum environment.',
      'Controlled and closed 150+ defects using Jira and Bitrix24.',
      'Supported junior team members in Java automation frameworks, testing strategies, and best practices.'
    ],
    tags: ['300+ test cases', '60% efficiency gain', 'SQL validation', 'Jira / Bitrix24']
  },
  {
    company: 'ORISYS INFOTECH PVT LTD', role: 'Software Engineer', date: 'Jun 2021 – Nov 2022', location: 'Bhubaneswar, Odisha',
    bullets: [
      'Performed 200+ test cases across functional, integration, regression, smoke, and UAT testing phases.',
      'Accelerated regression cycles by 40% through automation framework implementation.',
      'Ensured backend data accuracy through SQL-based validation.',
      'Partnered with cross-functional teams to analyze defects, support fixes, and ensure timely release delivery.'
    ],
    tags: ['200+ test cases', '40% faster regression', 'SQL validation', 'UAT']
  },
]

export const projects = [
  { name: 'FILEGENIX', company: 'HAILIOT TECHNOLOGIES PVT LTD', date: 'Feb 2026 – Present', domain: 'Document Management System', description: 'Document Management System covering Documents, Cabinets, Tags, Workflows, Dashboard, Inbox, and Downloads.', approach: 'REST API validation using Postman and RestAssured for backend service verification.', outcome: 'Monitored and resolved 70+ defects, achieving a 98% resolution rate.', tech: ['Postman', 'RestAssured', 'REST API'] },
  { name: 'MAITHAN ERP', company: 'HAILIOT TECHNOLOGIES PVT LTD', date: 'Jun 2025 – Feb 2026', domain: 'ERP', description: 'Validated Plan Creation, Plan Approval, Purchase Order, and Gate Pass modules across core ERP workflows.', approach: 'Functional and regression testing, with reusable Java utilities enhanced for automation stability and maintainability.', outcome: 'Achieved 100% test coverage for business-critical ERP functionalities.', tech: ['Functional Testing', 'Regression Testing', 'Java'] },
  { name: 'ASTERDOCS', company: 'Dietary Business Intelligence (DBI)', date: 'Apr 2023 – Oct 2024', domain: 'Document Management System', description: 'Led functional and regression testing for document upload, approval workflows, and role-based access control (RBAC).', approach: 'Streamlined critical workflows through automation.', outcome: 'Improved system stability and reliability.', tech: ['Functional Testing', 'Regression Testing', 'RBAC'] },
  { name: 'FIND SUPPLIERS', company: 'Dietary Business Intelligence (DBI)', date: 'Nov 2022 – Mar 2023', domain: 'Third-party Integrations', description: 'Reviewed user stories and prepared 100+ test cases to ensure comprehensive functional coverage.', approach: 'Applied REST API testing and validated third-party integrations for data accuracy and consistency.', outcome: '100+ test cases prepared.', tech: ['REST API', 'Test Design', 'Data Validation'] },
  { name: 'MIS OFDC', company: 'Orisys Infotech Private Limited', date: 'Jun 2021 – Nov 2022', domain: 'Healthcare', description: 'Implemented integration and system testing to ensure compliance with healthcare standards.', approach: 'Developed automation scripts for core modules and ensured cross-browser compatibility.', outcome: 'Quality coverage across core modules.', tech: ['Integration Testing', 'System Testing', 'Cross-Browser'] },
]

export const skillGroups = [
  { title: 'Testing & QA', icon: 'shield', skills: ['Manual Testing', 'STLC', 'SDLC', 'Integration Testing', 'Regression', 'Smoke', 'UAT', 'Cross-Browser Testing', 'Defect Life Cycle', 'Root Cause Analysis', 'BVA', 'Equivalence Partitioning', 'Decision Table', 'State Transition'] },
  { title: 'Automation', icon: 'bot', skills: ['Selenium WebDriver', 'Java', 'TestNG', 'Maven', 'POM', 'Page Factory', 'Data-Driven', 'Hybrid Framework', 'Cucumber', 'Gherkin'] },
  { title: 'API & Database', icon: 'database', skills: ['Postman', 'REST Assured', 'JSON', 'XML', 'OAuth2', 'JWT', 'Basic Auth', 'SQL', 'Joins', 'CRUD', 'Stored Procedures', 'Triggers'] },
  { title: 'Delivery & Tools', icon: 'workflow', skills: ['Jenkins', 'Git', 'GitHub', 'Jira', 'Bitrix24', 'Confluence', 'MS Excel', 'VS Code', 'Eclipse'] },
  { title: 'Ways of working', icon: 'users', skills: ['Agile Scrum', 'Sprint Planning', 'Daily Standups', 'Retrospectives', 'Defect Triage', 'Mentoring'] },
  { title: 'AI Productivity', icon: 'sparkles', skills: ['ChatGPT', 'Claude'] },
]
