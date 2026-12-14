import { Component } from '@angular/core';

interface SkillIcon {
  title: string;
  /** file name in assets/icons without extension; hover variant is `<file>_hover.svg` */
  file: string;
  hover?: boolean;
}

interface SkillCard {
  icon: string; // icon-font class
  title: string;
  description: string;
  icons: SkillIcon[];
}

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent {
  readonly iconPath = './assets/icons/';

  skills: SkillCard[] = [
    {
      icon: 'icon-magic',
      title: 'Generative AI & AI-Assisted SDLC',
      description: 'I use Claude and GitHub Copilot across the whole lifecycle, from specs and code to tests, reviews and docs, with a human always in the loop.',
      icons: [
        { title: 'Claude / Claude Code', file: 'claude-icon' },
        { title: 'GitHub Copilot', file: 'copilot-icon' },
        { title: 'Prompt & Context Engineering', file: 'prompt-icon' },
      ],
    },
    {
      icon: 'icon-line-laptop',
      title: 'Frontend Engineering',
      description: 'I delight in the technical challenge of turning a beautiful UI design into working and functional code.',
      icons: [
        { title: 'Angular', file: 'angular-icon-1' },
        { title: 'React', file: 'react' },
        { title: 'MobX', file: 'mobx-icon' },
        { title: 'Bootstrap 5', file: 'bootstrap-icon' },
        { title: 'Angular Material', file: 'material-icon' },
        { title: 'Sass', file: 'sass-icon' },
      ],
    },
    {
      icon: 'icon-server',
      title: 'Backend Engineering',
      description: 'The front-end is only half the equation. I enjoy building REST APIs and microservices, structured around solid design patterns.',
      icons: [
        { title: 'ASP.NET', file: 'aspnet-icon' },
        { title: 'C#', file: 'csharp-icon' },
        { title: 'Node.js', file: 'nodejs-icon' },
        { title: 'Express', file: 'express-icon2' },
        { title: 'RabbitMQ', file: 'rabbitmq-icon' },
        { title: 'Socket.io', file: 'socket.io-icon' },
      ],
    },
    {
      icon: 'icon-database',
      title: 'Databases',
      description: 'Good data storage relies on a robust database, and I can interface with relational and document databases.',
      icons: [
        { title: 'SQL', file: 'sql-icon' },
        { title: 'PostgreSQL', file: 'postgresql-icon' },
        { title: 'RavenDB', file: 'ravendb-icon' },
        { title: 'MongoDB', file: 'mongodb-icon' },
      ],
    },
    {
      icon: 'icon-cogs',
      title: 'DevOps & CI/CD',
      description: 'I ship through automated pipelines: Azure DevOps builds, containerised services and Git workflows that keep delivery fast and repeatable.',
      icons: [
        { title: 'Azure DevOps', file: 'azuredevops-icon' },
        { title: 'Docker', file: 'docker-icon' },
        { title: 'Git', file: 'git-icon' },
        { title: 'Linux', file: 'linux-icon' },
        { title: 'Bash', file: 'bash-icon' },
      ],
    },
    {
      icon: 'icon-playlist_add_check',
      title: 'Testing & Quality Assurance',
      description: "I'm focused on creating robust testing environments and ensuring code passes tests during CI/CD, including AI-assisted test generation.",
      icons: [
        { title: 'Jest', file: 'jest-icon' },
        { title: 'Karma', file: 'karma-icon' },
        { title: 'Chai', file: 'chai-icon' },
        { title: 'TDD', file: 'tdd-icon' },
      ],
    },
    {
      icon: 'icon-sitemap',
      title: 'Architecture & Practices',
      description: 'Clean Code, SOLID and microservice design, delivered in Agile / Scrum teams with peer review and human-in-the-loop AI code review.',
      icons: [
        { title: 'Clean Code', file: 'cleancode-icon' },
        { title: 'SOLID', file: 'solid-icon' },
        { title: 'Agile / Scrum', file: 'scrum-icon' },
      ],
    },
    {
      icon: 'icon-code',
      title: 'Web Design & Algorithms',
      description: 'I enjoy making responsive websites written with clean code principles in mind and following ECMA6 conventions.',
      icons: [
        { title: 'HTML5', file: 'html-icon' },
        { title: 'CSS3', file: 'css-icon' },
        { title: 'JavaScript', file: 'javascript-icon' },
        { title: 'TypeScript', file: 'typescript-icon' },
        { title: 'Python', file: 'python-icon' },
      ],
    },
    {
      icon: 'icon-line-tools',
      title: 'Visual Design',
      description: 'Borrowing from my experience in Architecture, I have an eye for detail and advanced proficiencies in graphics editing software.',
      icons: [
        { title: 'Figma', file: 'figma-icon' },
        { title: 'Illustrator', file: 'illustrator-icon' },
        { title: 'Photoshop', file: 'photoshop-icon' },
      ],
    },
  ];

  src(icon: SkillIcon): string {
    return `${this.iconPath}${icon.file}${icon.hover ? '_hover' : ''}.svg`;
  }
}
