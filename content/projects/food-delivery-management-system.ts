export interface ProjectFeature {
  id: string;
  name: string;
  description: string;
  iconName: string;
}

export interface RoleWorkflow {
  role: string;
  badge: string;
  steps: string[];
}

export interface AnatomyLayer {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  tech: string[];
}

export interface ProjectScreenshot {
  id: string;
  filename: string;
  title: string;
  caption: string;
  alt: string;
}

export interface FoodDeliveryProjectData {
  title: string;
  shortTitle: string;
  type: string;
  teamDisclaimer: string;
  designIntent: string;
  repositoryUrl: string;
  stack: {
    frontend: string[];
    backend: string[];
    database: string[];
  };
  myContribution: {
    role: string;
    points: string[];
    disclaimer: string;
  };
  roles: RoleWorkflow[];
  features: ProjectFeature[];
  anatomy: AnatomyLayer[];
  caseStudy: {
    overview: string;
    theProblem: {
      summary: string;
      points: string[];
    };
    theSolution: {
      summary: string;
      points: string[];
    };
    architecture: {
      summary: string;
      layers: {
        layer: string;
        description: string;
      }[];
    };
    development: {
      summary: string;
      points: string[];
    };
    technicalChallenges: string[]; // empty array by default
    screenshots: ProjectScreenshot[];
    results: {
      qualitative: string;
      notes: string[];
    };
    whatILearned: string[];
    futureImprovements: {
      label: string; // "Proposed future work, not implemented"
      items: string[];
    };
  };
}

export const foodDeliveryProjectData: FoodDeliveryProjectData = {
  title: "Food Delivery Management System",
  shortTitle: "FDMS",
  type: "Team Academic Project",
  teamDisclaimer: "Team project. Contribution details specified below.",
  designIntent:
    "A multi-role platform designed with the intent to support local restaurants, create delivery-related employment for local community members, and streamline food ordering operations.",
  repositoryUrl: "https://github.com/thanvithasomalaraju/FDMS-alpha-aura.git",
  stack: {
    frontend: ["HTML", "CSS", "Bootstrap", "JavaScript"],
    backend: ["Spring Boot"],
    database: ["MySQL"],
  },
  myContribution: {
    role: "Assistant Team Leader",
    points: [
      "Contributed directly to the implementation of the Restaurant Dashboard and Admin Dashboard interfaces.",
      "Worked on frontend–backend integration and frontend–database connectivity between Spring Boot services and MySQL.",
      "Managed the project's GitHub repository structure, branch organization, and version control hygiene.",
      "Helped coordinate team development tasks in the capacity of Assistant Team Leader.",
      "Focused on reducing development friction and integration errors across team modules through structured repository management and coordination.",
    ],
    disclaimer:
      "Team project. Contribution details above reflect individual responsibilities within the team effort.",
  },
  roles: [
    {
      role: "Customer",
      badge: "Consumer",
      steps: ["Browse Menu", "Place Order", "Track Order"],
    },
    {
      role: "Restaurant",
      badge: "Partner",
      steps: ["Manage Restaurant", "Manage Orders"],
    },
    {
      role: "Delivery Partner",
      badge: "Logistics",
      steps: ["Manage Delivery", "Update Order Status"],
    },
    {
      role: "Admin",
      badge: "Governance",
      steps: ["Monitor Platform", "Manage Users / Operations"],
    },
  ],
  features: [
    {
      id: "auth",
      name: "Secure Authentication",
      description: "Credential verification for authenticated system access.",
      iconName: "ShieldCheck",
    },
    {
      id: "role-login",
      name: "Role-Based Login",
      description: "Directs users to dedicated customer, partner, delivery, or admin views.",
      iconName: "Users",
    },
    {
      id: "order-mgmt",
      name: "Order Management",
      description: "Coordinates order lifecycle from initiation through preparation.",
      iconName: "ClipboardList",
    },
    {
      id: "live-tracking",
      name: "Live Order Tracking",
      description: "Status progression updates visible along delivery milestones.",
      iconName: "Navigation",
    },
    {
      id: "restaurant-mgmt",
      name: "Restaurant Management",
      description: "Menu catalog editing and incoming order status handling.",
      iconName: "Store",
    },
    {
      id: "delivery-partner-mgmt",
      name: "Delivery Partner Management",
      description: "Assignment and active status handling for delivery personnel.",
      iconName: "Bike",
    },
    {
      id: "customer-menu",
      name: "Customer Menu Browsing",
      description: "Categorized item discovery with cart selection.",
      iconName: "UtensilsCrossed",
    },
    {
      id: "admin-monitoring",
      name: "Administrative Monitoring",
      description: "Centralized oversight of all platform entities and operational status.",
      iconName: "Activity",
    },
    {
      id: "restaurant-dash",
      name: "Restaurant Dashboard",
      description: "Dedicated operational interface for kitchen and catalog managers.",
      iconName: "LayoutDashboard",
    },
    {
      id: "delivery-portal",
      name: "Delivery Portal",
      description: "Focused mobile-friendly view for couriers managing active drop-offs.",
      iconName: "Smartphone",
    },
    {
      id: "admin-dash",
      name: "Admin Dashboard",
      description: "System governance console managing accounts and system logs.",
      iconName: "ShieldAlert",
    },
  ],
  anatomy: [
    {
      id: "frontend",
      name: "Frontend Interface",
      subtitle: "Layer 01",
      description: "Semantic web interfaces providing responsive forms, item displays, and role portals.",
      tech: ["HTML", "CSS", "Bootstrap", "JavaScript"],
    },
    {
      id: "backend",
      name: "Backend Service",
      subtitle: "Layer 02",
      description: "Spring Boot application logic handling routing, requests, and data validation.",
      tech: ["Spring Boot"],
    },
    {
      id: "database",
      name: "Data Persistence",
      subtitle: "Layer 03",
      description: "Relational storage maintaining customer, merchant, driver, and transaction tables.",
      tech: ["MySQL"],
    },
    {
      id: "roles",
      name: "User Roles",
      subtitle: "Layer 04",
      description: "Strict permission boundaries partitioning four distinct system stakeholders.",
      tech: ["Customer", "Restaurant", "Delivery Partner", "Admin"],
    },
    {
      id: "dashboards",
      name: "Specialized Dashboards",
      subtitle: "Layer 05",
      description: "Dedicated operational panels tailored to restaurant menus, delivery workflows, and administration.",
      tech: ["Restaurant Dashboard", "Delivery Portal", "Admin Dashboard"],
    },
  ],
  caseStudy: {
    overview:
      "The Food Delivery Management System (FDMS) is an academic collaborative software engineering project developed to connect customers, restaurants, delivery personnel, and administrators into an integrated ordering platform. Designed with the community intent of empowering local restaurants and creating local delivery logistics opportunities, the prototype establishes end-to-end multi-stakeholder workflows.",
    theProblem: {
      summary:
        "Local restaurant operations face coordination friction between order placement, kitchen fulfillment, courier assignment, and administrative tracking without a synchronized central system.",
      points: [
        "Coordination gaps between customer placement, kitchen acknowledgment, and delivery handoffs.",
        "Need for distinct access rights preventing unauthorized visibility across different stakeholders.",
        "Absence of a centralized administrative view to observe all ongoing operational flows.",
      ],
    },
    theSolution: {
      summary:
        "A multi-tenant role-based web prototype unifying food discovery, order processing, and administrative visibility into a structured Spring Boot and MySQL architecture.",
      points: [
        "Role-partitioned access ensuring customers, restaurants, couriers, and administrators only view appropriate data.",
        "Centralized relational persistence in MySQL with clean table normalization.",
        "Dedicated dashboard interfaces tailored specifically for restaurant management and platform administration.",
      ],
    },
    architecture: {
      summary:
        "Standard multi-tier architecture decoupling web presentation, Spring Boot service endpoints, and MySQL relational persistence.",
      layers: [
        {
          layer: "Presentation Layer",
          description: "HTML, CSS, Bootstrap, and JavaScript rendering responsive views and dashboards.",
        },
        {
          layer: "Application Logic Layer",
          description: "Spring Boot services processing business validation, routing, and controller mappings.",
        },
        {
          layer: "Data Storage Layer",
          description: "MySQL relational schema structuring user accounts, food menus, orders, and delivery assignments.",
        },
      ],
    },
    development: {
      summary:
        "Developed collaboratively as an academic team project with defined division of responsibilities and git version control.",
      points: [
        "Team-based development with defined responsibilities across client views, server logic, and schema design.",
        "Managed the shared GitHub repository to integrate features from different contributors smoothly.",
        "Integrated frontend views with backend endpoints and configured database connectivity with MySQL.",
      ],
    },
    technicalChallenges: [], // Kept empty as per hard accuracy rules; UI renders tasteful editable state
    screenshots: [
      {
        id: "landing",
        filename: "landing.png",
        title: "Platform Landing Page",
        caption: "Main entry point introducing the platform and providing navigation to login and discovery portals.",
        alt: "Screenshot of the Food Delivery Management System landing page",
      },
      {
        id: "login",
        filename: "login.png",
        title: "Role-Based Authentication",
        caption: "Secure login interface directing users into customer, restaurant, delivery, or admin workflows.",
        alt: "Screenshot of the role-based login screen",
      },
      {
        id: "customer-menu",
        filename: "customer-menu.png",
        title: "Customer Menu Catalog",
        caption: "Categorized dish browsing view displaying menu details, pricing, and item ordering.",
        alt: "Screenshot of the customer menu browsing catalog",
      },
      {
        id: "restaurant-dashboard",
        filename: "restaurant-dashboard.png",
        title: "Restaurant Management Dashboard",
        caption: "Operational panel where restaurant managers oversee menu items and incoming order queues.",
        alt: "Screenshot of the restaurant management dashboard",
      },
      {
        id: "delivery-portal",
        filename: "delivery-portal.png",
        title: "Delivery Partner Portal",
        caption: "Delivery workflow screen for couriers to review assigned orders and advance milestone statuses.",
        alt: "Screenshot of the delivery partner management portal",
      },
      {
        id: "admin-dashboard",
        filename: "admin-dashboard.png",
        title: "Administrative Dashboard",
        caption: "System administration console providing platform-wide visibility over users and operational entities.",
        alt: "Screenshot of the administrative oversight dashboard",
      },
      {
        id: "live-tracking",
        filename: "live-tracking.png",
        title: "Order Status Tracking",
        caption: "Sequential progress view tracking order lifecycle from placement through kitchen preparation and dispatch.",
        alt: "Screenshot of the live order tracking interface",
      },
      {
        id: "order-management",
        filename: "order-management.png",
        title: "Order Fulfillment View",
        caption: "Order management interface coordinating order queue records and fulfillment updates.",
        alt: "Screenshot of the order fulfillment management screen",
      },
    ],
    results: {
      qualitative:
        "Successfully developed an integrated prototype covering customer, restaurant, delivery, and administrative workflows.",
      notes: [
        "Demonstrated viable end-to-end flow from menu browsing to simulated delivery handoff.",
        "Confirmed stable database integration between Spring Boot models and MySQL tables.",
        "Maintained structured version control collaboration across the team repository.",
      ],
    },
    whatILearned: [
      "Practical experience structuring multi-role access controls and separated views.",
      "Hands-on practice connecting Spring Boot service endpoints with MySQL database schemas.",
      "The importance of proactive repository management and clear branch hygiene in team environments.",
      "Translating user journey requirements into concrete software interfaces and workflows.",
    ],
    futureImprovements: {
      label: "Proposed future work, not implemented",
      items: [
        "System scalability improvements and service modularization.",
        "Real-time GPS delivery tracking integration via geospatial mapping APIs.",
        "Enhanced analytics dashboard for restaurant revenue and order metrics.",
        "Enhanced user experience refinements and mobile app native client.",
        "Hardened production deployment containerization (Docker) and CI/CD pipelines.",
      ],
    },
  },
};
