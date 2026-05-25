import { businessImg1, businessImg2, businessImg3, businessImg4, businessImg5, serviceIcon1, serviceIcon2, serviceIcon4, serviceIcon5, serviceIcon6,
  serviceImg1, serviceImg2, serviceImg3, serviceImg4, serviceImg5, serviceImg6, 
  supportImg1, supportImg2, supportImg3,supportImg4,supportImg5,supportImg6,supportImg7,supportImg8,
  partnerImg1,partnerImg2,partnerImg3,partnerImg4,partnerImg5,partnerImg6,partnerImg7,partnerImg8,partnerImg9,
  techImgOne, techImgTwo, techImgThree, techImgFour, techImgFive,techImgSix, techImgSeven, techImgEight, 
   techImgTen, techImgEleven, techImgTwelve,
  galleryImg1, galleryImg10, galleryImg11, galleryImg12, galleryImg14, galleryImg15, galleryImg18, galleryImg19, galleryImg2, galleryImg20, 
  galleryImg22, galleryImg23,galleryImg3, galleryImg4, galleryImg5, galleryImg6, galleryImg8, galleryImg9, galleryImg24,galleryImg7,galleryImg13,
  galleryImg17,galleryImg21,gallerycul1,gallerycul3,gallerycul4,gallerycul5,gallerycul6,gallerycul7,gallerycul9,gallerycul10,gallerycul8,gallerycul11,
  gallerycul12,gallerycul13,gallerycul14,gallerycul15,gallerycul17,gallerycul18,gallerycul19,gallerycul20,
  modernIcon1, modernIcon2, modernIcon3, modernIcon4, modernIcon5, modernIcon6,

PankajImg,
ChetanImg,
MilindImg,
TusharImg,
KristoffImg,
DarinImg,
SpecializeIcon1,
SpecializeIcon2,
SpecializeIcon3,
SpecializeIcon4,
SpecializeIcon5,
SpecializeIcon6} from "./images";
// partnerImages
export const partnerImages = [
    partnerImg1,
    partnerImg2,
    partnerImg3,
    partnerImg4,
    partnerImg5,
    partnerImg6,
    partnerImg7,
    partnerImg8,
    partnerImg9,
];
// techImages
export const techImages = [
  techImgOne,
  techImgTwo,
  techImgThree,
  techImgFour,
  techImgFive,
  techImgSix,
  techImgSeven,
  techImgEight,
  techImgTen,
  techImgEleven,
  techImgTwelve,
];

// gallery section
export const globalDiariesImages = [
      galleryImg1, galleryImg2, galleryImg3, galleryImg4, galleryImg5,
      galleryImg6, galleryImg7, galleryImg9, galleryImg10, galleryImg8,
      galleryImg11, galleryImg12, galleryImg13, galleryImg14, galleryImg15,
      galleryImg17, galleryImg18, galleryImg19, galleryImg20, galleryImg21,
      galleryImg22, galleryImg23, galleryImg24
];

export const lifeAtAlcyoneImages = [
      gallerycul1, gallerycul3, gallerycul4, gallerycul5, gallerycul6,
      gallerycul7, gallerycul9, gallerycul10, gallerycul8, gallerycul11,
      gallerycul12, gallerycul13, gallerycul14, gallerycul15, gallerycul17,
      gallerycul18, gallerycul19, gallerycul20
];

// smartItems
  export const smartItems = [
  {
    title: "CI/CD & Infrastructure as Code",
    description: "Automate deployments with speed and accuracy."
  },
  {
    title: "Business Continuity & DRaaS",
    description: "Protect your operations with instant recovery.",
    isActive: true
  },
  {
    title: "Cloud Optimization",
    description: "Continuous cost and performance improvement."
  },
  {
    title: "Advanced Networking",
    description: "Low latency, secure traffic flow, and high availability."
  }
];



// Expert//////////////////////////////////////////////////////////////////////////////////////////
type BuildCard = { title: string; subtitle: string; to: string };
export const buildCards: BuildCard[] = [
  { title: 'Reorganizing', subtitle: 'Existing website or app', to: '/contact' },
  { title: 'New Idea!', subtitle: "Let's connect and discuss", to: '/contact' },
];

// Service////////////////////////////////////////////////////////////////////////////////////////
type ImageUrl = string;
interface ServiceItem {
  img: ImageUrl;
  icon?: ImageUrl;
  heading: string;
  description: string;
}
export const services: ServiceItem[] = [
  {
    img: serviceImg1,
    icon: serviceIcon1,
    heading: 'Smart IT Planning',
    description:
      'We create IT strategies that match your business goals, making technology a growth booster. Our approach ensures smarter resource allocation, reduced operational risks, and seamless integration of emerging technologies. With a future-focused roadmap, we help your business stay agile, competitive, and ready for tomorrow’s challenges.',
  },
  {
    img: serviceImg2,
    icon: serviceIcon2,
    heading: 'Infrastructure Solutions',
    description:
      'Our experts design and set up tough and flexible IT systems, including cloud migration and secure networks. We ensure seamless integration with your existing infrastructure, reducing downtime and boosting efficiency. With proactive monitoring and support, we keep your systems secure, reliable, and always up to date.',
  },
  {
    img: serviceImg3,
    icon: serviceIcon4,
    heading: 'Custom Software',
    description:
      'Our talented team builds unique software that makes tasks easier and improves user experiences. We focus on creating scalable, secure, and user-friendly solutions tailored to your business needs. From concept to deployment, we ensure every detail aligns with your goals. With continuous support and innovation, we help your business stay ahead in the digital landscape.',
  },
  {
    img: serviceImg4,
    icon: serviceIcon5,
    heading: 'Cyber Security',
    description:
      'We protect your digital stuff with strong cybersecurity, so your business stays safe from potential threats. Our expert team monitors your systems 24/7 to detect and stop attacks before they cause damage. From firewalls to encrypted data, we ensure your business runs securely without interruptions. We don’t just react to threats — we prevent them, keeping your operations smooth and protected.',
  },
  {
    img: serviceImg5,
    icon: serviceIcon6,
    heading: 'Data Analytics',
    description:
      'We guide you through the digital world, so you can stay ahead in a changing market. From IT support to custom software solutions, we ensure your business runs smoothly and grows smarter. Our team delivers reliable technology, tailored to your unique goals and challenges. With innovation and expertise, we turn complex digital problems into simple solutions.',
  },
  {
    img: serviceImg6,
    icon: undefined,
    heading: 'Digital Transformation',
    description:
      'We guide you through the digital world, so you can stay ahead in a changing market. From IT support to custom software solutions, we ensure your business runs smoothly and grows smarter. Our team delivers reliable technology, tailored to your unique goals and challenges. With innovation and expertise, we turn complex digital problems into simple solutions.',
  },
];

// footer/////////////////////////////////////////////////////////////////////////////////////////
type NavItem = { label: string; to: string };
type SocialItem = { iconClass: string; href: string; label: string };
type Office = {
  title: string;
  countryEmphasis?: string;
  address: string;
  phone?: { href: string; text: string };
  email?: { href: string; text: string };
};
export const company: NavItem[] = [
  { label: 'About us', to: '/about' },
  { label: 'Conatct us', to: '/contact' },
  { label: 'Our Product', to: '#' },
  { label: 'Our Work', to: '#' },
  { label: 'Career', to: '#' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
];
export const leadServices: NavItem[] = [
  { label: 'Cloud Solutions', to: '/Cloud-Services' },
  { label: 'Data Analytics', to: '#' },
  { label: 'IT operations management', to: '#' },
  { label: 'Digital Software Solutions', to: '#' },
  { label: 'Enterprise Platform Services', to: '#' },
  { label: 'embedded software development', to: '#' },
  { label: 'custom Aiml automation solutions', to: '#' },
];
export const footerServices: NavItem[] = [
  { label: 'Product Development and Maintenance', to: '#' },
  { label: 'Enterprises Solutions', to: '#' },
  { label: 'Dedicated Development Center', to: '#' },
  { label: 'UI/UX Design', to: '#' },
  { label: 'Testing and QA', to: '#' },
  { label: 'Mobile App Development', to: '#' },
];
export const socials: SocialItem[] = [
  { iconClass: 'fa-brands fa-facebook-f', href: '#', label: 'Facebook' },
  { iconClass: 'fa-brands fa-linkedin-in', href: '#', label: 'LinkedIn' },
  { iconClass: 'fa-brands fa-instagram', href: '#', label: 'Instagram' },
  { iconClass: 'fa-brands fa-x-twitter', href: '#', label: 'X' },
];
export const offices: Office[] = [
  {
    title: 'Indore',
    countryEmphasis: 'India',
    address: '812-813 Shekhar Central, Palasia Square, Indore, MP 452001',
    phone: { href: 'tel:+917314970290', text: '+91-731-4970290' },
    email: { href: 'mailto:info@alcyone.in', text: 'info@alcyone.in' },
  },
  {
    title: 'Pune',
    countryEmphasis: 'India',
    address: '91 Springboard, Shastrinagar, Yerawada, Pune, Maharashtra 411006',
    phone: { href: 'tel:+917314970290', text: '+917314970290' },
    email: { href: 'mailto:info@alcyone.in', text: 'info@alcyone.in' },
  },
  {
    title: '',
    countryEmphasis: 'Belgium',
    address: 'Brugsesteenweg 176 - B-9990 Maldegem',
    phone: { href: 'tel:+3250705556', text: '+32 50 70 55 56' },
    email: { href: 'mailto:be@alcyone.in', text: 'be@alcyone.in' },
  },
  {
    title: '',
    countryEmphasis: 'USA',
    address: '5 Bobcat Lane Littleton, CO 80127',
    phone: { href: 'tel:+18772112010', text: '+1 (877) 211-2010' },
    email: { href: 'mailto:usa@alcyone.in', text: 'usa@alcyone.in' },
  },
];


// support/////////////////////////////////////////////////////////////////////////////////////////
export const supportItems = [
  {
    img: supportImg1,
    heading: 'AI Marvels',
    subheading: 'Insights Transform!',
    description: 'We create IT strategies that match your business goals, making technology a growth booster.',
    link:"#"
  },
  {
    img: supportImg2,
    heading: 'IoT Connectivity',
    subheading: 'Smarter Networks',
    description: 'We create IT strategies that match your business goals, making technology a growth booster.',
    link:"#"
  },
  {
    img: supportImg3,
    heading: 'Cloud Solutions',
    subheading: 'Boost Your Business!',
    description: 'We create IT strategies that match your business goals, making technology a growth booster.',
    link:"/Cloud-Services"
  },
  {
    img: supportImg4,
    heading: 'Hardware Solutions',
    subheading: 'Your Digital Rock',
    description: 'We create IT strategies that match your business goals, making technology a growth booster.',
    link:"#"
  },
  {
    img: supportImg5,
    heading: 'Machine Learning',
    subheading: 'Smart System',
    description: 'We create IT strategies that match your business goals, making technology a growth booster.',
    link:"#"
  },
  {
    img: supportImg6,
    heading: 'Motion Graphics',
    subheading: 'Unleash Imagination!',
    description: 'We create IT strategies that match your business goals, making technology a growth booster.',
    link:"#"
  },
  {
    img: supportImg7,
    heading: 'Big Data Brilliance',
    subheading: 'Decoding Insights!',
    description: 'We create IT strategies that match your business goals, making technology a growth booster.',
    link:"#"
  },
  {
    img: supportImg8,
    heading: 'Digital Marketing',
    subheading: 'Transforming Brands',
    description: 'We create IT strategies that match your business goals, making technology a growth booster.',
    link:"#"
  }
];
// People\
export const People = [
    {
      img:DarinImg,
      heading: "Darin J",
      description: "US Operation Head",
    },
    {
      img: KristoffImg,
      heading: "Kristoff C",
      description: "Belgium Operation Head",
    },
    {
      img:TusharImg,
      heading: "Tushar patidar",
      description: "VP of Sales",
    },
    {
      img:MilindImg,
      heading: "Milind Narkhede",
      description: "Production Team Lead",
    },
    {
      img:ChetanImg,
      heading: "Chetan Joshi",
      description: "Creative Team Lead",
    },
    {
      img:PankajImg,
      heading: "Pankaj Singh Chouhan",
      description: "Hardware Team Lead",
    },
  ]

// ModernEnterprises-services-start----------------------
  export const cloudServices = [
    {
      icon: modernIcon1,
      heading: "Cloud Infrastructure & Management",
      description: "Keep performance high and costs low. We design, deploy, and manage cloud environments that grow with your business."
    },
    {
      icon: modernIcon2,
      heading: "Cloud Migration & Modernization",
      description: "Move from old systems to modern, agile platforms- seamlessly and securely. We handle migration planning, execution, and post-go-live optimization."
    },
    {
      icon: modernIcon3,
      heading: "Cloud-Native & DevOps Solutions",
      description: "Build, test, and release faster with automated CI/CD pipelines, Infrastructure as Code, and cloud-native app development."
    },
    {
      icon: modernIcon4,
      heading: "Managed Cloud Services",
      description: "Let us manage your multi-cloud setup while you focus on innovation. 24×7 monitoring, cost optimization, and proactive support included."
    },
    {
      icon: modernIcon5,
      heading: "Data, AI & Analytics in the Cloud",
      description: "Turn your data into insight. From predictive analytics to AI integration, we help you make smarter, faster business decisions."
    },
    {
      icon: modernIcon6,
      heading: "Enterprise Cloud Networking & Security",
      description: "Protect and connect your enterprise with secure, high-speed cloud networking, VPC design, and disaster-recovery-as-a-service (DRaaS)."
    }
  ];
  export const AimlServices = [
    {
      icon: modernIcon1,
      heading: "AI-Driven Process Automation",
      description: "Automate repetitive workflows and reduce manual effort across departments. We design, build, and deploy intelligent automation systems that scale with your business needs."
    },
    {
      icon: modernIcon2,
      heading: "Custom Machine Learning Models",
      description: "From predictive analytics to advanced classification and forecasting, we create ML models tailored to your data, business goals, and operational logic."
    },
    {
      icon: modernIcon3,
      heading: "Generative AI Integration",
      description: "Integrate AI assistants, copilots, and generative AI into your operations. From content automation to decision support, we help you work smarter with AI-powered capabilities."
    },
    {
      icon: modernIcon4,
      heading: "Intelligent Business Analytics ",
      description: "Unlock insights hidden in your data. We build dashboards, visual intelligence systems, and decision engines that help you act faster, with data-driven clarity."
    },
    {
      icon: modernIcon5,
      heading: "AI Chatbots and Virtual Assistants",
      description: "Deploy AI-powered chatbots for customer support, onboarding, and internal automation. Reduce response time, improve experience, and run support round-the-clock."
    },
    {
      icon: modernIcon6,
      heading: "End-to-End Automation Engineering ",
      description: "We analyze your workflows, identify automation opportunities, build scalable AI pipelines, and deliver complete automation systems that improve efficiency and reduce costs. "
    }
  ];
  export const EmbededServices = [
    {
      icon: modernIcon1,
      heading: "Real-Time Firmware Control",
      description: "Develop predictable, stable firmware that responds quickly and handles concurrency safely. We engineer real-time logic optimized for timing accuracy and consistent device behavior."
    },
    {
      icon: modernIcon2,
      heading: "IoT Connectivity & Cloud Integration",
      description: "Enable secure data exchange between devices and cloud systems. We build communication stacks that ensure smooth, reliable connectivity with zero downtime."
    },
    {
      icon: modernIcon3,
      heading: "Custom Embedded Architectures",
      description: "Create systems tailored to your hardware, performance needs, and environment. From RTOS to memory optimization, we align every layer for efficient execution."
    },
    {
      icon: modernIcon4,
      heading: "Device Security & Firmware Protection",
      description: "Protect firmware and device logic from cloning, tampering, and unauthorized access. We apply secure boot, encryption, and authenticated OTA to safeguard your product."
    },
    {
      icon: modernIcon5,
      heading: "Prototype-to-Production Firmware",
      description: "Turn working prototypes into production-ready systems. We refine drivers, validate performance, and optimize power, ensuring smooth manufacturing and deployments."
    },
    {
      icon: modernIcon6,
      heading: "Hardware-Software Optimization",
      description: "Ensure smooth interaction between PCB and firmware. We tune signal handling, timing windows, and resource mapping to deliver predictable performance in field environments."
    }
  ];
  export const ItOpreationServices = [
    {
      icon: modernIcon1,
      heading: "Core Infrastructure Management",
      description:"Ensure stable performance with proactive monitoring, IT infrastructure optimization, resource management, and full-stack oversight."
    },
    {
      icon: modernIcon2,
      heading: "Digital Workplace Experience",
      description: "Provide a seamless work environment with secure devices, collaboration tools, and workplace automation across enterprise IT solutions."
    },
    {
      icon: modernIcon3,
      heading: " Application Reliability Services",
      description: "Keep apps fast and reliable with updates, patch management, and performance tuning for strong business continuity."
    },
    {
      icon: modernIcon4,
      heading: "Automation & Quality Engineering",
      description: "Boost speed and accuracy with automated testing and IT workflow automation to reduce errors and streamline releases."
    },
    {
      icon: modernIcon5,
      heading: "DevOps Enablement & CI/CD",
      description: "Accelerate innovation using cloud-native pipelines, automated deployments, and integrated DevOps workflows."
    },
    {
      icon: modernIcon6,
      heading: "Enterprise Support & IT Service Desk ",
      description: "Resolve issues quickly with 24×7 support and intelligent service desk operations powered by our Managed IT services framework."
    }
  ];
  export const DigitalSoftwareServices = [
    {
      icon: modernIcon1,
      heading: "Digital Roadmapping",
      description:"Strategic planning aligns architecture, workflows, and technology choices to support long-term digital growth and informed decision-making."
    },
    {
      icon: modernIcon2,
      heading: "Experience-Led Design",
      description: "User-focused design improves adoption, usability, and consistency across digital touchpoints and customer interactions."
    },
    {
      icon: modernIcon3,
      heading: "Product Build Engineering",
      description: "Modern engineering practices enable faster development, reliable performance, and flexibility as business needs to evolve."
    },
    {
      icon: modernIcon4,
      heading: "System Modernization",
      description: "Outdated applications are upgraded for better speed, security, and maintainability without disrupting ongoing operations."
    },
    {
      icon: modernIcon5,
      heading: "Custom Application Development",
      description: "Applications are built to match business processes, data needs, and integration requirements across the enterprise."
    },
    {
      icon: modernIcon6,
      heading: " Connected Digital Ecosystems",
      description: "Applications, platforms, and data layers are unified to improve visibility, streamline workflows, and reduce operational friction."
    }
  ];
   export const DataAnalyticsServices = [
    {
      icon: modernIcon1,
      heading: "Enterprise Analytics Foundations",
      description:"We establish strong analytics foundations by unifying enterprise data, improving data quality, and enabling consistent, trusted insight across reporting and analysis. "
    },
    {
      icon: modernIcon2,
      heading: "Business Intelligence Enablement",
      description: "Modern BI dashboards and reporting solutions provide real-time visibility into business performance, helping teams track KPIs, identify trends, and act faster. "
    },
    {
      icon: modernIcon3,
      heading: "Predictive & Advanced Analytics",
      description: "Advanced analytics models uncover patterns, forecast outcomes, and support proactive, data-driven decision making across operations, finance, and strategy."
    },
    {
      icon: modernIcon4,
      heading: "Data Engineering & Architecture",
      description: "Optimized data pipelines and modern analytics architectures ensure fast processing, scalable performance, and reliable insight as data volumes and complexity grow."
    },
    {
      icon: modernIcon5,
      heading: "Cloud-Native Analytics Platforms",
      description: "Cloud-based analytics platforms enable flexible scaling, faster insight generation, and secure access to data across distributed teams and regions."
    },
    {
      icon: modernIcon6,
      heading: "AI-Driven Analytics Intelligence",
      description: "AI-powered analytics enhance enterprise intelligence through automation, anomaly detection, and intelligent recommendations embedded directly into workflows."
    }
  ];
    export const DataEnterpriseServices = [
    {
      icon: modernIcon1,
      heading: "SAP Enterprise Solutions",
      description:"Optimize core business operations with SAP platforms designed for finance, supply chain, HR, and enterprise resource planning. We enable stable, scalable, and insight-driven SAP environments."
    },
    {
      icon: modernIcon2,
      heading: "ServiceNow Platform Services",
      description:"Transform service management with ServiceNow solutions that automate workflows, improve service delivery, and enhance IT and business operations across the enterprise. "
    },
    {
      icon: modernIcon3,
      heading: "Salesforce CRM Solutions ",
      description: "Strengthen customer engagement with Salesforce platforms built for sales, service, marketing, and analytics. We help unify customer data and accelerate revenue-focused processes."
    },
    {
      icon: modernIcon4,
      heading: "Adobe Digital Experience Platforms",
      description: "Deliver personalized digital experiences using Adobe solutions for content, analytics, and customer journeys. We help brands engage users consistently across channels."
    },
    {
      icon: modernIcon5,
      heading: "Snowflake Data Cloud Services",
      description: "Enable faster analytics and smarter decisions with Snowflake’s cloud data platform. We support secure data sharing, real-time insights, and scalable enterprise data strategies."
    },
    {
      icon: modernIcon6,
      heading: "Microsoft 365 & Power Platform",
      description: "Enhance productivity and collaboration with Microsoft 365, Power Platform, and enterprise tools. We streamline communication, automation, and secure digital workplaces."
    }
  ];
// ModernEnterprises-services-end------------------------

// SpecializeServices-data-start----------------------
export const SpecializeServicesCloud = [
    {
      icon: SpecializeIcon1,
      heading: "AWS (Amazon Web Services)",
      specialtext: "Built for scale, speed, and flexibility.",
      description: "Whether you're launching apps or managing enterprise workloads, AWS gives you the freedom to build and grow without limits."
    },
    {
      icon: SpecializeIcon2,
      heading: "Microsoft Azure",
      specialtext: "Seamless, secure, and perfect for Microsoft-driven environments.",
      description: "Ideal for businesses that want smooth integration and enterprise-ready cloud performance."
    },
    {
      icon: SpecializeIcon3,
      heading: "Google Cloud Platform (GCP)",
      specialtext: "The smartest choice for data, AI, and analytics.",
      description: "GCP helps you innovate faster with powerful machine learning and a global, reliable network."
    },    
    {
      icon: SpecializeIcon4,
      heading: "Hybrid Cloud",
      specialtext: "The best of on-prem and cloud combined.",
      description: "Run sensitive workloads locally while leveraging cloud agility where it matters."
    },
    {
      icon: SpecializeIcon5,
      heading: "Private Cloud",
      specialtext: "A fully controlled, dedicated cloud environment.",
      description: "Great for teams that need higher security, compliance, and custom setups. "
    },
    {
      icon: SpecializeIcon6,
      heading: "Multi-Cloud",
      specialtext: "Your freedom to choose and optimize. ",
      description: "Use AWS, Azure, GCP, and private cloud together for better performance and zero vendor lock-in."
    }
  ]; 
  export const SpecializeServicesAiml = [
    {
      icon: SpecializeIcon1,
      heading: "Adaptive AI Models",
      specialtext: "Models built to learn and improve.",
      description: "We create prediction and classification models with performance tracking, retraining, and scalability in production."
    },
    {
      icon: SpecializeIcon2,
      heading: "Business Process Automation ",
      specialtext: "Workflows that run themselves.",
      description: "AI + RPA automate repetitive tasks, reduce effort, and accelerate operations across your organization."
    },
    {
      icon: SpecializeIcon3,
      heading: "Generative AI & LLM Automation",
      specialtext: "Intelligence that assists and creates.",
      description: "Enterprise chatbots, copilots, and GenAI systems automate content, documentation, and knowledge support."
    },
    {
      icon: SpecializeIcon4,
      heading: "Predictive Insight Engines",
      specialtext: "Decisions powered by real foresight.",
      description: "AI forecasts trends, detects anomalies, and guides actions in real time across business functions."
    },
    {
      icon: SpecializeIcon5,
      heading: "Vision & Document AI",
      specialtext: "AI that understands images and files. ",
      description: "From ANPR to OCR, we convert visuals and documents into structured, actionable intelligence."
    },
    {
      icon: SpecializeIcon6,
      heading: "Integrated AI Ecosystems",
      specialtext: "AI embedded into your ecosystem. ",
      description: "We integrate AI into ERP, CRM, and legacy tools- enabling self-optimizing, self-healing operations."
    }
  ]; 
  export const SpecializeServicesEmbeded = [
    {
      icon: SpecializeIcon1,
      heading: "ARM Cortex Platforms ",
      specialtext: "Stable power-efficient computing.",
      description: "Ideal for industrial, automotive, and consumer devices needing real-time speed and strong processing."
    },
    {
      icon: SpecializeIcon2,
      heading: "Embedded Linux Systems",
      specialtext: "Advanced capabilities at the edge.",
      description: "Perfect for devices that require storage, networking, remote updates, and complex on-device processing."
    },
    {
      icon: SpecializeIcon3,
      heading: "RTOS-Based Firmware",
      specialtext: "Deterministic real-time control.",
      description: "We build firmware on FreeRTOS and Zephyr for timing-critical applications with predictable, safe execution."
    },
    {
      icon: SpecializeIcon4,
      heading: " Low-Power IoT Modules",
      specialtext: "Secure connectivity anywhere.",
      description: "BLE, LoRaWAN, NB-IoT, Zigbee, and Wi-Fi modules optimized for stable links and longer battery life."
    },
    {
      icon: SpecializeIcon5,
      heading: "RF & High-Speed Design",
      specialtext: "Reliable signals without noise.",
      description: "Engineered for RF antennas, high-speed buses, and EMI/EMC compliance to maintain signal integrity."
    },
    {
      icon: SpecializeIcon6,
      heading: "Cloud IoT Integration",
      specialtext: "Visibility and control at scale.",
      description: "AWS, Azure, and GCP IoT integrations for secure telemetry, remote diagnostics, and real-time monitoring."
    }
  ];
  export const SpecializeServicesItOpreation = [
    {
      icon: SpecializeIcon1,
      heading: "Cybersecurity Operations",
      specialtext: "Continuous protection, instant response.",
      description: "Threat monitoring, vulnerability checks, and security enforcement across all systems."
    },
    {
      icon: SpecializeIcon2,
      heading: "Asset Lifecycle Management",
      specialtext: "Full visibility, better utilization.",
      description: "We manage and optimize assets end-to-end through digital enterprise management."
    },
    {
      icon: SpecializeIcon3,
      heading: "Business Continuity & Recovery",
      specialtext: "Ready for any disruption.",
      description: "Reliable backup and fast recovery frameworks keep operations stable during outages."
    },
    {
      icon: SpecializeIcon4,
      heading: "AI-Driven IT Operations (AIOps)",
      specialtext: "Smarter operations with automation.",
      description: "AI predicts failures, cuts incidents, and supports IT operations modernization."
    },
    {
      icon: SpecializeIcon5,
      heading: "Secure Network Access",
      specialtext: "Secure access, smooth connectivity.",
      description: "We enhance network performance with zero-trust, optimized routing, and IT monitoring solutions."
    },
    {
      icon: SpecializeIcon6,
      heading: "CloudOps & Hybrid Support",
      specialtext: "Unified management across environments.",
      description: "Centralized monitoring and optimization for cloud, hybrid, and on-prem enterprise digital services."
    }
  ];
   export const SpecializeServicesAnalytics = [
    {
      icon: SpecializeIcon1,
      heading: "Snowflake",
      specialtext: "Cloud analytics built for scale and performance.",
      description: "Ideal for enterprises that need fast, secure, and flexible access to structured and semi-structured data."
    },
    {
      icon: SpecializeIcon2,
      heading: "Databricks",
      specialtext: "Advanced analytics powered by the lakehouse model.",
      description: "Designed for big data processing, AI-driven analytics, and real-time insights at enterprise scale."
    },
    {
      icon: SpecializeIcon3,
      heading: "Microsoft Power BI ",
      specialtext: "Business intelligence made accessible and actionable.",
      description: "Enables teams to visualize data clearly and make faster, data-driven decisions across the organization."
    },
    {
      icon: SpecializeIcon4,
      heading: "Tableau",
      specialtext: "Visual analytics that drive understanding.",
      description: "Helps business users explore data intuitively through interactive dashboards and rich visual storytelling."
    },
    {
      icon: SpecializeIcon5,
      heading: "Google BigQuery ",
      specialtext: "Cloud-native analytics for high-volume data.",
      description: "Built for rapid analysis of large datasets with seamless integration into modern data and AI ecosystems."
    },
    {
      icon: SpecializeIcon6,
      heading: "Azure Synapse Analytics ",
      specialtext: "Enterprise-grade data warehousing and analytics.",
      description: "Unifies data integration, analytics, and reporting for organizations operating at scale"
    }
  ];
  export const SpecializeServicesEnterprise = [
    {
      icon: SpecializeIcon1,
      heading: "Enterprise Application Services",
      specialtext: "Modern, scalable enterprise applications.",
      description: "Optimize and modernize applications to improve performance, reliability, and business agility."
    },
    {
      icon: SpecializeIcon2,
      heading: "Platform Engineering Services",
      specialtext: "Cloud-native platforms built to scale.",
      description: "Design resilient platform architectures using microservices and modern engineering practices."
    },
    {
      icon: SpecializeIcon3,
      heading: "Enterprise Integration Services ",
      specialtext: "Seamless system and data connectivity.",
      description: "Unify applications and workflows through secure API-led enterprise integration."
    },
    {
      icon: SpecializeIcon4,
      heading: "Enterprise Platform Modernization",
      specialtext: "Upgrade legacy platforms with confidence.",
      description: "Re-engineer and modernize platforms to reduce complexity and support digital growth."
    },
    {
      icon: SpecializeIcon5,
      heading: "Managed Enterprise Platforms",
      specialtext: "Reliable platforms, always optimized.",
      description: "Ensure platform stability, monitoring, and continuous improvement with managed services."
    },
    {
      icon: SpecializeIcon6,
      heading: "Digital Platform Solutions",
      specialtext: "Enterprise platforms that drive transformation.",
      description: "Enable automation, data integration, and scalable digital operations across the enterprise."
    }
  ];
   export const SpecializeServicesDigitalSoftware = [
    {
      icon: SpecializeIcon1,
      heading: "Product-Led Thinking",
      specialtext: "Build with purpose.",
      description: "Designed around real user needs and clear business outcomes from day one."
    },
    {
      icon: SpecializeIcon2,
      heading: "Innovative App Development",
      specialtext: "Modern apps, built to evolve.",
      description: "Flexible, scalable applications built using modern, cloud-ready frameworks."
    },
    {
      icon: SpecializeIcon3,
      heading: "Transparent Delivery",
      specialtext: "Clarity at every stage.",
      description: "Clear processes, visible progress, and predictable delivery across teams."
    },
    {
      icon: SpecializeIcon4,
      heading: "Business-First Transformation",
      specialtext: "Technology that serves strategy.",
      description: "Digital initiatives aligned with measurable business goals and growth priorities."
    },
    {
      icon: SpecializeIcon5,
      heading: "Enterprise AI Integration",
      specialtext: "Intelligence where it matters.",
      description: "AI embedded into workflows for smarter decisions and automation."
    },
    {
      icon: SpecializeIcon6,
      heading: "Scalable Digital Foundations",
      specialtext: "Built to grow with you.",
      description: "Secure, high-performance foundations that scale seamlessly with demand."
    }
  ];
// SpecializeServices-data-end----------------------

// Business-Data////////////////////////////////////////////////////////////////////////////////////////
export const CloudbusinessData = {
  title: "Why Businesses Choose Alcyone Technologies",
  description: "Enterprises choose us because we make the cloud easier to manage, safer to use, and smarter for growth.",
  items: [
    {
      img: businessImg1,
      heading: "Tailored Cloud Strategy",
      description: "Every business is different - we design what fits you, not everyone else.",
    },
    {
      img: businessImg2,
      heading: "End-to-End Expertise",
      description: "From migration to modernization to management, one partner handles it all.",
    },
    {
      img: businessImg3,
      heading: "Proactive Cost Optimization",
      description: "Get visibility into your spending and save up to 30% through smart optimization.",
    },
    {
      img: businessImg4,
      heading: "Built-in Security & Compliance",
      description: "ISO-certified processes, GDPR & HIPAA readiness, and zero-trust architecture keep your data safe.",
    },
    {
      img: businessImg5,
      heading: "24×7 Support",
      description: "Dedicated teams available in IST and global time zones - so help is always on.",
    },
  ],
};
export const AimlbusinessData = {
  title: "WHY BUSINESSES CHOOSE ALCYONE TECHNOLOGIES ",
  description: "Enterprises trust us because we don’t just deploy AI- we engineer intelligence that evolves, adapts, and drives measurable business outcomes. ",
  items: [
    {
      img: businessImg1,
      heading: "Human-Centric AI Design",
      description: "We build AI that people actually enjoy using- intuitive, seamless, and adoption-ready from day one. ",
    },
    {
      img: businessImg2,
      heading: "Solutions Built Around Your Data",
      description: "No generic models. Your AI is trained, shaped, and optimized to your business, not anyone else's. ",
    },
    {
      img: businessImg3,
      heading: "Automation That Scales With You",
      description: "Whether 50 workflows or 5,000- systems grow, adapt, and self-improve without rework or rebuild.",
    },
    {
      img: businessImg4,
      heading: "Faster Time-to-Value Execution",
      description: "From idea to deployment, we move quickly- delivering impact in weeks, not years.",
    },
    {
      img: businessImg5,
      heading: "Transparent Outcomes. Measurable ROI.",
      description: "You always know what AI delivers- reduced effort, faster decisions, lower cost, higher output. ",
    },
  ],
};
export const EmbededbusinessData = {
  title: "WHY BUSINESSES CHOOSE ALCYONE TECHNOLOGIES",
  description: "Enterprises trust us because we deliver embedded systems that are robust, scalable, and engineered for real-world performance.",
  items: [
    {
      img: businessImg1,
      heading: "Precision-Driven Hardware",
      description: "Every PCB is optimized for signal integrity, durability, and smooth manufacturability.",
    },
    {
      img: businessImg2,
      heading: "End-to-End Expertise",
      description: "PCB, firmware, and IoT delivered under one engineering team for consistency and speed.",
    },
    {
      img: businessImg3,
      heading: "Reliable, Tested Firmware",
      description: "Stable, modular code validated to perform under real-world load and changing conditions.",
    },
    {
      img: businessImg4,
      heading: "Security by Design",
      description: "Encrypted firmware, secure boot, and protected OTA updates built into every system.",
    },
    {
      img: businessImg5,
      heading: "Dedicated Engineering Support",
      description: "Responsive teams available in IST and global time zones to support your product whenever needed.",
    },
  ],
};
export const ItOpreationbusinessData = {
  title: "WHY LEADERS PARTNER WITH ALCYONE ",
  description: "We deliver intelligent, resilient, and future-ready IT operations that keep your business running smoothly and performing at its peak.",
  items: [
    {
      img: businessImg1,
      heading: "Strategy-Led IT Operations",
      description: "IT built with intention- aligned to your roadmap, optimized for long-term growth.",
    },
    {
      img: businessImg2,
      heading: "Integrated Digital Operations",
      description: "Infra, apps, workplace, and cloud- one unified enterprise digital services ecosystem.",
    },
    {
      img: businessImg3,
      heading: "Performance You Can Measure",
      description: "Continuous optimization improves uptime, speed, and operational efficiency.",
    },
    {
      img: businessImg4,
      heading: "Security at Every Layer",
      description: "Modern zero-trust controls, compliance readiness, and proactive threat prevention.",
    },
    {
      img: businessImg5,
      heading: "Always-On Engineering Support",
      description: "Expert teams available across regions, ensuring issues are solved before they impact you.",
    },
  ],
};
export const DigitalSoftwarebusinessData = {
  title: "WHY BUSINESSES TRUST ALCYONE FOR DIGITAL SOFTWARE",
  description: "We create modern digital software solutions that simplify complexity, improve usability, and support sustainable business transformation.",
  items: [
    {
      img: businessImg1,
      heading: "Outcome-Focused Software",
      description: "Solutions are designed around clear business goals, not just features or code delivery.",
    },
    {
      img: businessImg2,
      heading: "User-Ready Experiences",
      description: " Interfaces are intuitive, accessible, and built to drive adoption from day one.",
    },
    {
      img: businessImg3,
      heading: "Scalable Architecture",
      description: " Applications are structured to evolve smoothly as users, data, and demands grow.",
    },
    {
      img: businessImg4,
      heading: "Clean, Maintainable Builds",
      description: "Well-structured codebases reduce technical debt and support faster enhancements.",
    },
    {
      img: businessImg5,
      heading: "Continuous Improvement Mindset",
      description: "Software is designed to adapt, improve, and stay relevant as business needs change.",
    },
  ],
};
export const AnalyticsbusinessData = {
  title: "WHY ENTERPRISES TRUST ALCYONE FOR DATA ANALYTICS ",
  description: "Organizations partner with us to transform enterprise data into strategic intelligence that drives clarity, confidence, and measurable business impact.",
  items: [
    {
      img: businessImg1,
      heading: "Strategy-Driven Analytics",
      description: "Analytics initiatives designed around business priorities, decision frameworks, and long-term outcomes.",
    },
    {
      img: businessImg2,
      heading: "Unified Data Expertise ",
      description: "A single, accountable team managing data platforms, analytics, and insight delivery end-to-end.",
    },
    {
      img: businessImg3,
      heading: "Insights That Drive Action",
      description: "Clear, decision-ready intelligence that enables faster responses and better outcomes.",
    },
    {
      img: businessImg4,
      heading: "Scalable Analytics Architecture ",
      description: "Modern data foundations built to support performance, growth, and evolving enterprise demands.",
    },
    {
      img: businessImg5,
      heading: "Trusted Data Governance",
      description: "Enterprise-grade controls that ensure data accuracy, security, and regulatory confidence.",
    },
  ],
};
export const EnterprisebusinessData = {
  title: "WHY ENTERPRISES CHOOSE OUR PLATFORM SERVICES",
  description: "We deliver modern, scalable enterprise platforms that simplify applications, integration, and long-term digital growth.",
  items: [
    {
      img: businessImg1,
      heading: " Strategy-Driven Platform Services",
      description: "Platform solutions aligned to your business roadmap and modernization goals.",
    },
    {
      img: businessImg2,
      heading: "Unified Application & Platform Ecosystem",
      description: "Applications, platforms, and integrations working together across the enterprise.",
    },
    {
      img: businessImg3,
      heading: "Scalable Platform Engineering",
      description: "Cloud-native engineering that improves performance, reliability, and scalability.",
    },
    {
      img: businessImg4,
      heading: "Secure-by-Design Platforms",
      description: "Built-in security, governance, and compliance across enterprise platforms.",
    },
    {
      img: businessImg5,
      heading: "Always-On Platform Support",
      description: "Proactive monitoring and managed support for reliable platform operations.",
    },
  ],
};
// Business-Data////////////////////////////////////////////////////////////////////////////////////////

//FAQ's-Data//////////////////////
export const faqCloudData = [
  {
    question: "How can I reduce my cloud costs without losing performance?",
    answer: "You can lower cloud costs by right-sizing workloads, removing unused resources, and using automation for scaling. Cost-optimization tools and managed monitoring also help control spend while keeping performance steady. "
  },
  {
    question: "What happens if my cloud provider goes down?",
    answer: "You can lower cloud costs by right-sizing workloads, removing unused resources, and using automation for scaling. Cost-optimization tools and managed monitoring also help control spend while keeping performance steady. "
  },
  {
    question: "How can I keep my data secure in multiple clouds?",
    answer: "You can lower cloud costs by right-sizing workloads, removing unused resources, and using automation for scaling. Cost-optimization tools and managed monitoring also help control spend while keeping performance steady. "
  },
  {
    question: "How fast can I migrate to the cloud?",
    answer: "You can lower cloud costs by right-sizing workloads, removing unused resources, and using automation for scaling. Cost-optimization tools and managed monitoring also help control spend while keeping performance steady. "
  },
  {
    question: "What's the best cloud setup for scaling my business?",
    answer: "You can lower cloud costs by right-sizing workloads, removing unused resources, and using automation for scaling. Cost-optimization tools and managed monitoring also help control spend while keeping performance steady. "
  }
];
export const faqAiData = [
  {
    question: "How can AI actually help my business grow?",
    answer: "AI reduces manual work, speeds up decision-making, improves customer experience, and uncovers insights from your data- leading to lower costs and higher output."
  },
  {
    question: "Will AI replace my workforce or support it? ",
    answer: "AI is designed to assist, not replace.It frees teams from repetitive work so they can focus on strategy, creativity, and growth.  "
  },
  {
    question: "What if AI makes errors or needs adjustment? ",
    answer: "AI learns continuously.We provide monitoring, retraining, version control, and MLOps to keep performance improving."
  },
  {
    question: "Is AI safe for sensitive business data? ",
    answer: "Yes. We deploy strict security, access control, private model environments, and compliance frameworks to protect your information at every stage. "
  },
  {
    question: "What if we don’t have structured data? ",
    answer: "Not an issue. Computer Vision and Document AI extract intelligence from PDFs, images, forms, logs, and unstructured files to make data usable. "
  }
];
export const faqEmbededData = [
  {
    question: "How do I know if my product needs custom firmware instead of off-the-shelf solutions?",
    answer: "If your device requires real-time control, unique hardware behavior, secure communication, or long-term stability, you need custom firmware. Off-the-shelf options often fail in performance, security, or scalability."
  },
  {
    question:"Can you fix or optimize firmware built by another team or vendor?",
    answer: "Yes. We audit your existing firmware, identify crashes, timing issues, connectivity failures, and security risks, then stabilize and optimize it without redesigning your entire hardware."
  },
  {
    question:" How early should embedded engineers get involved in hardware development? ",
    answer:"As early as possible. Firmware and hardware must align. Early involvement prevents signal issues, EMI problems, timing mismatches, and costly redesigns later in production."
  },
  {
    question:"What if my device needs updates after manufacturing?",
    answer:"We enable OTA (over-the-air) updates so you can deploy new features, fixes, or security patches without requiring physical access or device recalls."
  },
  {
    question:"Do you support low-power devices or battery-operated products?",
    answer:"Yes. We optimize firmware loops, sensor timings, sleep modes, and communication patterns to significantly extend battery life."
  },
  {
    question:"Can you integrate my embedded device with AWS IoT, Azure IoT, or GCP?",
    answer:"Absolutely. We integrate devices with all major cloud IoT platforms, enabling telemetry, alerts, dashboards, and remote monitoring. "
  },
  {
    question: "What industries benefit most from embedded software development?",
    answer:"Industrial IoT, automation, consumer electronics, home automation, EV/automotive, wearables, energy, and medical devices- anywhere reliability and real-time performance matter."
  }
];
export const faqItopreationData = [
  {
    question: "How do I know if my product needs custom firmware instead of off-the-shelf solutions?",
    answer: "If your device requires real-time control, unique hardware behavior, secure communication, or long-term stability, you need custom firmware. Off-the-shelf options often fail in performance, security, or scalability."
  },
  {
    question:"Can you fix or optimize firmware built by another team or vendor?",
    answer: "Yes. We audit your existing firmware, identify crashes, timing issues, connectivity failures, and security risks, then stabilize and optimize it without redesigning your entire hardware."
  },
  {
    question:" How early should embedded engineers get involved in hardware development? ",
    answer:"As early as possible. Firmware and hardware must align. Early involvement prevents signal issues, EMI problems, timing mismatches, and costly redesigns later in production."
  },
  {
    question:"What if my device needs updates after manufacturing?",
    answer:"We enable OTA (over-the-air) updates so you can deploy new features, fixes, or security patches without requiring physical access or device recalls."
  },
  {
    question:"Do you support low-power devices or battery-operated products?",
    answer:"Yes. We optimize firmware loops, sensor timings, sleep modes, and communication patterns to significantly extend battery life."
  },
  {
    question:"Can you integrate my embedded device with AWS IoT, Azure IoT, or GCP?",
    answer:"Absolutely. We integrate devices with all major cloud IoT platforms, enabling telemetry, alerts, dashboards, and remote monitoring. "
  },
  {
    question: "What industries benefit most from embedded software development?",
    answer:"Industrial IoT, automation, consumer electronics, home automation, EV/automotive, wearables, energy, and medical devices- anywhere reliability and real-time performance matter."
  }
];
export const faqDigitalSoftwareData = [
  {
    question: "What does “digital software solutions” actually include for a business?",
    answer: "Digital software solutions cover strategy, design, development, modernization, and integration of software that improves how a business operates, serves customers, and scales digitally."
  },
  {
    question:"How are digital software solutions different from custom software development? ",
    answer: "Custom software focuses on building an app. Digital software solutions focus on business outcomes, combining software, data, automation, and integration to drive real transformation. "
  },
  {
    question:"Are digital software solutions suitable for non-tech teams? ",
    answer:"Absolutely. Today’s solutions prioritize usability, automation, and intuitive design so business users can benefit without deep technical knowledge. "
  },
  {
    question:"How do digital software solutions improve customer experience? ",
    answer:"They enable faster applications, smoother user journeys, personalized interactions, and reliable performance across web, mobile, and enterprise platforms."
  },
  {
    question:"Who should invest in digital software solutions?",
    answer:"Organizations looking to modernize operations, scale efficiently, improve customer experience, or stay competitive in a digital-first market benefit the most from digital software solutions. "
  }
];
export const faqDataAnalytics = [
  {
    question: "What are data analytics services, and how do they help businesses? ",
    answer: "Data analytics services help organizations collect, process, and analyze data to uncover patterns, trends, and insights that support smarter business decisions, efficiency, and growth. "
  },
  {
    question:"How are data analytics and business intelligence different?",
    answer: "Data analytics focuses on analyzing raw and structured data for insights, while business intelligence emphasizes reporting, dashboards, and performance visibility for decision-makers. Together, they provide a complete view."
  },
  {
    question:"What types of data analytics services do enterprises typically need?",
    answer:"Most enterprises need a mix of descriptive analytics, diagnostic analytics, predictive analytics, real-time analytics, and advanced reporting to support both operational and strategic goals. "
  },
  {
    question:"What is the role of cloud in modern data analytics?",
    answer:"Cloud platforms enable scalable data storage, faster processing, real-time analytics, and cost-efficient infrastructure without heavy on-premise dependencies."
  },
  {
    question:"How do I choose the right data analytics service provider? ",
    answer:"Look for expertise in enterprise analytics, integration capability, data security practices, scalable architecture, and a strong understanding of business outcomes—not just tools. "
  }
];
export const faqDataEnterprise = [
  {
    question: "What are Enterprise Platform Services?",
    answer: "Enterprise Platform Services help organizations design, modernize, integrate, and manage core business platforms such as applications, data systems, and digital workflows. These services ensure scalability, performance, security, and long-term platform reliability across the enterprise."
  },
  {
    question:"Who should invest in Enterprise Platform Services?",
    answer: "Enterprise Platform Services are ideal for organizations dealing with legacy systems, fragmented applications, integration challenges, or scalability issues, especially enterprises planning modernization, cloud adoption, or long-term digital growth."
  },
  {
    question:"What platforms are typically covered under Enterprise Platform Services?",
    answer:"These services commonly support platforms such as SAP, ServiceNow, Salesforce, Microsoft platforms, cloud-native architectures, data platforms, and enterprise integration tools, depending on business needs and industry requirements."
  },
  {
    question:"What problems do Enterprise Platform Services solve?",
    answer:"They address common enterprise challenges such as fragmented systems, legacy platform limitations, complex integrations, high operational overhead, and lack of scalability for digital transformation."
  },
  {
    question:"Why do enterprises need platform engineering services?",
    answer:"Platform engineering enables enterprises to build scalable, cloud-native platforms that improve reliability, reduce technical debt, and accelerate application development through standardized architectures and automation."
  }
];
//FAQ's-Data//////////////////////

//Platform-Data-Start//////////////////////
// export const cloudPlatformData = {
//   centerText: "cloud",
//   title: "Cloud Platforms We Specialize In",
//   description: "Our engineers are certified across all major platforms, ensuring your business gets a cloud that performs, scales, and delivers.",
//   platforms: [
//   {
//     img: cloudImg1,
//     title: "AWS (Amazon Web Services)",
//     heading: "Built for scale, speed, and flexibility.",
//     desc: "Whether you're launching apps or managing enterprise workloads, AWS gives you the freedom to build and grow without limits.",
//     aos: "fade-right"
//   },
//   {
//     img: cloudImg2,
//     title: "Microsoft Azure",
//     heading: "Seamless, secure, and perfect for Microsoft-driven environments.",
//     desc: "Ideal for businesses that want smooth integration and enterprise-ready cloud performance.",
//     aos: "fade-right"
//   },
//   {
//     img: cloudImg3,
//     title: "Google Cloud Platform (GCP)",
//     heading: "The smartest choice for data, AI, and analytics.",
//     desc: "GCP helps you innovate faster with powerful machine learning and a global, reliable network.",
//     aos: "fade-right"
//   },
//   {
//     img: cloudImg4,
//     title: "Hybrid Cloud",
//     heading: "The best of on-prem and cloud combined.",
//     desc: "Run sensitive workloads locally while leveraging cloud agility where it matters.",
//     aos: "fade-left"
//   },
//   {
//     img: cloudImg5,
//     title: "Private Cloud",
//     heading: "A fully controlled, dedicated cloud environment.",
//     desc: "Great for teams that need higher security, compliance, and custom setups.",
//     aos: "fade-left"
//   },
//   {
//     img: cloudImg6,
//     title: "Multi-Cloud",
//     heading: "Your freedom to choose and optimize.",
//     desc: "Use AWS, Azure, GCP, and private cloud together for better performance and zero vendor lock-in.",
//     aos: "fade-left"
//   }
// ]
// };
//Platform-Data-End//////////////////////

//Counter-Data-Start//////////////////////
export const countersDataCloud = {
  description: "Effortlessly migrate your business data to the cloud with enhanced security.",
  buttonText: 'get started',
  buttonLink: '/contact',
  counters: [
    { value: 37, suffix: "%", text: "Cloud apps perform better." },
    { value: 45, suffix: "%", text: "Savings on cloud consumption." },
    { value: 70, suffix: "%", text: "Productivity surge for IT professionals." },
    { value: 99.9, suffix: "%", text: "Uninterrupted business with max uptime." },
    { value: 100, suffix: "%", text: "Guaranteed data integrity and security." }
  ]
};
export const countersDataAiml = {
  description: "Effortlessly migrate your business data to the cloud with enhanced security.",
  buttonText: 'get started',
  buttonLink: '/contact',
  counters: [
    { value: 42, suffix: "%", text: "Revenue growth with smart insights." },
    { value: 57, suffix: "%", text: "Costs reduced by streamlining opreations." },
    { value: 90, suffix: "%", text: "Customer satisfaction with personalized experiences" },
    { value: 100, suffix: "%", text: "Security enhanced with data protection" },
  ]
};
export const countersDataAbout = {  
  counters: [
      { value: 50, suffix: "+", text: "team members" },
      { value: 300, suffix: "+", text: "completed projects" },
      { value: 10, suffix: "+", text: "years in the industry" },
  ]
};
export const countersDataEmbeded = {
  description: "Build smarter embedded systems with reliable, production-ready engineering.",
  buttonText: 'get started',
  buttonLink: '/contact',
  counters: [
      { value: 35, suffix: "%", text: "Faster embedded product launch cycles." },
      { value: 50, suffix: "%", text: "Reduction in field failures and defects." },
      { value: 70, suffix: "%", text: "Improvement in device stability and uptime." },
      { value: 99.5, suffix: "%", text: "Reliable real-time performance in production." },
      { value: 100, suffix: "%", text: "Secure firmware with protected updates." },
  ]
};
export const countersDataItOpreation = {
  description: "Elevate your IT operations with enterprise-grade precision and stability.",
  buttonText: 'get started',
  buttonLink: '/contact',
  counters: [
      { value: 42, suffix: "%", text: "IT incidents resolved faster." },
      { value: 51, suffix: "%", text: "Reduction in operational overhead." },
      { value: 68, suffix: "%", text: "Productivity boost across IT & support teams." },
      { value: 99.95, suffix: "%", text: "System uptime with proactive monitoring." },
      { value: 100, suffix: "%", text: "Policy-driven security and compliance coverage." },
  ]
};
export const countersDataDigitalSoftware = {
  description: "Design, build, and evolve software without slowing your business. ",
  buttonText: 'Talk to Experts',
  buttonLink: '/contact',
  counters: [
      { value: 42, suffix: "%", text: "Faster product releases." },
      { value: 38, suffix: "%", text: "Reduction in manual workflows." },
      { value: 65, suffix: "%", text: "Improved user adoption rates." },
      { value: 99.9, suffix: "%", text: "Application availability at scale." },
      { value: 100, suffix: "%", text: "Secure, compliant software delivery." },
  ]
};
export const countersDataAnalytics = {
  description: "Turn enterprise data into clear, confident decisions with secure, scalable analytics.",
  buttonText: 'Talk to Experts',
  buttonLink: '/contact',
  counters: [
      { value: 32, suffix: "%", text: "Faster access to actionable insights." },
      { value: 41, suffix: "%", text: " Reduction in reporting and analysis effort." },
      { value: 68, suffix: "%", text: "Improved decision speed across teams." },
      { value: 99.9, suffix: "%", text: "Reliable analytics with enterprise-grade accuracy." },
      { value: 100, suffix: "%", text: "Trusted data governance and compliance readiness." },
  ]
};
export const countersDataEnterprise = {
  description: "Modernize, integrate, and scale your enterprise platforms with confidence.",
  buttonText: 'Talk to Platform Experts',
  buttonLink: '/contact',
  counters: [
      { value: 40, suffix: "%", text: "Improved performance across modernized enterprise applications." },
      { value: 35, suffix: "%", text: "Reduction in platform complexity through unified integration." },
      { value: 60, suffix: "%", text: "Faster delivery enabled by cloud-native platform engineering." },
      { value: 99.9, suffix: "%", text: "Platform availability with resilient, managed enterprise platforms." },
      { value: 100, suffix: "%", text: "Secure integration with built-in governance and compliance." },
  ]
};
//Counter-Data-End//////////////////////

//ProblemSolution-Data-Start//////////////////////
export const problemSolutionDataCloud = {
  title: "Your Cloud, Simplified- Real Problems. Real Solutions.",
  description:
    "From migration stress to daily cloud chaos we turn complex problems into simple, scalable solutions.",

  tabs: [
    {
      id:"cloud_problem_one",
      label:"Cloud Costs Out of Control",
      problem: "Bills keep rising. Usage is complex. You’re paying for resources you don’t even use.",
      solution:"We right-size your workloads, remove waste, and set up smart cost-optimization tools so you only pay for what you need- and see exactly where every dollar goes."
    },
    {
      id:"cloud_problem_two",
      label:"Old Systems, Slow Growth",
      problem:
        "Legacy apps make innovation hard and upgrades painful.",
      solution:"We modernize your systems using containers, microservices, and serverless tech- boosting speed, security, and agility without breaking what already works."
    },
    {
      id:"cloud_problem_three",
      label:"Downtime or Data Loss Fears",
      problem: "Every minute of downtime means lost business- and lost trust.",
      solution:"With DRaaS (Disaster Recovery as a Service) and real-time monitoring, your systems stay up, backed up, and recover instantly. Always-on becomes your new normal."
    },
    {
      id:"cloud_problem_four",
      label:"Multi-Cloud Chaos",
      problem: "Multiple platforms. Too many dashboards. No single view of performance.",
      solution:"We unify everything under one clean interface. You’ll get clear visibility, central control, and proactive alerts- across AWS, Azure, and GCP."
    },
    {
      id:"cloud_problem_five",
      label:"Security and Compliance Worries",
      problem: "Data privacy laws and cyber threats never stop changing.",
      solution:"Security is built in, not bolted on. We enforce zero-trust access, encryption, IAM, and align with ISO 27001, GDPR, and HIPAA to keep your data safe and compliant."
    },
    {
      id:"cloud_problem_six",
      label:"Cloud ROI Falling Flat",
      problem: "You invested in the cloud but aren’t seeing real business value.",
      solution:"We make your cloud measurable and profitable- with continuous optimization, performance benchmarking, and automation that turn cloud spend into tangible growth."
    }
  ]
};
export const problemSolutionDataAiml = {
  title: "YOUR BUSINESS, INTELLIGENTLY AUTOMATED REAL PROBLEMS. AI-DRIVEN SOLUTIONS. ",
  description:"From repeated manual tasks to slow decisions- we turn complex operational challenges into scalable, self-improving AI systems.",
  tabs: [
    {
      id:"DigSoftware_problem_one",
      label:"Too Much Manual Work ",
      problem: "Teams waste hours on repetitive tasks and approvals. Work moves slowly. Output depends on human bandwidth.",
      solution:"We automate workflows with AI + RPA to eliminate bottlenecks, cut effort, and execute work 10x faster with zero manual friction."
    },
    {
      id:"DigSoftware_problem_two",
      label:"Decisions Aren’t Data-Driven",
      problem:"Business choices lack data-backed clarity. Forecasts fail. Risk is reactive, not predictive.",
      solution:"Predictive AI models forecast demand, detect anomalies, and guide smart decisions — with accuracy you can rely on."
    },
    {
      id:"DigSoftware_problem_three",
      label:"Support and Content Don’t Scale",
      problem: "Documentation, chats, and responses take time. Support queues grow. Output never meets demand.",
      solution:"Generative AI handles queries, writes content, summarizes data, and serves answers instantly- internally & customer-facing."
    },
    {
      id:"DigSoftware_problem_four",
      label:"Data Is Messy and Hard to Use",
      problem: "Invoices, PDFs, images, CCTV feeds- insight is buried and unreadable without human effort.",
      solution:"Computer Vision + Document AI extract, classify, and convert raw data into structured insight in seconds."
    },
    {
      id:"DigSoftware_problem_five",
      label:"Systems Are Complex to Modernize",
      problem: "Legacy systems, scattered tools, unclear ROI- execution feels risky, not scalable.",
      solution:"We integrate AI into existing systems, define your roadmap, and deploy solutions that scale without replacing infrastructure."
    },
    {
      id:"DigSoftware_problem_six",
      label:"Operations Need Constant Fixing",
      problem: "Processes degrade over time. Errors repeat. Performance depends on constant oversight.",
      solution:"We build self-optimizing AI systems with monitoring and MLOps to learn, improve, and correct themselves over time."
    }
  ]
};
export const problemSolutionDataEmbeded = {
  title: "YOUR DEVICES, REDEFINED-REAL ISSUES. REAL FIXES.",
  description:"From unstable firmware to unreliable connectivity- we turn real-world device challenges into stable, production-ready embedded systems.",
  tabs: [
    {
      id:"DigSoftware_problem_one",
      label:" Firmware Crashes or Freezes",
      problem: "Devices restart, lag, or hang when put under load.",
      solution:"We build stable firmware with safe task control and watchdog protection so your device runs smoothly, without crashing."
    },
    {
      id:"DigSoftware_problem_two",
      label:"IoT Connectivity Fails in the Field",
      problem:"Your device drops signals, loses data, or disconnects often. ",
      solution:"We design reliable wireless protocols with retry logic and secure data handling so your connection stays stable."
    },
    {
      id:"DigSoftware_problem_three",
      label:"Prototype Works, Production Doesn’t",
      problem:"Everything runs fine in testing, but fails after manufacturing.",
      solution:"We tune firmware for timing, EMI, and real-world conditions so your product performs the same in production as it did in the lab."
    },
    {
      id:"DigSoftware_problem_four",
      label:" Device Security Isn’t Strong",
      problem: "Firmware can be copied, accessed, or modified.",
      solution:"We secure your system with encrypted firmware, secure boot, and protected OTA updates so your product cannot be cloned."
    },
    {
      id:"DigSoftware_problem_five",
      label:"Troubleshooting is Hard After Deployment",
      problem: "You can’t diagnose issues unless the device is physically inspected.",
      solution:"We build remote monitoring and diagnostics so you can see health, logs, and alerts from anywhere."
    },
    {
      id:"DigSoftware_problem_six",
      label:"Battery Drains Faster Than Expected",
      problem: "Power usage is higher than planned, reducing device life.",
      solution:"We optimize firmware, reduce unnecessary activity, and schedule communication to extend battery performance."
    }
  ]
};
export const problemSolutionDataItOpreation = {
  title: "SIMPLIFY YOUR IT- REAL ROADBLOCKS. REAL RESULTS.",
  description:"From operational bottlenecks to visibility issues, we turn complex IT challenges into stable, predictable, and scalable outcomes.",
  tabs: [
    {
      id:"DigSoftware_problem_one",
      label:"Shadow IT & Unapproved Tools",
      problem: "Teams adopt their own apps without IT approval, creating security risks, data silos, and inconsistent operations.",
      solution:"We identify hidden tools, consolidate platforms, enforce governance, and secure every application- approved or not, restoring full IT control across your enterprise IT services landscape."
    },
    {
      id:"DigSoftware_problem_two",
      label:"Slow User Support & Ticket Backlogs",
      problem:"Support teams struggle with repeated issues, long ticket queues, and delayed responses that frustrate employees.",
      solution:"We automate ticket routing, build intelligent self-service systems, and streamline resolution workflows to speed up support dramatically using smart IT service delivery practices."
    },
    {
      id:"DigSoftware_problem_three",
      label:"Inefficient Resource Utilization",
      problem:"Servers run underused, storage is wasted, and licenses sit idle- driving unnecessary IT costs.",
      solution:"We analyze workloads, optimize capacity, and eliminate waste so your resources perform efficiently at the lowest possible cost using proven enterprise IT solutions."
    },
    {
      id:"DigSoftware_problem_four",
      label:"Lack of End-to-End Visibility",
      problem: "IT teams can’t see performance across apps, networks, and cloud systems, making issues hard to detect before they grow.",
      solution:"We implement unified observability dashboards that track every component in real time- helping you fix problems before they impact users and supporting enterprise-wide digital ops transformation."
    },
    {
      id:"DigSoftware_problem_five",
      label:"Change Management Chaos",
      problem: "Unplanned changes, poor documentation, and risky deployments lead to outages and inconsistencies across environments. ",
      solution:"We bring structured change control, automated approvals, and safe rollout frameworks to reduce risk and ensure smooth updates."
    },
    {
      id:"DigSoftware_problem_six",
      label:"No Predictive Insights for IT Decisions",
      problem: "Operations rely on reactive fixes rather than proactive planning, causing repeated issues and inefficient scaling.",
      solution:"With AIOps and analytics, we predict failures, detect anomalies early, and give you actionable insights to plan IT growth with confidence and accelerate digital enterprise services maturity."
    }
  ]
};
export const problemSolutionDataDigitalSoftware = {
  title: "DIGITAL SOFTWARE, REIMAGINED",
  description:"REAL ISSUES. WORKING SOLUTIONS.",
  tabs: [
    {
      id:"DigSoftware_problem_one",
      label:"Software Can’t Scale",
      problem: "As usage grows, applications slow down, break under load, and become expensive to maintain.",
      solution:"We build scalable digital software architectures that grow smoothly with users, data, and business demand- without rework."
    },
    {
      id:"DigSoftware_problem_two",
      label:"Systems Don’t Connect",
      problem:"Multiple tools, platforms, and applications don’t talk to each other, creating silos and manual work.",
      solution:"We design integrated software ecosystems with clean APIs and workflows, so data, systems, and teams stay connected."
    },
    {
      id:"DigSoftware_problem_three",
      label:"Delivery Is Too Slow",
      problem:"Releases take weeks or months, blocking innovation and delaying business outcomes.",
      solution:"We streamline development with modern engineering practices to deliver faster releases without sacrificing quality."
    },
    {
      id:"DigSoftware_problem_four",
      label:"User Experience Feels Broken",
      problem: "Applications are hard to use, inconsistent, or frustrating for customers and internal teams.",
      solution:"We design user-focused digital experiences that are simple, intuitive, and aligned with real user behavior."
    },
    {
      id:"DigSoftware_problem_five",
      label:" Legacy Apps Hold You Back",
      problem: "Old applications are costly, rigid, and risky to change- yet critical to operations.",
      solution:"We modernize legacy software step by step, improving performance and flexibility without disrupting the business."
    },
    {
      id:"DigSoftware_problem_six",
      label:"Digital ROI Is Unclear ",
      problem: "Software investments don’t clearly show value, impact, or measurable business returns.",
      solution:"We align digital software solutions with clear business outcomes- efficiency, growth, and long-term value."
    }
  ]
};
export const problemSolutionDataAnalytics = {
  title: "Your Data, Decoded- Real Insight. Real Impact.",
  description:"From disconnected data to unclear insights, we turn analytics challenges into reliable intelligence that helps businesses move with confidence. ",
  tabs: [
    {
      id:"DataAnalytics_problem_one",
      label:"Data Everywhere, Insight Nowhere ",
      problem: "Business data sits across multiple systems, tools, and teams, making it difficult to see the full picture or trust what you’re seeing.",
      solution:"We bring data together into a unified analytics foundation that delivers a single, consistent view of your business."
    },
    {
      id:"DataAnalytics_problem_two",
      label:"Dashboards That Don’t Drive Action",
      problem:"Reports are generated, but they don’t clearly support decisions or highlight what truly needs attention.",
      solution:"We design analytics that focus on business priorities, turning data into insights teams can act on immediately."
    },
    {
      id:"DataAnalytics_problem_three",
      label:"Insights Arrive Too Late ",
      problem:"Slow data processing delays reporting, causing missed opportunities and reactive decision-making.",
      solution:"We enable faster analytics pipelines so insights are available when decisions need to be made."
    },
    {
      id:"DataAnalytics_problem_four",
      label:"Analytics Tools No One Uses",
      problem: "Complex analytics platforms limit adoption, leaving valuable insights underutilized.",
      solution:"We create intuitive, self-service analytics experiences that make data accessible to both technical and business users."
    },
    {
      id:"DataAnalytics_problem_five",
      label:"Lack of Confidence in Data",
      problem: "Inconsistent numbers and unclear definitions reduce trust in analytics outputs.",
      solution:"We establish strong data quality and governance practices to ensure accuracy, reliability, and confidence in every insight."
    },
    {
      id:"DataAnalytics_problem_six",
      label:" Analytics That Can’t Keep Up",
      problem: "As data volumes and demands grow, existing analytics systems struggle with performance and cost.",
      solution:"We modernize analytics architectures to scale efficiently while maintaining performance and cost control."
    }
  ]
};
export const problemSolutionDataEnterprise = {
  title: "Simplifying Enterprise Platforms- From Complexity to Clarity. ",
  description:"From application complexity to platform silos, we turn enterprise platform challenges into scalable, high-performance digital solutions.",
  tabs: [
    {
      id:"DataEnterprise_problem_one",
      label:"Disconnected Enterprise Applications",
      problem: "Enterprise applications run in silos, limiting visibility and slowing business processes.",
      solution:"We deliver enterprise application services that unify applications and enable seamless platform integration across systems."
    },
    {
      id:"DataEnterprise_problem_two",
      label:"Legacy Platforms Holding You Back",
      problem:"Outdated platforms increase technical debt and restrict scalability and innovation.",
      solution:"Our platform engineering services modernize enterprise platforms using cloud-native architecture and scalable engineering practices."
    },
    {
      id:"DataEnterprise_problem_three",
      label:" Complex System Integration",
      problem:"Integrating applications and data across platforms is costly and difficult to manage.",
      solution:"We implement API-led enterprise integration services to connect systems, automate workflows, and improve operational efficiency."
    },
    {
      id:"DataEnterprise_problem_four",
      label:"High Platform Management Effort",
      problem: "Maintaining enterprise platforms requires constant monitoring, support, and optimization.",
      solution:"Our managed enterprise platform services ensure reliability, performance, and continuous improvement across critical platforms."
    },
    {
      id:"DataEnterprise_problem_five",
      label:"Limited Agility for Business Change",
      problem: "Rigid platforms struggle to adapt to evolving business and digital transformation needs.",
      solution:"We deliver enterprise platform modernization solutions that increase agility and support scalable digital operations.."
    },
    {
      id:"DataEnterprise_problem_six",
      label:"Platforms Not Built for Scale",
      problem: "Enterprise platforms fail to support growth, performance demands, and future workloads.",
      solution:"We design digital platform solutions that scale securely, integrate easily, and support long-term enterprise growth."
    }
  ]
};
//ProblemSolution-Data-End//////////////////////

//SmartEng-Data-Start//////////////////////
  export interface SmartEngItem {
    title: string;
    description: string;
  }
  export interface SmartEngDataType {
    heading: string;
    subHeading: string;
    description: string;
    items: SmartEngItem[];
  }
  export const CloudsmartEngData: SmartEngDataType = {
    heading: "Smart Engineering for a",
    subHeading: "Future-Proof Cloud",
    description: 'We combine automation, AI, and DevOps to make your cloud intelligent, secure, and resilient',
    items: [
      {
        title: "CI/CD & Infrastructure as Code",
        description: "Automate deployments with speed and accuracy.",
      },
      {
        title: "Business Continuity & DRaaS",
        description: "Protect your operations with instant recovery.",
      },
      {
        title: "Cloud Optimization",
        description: "Continuous cost and performance improvement.",
      },
      {
        title: "Advanced Networking",
        description: "Low latency, secure traffic flow, and high availability.",
      },
    ],
  };
  export const AimlsmartEngData: SmartEngDataType = {
    heading: "INTELLIGENT ENGINEERING FOR",
    subHeading: "THE AI-POWERED ENTERPRISE ",
    description: 'We help businesses digitize execution, elevate productivity, and unlock autonomous growth with AI.',
    items: [
      {
        title: "Smarter Workflow Automation",
        description: "Replace manual effort with intelligent execution.",
      },
      {
        title: "Instant Knowledge Assistanc",
        description: "Answers delivered fast through AI intelligence.",
      },
      {
        title: "Intelligent Data Processing",
        description: "Unstructured information turned into usable insight.",
      },
      {
        title: "Self-Optimizing Operations",
        description: " Systems adapt, improve, and scale continuously.",
      },
    ],
  };
  export const EmbededsmartEngData: SmartEngDataType = {
    heading: "SMART EMBEDDED ENGINEERING FOR",
    subHeading: "MODERN PRODUCTS",
    description: 'We build intelligent embedded systems that scale efficiently and perform reliably in production environments.',
    items: [
      {
        title: " Accelerated Product Launches",
        description: "Rapid firmware delivery with proven frameworks and reusable libraries.",
      },
      {
        title: "Production-Ready Firmware",
        description: "Built for streamlined flashing, factory testing, and smooth manufacturing.",
      },
      {
        title: "Modular, Scalable Architecture",
        description: "Add features and updates without disrupting existing performance.",
      },
      {
        title: "Compliance-Driven Engineering ",
        description: "EMI/EMC, safety, and wireless certification support built into the design.",
      },
    ],
  };
  export const ItOpreationsmartEngData: SmartEngDataType = {
    heading: "TURNING COMPLEX ",
    subHeading: "IT OPERATIONS INTO SMOOTH SYSTEMS",
    description: 'We combine automation, analytics, and intelligent workflows to make your IT operations stable, secure, and built for long-term resilience',
    items: [
      {
        title: "Intelligent Incident Automation",
        description: "Automated detection and response for faster, uninterrupted operations.",
      },
      {
        title: "Enterprise Continuity & Recovery",
        description: "Instant failover and secure backups to keep critical services protected.",
      },
      {
        title: "Adaptive Performance Tuning",
        description: "Real-time optimization and peak efficiency driven by IT infrastructure optimization.",
      },
      {
        title: " Zero-Trust Network Control",
        description: "Secure, high-availability access engineered for modern enterprises.",
      },
    ],
  };
  export const DigitalSoftwaresmartEngData: SmartEngDataType = {
    heading: "SMART SOFTWARE ENGINEERING FOR",
    subHeading: "DIGITAL GROWTH",
    description: 'We build adaptable, user-first software that helps businesses move fast without disrupting what already works. ',
    items: [
      {
        title: "Product Clarity Engineering",
        description: "Turn ideas into clearly defined, build-ready software outcomes.",
      },
      {
        title: "Modular System Design",
        description: "Software structured to evolve, expand, and adapt without rework.",
      },
      {
        title: "Integration-Ready Platforms",
        description: "Applications built to connect smoothly with tools, data, and ecosystems.",
      },
      {
        title: "Lifecycle-Driven Delivery",
        description: "Software planned, built, and improved with long-term usability in mind.",
      },
    ],
  };
  export const AnalyticsmartEngData: SmartEngDataType = {
    heading: "SMART ANALYTICS FOR  ",
    subHeading: "DATA-DRIVEN ENTERPRISES",
    description: 'Turning complex data into reliable insights that power faster decisions, measurable outcomes, and sustainable business value.',
    items: [
      {
        title: "Decision Intelligence",
        description: "Clear insights that support confident business decisions.",
      },
      {
        title: "Data Readiness",
        description: " Clean, governed data built for analytics accuracy.",
      },
      {
        title: "Insight Automation",
        description: " Automated dashboards and reports that surface what matters.",
      },
      {
        title: "Scalable Analytics",
        description: "Analytics platforms designed to grow with your business.",
      },
    ],
  };
  export const EnterprisesmartEngData: SmartEngDataType = {
    heading: "SMART ENGINEERING FOR",
    subHeading: "ENTERPRISE PLATFORMS",
    description: 'We modernize applications, strengthen platform engineering, and enable seamless enterprise integration.',
    items: [
      {
        title: " Enterprise Application Services",
        description: "Modernize and optimize applications for performance and scalability.",
      },
      {
        title: "Platform Engineering",
        description: "Build cloud-native, resilient enterprise platforms.",
      },
      {
        title: "Enterprise Integration",
        description: "Connect systems and data through secure APIs.",
      },
      {
        title: "Managed Platform Services",
        description: "Ensure reliability with continuous monitoring and optimization.",
      },
    ],
  };
//SmartEng-Data-End//////////////////////