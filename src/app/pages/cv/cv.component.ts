import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-cv',
  templateUrl: './cv.component.html',
  styleUrls: ['./cv.component.scss']
})
export class CvComponent implements OnInit, OnDestroy {
  // Lets global styles (styles.scss) restyle the shared footer on this page only
  ngOnInit(): void { document.body.classList.add('cv-page'); }
  ngOnDestroy(): void { document.body.classList.remove('cv-page'); }

  skills = [
    { area: 'Generative AI', items: 'Claude (Claude Code), GitHub Copilot, prompt and context engineering, AI-assisted SDLC (spec → code → tests → review → docs), human-in-the-loop code review' },
    { area: 'Frontend', items: 'Angular, React, Svelte, TypeScript, RxJS, MobX, Angular Material, Sass, Bootstrap 5' },
    { area: 'Backend', items: '.NET / C#, Node.js, Express, NestJS, REST APIs, GraphQL, microservices, RabbitMQ, Socket.io, Python' },
    { area: 'Data', items: 'RavenDB, PostgreSQL, SQL' },
    { area: 'DevOps', items: 'Azure DevOps, CI/CD, Docker, Git, Linux' },
    { area: 'Practices', items: 'Clean Code, SOLID, TDD, unit and integration testing, software architecture, Agile / Scrum' },
    { area: 'Design', items: 'Figma, Illustrator, Photoshop' },
  ];

  jobs = [
    {
      title: 'Full-Stack Developer', company: 'Zurich Insurance', place: 'Barcelona, Spain', dates: 'Jan 2025 – Present',
      stack: 'International underwriting application · Angular, MobX, .NET / C#, microservices, RavenDB, Azure DevOps',
      bullets: [
        'Build and maintain features end to end across an Angular front end and .NET microservices for an underwriting platform used in several countries.',
        'Use Claude across the full SDLC: turning requirements into technical specs, generating and refactoring code, writing unit and integration tests, and drafting pull-request reviews and documentation.',
        "Recently began building repeatable AI-assisted workflows (project context files, prompt templates, review checklists) to help generated code meet the team's Clean Code standards and pass human review.",
        'Cut delivery time on product backlog items (PBIs) by about 40% and raised test coverage from 50% to 90% with AI-assisted test generation.',
        'Work in Scrum with Azure DevOps pipelines, keeping code quality high through peer reviews and CI checks.',
      ],
    },
    {
      title: 'Full-Stack Developer', company: 'Megablok', place: 'Zaragoza, Spain', dates: 'Mar 2023 – Dec 2024',
      stack: 'Locker-rental platform serving 10,000+ customers · React, jQuery, .NET / C#, SQL, Bootstrap',
      bullets: [
        'Developed customer-facing and back-office features for a locker-rental system used by more than 10,000 customers.',
        'Built and maintained .NET / C# APIs and SQL data access behind the React and jQuery front ends.',
      ],
    },
    {
      title: 'Junior Frontend Developer', company: 'IT Academy', place: 'Barcelona, Spain', dates: 'Oct 2022 – Mar 2023',
      stack: 'Angular, Angular Material, CI/CD, Agile / Scrum, unit and integration testing',
      bullets: ['Built Angular interfaces with Angular Material in a Scrum team, with unit and integration tests in a CI/CD pipeline.'],
    },
    {
      title: 'Junior Full-Stack Developer / QC Associate', company: 'Purple Dye / Scaled Robotics', place: 'Barcelona, Spain', dates: '2021 – 2022',
      stack: 'TypeScript, Node.js, Svelte, GraphQL, CMS',
      bullets: ['Developed Svelte and Node.js features with a GraphQL API and CMS, and carried out quality control, bringing my architecture background to a construction-technology product.'],
    },
    {
      title: 'Architect', company: 'International architecture firms', place: 'New York, NY', dates: '2013 – 2020',
      stack: '',
      bullets: ['Designed and delivered building projects for leading international firms, consistently meeting tight deadlines in multidisciplinary teams.'],
    },
  ];

  education = [
    { title: 'Angular Front-End Engineering', where: 'IT Academy, Cibernarium, Barcelona', dates: '2022' },
    { title: 'Full-Stack Development Bootcamp (JavaScript)', where: 'Barcelona Code School', dates: '2021' },
    { title: 'Master of Architecture (professional degree)', where: 'Washington University in St. Louis', dates: '2009 – 2013' },
    { title: 'BA (Honors), Economics and Multimedia', where: 'University of Delaware', dates: '2004 – 2008' },
  ];
}
