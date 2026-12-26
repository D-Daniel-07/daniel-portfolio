import {
  AfterViewInit,
  Component,
  HostListener,
  OnDestroy,
  OnInit,
  computed,
  signal,
} from '@angular/core';

interface NavLink {
  id: string;
  label: string;
}

interface ExperienceItem {
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  location: string;
  blurb: string;
  points: string[];
}

interface ProjectItem {
  name: string;
  period: string;
  location?: string;
  blurb: string;
  points: string[];
  tags: string[];
}

interface SkillGroup {
  label: string;
  items: string[];
}

interface CourseItem {
  title: string;
  blurb: string;
  image?: string;
}

interface CertificationItem {
  title: string;
  issuer: string;
  level: string;
  blurb: string;
  image?: string;
}

interface CertificatePreview {
  title: string;
  issuer: string;
  image: string;
}

interface AchievementItem {
  icon: string;
  title: string;
  blurb: string;
}

interface LanguageItem {
  name: string;
  level: string;
  value: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit, AfterViewInit, OnDestroy {
  protected readonly year = new Date().getFullYear();

  protected readonly menuOpen = signal(false);
  protected readonly scrolled = signal(false);
  protected readonly activeSection = signal('home');
  protected readonly scrollProgress = signal(0);
  protected readonly showBackToTop = signal(false);
  protected readonly isDark = signal(true);
  protected readonly pulling = signal(false);

  protected readonly introActive = signal(true);
  protected readonly introStage = signal<'typing' | 'out'>('typing');
  protected readonly introTypedCommand = signal('');
  protected readonly introLines = signal<string[]>([]);
  private readonly introCommand = 'npm run build daniel-portfolio';
  private readonly introLogLines = [
    'compiling components',
    'optimizing assets',
    'build complete — welcome',
  ];
  private introCharIndex = 0;
  private readonly introTimers: ReturnType<typeof setTimeout>[] = [];

  protected readonly name = 'Daniel D';
  protected readonly role = 'Frontend Developer';
  protected readonly photo = computed(() =>
    this.isDark() ? 'assets/daniel-dark.jpg' : 'assets/daniel-light.jpeg',
  );
  protected readonly resumeUrl = 'assets/daniel-d-resume.pdf';
  protected readonly tagline =
    'I build fast, scalable Angular interfaces for enterprise banking products — clean code, measurable performance wins.';
  protected readonly location = 'Bengaluru, India';
  protected readonly email = 'danieldani5373@gmail.com';
  protected readonly phone = '+91 7449290770';
  protected readonly linkedin = 'https://www.linkedin.com/in/daniel-d07/';

  protected readonly roles = [
    'Frontend Developer',
    'Angular Specialist',
    'Banking UI Engineer',
    'Performance Optimizer',
  ];
  protected readonly typedText = signal('');
  private roleIndex = 0;
  private charIndex = 0;
  private deleting = false;
  private typingTimer?: ReturnType<typeof setTimeout>;

  protected readonly tiltStyle = signal('');

  protected readonly activeCertificate = signal<CertificatePreview | null>(null);

  private observer?: IntersectionObserver;
  private statsObserver?: IntersectionObserver;
  private statsFrame?: number;

  protected readonly summary = `Frontend Developer with 2+ years of experience building scalable enterprise banking applications using Angular and TypeScript. Strong focus on solving real-world business challenges through efficient, high-performance UI solutions. Experienced in REST API integration, performance optimization, and developing reusable components. Committed to continuously learning evolving Angular features and applying best practices to deliver clean, maintainable code.`;

  protected readonly navLinks: NavLink[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ];

  protected readonly stats = [
    { target: 2, suffix: '+', label: 'Years Experience' },
    { target: 40, suffix: '%', label: 'Faster Dev Cycles' },
    { target: 20, suffix: '%', label: 'Better Data Handling' },
    { target: 15, suffix: '%', label: 'Faster Load Times' },
  ];

  protected readonly displayedStats = signal<number[]>(this.stats.map(() => 0));
  private statsAnimated = false;

  protected readonly techOrbit = [
    { label: 'Ng', name: 'Angular', angle: 0, color: '#dd0031' },
    { label: 'TS', name: 'TypeScript', angle: 90, color: '#3178c6' },
    { label: 'React', name: 'React', angle: 180, color: '#b7178c' },
    { label: 'Rx', name: 'RxJS', angle: 270, color: '#9c4de0' },
  ];

  protected readonly experience: ExperienceItem[] = [
    {
      role: 'Angular Developer',
      company: 'UST Global',
      period: '08/2024 — Present',
      location: 'Bengaluru, India',
      blurb: 'Leading company in technology and consulting services',
      points: [
        'Developed and maintained Angular applications used across multiple countries, improving UI responsiveness and consistency',
        'Collaborated with cross-functional teams — UX designers, backend engineers, and business stakeholders — to deliver banking solutions aligned with functional requirements',
        'Integrated REST APIs to streamline data flow, improving data handling efficiency by ~20%',
        'Applied optimized component design and lazy loading techniques, reducing initial load time by ~15%',
        'Coordinated with cross-functional teams using JIRA to deliver features on schedule across multiple modules',
        'Resolved production issues proactively, reducing recurring defects and improving application stability',
        'Enforced coding standards and best practices, contributing to improved code quality and reduced review cycles',
      ],
    },
    {
      role: 'Frontend Development Intern',
      company: 'UST (formerly Moonraft Innovation Labs)',
      period: '07/2023 — 08/2024',
      location: 'Bengaluru, India',
      blurb: 'Digital product design and development company',
      points: [
        'Built responsive and user-friendly web applications using HTML, CSS, JavaScript, and TypeScript',
        'Contributed to multiple tracks, assisting in UI development, bug fixes, and performance improvements',
        'Used Git for version control, enabling efficient collaboration and code tracking',
        'Followed structured coding practices to ensure maintainability and scalability',
      ],
    },
  ];

  protected readonly projects: ProjectItem[] = [
    {
      name: 'Standard Bank Project',
      period: '08/2023',
      location: 'Multinational',
      blurb: 'A project focused on delivering reliable banking solutions',
      points: [
        'Developed and enhanced banking applications deployed across multiple countries',
        'Built lending modules: Cash Advance, UPL, Car Loan, Credit Card Loan, Home Loan, registration, query management, and CIF modification',
        'Designed reusable Angular components, reducing development time by 40% while improving scalability and maintainability',
        'Built Reactive Forms and Change Detection strategies for better performance',
        'Used NgRx and RxJS for efficient state management',
      ],
      tags: ['Angular', 'NgRx', 'RxJS', 'Reactive Forms', 'Banking'],
    },
    {
      name: 'E-Store Application',
      period: '01/2023 — 07/2023',
      blurb: 'A scalable e-store platform with a focus on user experience',
      points: [
        'Designed and developed a responsive e-store web application following modern UI/UX standards',
        'Used Signal Store for efficient state management across the application',
        'Built reusable components, improving development efficiency and maintainability',
      ],
      tags: ['Angular', 'Signals', 'UI/UX', 'E-Commerce'],
    },
  ];

  protected readonly skillGroups: SkillGroup[] = [
    { label: 'Core', items: ['Angular', 'React', 'TypeScript', 'JavaScript', 'RxJS', 'Signals'] },
    { label: 'Styling', items: ['SCSS', 'SASS', 'CSS', 'Tailwind', 'Angular Material'] },
    { label: 'Backend', items: ['Node.js', 'Express', 'MongoDB'] },
    { label: 'Tooling', items: ['Angular CLI', 'Git', 'GitLab', 'JIRA', 'Figma', 'Vercel'] },
    { label: 'Testing & Data', items: ['Jest', 'Cypress', 'Unit Testing', 'REST', 'Dataflow'] },
    { label: 'Other', items: ['Java', 'Python'] },
  ];

  protected readonly education = {
    degree: 'B.Tech — Artificial Intelligence and Data Science',
    school: 'Karpagam Institute of Technology',
    period: '08/2020 — 05/2024',
    location: 'Coimbatore, India',
  };

  protected readonly certifications: CertificationItem[] = [
    {
      title: 'Claude Associate Foundation',
      issuer: 'Anthropic',
      level: 'Foundation',
      blurb:
        'Certified in the fundamentals of working with Claude — core capabilities, prompting, and safe, effective everyday use.',
      image: 'assets/certificates/anthropic-claude-associate.png',
    },
    {
      title: 'Claude Developer Foundation',
      issuer: 'Anthropic',
      level: 'Foundation',
      blurb:
        'Certified in building applications with the Claude API and SDKs, including tool use and integration patterns.',
      image: 'assets/certificates/anthropic-claude-developer.png',
    },
    {
      title: 'Claude Architect Professional',
      issuer: 'Anthropic',
      level: 'Professional',
      blurb:
        'Professional-level certification in architecting and designing scalable, production-grade Claude-powered systems.',
      image: 'assets/certificates/anthropic-claude-architect.png',
    },
  ];

  protected readonly awards: CertificationItem[] = [
    {
      title: 'USTAR — Super Star Award',
      issuer: 'UST Global',
      level: 'Super Star',
      blurb:
        'Recognized company-wide with the USTAR Super Star Award for outstanding contribution and impact.',
      image: 'assets/USTAR.jpeg',
    },
  ];

  protected readonly courses: CourseItem[] = [
    {
      title: 'NPTEL Elite Certification on DBMS',
      blurb: 'Elite certification on Database Management Systems',
      image: 'assets/certificates/nptel-dbms.webp',
    },
    {
      title: 'NPTEL — Introduction to Machine Learning',
      blurb: 'Course on the basic concepts of machine learning',
      image: 'assets/certificates/nptel-ml-tamil.png',
    },
    {
      title: 'Data Science and Machine Learning',
      blurb: 'Strong foundational knowledge of Data Science and Machine Learning methodologies',
      image: 'assets/certificates/sprout-internship.png',
    },
    {
      title: 'Java Basics Certification',
      blurb: 'Demonstrated understanding of core Java fundamentals and problem-solving skills',
    },
    {
      title: 'Angular',
      blurb:
        'Built an Angular 19 project and gained hands-on experience with Signals, lazy loading, and modern Angular concepts',
    },
    {
      title: 'JavaScript',
      blurb:
        'Learned the fundamentals of JavaScript, including variables, functions, DOM manipulation, and event handling',
      image: 'assets/certificates/guvi-javascript.webp',
    },
    {
      title: 'Full Stack with Python Programming',
      blurb: 'Hands-on certification covering full-stack development using Python',
      image: 'assets/certificates/guvi-python-fullstack.webp',
    },
    {
      title: 'JavaScript, Bootstrap & PHP',
      blurb: 'Certification covering beginner-level JavaScript, Bootstrap, and PHP development',
      image: 'assets/certificates/udemy-js-bootstrap-php.png',
    },
  ];

  protected readonly achievements: AchievementItem[] = [
    {
      icon: 'trending_up',
      title: 'Enhanced Banking Applications',
      blurb:
        'Successfully improved performance and responsiveness of banking applications used across multiple regions',
    },
    {
      icon: 'event_available',
      title: 'On-Time Feature Delivery',
      blurb: 'Delivers features consistently across international markets within defined timelines',
    },
    {
      icon: 'shield',
      title: 'Improved Application Stability',
      blurb: 'Reduced production issues through proactive debugging and monitoring',
    },
  ];

  protected readonly languages: LanguageItem[] = [
    { name: 'English', level: 'Proficient', value: 80 },
    { name: 'Tamil', level: 'Native', value: 100 },
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 24);
    this.showBackToTop.set(window.scrollY > 700);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    this.scrollProgress.set(docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0);

    let current = this.navLinks[0].id;
    for (const link of this.navLinks) {
      const el = document.getElementById(link.id);
      if (el && window.scrollY >= el.offsetTop - 140) {
        current = link.id;
      }
    }
    this.activeSection.set(current);
  }

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  scrollTo(id: string): void {
    this.closeMenu();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onPhotoMouseMove(event: MouseEvent): void {
    const target = event.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    const rotateY = x * 18;
    const rotateX = -y * 18;
    this.tiltStyle.set(
      `transform: perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.04, 1.04, 1.04);`,
    );
  }

  onPhotoMouseLeave(): void {
    this.tiltStyle.set('transform: perspective(700px) rotateX(0) rotateY(0) scale3d(1, 1, 1);');
  }

  openCertificate(item: { title: string; image?: string }, issuer: string): void {
    if (!item.image) {
      return;
    }
    this.activeCertificate.set({ title: item.title, issuer, image: item.image });
  }

  closeCertificate(): void {
    this.activeCertificate.set(null);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeCertificate();
  }

  @HostListener('document:keydown')
  onAnyKeyDuringIntro(): void {
    if (this.introActive()) {
      this.finishIntro();
    }
  }

  ngOnInit(): void {
    this.initTheme();
    this.runTypewriter();
    this.initIntro();
  }

  private initIntro(): void {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (sessionStorage.getItem('introPlayed') || reduceMotion) {
      this.introActive.set(false);
      return;
    }

    document.body.style.overflow = 'hidden';
    this.typeIntroCommand();
  }

  private typeIntroCommand(): void {
    if (this.introCharIndex <= this.introCommand.length) {
      this.introTypedCommand.set(this.introCommand.slice(0, this.introCharIndex));
      this.introCharIndex++;
      this.introTimers.push(setTimeout(() => this.typeIntroCommand(), 28));
      return;
    }
    this.introTimers.push(setTimeout(() => this.showIntroLine(0), 300));
  }

  private showIntroLine(index: number): void {
    if (index >= this.introLogLines.length) {
      this.introTimers.push(setTimeout(() => this.finishIntro(), 500));
      return;
    }
    this.introLines.update((lines) => [...lines, this.introLogLines[index]]);
    this.introTimers.push(setTimeout(() => this.showIntroLine(index + 1), 320));
  }

  protected finishIntro(): void {
    if (this.introStage() === 'out') {
      return;
    }
    this.introTimers.forEach((timer) => clearTimeout(timer));
    this.introTimers.length = 0;
    this.introStage.set('out');
    this.introTimers.push(
      setTimeout(() => {
        this.introActive.set(false);
        document.body.style.overflow = '';
        sessionStorage.setItem('introPlayed', '1');
      }, 550),
    );
  }

  private initTheme(): void {
    const saved = localStorage.getItem('theme');
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    const dark = saved ? saved === 'dark' : !prefersLight;
    this.isDark.set(dark);
    this.applyTheme(dark);
  }

  toggleTheme(): void {
    const next = !this.isDark();
    const apply = () => {
      this.isDark.set(next);
      localStorage.setItem('theme', next ? 'dark' : 'light');
      this.applyTheme(next);
    };

    const doc = document as Document & {
      startViewTransition?: (callback: () => void) => { finished: Promise<void> };
    };
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (doc.startViewTransition && !reduceMotion) {
      this.spawnBrushCursor();
      doc.startViewTransition(apply).finished.catch(() => {});
    } else {
      apply();
    }
  }

  private spawnBrushCursor(): void {
    const brush = document.createElement('span');
    brush.className = 'brush-cursor';
    brush.innerHTML = '<svg class="icon brush-cursor__icon"><use href="#icon-brush"></use></svg>';
    document.body.appendChild(brush);
    setTimeout(() => brush.remove(), 1300);
  }

  pullChain(): void {
    if (this.pulling()) {
      return;
    }
    this.pulling.set(true);
    this.toggleTheme();
    setTimeout(() => this.pulling.set(false), 500);
  }

  private applyTheme(dark: boolean): void {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.observer?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 },
    );

    document.querySelectorAll('.reveal').forEach((el) => this.observer?.observe(el));

    this.statsObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !this.statsAnimated) {
            this.statsAnimated = true;
            this.animateStats();
            this.statsObserver?.disconnect();
          }
        }
      },
      { threshold: 0.4 },
    );

    const statsEl = document.querySelector('.hero__stats');
    if (statsEl) {
      this.statsObserver.observe(statsEl);
    }
  }

  private animateStats(): void {
    const duration = 1400;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      this.displayedStats.set(this.stats.map((s) => Math.round(s.target * eased)));

      if (elapsed < 1) {
        this.statsFrame = requestAnimationFrame(tick);
      }
    };

    this.statsFrame = requestAnimationFrame(tick);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.statsObserver?.disconnect();
    if (this.typingTimer) {
      clearTimeout(this.typingTimer);
    }
    if (this.statsFrame) {
      cancelAnimationFrame(this.statsFrame);
    }
    this.introTimers.forEach((timer) => clearTimeout(timer));
    document.body.style.overflow = '';
  }

  private runTypewriter(): void {
    const current = this.roles[this.roleIndex];

    if (!this.deleting) {
      this.charIndex++;
      this.typedText.set(current.slice(0, this.charIndex));

      if (this.charIndex === current.length) {
        this.deleting = true;
        this.typingTimer = setTimeout(() => this.runTypewriter(), 1600);
        return;
      }
    } else {
      this.charIndex--;
      this.typedText.set(current.slice(0, this.charIndex));

      if (this.charIndex === 0) {
        this.deleting = false;
        this.roleIndex = (this.roleIndex + 1) % this.roles.length;
      }
    }

    this.typingTimer = setTimeout(() => this.runTypewriter(), this.deleting ? 45 : 85);
  }
}
