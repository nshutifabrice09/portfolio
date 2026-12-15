import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './portfolio.html',
  styleUrls: ['./portfolio.css']
})
export class Portfolio {
  contactForm: FormGroup;
  submitted = signal(false);
  success = signal(false);
  error = signal(false);
  sending = signal(false);
  errorMessage = signal('');

  projects = [
    {
      title: "HuzaMed",
      tech: "NestJs, NextJs, PostgreSQL, Kubernetes, Docker, Terraform, MVPS.net VPS Hosting, GitHub Actions, CI/CD Pipeline, Nginx, Netdata, ",
      description: "A digital platform for Rwanda’s health sector. HuzaMed is a verified directory that connects medical professionals, health facilities and commercial partners.",
      year: "2026",
      link: "https://huzamed.com/"
    },
    {
      title: "Ijambo",
      tech: "Python Django, PostgreSQL,Kubernetes, Terraform, Docker, MVPS.net VPS Hosting,GitHub Actions,CI/CD Pipeline, Nginx, Netdata, ",
      description: "An interactive gaming platform that engages players through trivia challenges, leaderboards, and seamless online gameplay powered by modern cloud infrastructure.",
      year: "2026",
      link: "https://ijambo.rw/"
    },
    {
      title: "GCBUILDS",
      tech: "DigitalOcean, VPS, Truehost Domain Registrar, GitHub Action, CI/CD Pipeline, Docker",
      description: "Qudra is your unified platform managing the complete construction-to-occupancy lifecycle. From project management to sales, rentals, and beyond.",
      year: "2025",
      link: "https://gcbuilds.io/"
    },
    {
      title: "Isoko ry' Ubumenyi",
      tech: "Spring Boot, PostgreSQL. Postman, Docker, Vercel, Angular, TypeScript, JavaScript.",
      description: "Isoko ry’Ubumenyi is a modern E-Learning Platform built with Spring Boot, designed to be a digital source of knowledge for students, instructors, and administrators.",
      year: "2025",
      link: "https://isoko-ry-ubumenyi-frontend.vercel.app/"
    },
    {
      title: "Umuhinzi",
      tech: "C#, .NET 10, ASP.NET Core, Entity Framework Core, PostgreSQL, Docker, Postman.",
      description: "Umuhinzi is a farm-to-table produce traceability REST API built with C# and ASP.NET Core. It tracks farms, batches, certificates, audit reports, harvest and transport records, so buyers can verify eco-friendly practices and fair labor use.",
      year: "2025",
      link: "https://github.com/nshutifabrice09/Umuhinzi.git"
    },
    {
      title: "Sustainable Food Tracker",
      tech: "Spring Boot, PostgreSQL. Postman, Docker, Vercel, Angular, TypeScript, JavaScript.",
      description: "A blockchain-enabled system that tracks produce from farm to table, verifying eco-friendly practices and fair labor use.",
      year: "2024",
      link: "https://sustainablefoodtracking.vercel.app/"
    },
    {
      title: "Tera Imbere",
      tech: "Spring Boot, PostgreSQL. Postman, Docker, Vercel, Angular, TypeScript, JavaScript",
      description: "Tera Imbere is a user-friendly, secure, and efficient banking system designed to streamline the management of personal and small business finances.",
      year: "2023",
      link: "https://tera-imbere.vercel.app/dashboard"
    },
    {
      title: "SmartGrid Hub",
      tech: "Spring Boot, PostgreSQL. Postman, Docker, Vercel, Angular, TypeScript, JavaScript",
      description: "A full-stack software platform designed to help communities manage, optimize, and trade renewable energy locally.",
      year: "2022",
      link: "https://github.com/nshutifabrice09/SmartGridHub-backend-spring-boot"
    }
  ];

  skills = [
    { category: "Programming Languages", items: ["Java", "C#", "Python", "JavaScript", "TypeScript", "C++"]},
    { category: "Operating Systems", items: ["Ubuntu", "Red Hat Enterprise Linux", "AlmaLinux"]},
    { category: "Cloud Infrastructure", items: ["AWS", "Microsoft Azure", "DigitalOcean", "Cloudflare"]},
    { category: "Container & Orchestration", items: ["Docker", "Kubernetes", "Terraform"]},
    { category: "CI/C Automation", items: ["GitHub Actions", "Jenkins", "GitLab CI/CD", "Ansible"]},
    { category: "Monitoring & Observability", items: ["Prometheus", "Grafana", "ELK Stack", "Loki", "Netdata"]},
    { category: "Databases", items: ["PostgreSQL", "MongoDB", "Firebase", "MySQL"]},
    { category: "Framework Technologies", items: ["Spring Boot", "ASP.NET Core", "Django", "NestJS", "Angular"]},
  ];

  experience = [
    {
      role: "Lead Developer",
      company: "HuzaMed",
      period: "July 2026 - November 2026",
      description: "Develop and ship NestJS backend and UI features for a health-sector directory platform,"
    },

    {
      role: "DevOps & Full Stack Software Engineer",
      company: "Ijambo",
      period: "February 2026 - July 2026",
      description: "Build and deploy full stack features while managing cloud infrastructure, CI/CD pipelines, and monitoring."
    },
    {
      role: "DevOps Engineer",
      company: "GC Technologies Ltd",
      period: "November 2025 - July 2026",
      description: "Manage cloud infrastructure and streamlined CI/CD workflows."
    },
    {
      role: "AI Engineer & System Design",
      company: "RWAiGHT",
      period: "October 2023 - September 2025",
      description: "Engineered scalable AI systems and optimized system performance."
    },
    {
      role: "Python Junior Developer Intern",
      company: "HYO Group",
      period: "June 2022 - June 2023",
      description: "Contributed to SaaS development using Python and web technologies."
    }
  ];

  currentYear = new Date().getFullYear();
  yearsExperience = this.currentYear - 2022;

  private emailJSConfig = {
    serviceID: 'service_xmx86xn',
    templateID: 'template_niuaaq9',
    autoReplyTemplateID: 'template_br2zbny',
    publicKey: 'nJNRFnnODkQm_mDiH'
  };

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', [Validators.required, Validators.minLength(5)]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });

    emailjs.init(this.emailJSConfig.publicKey);
  }

  get f() {
    return this.contactForm.controls;
  }

  async onSubmit(): Promise<void> {
    this.submitted.set(true);
    this.error.set(false);
    this.success.set(false);
    this.errorMessage.set('');

    if (this.contactForm.invalid) {
      return;
    }

    this.sending.set(true);

    try {
      const templateParams = {
        from_name: this.contactForm.value.name,
        from_email: this.contactForm.value.email,
        subject: this.contactForm.value.subject,
        message: this.contactForm.value.message
      };

      const response = await emailjs.send(
        this.emailJSConfig.serviceID,
        this.emailJSConfig.templateID,
        templateParams
      );

      console.log('✅ Email sent successfully!', response);

      this.success.set(true);
      this.sending.set(false);

      setTimeout(() => {
        this.contactForm.reset();
        this.submitted.set(false);
        this.success.set(false);
      }, 4000);

    } catch (error: any) {
      console.error('❌ Email failed:', error);
      this.error.set(true);
      this.sending.set(false);
      this.errorMessage.set('Failed to send message. Please try again or email me directly.');
    }
  }
}
