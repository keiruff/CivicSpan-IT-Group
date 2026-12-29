import { pageMetadata, siteUrl } from '@/lib/seo'
import type { Metadata } from 'next'
import Hero from '@/components/Hero'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = pageMetadata("IT Support in Fredericksburg, VA | Microsoft 365 & ProjectWise", "Get help with Microsoft 365, Entra ID, Bentley ProjectWise batch printing and large-format plotter issues. Request a quote in Fredericksburg, VA.", "/services")

const operationsPillars = [
  {
    title: 'Engineering Technology',
    items: ['ProjectWise administration', 'Managed workspaces', 'Batch printing and plotter support', 'Bentley software', 'CADD and GIS support'],
  },
  {
    title: 'Cloud & Infrastructure',
    items: ['Windows 11 readiness', 'Azure and AWS planning', 'Microsoft 365 migration', 'Hardware refreshes'],
  },
  {
    title: 'Microsoft 365 Administration',
    items: ['SharePoint development and Teams', 'OneDrive', 'Intune', 'Entra ID and MFA'],
  },
  {
    title: 'Hardware Procurement',
    items: ['Dell workstations and laptops', 'Cisco network equipment', 'Epson printers and scanners', 'Ergotron workspace products'],
  },
  {
    title: 'Managed IT Support',
    items: ['Device setup and maintenance', 'Account administration', 'Patch planning', 'Security configuration reviews'],
  },
  {
    title: 'Automation & Documentation',
    items: ['PowerShell scripts and Excel VBA', 'Power Apps and Power Automate', 'SOPs and runbooks', 'Recovery and asset documentation'],
  },
  {
    title: 'Digital Accessibility',
    items: ['Section 508 project support', 'Document accessibility reviews', 'Website and SharePoint content checks', 'Accessible publishing guidance'],
  },
]

const services = [
  {
    id: 1,
    anchorId: 'consulting',
    imageUrl: '/images/services/engineering-support.png',
    icon: '⚙️',
    title: 'Engineering Technology Support',
    overview: 'Resolve ProjectWise access problems, managed workspace configuration errors, cache issues and missing CAD references that interrupt engineering production.',
    details: [
      'Bentley ProjectWise user support',
      'Batch printing and large-format plotter troubleshooting',
      'Workspace and configuration troubleshooting',
      'MicroStation and OpenRoads Designer configuration support',
      'CADD support coordination',
      'User onboarding and access support',
      'Technical issue documentation and reporting',
    ],
  },
  {
    id: 2,
    anchorId: 'it-support',
    imageUrl: '/images/services/it-support.png',
    icon: '🖥️',
    title: 'Engineering Workstation & Software Deployment',
    overview: 'Plan consistent installations and configuration for Bentley applications and CADD workstations, including prerequisites, licensing, workspace paths and administrator handoff.',
    details: [
      'Review workstation requirements and software dependencies',
      'Bentley installation and configuration support',
      'Workspace path and standards validation',
      'License and prerequisite review',
      'Deployment testing and rollback planning',
      'Installation guide and administrator handoff',
    ],
  },
  {
    id: 3,
    anchorId: 'cloud-support',
    imageUrl: '/images/services/cloud-support.png',
    icon: '☁️',
    title: 'Microsoft 365 & Cloud Support',
    overview: 'Set up or maintain Microsoft 365, SharePoint, Teams, OneDrive, user accounts and device policies. Plan migrations and document administrative changes.',
    details: [
      'Microsoft 365 administration and migration planning',
      'SharePoint organization, JSON list formatting and cleanup',
      'Teams and OneDrive support',
      'Cloud storage structure planning',
      'User permissions and access review',
      'Azure and AWS environment reviews and migration planning',
    ],
  },
  {
    id: 4,
    anchorId: 'managed-infrastructure-services',
    imageUrl: '/images/services/it-support.png',
    icon: '🛠️',
    title: 'Managed Infrastructure Services',
    overview: 'Maintain business computers and cloud services through an agreed monthly support scope, with device records, account administration, patch planning and hardware refresh recommendations.',
    details: [
      'Device lifecycle management',
      'Endpoint deployment',
      'Infrastructure assessments',
      'Microsoft 365 management',
      'Cloud management',
      'Hardware procurement',
      'Security hardening',
      'Asset lifecycle planning',
    ],
  },
  {
    id: 5,
    anchorId: 'ai-readiness-foundations',
    imageUrl: '/images/services/cloud-support.png',
    icon: '▣',
    title: 'AI Readiness Foundations',
    overview: 'Before deploying AI tools, review account permissions, SharePoint sharing, device readiness and sensitive-data access. Receive documented findings and prioritized recommendations.',
    details: [
      'Microsoft 365 and Entra ID configuration review',
      'MFA, Conditional Access and privilege review',
      'SharePoint and Teams sharing assessment',
      'Device readiness and access inventories',
      'Sensitive-data access findings',
      'Prioritized recommendations and administrator guides',
    ],
  },
  {
    id: 6,
    anchorId: 'workflow-automation',
    imageUrl: '/images/services/workflow-automation.png',
    icon: '🔁',
    title: 'Workflow Automation & Process Improvement',
    overview: 'Automate repetitive administration and reporting tasks with scoped PowerShell scripts, Excel VBA macros, Power Apps and Power Automate workflows. We review input and output requirements before proposing a scope.',
    details: [
      'PowerShell scripting support',
      'Excel VBA macros, reporting tools and workbook troubleshooting',
      'Power Apps forms and Power Automate workflows',
      'Process mapping and cleanup',
      'Manual task reduction',
      'Reporting workflow improvement',
      'Data organization and file structure cleanup',
      'Operational handoff documentation',
    ],
  },
  {
    id: 7,
    anchorId: 'training',
    imageUrl: '/images/services/training.png',
    icon: '📚',
    title: 'Environment-Specific Documentation',
    overview: 'SOPs, guides, and handoffs built from the client’s real folder structures, naming conventions, roles, and workflows.',
    details: [
      'Environment-specific standard operating procedures',
      'ProjectWise and CADD workflow job aids',
      'Technical walkthroughs based on real systems',
      'Onboarding guides tied to actual user roles',
      'Runbooks and troubleshooting notes for administrators',
      'Knowledge base development around the current environment',
    ],
  },
  {
    id: 8,
    anchorId: 'digital-solutions',
    imageUrl: '/images/services/digital-solutions.png',
    icon: '🌐',
    title: 'Digital & Web Services',
    overview: 'Update business websites, contact forms, business email and online intake processes for small organizations.',
    details: [
      'Website updates and maintenance',
      'Basic web content organization',
      'Form and intake workflow setup',
      'Website content and contact information updates',
      'Business email and contact flow support',
      'Small business technology setup assistance',
    ],
  },
  {
    id: 9,
    anchorId: 'digital-accessibility',
    imageUrl: '/images/services/digital-solutions.png',
    icon: '📄',
    title: 'Digital Accessibility & Section 508 Support',
    overview: 'Make digital documents and website content easier for people with disabilities to use. CivicSpan’s founder participated in a VDOT Section 508 compliance initiative, including document remediation workflows, website content migration in Terminalfour (T4) and Crownpeak, and group accessibility training leading to the VDOT Web Accessibility for Content Creators Certificate.',
    details: [
      'Scoped accessibility reviews and remediation support for Word, Excel, PowerPoint and PDF content',
      'Website and SharePoint content checks, including headings, alternative text, links and navigation',
      'Accessible templates and publishing guidance',
      'Content inventories, remediation priorities and documented findings',
      'Staff training and accessible-content handoff',
      'Custom quote based on sample content and requirements; no guarantee or formal certification of compliance',
    ],
  },
]

const engagementOptions = [
  {
    title: 'Hourly Consulting',
    bestFor: 'Ideal for troubleshooting, technical guidance, and short-term support.',
    examples: [
      'ProjectWise issues',
      'Microsoft 365 administration',
      'Technical documentation',
      'PowerShell automation',
    ],
    pricing: 'Hourly rates based on the expertise required. Contact us for a customized estimate.',
  },
  {
    title: 'Project-Based Services',
    bestFor: 'Fixed-scope engagements with defined deliverables, timelines, and milestones.',
    examples: [
      'Cloud migrations',
      'ProjectWise implementations',
      'Website development',
      'Technology assessments',
    ],
    pricing: 'Fixed-price proposals based on project scope.',
  },
  {
    title: 'Managed Support',
    bestFor: 'Ongoing technology support through a monthly service agreement.',
    examples: [
      'Microsoft 365 administration',
      'Managed infrastructure services',
      'AI readiness foundations',
      'Engineering technology support',
      'Routine maintenance',
      'Priority technical assistance',
    ],
    pricing: "Monthly plans tailored to your organization's needs.",
  },
]

const businessName = 'CivicSpan IT Group'

const servicesJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: businessName,
      url: siteUrl,
      logo: `${siteUrl}/civicspan-logo-mark.svg`,
      description:
        'Infrastructure-focused IT support, Microsoft 365 consulting, ProjectWise support, and Dell business hardware deployment.',
    },
    {
      '@type': 'LocalBusiness',
      '@id': `${siteUrl}/#localbusiness`,
      name: businessName,
      url: siteUrl,
      image: `${siteUrl}/civicspan-logo-mark.svg`,
      telephone: '+1-540-760-2020',
      email: 'info@civicspanitgroup.com',
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+1-540-760-2020',
          email: 'info@civicspanitgroup.com',
          contactType: 'sales and support',
          areaServed: ['Fredericksburg VA', 'Richmond VA', 'Northern Virginia', 'Maryland', 'Pennsylvania'],
          availableLanguage: 'English',
        },
      ],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Fredericksburg',
        addressRegion: 'VA',
        addressCountry: 'US',
      },
      areaServed: [
        'Fredericksburg VA',
        'Richmond VA',
        'Northern Virginia',
        'Maryland',
        'Pennsylvania',
        'Mid-Atlantic',
      ],
      knowsAbout: [
        'Microsoft 365',
        'SharePoint',
        'Microsoft Teams',
        'Intune',
        'Entra ID',
        'Dell business laptops',
        'Managed infrastructure services',
        'Device lifecycle management',
        'Endpoint deployment',
        'Hardware procurement',
        'Infrastructure and technology operations',
        'Infrastructure modernization',
        'Windows 11 upgrades',
        'Azure migration',
        'Patch management',
        'Cloud security',
        'Compliance documentation',
        'Section 508 accessibility support',
        'Document accessibility remediation',
        'Excel VBA automation',
        'SharePoint JSON formatting',
        'CMDB planning',
        'Disaster recovery documentation',
        'AI readiness foundations',
        'Operational resilience',
        'Bentley ProjectWise',
        'ProjectWise batch printing',
        'Large-format plotter troubleshooting',
      ],
    },
    ...services.map((service) => ({
      '@type': 'Service',
      '@id': `${siteUrl}/services#${service.anchorId}`,
      name: service.title,
      description: service.overview,
      serviceType: service.title,
      provider: { '@id': `${siteUrl}/#organization` },
      areaServed: ['Fredericksburg VA', 'Richmond VA', 'Northern Virginia', 'Mid-Atlantic'],
      url: `${siteUrl}/services#${service.anchorId}`,
    })),
  ],
}

const advancedCapabilities = [
  {
    title: 'Engineering File Access & Security',
    subtitle: 'ProjectWise, identity and file sharing',
    description:
      'Review ProjectWise and Microsoft 365 access, guest accounts, sharing rules and administrative roles. Document excessive permissions and recommend options for protecting CAD and project files.',
    icon: 'shield',
  },
  {
    title: 'Network Readiness & Equipment Planning',
    subtitle: 'Connectivity for engineering applications',
    description:
      "Assess connectivity requirements, identify possible sources of slow ProjectWise access, and coordinate network equipment specifications. Advanced network design or implementation is scoped separately with qualified resources.",
    icon: 'network',
  },
  {
    title: 'Cloud & Workstation Modernization',
    subtitle: 'Azure, AWS and Windows 11 planning',
    description:
      'Inventory aging systems, review application dependencies and licensing, plan migration and workstation replacements, and document test and rollback requirements.',
    icon: 'refresh',
  },
  {
    title: 'IT Records & Recovery Planning',
    subtitle: 'Asset inventory, backup procedures and documentation',
    description:
      'Document assets, configuration owners, access procedures and backup and recovery requirements. Identify gaps to address with your IT team; regulatory requirements and specialized backup implementations are reviewed separately.',
    icon: 'file-check',
  },
]

function AdvancedCapabilityIcon({ icon }: { icon: string }) {
  const iconClasses = 'h-6 w-6 text-primary'

  if (icon === 'network') {
    return (
      <svg className={iconClasses} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="6" height="6" x="3" y="3" rx="1" />
        <rect width="6" height="6" x="15" y="3" rx="1" />
        <rect width="6" height="6" x="9" y="15" rx="1" />
        <path d="M6 9v2a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9" />
        <path d="M12 13v2" />
      </svg>
    )
  }

  if (icon === 'refresh') {
    return (
      <svg className={iconClasses} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
        <path d="M3 21v-5h5" />
        <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
        <path d="M16 8h5V3" />
      </svg>
    )
  }

  if (icon === 'file-check') {
    return (
      <svg className={iconClasses} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="m9 15 2 2 4-4" />
      </svg>
    )
  }

  return (
    <svg className={iconClasses} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.68 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

function AdvancedCapabilities() {
  return (
    <section className="py-20 sm:py-28 border-b border-white/5 bg-slate-950/35" id="advanced-capabilities">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-primary font-bold text-xs sm:text-sm tracking-wider uppercase mb-3">
            Advanced Capabilities
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Security, network and modernization planning
          </h2>
          <p className="text-neutral-light text-sm sm:text-base leading-relaxed">
            Identify configuration risks, document requirements, and plan implementation with your administrators or qualified partners. Scope, licensing and project resources determine which changes can be delivered.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {advancedCapabilities.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-green-500/15 bg-dark-secondary/85 p-7 sm:p-8 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-green-500/10"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-green-500/20 bg-primary/10">
                <AdvancedCapabilityIcon icon={item.icon} />
              </div>
              <h3 className="text-xl font-bold text-white">{item.title}</h3>
              <p className="mt-1 mb-4 text-sm font-semibold text-primary">{item.subtitle}</p>
              <p className="text-sm leading-7 text-neutral-muted">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const representativeEngagements = [
  {
    title: 'ProjectWise Workspace Health Assessment',
    challenge:
      'Engineering staff report inconsistent standards, missing references, slow workspace performance, and configuration issues that reduce productivity.',
    approach: [
      'Review workspace and workset configuration',
      'Validate environment variables and standards',
      'Analyze DGNLIB and CFG hierarchy',
      'Review managed workspaces and user preferences',
      'Identify configuration conflicts and redundant files',
    ],
    deliverables: [
      'Executive summary of findings',
      'Prioritized remediation recommendations',
      'Configuration documentation',
      'Knowledge transfer session with administrators',
    ],
    outcome:
      'Organizations gain a more consistent ProjectWise environment, reduced troubleshooting time, and documented configuration standards.',
  },
  {
    title: 'Microsoft 365 Security & Tenant Review',
    challenge:
      "An organization needs to identify risky Microsoft 365 permissions, authentication settings and licensing gaps.",
    approach: [
      'Review Entra ID configuration',
      'Evaluate MFA and Conditional Access',
      'Assess SharePoint and Teams governance',
      'Review licensing utilization',
      'Identify configuration risks',
    ],
    deliverables: [
      'Findings report',
      'Risk summary',
      'Prioritized recommendations',
      'Implementation roadmap',
    ],
    outcome:
      'The findings report identifies configuration risks and prioritizes remediation decisions.',
  },
  {
    title: 'Engineering Software Deployment',
    challenge:
      'A transportation or engineering organization needs to deploy Bentley applications consistently across multiple workstations while minimizing user disruption.',
    approach: [
      'Review application dependencies',
      'Develop standardized deployment procedures',
      'Validate licensing and prerequisites',
      'Test installation and rollback procedures',
      'Document deployment process',
    ],
    deliverables: [
      'Deployment plan',
      'Installation documentation',
      'Troubleshooting guide',
      'Administrator handoff',
    ],
    outcome:
      'Organizations get a consistent, repeatable deployment process with documentation that survives staff turnover.',
  },
]

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <Hero
        title="IT Support in Fredericksburg, VA"
        description="Locked out of Microsoft 365? ProjectWise files slow to open? CivicSpan helps businesses, engineering firms and public agencies resolve access issues and keep projects moving."
      />

      <section className="py-20 sm:py-28 border-b border-white/5" id="infrastructure-technology-operations">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-primary font-bold text-xs sm:text-sm tracking-wider uppercase mb-3">
              Service Areas
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Find the right technology service for your project.
            </h2>
            <p className="text-neutral-light text-sm sm:text-base leading-relaxed">
              <Link href="/contact" className="text-primary font-semibold hover:underline">Request an IT consultation</Link> and tell us which system is affected, how many people need help and your deadline. Buying equipment? <Link href="/hardware-quote" className="text-primary font-semibold hover:underline">Get a hardware quote</Link>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {operationsPillars.map((pillar) => (
              <article key={pillar.title} className="rounded-2xl border border-green-500/15 bg-dark-secondary/80 p-7 h-full">
                <h3 className="text-xl font-bold text-primary mb-4">{pillar.title}</h3>
                <ul className="space-y-2">
                  {pillar.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-neutral-muted text-sm">
                      <span className="text-primary font-bold mt-0.5">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {pillar.title === 'Engineering Technology' && (
                  <a href="#engineering-print-support" className="inline-block mt-4 text-sm font-semibold text-primary hover:underline">Explore print and plotter support</a>
                )}
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-primary/25 bg-primary/10 p-6 sm:p-7">
            <p className="text-primary uppercase tracking-[0.16em] text-xs font-extrabold mb-3">
              How to choose
            </p>
            <h3 className="text-2xl font-extrabold text-white mb-3">
              Choose a service package or request a custom proposal.
            </h3>
            <p className="text-neutral-light text-sm sm:text-base leading-relaxed mb-5 max-w-4xl">
              Compare starting prices for workstation deployment, Microsoft 365 migration, new employee setup and ProjectWise health checks, or request a tailored proposal. Editable IT SOP templates are available in the shop.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/solutions" className="btn text-center">
                View Service Packages
              </Link>
              <Link href="/solutions/sharepoint-development" className="px-6 py-3 border border-primary/40 text-primary hover:bg-primary/10 font-bold rounded-lg transition-all duration-300 text-center">
                SharePoint Development &amp; Pricing
              </Link>
              <Link href="/products" className="px-6 py-3 border border-primary/40 text-primary hover:bg-primary/10 font-bold rounded-lg transition-all duration-300 text-center">
                Shop Downloads &amp; Merch
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="engineering-print-support" aria-labelledby="print-support-title" className="scroll-mt-28 border-b border-white/5 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-primary font-bold text-xs sm:text-sm tracking-wider uppercase mb-3">Engineering technology</p>
          <h2 id="print-support-title" className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Engineering Print &amp; Plotter Support
          </h2>
          <p className="max-w-3xl text-lg text-neutral-light leading-relaxed">
            One drawing prints, but the full plan set stalls. We help you find where the job stopped, from the drawing selection in Bentley ProjectWise to the paper feed on your large-format plotter.
          </p>
          <div className="grid gap-8 md:grid-cols-2 my-8">
            <div className="border-l-2 border-primary/50 pl-5">
              <h3 className="text-xl font-bold text-white mb-2">ProjectWise batch printing</h3>
              <p className="text-neutral-light leading-relaxed">
                Check sheet order, paper size and scale, track down missing sheets and test a batch before printing the full set. We can walk your team through the process and leave a checklist for the next submission.
              </p>
            </div>
            <div className="border-l-2 border-primary/50 pl-5">
              <h3 className="text-xl font-bold text-white mb-2">Large-format plotter troubleshooting</h3>
              <p className="text-neutral-light leading-relaxed">
                Trace stalled jobs through the print queue, review paper settings and troubleshoot feed problems and accessible jams. If parts or warranty repairs are needed, we document the issue for your service provider.
              </p>
            </div>
          </div>
          <p className="text-neutral-light mb-5">For a quote, include your location, plotter model, any error message and whether a single sheet prints.</p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <Link href="/contact" className="btn text-center">Request a print support quote</Link>
            <a href="https://shop.civicspanitgroup.com/pages/engineering-print-plotter-support" className="text-primary font-semibold hover:underline">View print support in our shop</a>
          </div>
        </div>
      </section>

      <AdvancedCapabilities />

      <section className="py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-28">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.anchorId}
                className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center scroll-mt-28 group"
              >
                <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                  <p className="text-primary font-semibold uppercase text-sm tracking-widest mb-3">
                    Service {String(service.id).padStart(2, '0')}
                  </p>

                  <h2 className="text-4xl font-bold text-white mb-4 transition-colors duration-300 group-hover:text-primary">
                    {service.title}
                  </h2>

                  <p className="text-lg text-neutral-light mb-6">
                    {service.overview}
                  </p>

                  {service.anchorId === 'cloud-support' && (
                    <Link href="/solutions/sharepoint-development" className="mb-6 inline-block rounded-lg border border-primary/40 px-5 py-2.5 font-semibold text-primary hover:bg-primary/10">Explore SharePoint development and demos</Link>
                  )}
                  {service.anchorId === 'workflow-automation' && (
                    <Link href="/solutions/excel-vba-automation" className="mb-6 inline-block rounded-lg border border-primary/40 px-5 py-2.5 font-semibold text-primary hover:bg-primary/10">Explore Excel VBA development and reporting automation</Link>
                  )}
                  {service.anchorId === 'digital-accessibility' && (
                    <Link href="/solutions/section-508-accessibility" className="mb-6 inline-block rounded-lg border border-primary/40 px-5 py-2.5 font-semibold text-primary hover:bg-primary/10">Explore Section 508 and document accessibility support</Link>
                  )}
                  <div className="space-y-3">
                    <h3 className="text-primary font-semibold uppercase text-sm tracking-widest">
                      Key Features
                    </h3>

                    <ul className="space-y-2">
                      {service.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-neutral-muted">
                          <span className="text-primary font-bold mt-1">✓</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div
                  className={`relative rounded-2xl overflow-hidden border border-green-500/20 aspect-video md:aspect-[4/3] w-full min-h-[280px] sm:min-h-[340px] md:min-h-[380px] shadow-2xl transition-all duration-500 hover:border-primary/50 hover:shadow-primary/5 group-hover:scale-[1.02] ${
                    index % 2 === 1 ? 'md:order-1' : ''
                  }`}
                >
                  <Image
                    src={service.imageUrl}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    priority={index < 2}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-32 border-t border-white/5" id="engagement-options">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-primary font-bold text-xs sm:text-sm tracking-wider uppercase mb-2">
              How We Work Together
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Engagement Options
            </h2>
            <p className="text-neutral-light text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Choose hourly consulting for a specific issue, a fixed-price proposal for a defined project, or a monthly agreement for ongoing support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {engagementOptions.map((option) => (
              <article
                key={option.title}
                className="bg-dark-secondary border border-green-500/15 hover:border-primary hover:shadow-lg hover:shadow-green-500/10 rounded-xl p-8 flex flex-col h-full transition-all duration-300 hover:-translate-y-1.5"
              >
                <h3 className="text-xl font-bold text-primary mb-3">{option.title}</h3>
                <p className="text-neutral-light text-sm leading-relaxed mb-6">{option.bestFor}</p>

                <h4 className="text-neutral-muted font-semibold uppercase text-xs tracking-widest mb-3">
                  Best For
                </h4>
                <ul className="space-y-2 mb-6">
                  {option.examples.map((example) => (
                    <li key={example} className="flex items-start gap-3 text-neutral-muted text-sm">
                      <span className="text-primary font-bold mt-0.5">✓</span>
                      <span>{example}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-neutral-light text-sm leading-relaxed mt-auto pt-6 border-t border-white/8">
                  <span className="text-primary font-semibold">Pricing: </span>
                  {option.pricing}
                </p>
              </article>
            ))}
          </div>

          <div className="text-center mt-14 max-w-2xl mx-auto">
            <p className="text-neutral-light text-sm sm:text-base leading-relaxed mb-6">
              Pricing is tailored to the scope, complexity, and duration of each engagement. Contact
              CivicSpan to discuss your requirements and receive a customized proposal.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-primary hover:bg-primary-dark text-dark font-bold rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-green-500/25"
            >
              Request an IT Consultation
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-32 border-t border-white/5 bg-gradient-to-b from-transparent to-dark/50" id="representative-engagements">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-primary font-bold text-xs sm:text-sm tracking-wider uppercase mb-2">
              Representative Engagements
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              How We Approach Common Projects
            </h2>
            <p className="text-neutral-light text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              The following examples illustrate CivicSpan&apos;s typical methodology for common
              engagement types, they describe how we approach this kind of work, not a specific past
              client project.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {representativeEngagements.map((item) => (
              <article
                key={item.title}
                className="bg-dark-secondary border border-green-500/15 rounded-xl p-7 flex flex-col h-full"
              >
                <h3 className="text-lg font-bold text-white mb-4">{item.title}</h3>

                <h4 className="text-primary font-semibold uppercase text-xs tracking-widest mb-2">
                  Challenge
                </h4>
                <p className="text-neutral-muted text-sm leading-relaxed mb-5">{item.challenge}</p>

                <h4 className="text-primary font-semibold uppercase text-xs tracking-widest mb-2">
                  Our Approach
                </h4>
                <ul className="space-y-1.5 mb-5">
                  {item.approach.map((step) => (
                    <li key={step} className="flex items-start gap-2.5 text-neutral-muted text-sm">
                      <span className="text-primary font-bold mt-0.5">✓</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>

                <h4 className="text-primary font-semibold uppercase text-xs tracking-widest mb-2">
                  Deliverables
                </h4>
                <ul className="space-y-1.5 mb-5">
                  {item.deliverables.map((deliverable) => (
                    <li key={deliverable} className="flex items-start gap-2.5 text-neutral-muted text-sm">
                      <span className="text-primary font-bold mt-0.5">✓</span>
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-neutral-light text-sm leading-relaxed mt-auto pt-5 border-t border-white/8">
                  <span className="text-primary font-semibold">Intended Outcome: </span>
                  {item.outcome}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-green-500/20 bg-dark-secondary/60 p-8 sm:p-10">
            <p className="text-primary font-semibold uppercase text-xs tracking-widest mb-3">
              Featured Technical Solution
            </p>
            <h3 className="text-2xl font-bold text-white mb-4">ProjectWise Workspace Doctor</h3>
            <p className="text-neutral-light text-sm sm:text-base leading-relaxed mb-6 max-w-3xl">
              To help administrators identify common ProjectWise workspace issues, CivicSpan developed an
              open-source PowerShell tool that audits workspace configurations and produces structured
              reports for troubleshooting and documentation, tangible evidence of our problem-solving
              approach, available for anyone to use.
            </p>
            <Link
              href="/tools-and-utilities"
              className="inline-flex items-center gap-1.5 text-primary font-semibold text-sm hover:underline"
            >
              View Tools &amp; Utilities <span>&rarr;</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

