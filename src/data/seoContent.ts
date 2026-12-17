export type ContentPage = {
  slug: string
  title: string
  eyebrow: string
  description: string
  intro: string
  sections: { heading: string; body: string; bullets?: string[] }[]
  faqs?: { question: string; answer: string }[]
  related: { label: string; href: string }[]
  metadata?: {
    title?: string
    description?: string
    keywords?: string[]
    openGraph?: {
      title: string
      description: string
      url?: string
      type?: 'website' | 'article'
    }
  }
  howTo?: {
    name: string
    description: string
    totalTime?: string
    steps: { name: string; text: string; url?: string }[]
  }
}

export { siteUrl } from '@/lib/seo'

export const topicPages: ContentPage[] = [
  {
    slug: 'microsoft',
    title: 'Microsoft Consulting for Small Business and Public-Sector Teams',
    eyebrow: 'Microsoft',
    description: 'Microsoft 365, SharePoint, Teams, Intune, and Entra ID consulting for small businesses, municipalities, nonprofits, and infrastructure teams.',
    intro: 'CivicSpan helps organizations turn Microsoft 365 from a collection of apps into a reliable operating environment for email, files, meetings, device access, and security.',
    sections: [
      { heading: 'What we support', body: 'We help with Microsoft 365 tenant setup, email migration, Teams deployment, SharePoint document structure, Intune device management, and Entra ID identity controls.', bullets: ['Microsoft 365 setup and administration', 'SharePoint document libraries and permissions', 'Teams channels, meetings, and collaboration standards', 'Intune enrollment for business laptops', 'Entra ID MFA, access, and account cleanup'] },
      { heading: 'Who it is for', body: 'This is built for organizations that need practical Microsoft support without a full-time internal administrator: small businesses, local government vendors, nonprofits, and engineering-focused teams.' },
      { heading: 'Outcome', body: 'The goal is simple: users can sign in, find files, join meetings, and work securely from managed devices with fewer support issues.' },
    ],
    faqs: [
      { question: 'Can CivicSpan migrate from Google Workspace to Microsoft 365?', answer: 'Yes. We plan the mail, calendar, contact, file, DNS, and user cutover steps so the migration is controlled and documented.' },
      { question: 'Do you support existing Microsoft 365 tenants?', answer: 'Yes. We can review an existing tenant, clean up users and permissions, and document recommended improvements.' },
    ],
    related: [
      { label: 'Microsoft 365 Migration Services', href: '/topics/microsoft-365-migration-services' },
      { label: 'SharePoint Consulting', href: '/topics/sharepoint-consulting' },
      { label: 'Microsoft 365 Northern Virginia', href: '/locations/microsoft-365-northern-virginia' },
      { label: 'Contact CivicSpan', href: '/contact' },
    ],
  },
  {
    slug: 'microsoft-365-for-small-business',
    title: 'Microsoft 365 for Small Business',
    eyebrow: 'Microsoft 365',
    description: 'Microsoft 365 setup, security, email, Teams, and SharePoint support for small businesses that need a professional IT foundation.',
    intro: 'Microsoft 365 can cover email, documents, meetings, identity, and device management. CivicSpan configures it around how your small business actually works.',
    sections: [
      { heading: 'Core setup', body: 'We configure accounts, email domains, security defaults, shared mailboxes, Teams, and SharePoint libraries so staff have a consistent place to work.', bullets: ['Business email and DNS setup', 'User and group structure', 'Teams and SharePoint setup', 'OneDrive guidance', 'MFA and access controls'] },
      { heading: 'Small business priorities', body: 'Small businesses need Microsoft 365 to be secure without becoming complicated. We focus on the settings that reduce risk and confusion first.' },
      { heading: 'When to call', body: 'Reach out if users cannot find files, email is inconsistent, Teams has become disorganized, or your business is adding new employees and devices.' },
    ],
    related: [
      { label: 'Microsoft Consulting', href: '/topics/microsoft' },
      { label: 'Need to Deploy 50 New Laptops?', href: '/blog/need-to-deploy-50-new-laptops' },
      { label: 'Small Business Startup Package', href: '/solutions/small-business-startup-package' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    slug: 'microsoft-365-migration-services',
    title: 'Microsoft 365 Migration Services',
    eyebrow: 'Migration',
    description: 'Email, file, Teams, and SharePoint migration planning for organizations moving into Microsoft 365.',
    intro: 'A Microsoft 365 migration is not just moving mailboxes. It is a cutover plan for identity, files, permissions, devices, and user communication.',
    sections: [
      { heading: 'Migration scope', body: 'CivicSpan helps map the current environment, prepare users, configure Microsoft 365, migrate data, and support the cutover.', bullets: ['Mailbox and calendar migration', 'DNS and domain validation', 'SharePoint and OneDrive structure', 'Teams rollout planning', 'Post-migration support'] },
      { heading: 'Avoiding downtime', body: 'We plan migrations around business hours, DNS timing, user readiness, and rollback paths so teams are not surprised on cutover day.' },
      { heading: 'Documentation', body: 'Every migration should leave behind an admin summary, user instructions, and a list of known decisions for future support.' },
    ],
    faqs: [
      { question: 'How long does a Microsoft 365 migration take?', answer: 'Small migrations can often be planned and completed in days. Larger or more complex environments need additional discovery, staging, and user communication.' },
      { question: 'Can you migrate from Google Workspace?', answer: 'Yes. CivicSpan can help plan the migration from Google Workspace mail, calendar, contacts, and files into Microsoft 365.' },
    ],
    related: [
      { label: 'Microsoft 365 Migration Package', href: '/solutions/microsoft-365-migration' },
      { label: 'SharePoint Consulting', href: '/topics/sharepoint-consulting' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    slug: 'sharepoint-consulting',
    title: 'SharePoint Consulting',
    eyebrow: 'SharePoint',
    description: 'SharePoint document library, permissions, folder cleanup, and collaboration consulting for practical Microsoft 365 environments.',
    intro: 'SharePoint works best when it has a clear structure. CivicSpan helps teams replace scattered folders with libraries, permissions, and guidance that users can follow.',
    sections: [
      { heading: 'Common SharePoint problems', body: 'Messy libraries, broken permissions, duplicate folders, and unclear file ownership create daily friction. We help simplify the structure before it becomes unmanageable.', bullets: ['Library and folder design', 'Permission review', 'Teams-connected sites', 'External sharing guidance', 'User documentation'] },
      { heading: 'Engineering and government workflows', body: 'For infrastructure teams, SharePoint often sits beside ProjectWise, CAD file systems, and procurement documents. We help define what belongs where.' },
      { heading: 'Outcome', body: 'A cleaner SharePoint environment makes it easier for staff to find current files and easier for administrators to support access requests.' },
    ],
    related: [
      { label: 'ProjectWise vs SharePoint', href: '/topics/projectwise-vs-sharepoint' },
      { label: 'Microsoft Teams Deployment', href: '/topics/microsoft-teams-deployment' },
      { label: 'Microsoft Consulting', href: '/topics/microsoft' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    slug: 'microsoft-teams-deployment',
    title: 'Microsoft Teams Deployment',
    eyebrow: 'Teams',
    description: 'Microsoft Teams deployment, channel structure, meeting standards, and collaboration setup for small organizations.',
    intro: 'Teams becomes noisy when it grows without a plan. CivicSpan helps define channels, permissions, meetings, and file storage so Teams supports work instead of interrupting it.',
    sections: [
      { heading: 'Teams deployment support', body: 'We help configure teams, channels, naming standards, meeting policies, guest access, and file storage expectations.', bullets: ['Team and channel planning', 'Meeting and chat guidance', 'Guest access review', 'SharePoint-connected files', 'User onboarding materials'] },
      { heading: 'When Teams needs cleanup', body: 'If staff are creating duplicate teams, losing files, or using chat for decisions that need records, the environment needs structure and documentation.' },
    ],
    related: [
      { label: 'SharePoint Consulting', href: '/topics/sharepoint-consulting' },
      { label: 'Microsoft 365 for Small Business', href: '/topics/microsoft-365-for-small-business' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    slug: 'intune-device-management',
    title: 'Intune Device Management',
    eyebrow: 'Intune',
    description: 'Microsoft Intune setup for laptop enrollment, baseline security, BitLocker, app deployment, and remote workforce support.',
    intro: 'Intune helps small organizations standardize laptops without touching every device manually. CivicSpan sets up practical policies that support users and reduce risk.',
    sections: [
      { heading: 'Device management basics', body: 'We help enroll Windows laptops, apply security baselines, deploy common applications, document assets, and support remote users.', bullets: ['Windows device enrollment', 'BitLocker and security settings', 'Application assignment', 'Remote wipe and lost-device procedures', 'Hardware documentation'] },
      { heading: 'Good fit', body: 'Intune is especially useful when your team is hiring, replacing laptops, moving to remote work, or standardizing Dell business hardware.' },
    ],
    related: [
      { label: 'Dell Laptop Deployment Services', href: '/topics/dell-laptop-deployment-services' },
      { label: 'New Employee Technology Package', href: '/solutions/new-employee-technology' },
      { label: 'Need to Deploy 50 New Laptops?', href: '/blog/need-to-deploy-50-new-laptops' },
    ],
  },
  {
    slug: 'entra-id-consulting',
    title: 'Entra ID Consulting',
    eyebrow: 'Identity',
    description: 'Microsoft Entra ID account, MFA, access, group, and identity cleanup support for Microsoft 365 organizations.',
    intro: 'Identity is the front door to your Microsoft environment. CivicSpan helps clean up accounts, groups, access, and MFA so users can work securely.',
    sections: [
      { heading: 'Identity cleanup', body: 'We review user accounts, administrator roles, groups, stale access, MFA coverage, and sign-in patterns to identify practical improvements.', bullets: ['MFA review', 'Admin role review', 'User and group cleanup', 'Shared mailbox access', 'Onboarding and offboarding steps'] },
      { heading: 'Why it matters', body: 'Account sprawl and weak access controls create risk. A documented identity structure makes onboarding, offboarding, and troubleshooting easier.' },
    ],
    related: [
      { label: 'Microsoft 365 Security Mistakes', href: '/blog/5-common-microsoft-365-security-mistakes' },
      { label: 'Microsoft 365 for Small Business', href: '/topics/microsoft-365-for-small-business' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    slug: 'dell',
    title: 'Dell Business Hardware Consulting and Deployment',
    eyebrow: 'Dell',
    description: 'Dell Latitude, Precision, small business computer, government procurement, and laptop deployment support from CivicSpan IT Group.',
    intro: 'CivicSpan helps organizations choose, configure, document, and deploy Dell business hardware for office, remote, engineering, and public-sector environments.',
    sections: [
      { heading: 'Hardware support areas', body: 'We support standardized business laptops, engineering workstations, procurement coordination, device setup, and post-deployment documentation.', bullets: ['Dell Latitude laptops', 'Dell Precision workstations', 'Small business computers', 'Government procurement support', 'Laptop deployment services'] },
      { heading: 'Why standardization matters', body: 'Standard models reduce troubleshooting time, make onboarding easier, and improve security policy consistency.' },
    ],
    related: [
      { label: 'Dell Latitude Business Laptops', href: '/topics/dell-latitude-business-laptops' },
      { label: 'Dell Precision Workstations', href: '/topics/dell-precision-workstations' },
      { label: 'Dell Business Laptop Setup', href: '/solutions/dell-business-laptops' },
    ],
  },
  {
    slug: 'dell-latitude-business-laptops',
    title: 'Dell Latitude Business Laptops',
    eyebrow: 'Dell Latitude',
    description: 'Dell Latitude laptop selection, setup, security hardening, and deployment support for small businesses and remote teams.',
    intro: 'Dell Latitude laptops are a practical standard for business users who need reliable devices, manageable configurations, and consistent support.',
    sections: [
      { heading: 'Deployment-ready setup', body: 'CivicSpan can help select models, configure Windows, apply security settings, install applications, and document each device.', bullets: ['Model selection guidance', 'Windows and app setup', 'BitLocker and account configuration', 'Asset records', 'User handoff checklist'] },
      { heading: 'Best fit', body: 'Latitude laptops work well for general business users, remote staff, field coordinators, and new employee onboarding.' },
    ],
    related: [
      { label: 'Dell Laptop Deployment Services', href: '/topics/dell-laptop-deployment-services' },
      { label: 'Intune Device Management', href: '/topics/intune-device-management' },
      { label: 'New Employee Technology', href: '/solutions/new-employee-technology' },
    ],
  },
  {
    slug: 'dell-precision-workstations',
    title: 'Dell Precision Workstations',
    eyebrow: 'Dell Precision',
    description: 'Dell Precision workstation planning and setup for CAD, GIS, Bentley, and engineering workloads.',
    intro: 'Engineering teams need workstations sized for the software they actually run. CivicSpan helps align Dell Precision hardware with CAD, GIS, and Bentley workloads.',
    sections: [
      { heading: 'Engineering workstation setup', body: 'We help with workstation selection, GPU and memory planning, application installation, user configuration, and documentation.', bullets: ['CAD and GIS workload review', 'Bentley software installation support', 'GPU and driver considerations', 'Local storage planning', 'Deployment documentation'] },
      { heading: 'Avoid under-spec systems', body: 'Slow workstations create lost production time. A properly configured Precision workstation can reduce daily friction for technical staff.' },
    ],
    related: [
      { label: 'Engineering Workstation Package', href: '/solutions/engineering-workstation-package' },
      { label: 'ProjectWise Performance Issues', href: '/topics/projectwise-performance-issues' },
      { label: 'Engineering IT Maryland', href: '/locations/engineering-it-maryland' },
    ],
  },
  {
    slug: 'dell-small-business-computers',
    title: 'Dell Small Business Computers',
    eyebrow: 'Small Business Hardware',
    description: 'Dell computer planning and setup for small businesses that need reliable, documented technology without enterprise complexity.',
    intro: 'The right small business computer standard makes onboarding, support, and security easier. CivicSpan helps choose and configure systems that fit the work.',
    sections: [
      { heading: 'What we configure', body: 'We support laptops, desktops, monitors, docking stations, Microsoft 365 accounts, security settings, printers, and user handoff documentation.', bullets: ['Device selection', 'Business account setup', 'Security hardening', 'Printer and peripheral setup', 'Asset documentation'] },
      { heading: 'When to standardize', body: 'Standardization is useful when your team is growing, replacing old devices, or opening a new office.' },
    ],
    related: [
      { label: 'Small Business Startup Package', href: '/solutions/small-business-startup-package' },
      { label: 'IT Support Fredericksburg VA', href: '/locations/it-support-fredericksburg-va' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    slug: 'dell-government-procurement',
    title: 'Dell Government Procurement Support',
    eyebrow: 'Government Procurement',
    description: 'Dell hardware planning and procurement support for municipalities, public-sector vendors, and government agencies and contractors.',
    intro: 'Public-sector technology purchases need clean documentation, standardized hardware, and a support plan. CivicSpan helps coordinate the technical side of Dell procurement.',
    sections: [
      { heading: 'Procurement support', body: 'We help define hardware requirements, document configurations, coordinate setup needs, and prepare deployment checklists.', bullets: ['Laptop and workstation requirements', 'Standard configuration lists', 'Deployment planning', 'Asset documentation', 'User rollout support'] },
      { heading: 'Who it helps', body: 'Municipalities, public agencies, contractors, nonprofits, and infrastructure teams that need business-grade systems and clean records.' },
    ],
    related: [
      { label: 'Transportation Technology Pennsylvania', href: '/locations/transportation-technology-pennsylvania' },
      { label: 'Dell Laptop Deployment Services', href: '/topics/dell-laptop-deployment-services' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    slug: 'dell-laptop-deployment-services',
    title: 'Dell Laptop Deployment Services',
    eyebrow: 'Laptop Deployment',
    description: 'Remote and onsite Dell laptop deployment services including account setup, security, applications, and user handoff documentation.',
    intro: 'Deploying laptops is more than handing out hardware. CivicSpan prepares devices so users can sign in, access email, reach files, and work securely from day one.',
    sections: [
      { heading: 'Deployment checklist', body: 'We can configure Windows, Microsoft 365 accounts, MFA, BitLocker, common applications, printers, VPN requirements, and user instructions.', bullets: ['Device setup and naming', 'Microsoft account assignment', 'Security settings', 'Application installation', 'Asset and handoff notes'] },
      { heading: 'Remote deployment', body: 'For remote staff, we help define the shipping, account, first-login, and support handoff process so deployment does not depend on office access.' },
    ],
    related: [
      { label: 'Intune Device Management', href: '/topics/intune-device-management' },
      { label: 'Need to Deploy 50 New Laptops?', href: '/blog/need-to-deploy-50-new-laptops' },
      { label: 'Dell Business Laptop Setup', href: '/solutions/dell-business-laptops' },
    ],
  },
  {
    slug: 'projectwise',
    title: 'Bentley ProjectWise Consulting and Support',
    eyebrow: 'ProjectWise',
    description: 'ProjectWise consulting for engineering teams, DOT workflows, workspace issues, cache problems, performance, and SharePoint comparisons.',
    intro: 'ProjectWise is a specialized document and engineering collaboration platform. CivicSpan helps infrastructure teams troubleshoot the practical problems that slow daily production.',
    sections: [
      { heading: 'ProjectWise support topics', body: 'We focus on client configuration, cache problems, workspace issues, datasource connectivity, user guidance, and practical administration checklists.', bullets: ['ProjectWise cache cleanup', 'Workspace configuration review', 'Performance troubleshooting', 'Administrator checklists', 'ProjectWise and SharePoint boundaries'] },
      { heading: 'Why it matters', body: 'Small configuration issues can interrupt CAD production, file access, and project delivery. A structured review can identify repeat problems and prevent support churn.' },
    ],
    related: [
      { label: 'What is Bentley ProjectWise?', href: '/topics/what-is-bentley-projectwise' },
      { label: 'ProjectWise Health Check', href: '/solutions/projectwise-health-check' },
      { label: 'ProjectWise Support Virginia', href: '/locations/projectwise-support-virginia' },
    ],
  },
  {
    slug: 'what-is-bentley-projectwise',
    title: 'What is Bentley ProjectWise?',
    eyebrow: 'ProjectWise Guide',
    description: 'A practical explanation of Bentley ProjectWise for engineering, transportation, and infrastructure teams.',
    intro: 'Bentley ProjectWise is used by engineering and infrastructure organizations to manage project documents, CAD files, references, and collaboration workflows.',
    sections: [
      { heading: 'What ProjectWise does', body: 'ProjectWise gives teams a controlled place for design files, references, project documents, access permissions, and engineering collaboration across offices and partners.' },
      { heading: 'Why teams use it', body: 'Infrastructure projects involve many files, disciplines, reviewers, and revisions. ProjectWise helps keep project data organized and controlled when basic file shares are not enough.' },
      { heading: 'Common support needs', body: 'Most issues involve client configuration, local cache behavior, datasource access, workspace paths, and user training.', bullets: ['Slow file opens', 'Cache errors', 'Workspace warnings', 'Disconnected datasources', 'User access issues'] },
    ],
    faqs: [
      { question: 'Is ProjectWise the same as SharePoint?', answer: 'No. SharePoint is a broad Microsoft document and collaboration platform. ProjectWise is specialized for engineering design collaboration and CAD-centered project environments.' },
    ],
    related: [
      { label: 'ProjectWise vs SharePoint', href: '/topics/projectwise-vs-sharepoint' },
      { label: 'Common ProjectWise Problems', href: '/topics/common-projectwise-problems' },
      { label: 'ProjectWise Health Check', href: '/solutions/projectwise-health-check' },
    ],
  },
  {
    slug: 'common-projectwise-problems',
    title: 'Common ProjectWise Problems',
    eyebrow: 'ProjectWise Troubleshooting',
    description: 'Common ProjectWise client, cache, workspace, datasource, and performance problems engineering teams run into.',
    intro: 'ProjectWise problems often look like random user issues, but many repeat across workstations because of configuration, cache, or workspace patterns.',
    sections: [
      { heading: 'Problems we see often', body: 'The most common issues include slow file opens, stale local cache files, missing workspace resources, datasource disconnects, and unclear user workflows.', bullets: ['Files open slowly', 'References do not resolve', 'Local cache grows too large', 'Workspace paths are wrong', 'Users see repeated login or datasource errors'] },
      { heading: 'Why they repeat', body: 'If the environment is not documented, each issue gets solved one workstation at a time. A health check identifies shared causes and creates a repeatable fix.' },
    ],
    related: [
      { label: 'How to Clean a ProjectWise Cache', href: '/topics/how-to-clean-a-projectwise-cache' },
      { label: 'ProjectWise Workspace Best Practices', href: '/topics/projectwise-workspace-best-practices' },
      { label: 'ProjectWise Health Check', href: '/solutions/projectwise-health-check' },
    ],
  },
  {
    slug: 'projectwise-workspace-best-practices',
    title: 'ProjectWise Workspace Best Practices',
    eyebrow: 'ProjectWise Workspaces',
    description: 'Practical ProjectWise workspace best practices for engineering firms managing CAD standards and project configuration.',
    intro: 'A clean ProjectWise workspace helps users open the right files with the right standards, references, resources, and project settings.',
    sections: [
      { heading: 'Workspace basics', body: 'Workspace configuration should be documented, consistent, and tested across representative workstations before a rollout.', bullets: ['Document standards and paths', 'Test with real project files', 'Keep local and managed resources clear', 'Use naming standards', 'Record known dependencies'] },
      { heading: 'Support value', body: 'When workspace behavior is predictable, support teams can distinguish a workstation issue from a project configuration issue faster.' },
    ],
    related: [
      { label: 'ProjectWise Administrator Checklist', href: '/topics/projectwise-administrator-checklist' },
      { label: 'Common ProjectWise Problems', href: '/topics/common-projectwise-problems' },
      { label: 'ProjectWise Health Check', href: '/solutions/projectwise-health-check' },
    ],
  },
  {
    slug: 'projectwise-performance-issues',
    title: 'ProjectWise Performance Issues',
    eyebrow: 'ProjectWise Performance',
    description: 'ProjectWise performance troubleshooting for slow file opens, cache issues, workstation bottlenecks, and network-related delays.',
    intro: 'Slow ProjectWise performance can come from cache behavior, workstation resources, network paths, datasource latency, or workspace configuration.',
    sections: [
      { heading: 'What to review first', body: 'Start with the affected users, file types, workstations, network location, local cache, and whether the problem happens in one project or many.', bullets: ['Local cache size and path', 'Workstation storage and memory', 'Network connection quality', 'Datasource connection behavior', 'Workspace and reference file loading'] },
      { heading: 'Health check approach', body: 'CivicSpan documents patterns, checks repeatable settings, and separates local workstation issues from broader environment problems.' },
    ],
    related: [
      { label: 'ProjectWise Running Slow?', href: '/blog/projectwise-running-slow' },
      { label: 'How to Clean a ProjectWise Cache', href: '/topics/how-to-clean-a-projectwise-cache' },
      { label: 'ProjectWise Health Check', href: '/solutions/projectwise-health-check' },
    ],
  },
  {
    slug: 'how-to-clean-a-projectwise-cache',
    title: 'How to Clean a ProjectWise Cache',
    eyebrow: 'ProjectWise Cache',
    description: 'A practical overview of ProjectWise cache cleanup considerations and why teams should document the process before deleting files.',
    intro: 'A ProjectWise cache can grow large or hold stale files, but cache cleanup should be handled carefully so users do not lose local work or break references.',
    sections: [
      { heading: 'Before cleaning', body: 'Confirm that local work has been checked in, identify the cache location, note affected projects, and document the current issue.', bullets: ['Confirm files are checked in', 'Close Bentley applications', 'Record the cache path', 'Check available disk space', 'Document the user and project context'] },
      { heading: 'Why not guess', body: 'Deleting the wrong local files can create confusion or data loss. A repeatable checklist helps support staff clean safely and consistently.' },
      { heading: 'When to get help', body: 'If multiple users have cache issues, the cause may be workspace, datasource, or training related rather than one local workstation.' },
    ],
    related: [
      { label: 'ProjectWise Cache Problems Explained', href: '/blog/projectwise-cache-problems-explained' },
      { label: 'Common ProjectWise Problems', href: '/topics/common-projectwise-problems' },
      { label: 'ProjectWise Health Check', href: '/solutions/projectwise-health-check' },
    ],
  },
  {
    slug: 'projectwise-administrator-checklist',
    title: 'ProjectWise Administrator Checklist',
    eyebrow: 'ProjectWise Admin',
    description: 'A practical ProjectWise administrator checklist for reviewing users, datasources, cache behavior, workspaces, documentation, and support handoffs.',
    intro: 'ProjectWise administrators need repeatable checks for user access, datasource health, client configuration, workspaces, and support documentation.',
    sections: [
      { heading: 'Checklist areas', body: 'A good review covers users, groups, permissions, client versions, cache paths, workspace standards, logs, and recurring support tickets.', bullets: ['Users and groups', 'Datasource connections', 'Client versions', 'Cache configuration', 'Workspace standards', 'Known issues and fixes'] },
      { heading: 'Documentation matters', body: 'The best checklist is tied to written support steps so future issues can be handled consistently instead of rediscovered.' },
    ],
    related: [
      { label: 'ProjectWise Workspace Best Practices', href: '/topics/projectwise-workspace-best-practices' },
      { label: 'ProjectWise Health Check', href: '/solutions/projectwise-health-check' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    slug: 'projectwise-vs-sharepoint',
    title: 'ProjectWise vs SharePoint',
    eyebrow: 'Comparison',
    description: 'ProjectWise vs SharePoint for engineering files, business documents, collaboration, permissions, and infrastructure project workflows.',
    intro: 'ProjectWise and SharePoint both manage documents, but they serve different needs. Most engineering organizations need a clear boundary between the two.',
    sections: [
      { heading: 'Where ProjectWise fits', body: 'ProjectWise is stronger for CAD-centered engineering collaboration, references, managed workspaces, and project design environments.' },
      { heading: 'Where SharePoint fits', body: 'SharePoint is stronger for general business documents, Microsoft Teams files, policies, office collaboration, and searchable records.' },
      { heading: 'Practical rule', body: 'Keep engineering production files in the environment designed for engineering controls, and use SharePoint for business collaboration, communications, and non-CAD documentation.' },
    ],
    related: [
      { label: 'SharePoint Consulting', href: '/topics/sharepoint-consulting' },
      { label: 'What is Bentley ProjectWise?', href: '/topics/what-is-bentley-projectwise' },
      { label: 'ProjectWise for DOTs', href: '/topics/projectwise-for-dots' },
    ],
  },
  {
    slug: 'projectwise-for-dots',
    title: 'ProjectWise for DOTs',
    eyebrow: 'Transportation Technology',
    description: 'ProjectWise support considerations for departments of transportation, engineering consultants, and transportation project teams.',
    intro: 'Transportation projects depend on controlled design files, standards, external partners, and long project histories. ProjectWise often sits at the center of that workflow.',
    sections: [
      { heading: 'DOT workflow considerations', body: 'DOT and transportation teams need consistent access, clear project structure, workspace standards, and documentation for consultants and internal users.', bullets: ['Project access and permissions', 'Workspace and CAD standards', 'External partner workflows', 'Cache and performance support', 'Administrator checklists'] },
      { heading: 'Support focus', body: 'CivicSpan helps review practical user problems and document repeatable support paths for teams working with transportation project data.' },
    ],
    related: [
      { label: 'Transportation Technology Pennsylvania', href: '/locations/transportation-technology-pennsylvania' },
      { label: 'ProjectWise Support Virginia', href: '/locations/projectwise-support-virginia' },
      { label: 'ProjectWise Health Check', href: '/solutions/projectwise-health-check' },
    ],
  },
  {
    slug: 'common-projectwise-errors',
    title: 'Common ProjectWise Errors',
    eyebrow: 'ProjectWise Errors',
    description: 'Common ProjectWise errors related to cache, workspace paths, permissions, datasource access, and workstation configuration.',
    intro: 'ProjectWise errors often point to a larger operational pattern: inconsistent clients, stale cache, missing permissions, or unclear workspace standards.',
    sections: [
      { heading: 'Frequent error areas', body: 'The most common issues involve file access, local cache, references, workspace variables, and datasource connectivity.', bullets: ['Cache and local file conflicts', 'Workspace path warnings', 'Datasource connection issues', 'Permission and folder access errors', 'Reference file problems'] },
      { heading: 'Why documentation matters', body: 'Errors repeat when the fix lives only in one person’s memory. A troubleshooting runbook helps administrators resolve issues consistently.' },
      { heading: 'Best next step', body: 'If the same errors repeat across users or projects, a ProjectWise Health Check can identify patterns and document corrective actions.' },
    ],
    related: [
      { label: 'ProjectWise Performance Issues', href: '/topics/projectwise-performance-issues' },
      { label: 'ProjectWise Cache Cleanup', href: '/topics/how-to-clean-a-projectwise-cache' },
      { label: 'ProjectWise Health Check', href: '/solutions/projectwise-health-check' },
    ],
  },
  {
    slug: 'sharepoint-governance',
    title: 'SharePoint Governance',
    eyebrow: 'SharePoint Governance',
    description: 'SharePoint governance guidance for libraries, permissions, sharing, ownership, naming standards, and Microsoft 365 operations.',
    intro: 'SharePoint works best when the organization defines how sites, libraries, owners, permissions, and external sharing should be managed.',
    sections: [
      { heading: 'Governance basics', body: 'A practical governance model defines site ownership, library structure, permission review, retention expectations, and user guidance.', bullets: ['Site and library ownership', 'Permission review cadence', 'External sharing rules', 'Naming and folder standards', 'User documentation'] },
      { heading: 'Operations outcome', body: 'Governance reduces support tickets because users know where files belong and administrators know who owns access decisions.' },
    ],
    related: [
      { label: 'SharePoint Consulting', href: '/topics/sharepoint-consulting' },
      { label: 'Microsoft 365 Migration Services', href: '/topics/microsoft-365-migration-services' },
      { label: 'Microsoft Consulting', href: '/topics/microsoft' },
    ],
  },
  {
    slug: 'onedrive-best-practices',
    title: 'OneDrive Best Practices',
    eyebrow: 'OneDrive',
    description: 'OneDrive best practices for file sync, sharing, known folders, retention, onboarding, and small-business Microsoft 365 operations.',
    intro: 'OneDrive is useful for personal work files, but it needs clear boundaries so business records do not disappear into individual accounts.',
    sections: [
      { heading: 'Best practices', body: 'Set expectations for what belongs in OneDrive, what belongs in SharePoint or Teams, and how users should share files securely.', bullets: ['Known folder move planning', 'Sync health checks', 'Sharing guidance', 'Offboarding procedures', 'User training'] },
      { heading: 'Operational risk', body: 'Without clear guidance, files can become hard to find, hard to recover, or tied to employees who later leave the organization.' },
    ],
    related: [
      { label: 'Microsoft 365 for Small Business', href: '/topics/microsoft-365-for-small-business' },
      { label: 'SharePoint Governance', href: '/topics/sharepoint-governance' },
      { label: 'Microsoft Teams Deployment', href: '/topics/microsoft-teams-deployment' },
    ],
  },
  {
    slug: 'entra-id-basics',
    title: 'Entra ID Basics',
    eyebrow: 'Identity',
    description: 'Plain-language Entra ID basics for accounts, MFA, groups, roles, access reviews, and Microsoft 365 identity security.',
    intro: 'Entra ID is the identity layer behind Microsoft 365. It controls how users sign in, which roles they hold, and how access is protected.',
    sections: [
      { heading: 'Identity basics', body: 'Small organizations should understand users, groups, admin roles, MFA, conditional access, and account cleanup before the environment grows.', bullets: ['User and group structure', 'MFA and sign-in protection', 'Admin role review', 'Guest access', 'Offboarding cleanup'] },
      { heading: 'Operations outcome', body: 'Clean identity management lowers risk and makes onboarding, offboarding, and support easier to manage.' },
    ],
    related: [
      { label: 'Entra ID Consulting', href: '/topics/entra-id-consulting' },
      { label: 'Microsoft 365 Security Mistakes', href: '/blog/5-common-microsoft-365-security-mistakes' },
      { label: 'Microsoft Consulting', href: '/topics/microsoft' },
    ],
  },
  {
    slug: 'dell-latitude-vs-precision',
    title: 'Dell Latitude vs Precision',
    eyebrow: 'Dell Hardware',
    description: 'Dell Latitude vs Precision guidance for business laptops, engineering workstations, CAD, GIS, mobility, and lifecycle planning.',
    intro: 'Latitude and Precision systems solve different business problems. The right choice depends on workload, mobility, graphics needs, lifecycle expectations, and support standards.',
    sections: [
      { heading: 'How to choose', body: 'Latitude is usually the business laptop standard for general productivity. Precision is built for engineering, CAD, GIS, graphics, and workstation-class workloads.', bullets: ['Latitude for mobile business users', 'Precision for CAD and GIS workloads', 'Docking and monitor needs', 'Warranty and lifecycle planning', 'Standard image and deployment requirements'] },
      { heading: 'Operations outcome', body: 'Standardizing the right device class reduces support variation and makes procurement, deployment, and refresh planning easier.' },
    ],
    related: [
      { label: 'Dell Latitude Business Laptops', href: '/topics/dell-latitude-business-laptops' },
      { label: 'Dell Precision Workstations', href: '/topics/dell-precision-workstations' },
      { label: 'Dell Business Laptops Setup', href: '/solutions/dell-business-laptops' },
    ],
  },
  {
    slug: 'business-laptop-buying-guide',
    title: 'Business Laptop Buying Guide',
    eyebrow: 'Laptop Buying Guide',
    description: 'Business laptop buying guidance for standard models, warranties, docking, security, endpoint deployment, and lifecycle planning.',
    intro: 'A business laptop purchase should be part of an endpoint standard, not a one-off transaction. The goal is secure, supportable, repeatable deployment.',
    sections: [
      { heading: 'Buying considerations', body: 'Evaluate warranty, docking, performance, security, remote support, lifecycle timing, and whether the device fits your standard image.', bullets: ['Business-class warranty', 'Docking and monitor compatibility', 'Windows 11 readiness', 'BitLocker and security baseline', 'Asset documentation'] },
      { heading: 'Operational outcome', body: 'A good buying standard makes every future laptop easier to deploy, secure, document, and replace.' },
    ],
    related: [
      { label: 'Dell Small Business Computers', href: '/topics/dell-small-business-computers' },
      { label: 'Device Lifecycle Planning', href: '/topics/device-lifecycle-planning' },
      { label: 'New Employee Technology Package', href: '/solutions/new-employee-technology' },
    ],
  },
  {
    slug: 'device-lifecycle-planning',
    title: 'Device Lifecycle Planning',
    eyebrow: 'Lifecycle Planning',
    description: 'Device lifecycle planning for procurement, deployment, asset records, refresh timing, security hardening, and disposal documentation.',
    intro: 'Device lifecycle planning connects procurement, deployment, support, refreshes, and documentation so hardware does not become an operational surprise.',
    sections: [
      { heading: 'Lifecycle stages', body: 'A useful lifecycle plan covers standards, purchasing, deployment, monitoring, patching, refresh timing, and retirement.', bullets: ['Hardware standards', 'Procurement and warranty tracking', 'Endpoint deployment', 'Patch and security baseline', 'Refresh and retirement planning'] },
      { heading: 'Documentation', body: 'Asset records, handoff notes, onboarding steps, and disposal records help the organization understand what exists and what needs attention next.' },
    ],
    related: [
      { label: 'Dell Laptop Deployment Services', href: '/topics/dell-laptop-deployment-services' },
      { label: 'Business Laptop Buying Guide', href: '/topics/business-laptop-buying-guide' },
      { label: 'Managed Infrastructure Services', href: '/services#managed-infrastructure-services' },
    ],
  },
]

export const locationPages: ContentPage[] = [
  {
    slug: 'it-support-fredericksburg-va',
    title: 'IT Support in Fredericksburg, VA',
    eyebrow: 'Fredericksburg VA',
    description: 'Practical IT support for small businesses, nonprofits, and infrastructure-focused teams in Fredericksburg, Virginia.',
    intro: 'CivicSpan is headquartered in Fredericksburg and supports local organizations that need dependable technology help, documentation, and Microsoft 365 support.',
    sections: [
      { heading: 'Local support focus', body: 'We help with Microsoft 365, business laptops, user support, documentation, and technical troubleshooting for growing organizations.', bullets: ['Small business IT support', 'Microsoft 365 setup', 'Dell laptop deployment', 'Documentation and training', 'Remote and onsite coordination'] },
      { heading: 'Useful for', body: 'Businesses that need a practical technology partner without hiring a full-time internal IT department.' },
    ],
    related: [
      { label: 'Microsoft 365 for Small Business', href: '/topics/microsoft-365-for-small-business' },
      { label: 'Dell Small Business Computers', href: '/topics/dell-small-business-computers' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    slug: 'it-consulting-richmond-va',
    title: 'ProjectWise Support & Engineering IT in Richmond, VA',
    eyebrow: 'Richmond VA',
    description: 'Specialized ProjectWise administration, security configuration reviews, and engineering software upgrade planning for Richmond transportation, engineering, and government agencies and contractors.',
    intro: 'CivicSpan supports Richmond-area transportation, engineering, and government agencies and contractors with ProjectWise operations, secure modernization, workflow cleanup, documentation, and practical technical consulting.',
    metadata: {
      title: 'ProjectWise Support & Engineering IT | Richmond, VA | CivicSpan IT Group',
      description: 'CivicSpan IT Group delivers specialized ProjectWise administration, security configuration reviews, and engineering software upgrade planning for Richmond transportation, engineering, and government agencies and contractors.',
      keywords: [
        'ProjectWise support Richmond VA',
        'Richmond engineering IT operations',
        'VDOT consultant IT support Virginia',
        'Bentley software specialist Richmond',
        'SWaM certified IT vendor Richmond',
        'Central Virginia CAD workstation support',
        'Government contractor network defense Richmond',
        'Infrastructure data governance Central VA',
      ],
      openGraph: {
        title: 'Richmond Engineering IT & ProjectWise Operations | CivicSpan',
        description: 'Accountable technical execution and secure cloud modernizations for infrastructure firms and state agency partners in Richmond, VA.',
        url: 'https://www.civicspanitgroup.com/locations/it-consulting-richmond-va',
      },
    },
    sections: [
      { heading: 'Consulting areas', body: 'We help assess current systems, clean up workflows, improve documentation, and support Microsoft, Dell, Bentley, and ProjectWise environments.', bullets: ['ProjectWise administration support', 'Bentley workflow troubleshooting', 'Microsoft 365 tenant review', 'SharePoint and Teams structure', 'CAD workstation standards', 'Process documentation', 'User support planning'] },
      { heading: 'Richmond regional fit', body: 'This page is built for Central Virginia infrastructure teams, transportation partners, public-sector vendors, and engineering firms that need a technical partner who understands uptime, procurement, and documentation.' },
      { heading: 'Regional delivery', body: 'Support can be remote-first with scheduled onsite coordination when a project requires local presence.' },
    ],
    related: [
      { label: 'ProjectWise Support Virginia', href: '/locations/projectwise-support-virginia' },
      { label: 'SharePoint Consulting', href: '/topics/sharepoint-consulting' },
      { label: 'Dell Laptop Deployment Services', href: '/topics/dell-laptop-deployment-services' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    slug: 'projectwise-support-virginia',
    title: 'ProjectWise Support in Virginia',
    eyebrow: 'Virginia ProjectWise',
    description: 'ProjectWise support for Virginia engineering, infrastructure, and transportation teams facing cache, workspace, and performance issues.',
    intro: 'CivicSpan supports Virginia infrastructure teams that need practical help with ProjectWise client issues, cache cleanup, workspace configuration, and user support.',
    sections: [
      { heading: 'ProjectWise support areas', body: 'We focus on the issues that interrupt production: slow files, cache errors, workspace warnings, datasource problems, and missing documentation.', bullets: ['Client configuration review', 'Cache cleanup guidance', 'Workspace troubleshooting', 'Performance issue triage', 'Administrator checklists'] },
      { heading: 'Best starting point', body: 'A ProjectWise Health Check gives your team a written summary of issues, causes, and recommended next steps.' },
    ],
    related: [
      { label: 'ProjectWise Health Check', href: '/solutions/projectwise-health-check' },
      { label: 'Common ProjectWise Problems', href: '/topics/common-projectwise-problems' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    slug: 'engineering-it-maryland',
    title: 'Engineering IT Support in Maryland',
    eyebrow: 'Maryland Engineering IT',
    description: 'Engineering IT support for Maryland firms using CAD, GIS, ProjectWise, Dell workstations, and Microsoft 365.',
    intro: 'Engineering teams need IT support that understands production software, workstations, project files, and documentation. CivicSpan supports these environments across the Mid-Atlantic.',
    sections: [
      { heading: 'Engineering IT needs', body: 'We help with workstation standards, ProjectWise issues, Microsoft collaboration tools, and support documentation for technical teams.', bullets: ['Dell Precision workstations', 'ProjectWise troubleshooting', 'Microsoft 365 and SharePoint', 'CAD/GIS support coordination', 'User documentation'] },
      { heading: 'Why specialized support helps', body: 'Generic IT support often misses workflow context. Engineering IT support needs to understand how users depend on files, references, standards, and deadlines.' },
    ],
    related: [
      { label: 'Dell Precision Workstations', href: '/topics/dell-precision-workstations' },
      { label: 'ProjectWise Performance Issues', href: '/topics/projectwise-performance-issues' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    slug: 'transportation-technology-pennsylvania',
    title: 'Transportation Technology Support in Pennsylvania',
    eyebrow: 'Pennsylvania Transportation IT',
    description: 'Technology support for Pennsylvania transportation, engineering, and infrastructure teams working with Microsoft 365, Dell hardware, and ProjectWise.',
    intro: 'Transportation teams depend on reliable systems, clear documentation, and controlled project data. CivicSpan supports the technology behind that work.',
    sections: [
      { heading: 'Support areas', body: 'We help transportation-focused organizations with project collaboration, hardware deployment, Microsoft 365, and ProjectWise troubleshooting.', bullets: ['ProjectWise for transportation workflows', 'Dell laptop and workstation deployment', 'Microsoft 365 collaboration', 'Documentation and checklists', 'Remote support planning'] },
      { heading: 'Practical approach', body: 'We focus on reducing day-to-day technical friction so project teams can spend more time on delivery.' },
    ],
    related: [
      { label: 'ProjectWise for DOTs', href: '/topics/projectwise-for-dots' },
      { label: 'Dell Government Procurement', href: '/topics/dell-government-procurement' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    slug: 'microsoft-365-northern-virginia',
    title: 'Enterprise Engineering IT & Network Defense in Northern Virginia',
    eyebrow: 'Northern Virginia Engineering IT',
    description: 'Heavy-duty cybersecurity, ProjectWise database administration, hybrid cloud migrations, and Microsoft 365 support for federal, municipal, and infrastructure engineering teams in Northern Virginia.',
    intro: 'CivicSpan supports Northern Virginia organizations that need enterprise engineering IT operations, zero-trust CAD environments, ProjectWise administration, hybrid cloud modernization, and user-ready documentation.',
    metadata: {
      title: 'Enterprise Engineering IT & Network Defense | Northern Virginia | CivicSpan',
      description: 'CivicSpan IT Group provides security configuration reviews, ProjectWise database administration, and hybrid cloud migrations for federal, municipal, and infrastructure engineering teams in NoVA.',
      keywords: [
        'Northern Virginia engineering IT support',
        'ProjectWise administration NoVA',
        'Government contractor cybersecurity Virginia',
        'Bentley application specialist Northern VA',
        'eVA registered procurement partner NoVA',
        'Zero trust CAD environments Northern Virginia',
        'NoVA infrastructure strategic risk management',
        'Defense-grade network defense Virginia',
      ],
      openGraph: {
        title: 'Northern Virginia Enterprise IT & Infrastructure Security | CivicSpan',
        description: 'High-availability edge operations and zero-trust engineering environments for federal and municipal contractors in Northern Virginia.',
        url: 'https://www.civicspanitgroup.com/locations/microsoft-365-northern-virginia',
      },
    },
    sections: [
      { heading: 'Engineering IT and Microsoft 365 services', body: 'We support secure collaboration, ProjectWise administration, SharePoint structure, Teams rollout, Intune device management, Entra ID access cleanup, and hybrid cloud migration planning.', bullets: ['ProjectWise administration', 'Zero-trust CAD environment planning', 'Microsoft 365 migration', 'SharePoint consulting', 'Teams deployment', 'Intune setup', 'Entra ID review'] },
      { heading: 'Who we help', body: 'Federal-adjacent vendors, municipal partners, engineering firms, nonprofits, and infrastructure-focused teams that need secure collaboration without unnecessary complexity.' },
      { heading: 'Security and modernization focus', body: 'Northern Virginia clients often need network defense, identity controls, risk documentation, and hybrid cloud planning that can support regulated or procurement-sensitive environments.' },
    ],
    related: [
      { label: 'ProjectWise Support Virginia', href: '/locations/projectwise-support-virginia' },
      { label: 'Microsoft 365 Migration Services', href: '/topics/microsoft-365-migration-services' },
      { label: 'Entra ID Consulting', href: '/topics/entra-id-consulting' },
      { label: 'Contact', href: '/contact' },
    ],
  },
]

export const blogPages: ContentPage[] = [
  {
    slug: 'how-much-should-a-small-business-spend-on-it',
    title: 'How Much Should a Small Business Spend on IT?',
    eyebrow: 'Small Business IT',
    description: 'A practical guide to small business IT spending, including support, Microsoft 365, devices, security, and documentation.',
    intro: 'Small business IT spending should be tied to risk, user count, devices, and how much downtime the organization can tolerate.',
    sections: [
      { heading: 'What belongs in the budget', body: 'A useful IT budget includes business email, user support, laptops, security, backups, documentation, and periodic cleanup.', bullets: ['Microsoft 365 licensing and administration', 'Laptop replacement planning', 'Security tools and MFA', 'Support time', 'Documentation and onboarding'] },
      { heading: 'Warning signs', body: 'If every technical problem is handled as an emergency, the organization is underinvesting in planning and documentation.' },
      { heading: 'CivicSpan approach', body: 'We help small teams prioritize the basics first: secure accounts, reliable devices, clear file structure, and support documentation.' },
    ],
    related: [
      { label: 'Microsoft 365 for Small Business', href: '/topics/microsoft-365-for-small-business' },
      { label: 'Dell Small Business Computers', href: '/topics/dell-small-business-computers' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    slug: 'signs-your-engineering-firm-has-outgrown-its-it-support',
    title: 'Signs Your Engineering Firm Has Outgrown Its IT Support',
    eyebrow: 'Engineering IT',
    description: 'Signs an engineering firm needs more specialized IT support for CAD, ProjectWise, workstations, Microsoft 365, and documentation.',
    intro: 'Engineering firms outgrow generic IT support when technical workflows, production files, and specialized software are no longer understood by the support process.',
    sections: [
      { heading: 'Common signs', body: 'The support model is no longer enough when CAD users lose time, ProjectWise problems repeat, workstations are inconsistent, and documentation is missing.', bullets: ['ProjectWise issues repeat across users', 'Workstations are underpowered or inconsistent', 'File access problems delay project work', 'New hires take too long to set up', 'Support fixes are not documented'] },
      { heading: 'What to do next', body: 'Start with an environment review that separates workstation, network, application, and workflow issues.' },
    ],
    related: [
      { label: 'Engineering IT Maryland', href: '/locations/engineering-it-maryland' },
      { label: 'ProjectWise Health Check', href: '/solutions/projectwise-health-check' },
      { label: 'Dell Precision Workstations', href: '/topics/dell-precision-workstations' },
    ],
  },
  {
    slug: '5-common-microsoft-365-security-mistakes',
    title: '5 Common Microsoft 365 Security Mistakes',
    eyebrow: 'Microsoft 365 Security',
    description: 'Five common Microsoft 365 security mistakes small organizations should fix first: MFA, admin roles, sharing, stale users, and device controls.',
    intro: 'Most Microsoft 365 security problems start with basic settings that were never reviewed after the tenant was created.',
    sections: [
      { heading: 'Five common mistakes', body: 'Small organizations should review these areas before adding more complicated tools.', bullets: ['MFA is not enforced for every user', 'Too many accounts have administrator roles', 'External sharing is not documented', 'Former users still have access', 'Laptops are not encrypted or managed'] },
      { heading: 'First step', body: 'A focused Microsoft 365 review can identify the highest-risk settings and create a practical cleanup plan.' },
    ],
    related: [
      { label: 'Entra ID Consulting', href: '/topics/entra-id-consulting' },
      { label: 'Intune Device Management', href: '/topics/intune-device-management' },
      { label: 'Microsoft 365 for Small Business', href: '/topics/microsoft-365-for-small-business' },
    ],
  },
  {
    slug: 'how-to-prepare-for-a-windows-11-upgrade',
    title: 'How to Prepare for a Windows 11 Upgrade',
    eyebrow: 'Windows 11',
    description: 'A practical Windows 11 upgrade preparation checklist for small businesses, including hardware, apps, users, files, and support planning.',
    intro: 'A Windows 11 upgrade should start with device readiness, application compatibility, user communication, and a support plan.',
    sections: [
      { heading: 'Upgrade checklist', body: 'Before upgrading, review hardware compatibility, business applications, user files, device encryption, printers, and support availability.', bullets: ['Check hardware eligibility', 'Confirm critical applications', 'Back up important user data', 'Review BitLocker and account access', 'Plan user communication'] },
      { heading: 'Deployment approach', body: 'Upgrade a small pilot group first, document issues, and then schedule the rest of the rollout.' },
    ],
    related: [
      { label: 'Intune Device Management', href: '/topics/intune-device-management' },
      { label: 'Dell Laptop Deployment Services', href: '/topics/dell-laptop-deployment-services' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    slug: 'projectwise-cache-problems-explained',
    title: 'ProjectWise Cache Problems Explained',
    eyebrow: 'ProjectWise Cache',
    description: 'A practical explanation of ProjectWise cache problems, why they happen, and how engineering teams should approach cleanup.',
    intro: 'ProjectWise cache problems can make files open slowly, references behave unexpectedly, or local storage fill up on engineering workstations.',
    sections: [
      { heading: 'Why cache problems happen', body: 'Cache issues can come from stale local files, large project histories, workstation storage limits, interrupted checkouts, or unclear cleanup procedures.', bullets: ['Large local cache folders', 'Stale files', 'Unclear check-in status', 'Multiple project workspaces', 'Limited workstation storage'] },
      { heading: 'Do not treat it as one-off', body: 'If the same cache problem appears across users, review the workflow, workspace, and support process instead of only cleaning one machine.' },
    ],
    related: [
      { label: 'How to Clean a ProjectWise Cache', href: '/topics/how-to-clean-a-projectwise-cache' },
      { label: 'ProjectWise Performance Issues', href: '/topics/projectwise-performance-issues' },
      { label: 'ProjectWise Health Check', href: '/solutions/projectwise-health-check' },
    ],
  },
  {
    slug: 'employees-cant-access-email',
    title: 'Employees Can’t Access Email?',
    eyebrow: 'Problem Led IT',
    description: 'What to check when employees cannot access Microsoft 365 email, including passwords, MFA, licensing, DNS, and account status.',
    intro: 'Email access problems are urgent because they block communication. The fastest path is to separate account issues from device, DNS, and licensing issues.',
    sections: [
      { heading: 'First checks', body: 'Review user status, password reset history, MFA prompts, license assignment, Outlook profile, and whether the issue affects one user or everyone.', bullets: ['User account enabled', 'License assigned', 'MFA working', 'Password reset completed', 'Outlook and webmail tested'] },
      { heading: 'When it is bigger', body: 'If multiple users are affected, check domain, DNS, tenant health, and recent configuration changes.' },
    ],
    related: [
      { label: 'Microsoft 365 Migration Services', href: '/topics/microsoft-365-migration-services' },
      { label: 'Entra ID Consulting', href: '/topics/entra-id-consulting' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    slug: 'projectwise-running-slow',
    title: 'ProjectWise Running Slow?',
    eyebrow: 'Problem Led ProjectWise',
    description: 'What to review when ProjectWise is running slow, including local cache, network, workstation, datasource, and workspace factors.',
    intro: 'Slow ProjectWise performance is usually a pattern, not a mystery. Start by identifying who is affected, which projects are slow, and what changed recently.',
    sections: [
      { heading: 'What to check', body: 'Review the local cache, workstation specs, network path, datasource behavior, project workspace, and whether other Bentley tools are also slow.', bullets: ['Affected users and projects', 'Cache size and storage', 'Network connection', 'Workstation resources', 'Workspace and reference loading'] },
      { heading: 'When to schedule a health check', body: 'If slow performance repeats across users or projects, a structured ProjectWise Health Check can document root causes and next steps.' },
    ],
    related: [
      { label: 'ProjectWise Performance Issues', href: '/topics/projectwise-performance-issues' },
      { label: 'How to Clean a ProjectWise Cache', href: '/topics/how-to-clean-a-projectwise-cache' },
      { label: 'ProjectWise Health Check', href: '/solutions/projectwise-health-check' },
    ],
  },
  {
    slug: 'slow-projectwise-sync',
    title: 'Resolving Slow ProjectWise File Syncing Across Distant Networks',
    eyebrow: 'Problem Led ProjectWise',
    description: 'Troubleshooting guide for engineering teams experiencing slow ProjectWise synchronization, delta file transfer lag, and workspace latency across distant networks.',
    intro: 'Engineering, transportation, and public works teams operating across regional offices or field trailers often experience severe bottlenecks when checking out or syncing massive CAD models and BIM datasets. When a design file hangs mid-sync over a long-distance connection, the issue is rarely simple slow internet. It is usually an infrastructure alignment problem.',
    metadata: {
      title: 'Fix Slow ProjectWise File Syncing & Latency | CivicSpan IT Group',
      description: 'Troubleshooting guide for engineering teams experiencing slow ProjectWise synchronization, delta file transfer lag, and workspace latency across distant networks.',
      keywords: [
        'ProjectWise file sync slow',
        'ProjectWise lag over WAN',
        'Bentley ProjectWise troubleshooting',
        'delta file transfer freezing ProjectWise',
        'ProjectWise checkout stuck',
        'managed workspace latency engineering',
        'fix slow CAD file synchronization',
        'ProjectWise server connection timeout',
        'engineering database performance tuning',
        'Bentley software latency fix',
      ],
      openGraph: {
        title: 'Troubleshooting Slow ProjectWise File Syncing Across Distant Networks',
        description: 'Stop losing billable design hours to freezing synchronization bars. Read the technical breakdown and solutions to stabilize your engineering environment.',
        url: 'https://www.civicspanitgroup.com/blog/slow-projectwise-sync',
        type: 'article',
      },
    },
    sections: [
      { heading: 'Why ProjectWise synchronization latency happens', body: 'ProjectWise synchronization issues usually sit at the intersection of WAN latency, database handshakes, workspace configuration, workstation performance, and traffic prioritization. The most useful troubleshooting approach is to map where the delay starts before treating the symptom as a generic connectivity problem.' },
      { heading: 'Root cause 1: Delta file syncing and WAN latency constraints', body: 'ProjectWise relies on delta file transfer behavior that is designed to download changes instead of repeatedly moving entire design datasets. That helps bandwidth, but it still depends on stable handshakes between the local ProjectWise Design Integration client, the integration server, and supporting services. When wide-area network latency climbs, file-locking checks, workspace profile requests, and checkout validation can stall before the file transfer feels like it has started.', bullets: ['Long-distance office or field trailer connections', 'High-latency WAN links', 'Repeated lock and permission checks', 'Workspace profile requests across the network'] },
      { heading: 'Root cause 2: High-traffic database contention', body: 'Before a design file transfers, ProjectWise still has to query the underlying database to check out files, verify document attributes, and audit permissions. If database traffic shares the same congested path as routine corporate web traffic, engineers can sit waiting while the environment validates the action instead of transferring the file.', bullets: ['SQL-backed metadata lookups', 'Checkout and permission validation', 'Unsegmented business and engineering traffic', 'Localized congestion near the database tier'] },
      { heading: 'Root cause 3: Misconfigured or outdated local workspaces', body: 'Engineering applications often load managed workspaces that include state-specific CAD standards, seed files, cells, references, and resource directories. If those paths are uncached, outdated, or forced to load repeatedly over remote network paths, application-level lag can look like a network failure.', bullets: ['VDOT or state-specific workspace standards', 'Uncached seed files and cells', 'Repeated remote path loading', 'Outdated workstation configurations'] },
      { heading: 'Action 1: Deploy encrypted SD-WAN and dedicated network segmentation', body: 'Traditional VPNs often wrap all corporate data into one high-overhead tunnel, forcing large engineering file streams to compete with basic web traffic. CivicSpan architectures isolate production ProjectWise, database, and CAD application traffic with secure segmentation and software-defined wide-area networking so heavy design workflows receive a dedicated, encrypted path instead of fighting for the same lane as routine browsing.', bullets: ['Separate ProjectWise and database traffic from general web traffic', 'Prioritize high-overhead engineering file streams', 'Reduce packet congestion across distant offices', 'Document the routing path for operations handoff'] },
      { heading: 'Action 2: Architect high-availability edge database operations', body: 'Remote offices and field trailers need low-latency access to the data and configuration services that ProjectWise depends on. For complex environments, that can mean high-availability edge operations, hybrid cloud database patterns, or optimized database proximity through Azure or AWS architecture so checkout validation and workspace lookups happen closer to active design teams.', bullets: ['Reduce WAN handshaking delay', 'Improve checkout validation responsiveness', 'Plan hybrid cloud or edge database placement', 'Keep production database paths resilient'] },
      { heading: 'Action 3: Modernize workstation configurations and workspace caching', body: 'Application lag often mimics network failure when local client memory, storage, or workspace configuration is outdated. A practical fix includes reviewing workstation performance paths, modernizing legacy client configuration, and moving static design standards to local solid-state storage or optimized cache paths instead of repeatedly pulling them over high-latency network links.', bullets: ['Review workstation storage and memory pressure', 'Modernize ProjectWise and Bentley client configuration', 'Optimize local workspace cache schemas', 'Keep static standards close to the workstation'] },
      { heading: 'Secure your engineering infrastructure', body: 'CivicSpan IT Group specializes in building, securing, and optimizing the technology operations that infrastructure teams rely on every day. We help create the infrastructure, routing, caching, and data-governance practices required to keep CAD and ProjectWise environments fast, resilient, and audit-ready. Stop losing billable design hours to freezing sync bars.' },
    ],
    faqs: [
      { question: 'Why does ProjectWise file syncing freeze over remote connections?', answer: 'Common causes include WAN latency, database lookup delays, unsegmented traffic, remote workspace loading, local cache problems, and outdated workstation configuration.' },
      { question: 'Is slow ProjectWise syncing always an internet speed problem?', answer: 'No. Internet bandwidth matters, but synchronization delays often come from latency, handshaking, database validation, workspace paths, and traffic contention.' },
      { question: 'Can SD-WAN help ProjectWise performance?', answer: 'Yes, when it is designed around engineering traffic. Segmenting and prioritizing ProjectWise and database paths can reduce contention and improve responsiveness for distant offices.' },
    ],
    howTo: {
      name: 'How to Fix Slow ProjectWise File Syncing and WAN Latency',
      description: 'A troubleshooting guide to resolve delta file transfer freezing, application-level lag, and database latency in ProjectWise environments over wide-area networks.',
      totalTime: 'PT30M',
      steps: [
        { name: 'Deploy Dedicated Network Segmentation and SD-WAN', text: 'Isolate production ProjectWise database and CAD application traffic from general corporate web traffic. Implement encrypted SD-WAN routing pipelines to prioritize high-overhead engineering file streams and reduce packet congestion.', url: 'https://www.civicspanitgroup.com/blog/slow-projectwise-sync#action-1-deploy-encrypted-sd-wan-and-dedicated-network-segmentation' },
        { name: 'Architect High-Availability Edge Database Operations', text: 'Reduce WAN handshaking latency between distant field sites and central integration servers. Plan high-availability edge operations or hybrid cloud database placement closer to active engineering environments to speed up checkout validation.', url: 'https://www.civicspanitgroup.com/blog/slow-projectwise-sync#action-2-architect-high-availability-edge-database-operations' },
        { name: 'Optimize Workstation Workspace Caching Schemas', text: 'Review local workstation performance, update outdated configurations, and force heavy managed workspace directories, seed files, and design standards to cache on fast local storage rather than pulling repeatedly over high-latency network paths.', url: 'https://www.civicspanitgroup.com/blog/slow-projectwise-sync#action-3-modernize-workstation-configurations-and-workspace-caching' },
      ],
    },
    related: [
      { label: 'ProjectWise Running Slow?', href: '/blog/projectwise-running-slow' },
      { label: 'ProjectWise Performance Issues', href: '/topics/projectwise-performance-issues' },
      { label: 'ProjectWise Health Check', href: '/solutions/projectwise-health-check' },
      { label: 'Engineering Technology Operations', href: '/pillars/engineering-technology' },
    ],
  },
  {
    slug: 'need-to-deploy-50-new-laptops',
    title: 'Need to Deploy 50 New Laptops?',
    eyebrow: 'Problem Led Deployment',
    description: 'A practical laptop deployment plan for teams that need to configure, secure, document, and hand off many new devices.',
    intro: 'A 50-laptop deployment needs a repeatable checklist, not one-off setup. The goal is consistent devices, secure access, and a clean user handoff.',
    sections: [
      { heading: 'Deployment plan', body: 'Define the model standard, user list, application set, Microsoft 365 access, security policies, asset records, and support schedule before devices arrive.', bullets: ['Hardware standard', 'User and device mapping', 'Application list', 'MFA and security setup', 'Asset documentation', 'Handoff instructions'] },
      { heading: 'Remote teams', body: 'Remote deployment needs an added plan for shipping, first login, support windows, and return handling for failed devices.' },
    ],
    related: [
      { label: 'Dell Laptop Deployment Services', href: '/topics/dell-laptop-deployment-services' },
      { label: 'Intune Device Management', href: '/topics/intune-device-management' },
      { label: 'New Employee Technology Package', href: '/solutions/new-employee-technology' },
    ],
  },
]

export const faqItems = [
  { question: 'Can you migrate from Google Workspace?', answer: 'Yes. CivicSpan can help plan and support a migration from Google Workspace mail, calendars, contacts, and files into Microsoft 365.', href: '/topics/microsoft-365-migration-services' },
  { question: 'How long does a Microsoft migration take?', answer: 'Small migrations can often be completed in days after discovery. Larger migrations need more time for staging, DNS planning, testing, and user communication.', href: '/topics/microsoft-365-migration-services' },
  { question: 'What is ProjectWise?', answer: 'Bentley ProjectWise is a collaboration and document management platform commonly used by engineering and infrastructure teams for project files and CAD-centered workflows.', href: '/topics/what-is-bentley-projectwise' },
  { question: 'How much does ProjectWise consulting cost?', answer: 'Pricing depends on the number of users, workstations, issues, and environment complexity. CivicSpan offers a ProjectWise Health Check starting at $1,500.', href: '/solutions/projectwise-health-check' },
  { question: 'Can you deploy Dell laptops remotely?', answer: 'Yes. CivicSpan can prepare a remote deployment plan covering device setup, Microsoft 365 access, security, shipping, first login, and support handoff.', href: '/topics/dell-laptop-deployment-services' },
  { question: 'Do you work with municipalities?', answer: 'Yes. CivicSpan supports municipalities, public-sector vendors, nonprofits, engineering teams, and other infrastructure-focused organizations.', href: '/who-we-support' },
]

export const allContentPages = [...topicPages, ...locationPages, ...blogPages]

export function findTopic(slug: string) {
  return topicPages.find((page) => page.slug === slug)
}

export function findLocation(slug: string) {
  return locationPages.find((page) => page.slug === slug)
}

export function findBlog(slug: string) {
  return blogPages.find((page) => page.slug === slug)
}
