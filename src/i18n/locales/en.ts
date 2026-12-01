import type { Messages } from './zh-TW'

export const en: Messages = {
  meta: {
    title: 'IM Solutions Co.',
  },
  brand: {
    name: 'IM Solutions Co.',
  },
  nav: {
    home: 'Home',
    services: 'Services',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    menu: 'Menu',
    skipToContent: 'Skip to main content',
  },
  language: {
    label: 'Language',
  },
  home: {
    hero: {
      title: 'Practical technology expertise for your business',
      subtitle:
        'IM Solutions Co. provides project development, staff augmentation, and architecture, cloud, software and system application consulting — helping you plan, build and run the right IT solutions.',
      primaryCta: 'Contact us',
      secondaryCta: 'Our services',
    },
    services: {
      title: 'Our Services',
      subtitle: 'Support from planning to delivery, tailored to your needs.',
      learnMore: 'Learn more',
    },
    about: {
      title: 'About Us',
      facts: 'Founded in 2026 · Taoyuan, Taiwan',
      body:
        'IM Solutions Co. focuses on IT services for businesses, offering project development, staff augmentation, and architecture, cloud, software and system application consulting. Our core expertise is Java application development, AWS cloud services and Kubernetes (k8s) container platforms — from requirements and system architecture to implementation and operations, we propose practical solutions that fit each client’s real situation. Whether you need a complete project delivered or skilled people to fill a gap when headcount is limited, we aim to be your long-term technology partner.',
      techStack: ['Java', 'AWS', 'Kubernetes'],
    },
  },
  servicesPage: {
    title: 'Our Services',
    intro: 'We offer the following six services, available on their own or combined to fit your needs.',
  },
  // PLACEHOLDER contact details — replace with real values (todo Q2).
  contactPage: {
    title: 'Contact Us',
    intro: 'Reach us through any of the channels below and we will get back to you as soon as possible.',
    email: { label: 'Email', value: 'sales@IMSolutions-Co.com' },
    address: { label: 'Address', value: '5 F., No. 47, Sec. 1, Qingfeng Rd., Zhongli Dist., Taoyuan City 320016, Taiwan (R.O.C.)' },
  },
  services: {
    projects: {
      name: 'Project Contracting',
      summary: 'We take on system and application development projects, from requirements to launch and maintenance.',
      points: ['Requirements gathering and analysis', 'System design and development', 'Testing, deployment and ongoing maintenance'],
    },
    staffing: {
      name: 'Staff Augmentation',
      summary:
        'Need people but have no headcount? We employ qualified professionals and assign them to work at your company.',
      points: [
        'Qualified professionals matched to your project needs',
        'Staff employed by us — we handle payroll, tax and benefits',
        'No impact on your company headcount',
      ],
    },
    architecture: {
      name: 'Architecture Consulting',
      summary: 'We help you design scalable, maintainable system architectures.',
      points: ['Assessment of existing architecture', 'Target architecture planning', 'Technology selection advice'],
    },
    cloud: {
      name: 'Cloud Consulting',
      summary: 'We help you plan and adopt cloud services with cost and security in mind.',
      points: ['Cloud adoption and migration planning', 'Cost and resource optimization', 'Security and access management advice'],
    },
    software: {
      name: 'Software Application Consulting',
      summary: 'We advise on software application development processes and quality.',
      points: ['Development process and tooling advice', 'Code quality and maintainability', 'Application performance improvement'],
    },
    system: {
      name: 'System Application Consulting',
      summary: 'We help you implement, integrate and operate business system applications.',
      points: ['Implementation planning', 'System integration', 'Operations and troubleshooting'],
    },
  },
  footer: {
    rights: 'All rights reserved.',
  },
}
