export const defaultPortfolioData = {
  hero: {
    firstName: 'Tahsin',
    lastName: 'Ahmmed',
    badge: 'SOFTWARE QUALITY ASSURANCE ENGINEER',
    description: 'Detail-oriented SQA Engineer experienced in manual, automation, API, and performance testing across web and mobile applications. Skilled in creating structured test cases and identifying defects within Agile workflows to enhance product reliability.',
    cvUrl: '/assets/Tahsin_Ahmmed_CV.pdf',
    profileImg: '/assets/profile.jpg',
    statusText: 'Available for Work',
    socials: {
      github: 'https://github.com/Tahsin-ahmmed',
      linkedin: 'https://www.linkedin.com/in/taahsin-ahmmed/',
      email: 'mailto:tahsinahmmed222@gmail.com',
      facebook: 'https://www.facebook.com/t.ahmmed222/',
      whatsapp: 'https://wa.me/8801744688444'
    }
  },

  skills: [
    {
      id: 'skill-1',
      title: 'Testing Types',
      iconName: 'Wrench',
      skills: [
        'Manual Testing', 'Automation Testing', 'API Testing',
        'Performance Testing', 'Security Testing', 'Regression Testing',
        'Smoke Testing', 'Sanity Testing', 'Exploratory Testing'
      ]
    },
    {
      id: 'skill-2',
      title: 'Automation & Tools',
      iconName: 'Bot',
      skills: [
        'Playwright', 'Selenium WebDriver', 'Postman',
        'Apache JMeter', 'Jira', 'Newman'
      ]
    },
    {
      id: 'skill-3',
      title: 'Tech Stack',
      iconName: 'Code2',
      skills: [
        'Python', 'Java', 'C/C++', 'MySQL',
        'Git & GitHub', 'CI/CD (Basic)'
      ]
    }
  ],

  projects: [
    {
      id: 'proj-1',
      title: 'Advantage Shopping Test Suite',
      description: 'Performed manual and automated testing for the web application using Playwright with Python. Validated functionality, identified bugs, and ensured cross-browser compatibility.',
      image: '/assets/advantageShopping.png',
      tags: ['Playwright', 'Python', 'Manual Testing', 'Test Automation', 'Web Testing', 'Page Object Model', 'Cross-Browser Testing'],
      links: [
        { label: 'GitHub', url: 'https://github.com/Tahsin-ahmmed/Advantage-Shopping-Autamation-Testing', iconName: 'FaGithub' }
      ]
    },
    {
      id: 'proj-2',
      title: 'Restful-booker API (API Testing)',
      description: 'Performed API testing on the Restful Booker API by automating authentication and booking CRUD workflows. Used dynamic variables with pre/post scripts, added assertions for response validation, and executed test collections with Newman to generate test reports.',
      image: '/assets/restfulBooker.png',
      tags: ['API Testing', 'Postman', 'Newman', 'JavaScript', 'Rest API', 'HTML Reporting', 'Test Automation'],
      links: [
        { label: 'GitHub', url: 'https://github.com/Tahsin-ahmmed/Restful-booker-API-Testing', iconName: 'FaGithub' }
      ]
    },
    {
      id: 'proj-3',
      title: 'Restful-booker API (Performance Testing)',
      description: 'Performed API performance testing on the Restful Booker API using Apache JMeter, creating load test scenarios with assertions and pre/post-processors for dynamic data handling. Executed tests via CLI and generated HTML reports to analyze response time, throughput, and system performance.',
      image: '/assets/restfulBookerJmeter.png',
      tags: ['Performance Testing', 'Load Testing', 'Stress Testing', 'JMeter', 'CLI Execution', 'HTML Reporting'],
      links: [
        { label: 'GitHub', url: 'https://github.com/Tahsin-ahmmed/Restful-booker-Performance-Testing', iconName: 'FaGithub' }
      ]
    },
    {
      id: 'proj-4',
      title: 'Frontend Manual Testing – LuxuryOps Web Application',
      description: 'Conducted end-to-end manual testing by validating UI/UX, and usability. Identified and documented bugs in a structured report, focusing on UI/UX, and user experience inconsistencies, while strengthening skills in manual testing, test case design, and defect reporting.',
      image: '/assets/luxuryOps.png',
      tags: ['Manual Testing', 'UI/UX Validation', 'Usability Testing', 'Bug Reporting', 'Test Case Design', 'Defect Documentation'],
      links: [
        { label: 'Bug Report', url: 'https://docs.google.com/spreadsheets/d/1dyLUo0DS9bVdmJ62zU1Qid8meOJzWOLNazZ2BkWDGSI/edit?gid=0#gid=0', iconName: 'LayoutGrid' }
      ]
    },
    {
      id: 'proj-5',
      title: 'Space Express Web Application (Manual Testing)',
      description: 'Performed end-to-end manual testing of the Space Express Web platform by validating core functional workflows and identifying defects. Analyzed business requirement documents and created a structured functional feature list to support requirement tracking, test planning, and quality assurance processes.',
      image: '/assets/spacex.png',
      tags: ['Manual Testing', 'Functional Testing', 'Requirement Analysis', 'Test Planning', 'Defect Identification', 'Test Documentation', 'Quality Assurance', 'Business Requirement Analysis'],
      links: [
        { label: 'Feature List', url: 'https://docs.google.com/spreadsheets/d/1wsWeIyDIkOx9sQ7PiI66m1VnBsYGa44di4nzL_WM6kI/edit?gid=0#gid=0', iconName: 'FileText' },
        { label: 'Bug Report', url: 'https://docs.google.com/spreadsheets/d/1fZrJIhmDxsR4yothkNRI9Zbp3Z4v3yd1waQ7w07ACM0/edit?gid=0#gid=0', iconName: 'LayoutGrid' }
      ]
    },
    {
      id: 'proj-6',
      title: 'Quran Mobile App (Manual Testing)',
      description: 'Performed end-to-end functional testing of a mobile/web application by validating core features, identifying defects, and reporting bugs with clear reproduction steps. Ensured application quality through requirement-based test execution and defect tracking.',
      image: '/assets/quran.png',
      tags: ['Manual Testing', 'Functional Testing', 'Mobile Testing', 'Defect Reporting', 'Test Execution', 'Requirement Validation', 'Bug Tracking'],
      links: [
        { label: 'Bug Report', url: 'https://docs.google.com/spreadsheets/d/1CmqtBxq9iosd98xxxrkGMdd2nHyhhDl_OektOp4VIL0/edit?gid=0#gid=0', iconName: 'LayoutGrid' }
      ]
    }
  ],

  experience: [
    {
      id: 'exp-1',
      role: 'Jr. SQA Engineer',
      company: 'Join Venture AI',
      date: 'July 2025 - Present',
      description: 'Executed manual and automated test suites for multiple web and mobile applications using Playwright and Selenium. Performed API testing using Postman and conducted performance testing with JMeter to validate system stability. Collaborated closely with developers during Agile sprints.',
      tags: ['Manual Testing', 'Automation Testing', 'API Testing', 'Performance Testing', 'Postman', 'JMeter', 'Agile', 'Test Execution', 'Requirement Validation', 'Bug Tracking', 'Collaboration', 'SDLC/STLC', 'Team Work']
    },
    {
      id: 'exp-2',
      role: 'SQA Intern',
      company: 'QA Harbor Limited',
      date: 'Mar 2025 - Jun 2025',
      description: 'Contributed to QA processes by testing web and mobile applications using SDLC and STLC methodologies. Supported automation setup with Selenium to expand test coverage. Participated in security testing activities to ensure application safety.',
      tags: ['Manual Testing', 'Automation Testing', 'Mobile Testing', 'Security Testing', 'Playwright', 'Selenium WebDriver', 'Test Execution', 'SDLC/STLC']
    }
  ],

  education: [
    {
      id: 'edu-1',
      degree: 'B.Sc. in Computer Science and Engineering',
      institute: 'Green University of Bangladesh',
      date: '2021 - 2025',
      iconName: 'GraduationCap',
      highlights: [
        { text: 'CGPA: 3.84 / 4.00', iconName: 'Star', isGreen: true },
        { text: 'Consistent High Performance', iconName: 'Trophy', isGreen: false }
      ]
    },
    {
      id: 'edu-2',
      degree: 'Higher Secondary Certificate (HSC)',
      institute: 'Moulovi Abdul Hye Memorial School & College',
      date: '2019',
      iconName: 'Users',
      highlights: [
        { text: 'GPA: 4.87 / 5.00', iconName: 'Star', isGreen: true }
      ]
    }
  ],

  certs: [
    {
      id: 'cert-1',
      title: "VC's Certificate",
      description: "Awarded for earning a GPA of 3.90~4.00 in Spring '23 & Spring '25 trimesters.",
      iconName: 'Medal'
    },
    {
      id: 'cert-2',
      title: "Dean's Certificate",
      description: "Awarded for earning a GPA of 3.80~3.89 across five different academic trimesters.",
      iconName: 'Award'
    },
    {
      id: 'cert-3',
      title: "Best Volunteer Award",
      description: "Recognized as the Best Computer Society Student Volunteer in Bangladesh (2024).",
      iconName: 'Star'
    }
  ],

  publications: [
    {
      id: 'pub-1',
      badge: 'IEEE SMC 2025',
      title: 'Green Energy and Latency Aware Computation Intensive Machine Learning Task Offloading in Carbon-Neutral Edge Computing',
      authors: 'Tahsin Ahmmed, WH Zaman, MSI Rimon, P Roy, MA Razzaque, G Fortino, et al.',
      venue: '2025 IEEE International Conference on Systems, Man, and Cybernetics (SMC)',
      link: 'https://ieeexplore.ieee.org/document/11342601'
    },
    {
      id: 'pub-2',
      badge: 'Future Generation Computer Systems (Submitted - Under Review)',
      title: 'A Multi-Head Attention Enhanced MAPPO Algorithm for Machine Learning-Task Offloading in Carbon-Neutral Collaborative Edge Computing',
      authors: 'Tahsin Ahmmed, MSI Rimon, WH Zaman, P Roy, MA Razzaque, A Alelaiwi, et al.',
      venue: 'Available at SSRN',
      link: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5419157'
    }
  ],

  extracurricular: {
    leadershipRoles: [
      {
        id: 'lead-1',
        title: 'IEEE Student Leadership',
        date: 'Mar 2024 - May 2025',
        subtitle: 'Chair, IEEE CS SBC & Vice Chair (Technical), IEEE SBC GUB',
        points: [
          'Organized and led 26+ technical workshops on AI, ML, and IoT.',
          'Led the chapter to win the Best Computer Society Student Branch Chapter award in Bangladesh.',
          'Assisted in coordinating and executing 20 additional events.'
        ]
      },
      {
        id: 'lead-2',
        title: 'Student Mentorship',
        date: 'Jan 2023 - Jun 2025',
        subtitle: 'Mentor & Advisor, Dept of CSE, GUB',
        points: [
          'Mentored 300+ students, fostering a collaborative learning environment.',
          'Guided new mentors and supported departmental mentorship activities.'
        ]
      }
    ],
    volunteeringExperience: [
      'Lead Volunteer in CSE Carnival 2024.',
      'Volunteer at the 6th International Conference on Sustainable Technologies for Industry 5.0 (STI 2024).',
      'Volunteer in IEEE inauguration ceremony.',
      'Volunteer at the CSE Department annual picnic.'
    ]
  },

  contact: {
    description: "I'm currently open to QA opportunities and exciting collaborations. If you're looking for a dedicated SQA Engineer to ensure product quality, streamline testing processes, and deliver reliable software, feel free to get in touch.",
    contactInfo: [
      {
        id: 'cont-1',
        iconName: 'Mail',
        label: 'EMAIL',
        value: 'tahsinahmmed222@gmail.com',
        href: 'mailto:tahsinahmmed222@gmail.com'
      },
      {
        id: 'cont-2',
        iconName: 'Phone',
        label: 'PHONE',
        value: '+88 01744688444',
        href: 'tel:+8801744688444'
      },
      {
        id: 'cont-3',
        iconName: 'MapPin',
        label: 'LOCATION',
        value: 'Uttara, Dhaka 1230',
        href: null
      },
      {
        id: 'cont-4',
        iconName: 'FaLinkedin',
        label: 'LINKEDIN',
        value: 'Tahsin Ahmmed',
        href: 'https://www.linkedin.com/in/taahsin-ahmmed/'
      },
      {
        id: 'cont-5',
        iconName: 'FaGithub',
        label: 'GITHUB',
        value: 'Tahsin-ahmmed',
        href: 'https://github.com/Tahsin-ahmmed'
      }
    ]
  }
};
