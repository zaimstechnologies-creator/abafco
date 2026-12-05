import { pending, type KsaContent } from "../types";
import { images } from "@/components/assets/images";

/**
 * KSA — English. Source: the previous KSA English pages (home, services, projects),
 * see docs/content-inventory.md. Anything not on those pages is `pending(...)`.
 */
export const content: KsaContent = {
  name: "ABAFCO Saudi Arabia",
  tagline: "Industrial supply, manpower and marine procurement — Eastern Province, KSA",
  meta: {
    home: {
      title: "Saudi Arabia — Industrial Supply, Manpower & Marine",
      description:
        "ABAFCO supplies construction and industrial materials, skilled manpower, marine navigation systems and project procurement support across Saudi Arabia.",
    },
    about: {
      title: "About ABAFCO Saudi Arabia",
      description:
        "A Saudi company based in the Eastern Province serving industrial, energy, marine and infrastructure clients.",
    },
    services: {
      title: "Services — Saudi Arabia",
      description:
        "Construction material supply, oilfield supplies, marine systems, manpower, civil works support and project logistics in KSA.",
    },
    projects: {
      title: "Projects — Saudi Arabia",
      description: "Selected industrial, oilfield, power transmission and marine references in Saudi Arabia and the GCC.",
    },
    capabilities: {
      title: "Capabilities — Saudi Arabia",
      description: "Fourteen additional multi-sector service lines offered by ABAFCO in Saudi Arabia.",
    },
    contact: {
      title: "Contact — Saudi Arabia",
      description: "Request a quotation for materials, manpower or marine systems. Al Khobar, Eastern Province.",
    },
  },
  nav: [
    { href: "", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/projects", label: "Projects" },
    { href: "/capabilities", label: "Capabilities" },
    { href: "/contact", label: "Contact" },
  ],
  hero: [
    {
      kicker: "Industrial & construction supply",
      title: "Reliable material supply across Saudi Arabia",
      body: "Steel, fencing, pipes, valves and engineered components for EPC contractors and industrial projects across the Kingdom.",
      image: { src: images.ksa.heroSteelYard.src, alt: "Steel pipes and structural sections stacked in an industrial yard at golden hour" },
      cta: { label: "View projects", href: "/projects" },
    },
    {
      kicker: "Skilled manpower",
      title: "Qualified workforce for oilfield & infrastructure",
      body: "Skilled, semi-skilled and unskilled manpower for construction, oil and gas and infrastructure projects across Saudi Arabia.",
      image: { src: images.ksa.manpowerSite.src, alt: "Aerial view of a large industrial construction site at dawn" },
      cta: { label: "Request manpower", href: "/contact" },
    },
    {
      kicker: "Marine & navigation",
      title: "Radar and navigation system procurement",
      body: "Supporting port authorities, shipyards and marine operators with radar upgrades and navigation systems aligned with international marine safety standards.",
      image: { src: images.ksa.marineRadar.src, alt: "Marine radar antenna on a vessel mast at blue hour with port cranes behind" },
      cta: { label: "Marine services", href: "/services#marine" },
    },
    {
      kicker: "Project support & procurement",
      title: "End-to-end project support, from sourcing to site",
      body: "Sourcing, technical evaluation, inspection, documentation and logistics for industrial, marine and infrastructure projects in KSA.",
      image: { src: images.ksa.logisticsTrucks.src, alt: "Flatbed trucks carrying pipe bundles on a desert highway" },
      cta: { label: "Explore services", href: "/services" },
    },
  ],
  statement: {
    kicker: "About ABAFCO",
    title: "A trusted partner in industrial supply, contracting and workforce solutions in KSA.",
    body: "Aswar Bawabat Al-Fayhaa Co. (ABAFCO) is a Saudi company serving industrial, energy, marine and infrastructure clients from its base in the Eastern Province. We combine material supply, marine systems, manpower and project support tailored to EPC requirements.",
  },
  about: {
    intro: {
      kicker: "About ABAFCO Saudi Arabia",
      title: "Industrial supply, contracting and workforce — from the Eastern Province.",
      body: "Aswar Bawabat Al-Fayhaa Co. (ABAFCO) is a Saudi company serving industrial, energy, marine and infrastructure clients from its base in the Eastern Province. We provide integrated solutions that combine material supply, marine systems, manpower and project support tailored to EPC requirements.",
    },
    image: { src: images.ksa.aboutCoastline.src, alt: "Aerial view of an industrial zone and port on the Gulf coast" },
    points: [
      "Operational experience across Jubail and key industrial hubs in the Eastern Province.",
      "Recognition from regional and international EPC and marine contractors.",
      "Flexible sourcing from approved local and overseas manufacturers and stockists.",
      "A dedicated project team following each order from enquiry, technical review and documentation to site delivery.",
    ],
    partner: {
      title: "An extension of your procurement and project teams",
      body: "ABAFCO works alongside EPC contractors, marine operators and industrial clients as a reliable extension of their procurement and project teams, supporting both local and regional projects.",
    },
    facts: [
      { value: pending("Year established"), label: "Established" },
      { value: pending("Commercial registration number"), label: "Commercial registration" },
      { value: pending("Team size"), label: "Team" },
      { value: "Al Khobar", label: "Head office" },
    ],
  },
  services: {
    intro: {
      kicker: "Core service lines",
      title: "Industrial supply, manpower and contracting — built around safe, timely execution.",
      body: "ABAFCO supports EPC contractors, ship owners and industrial operators with a focused portfolio of industrial material supply, manpower services and project support.",
    },
    items: [
      {
        id: "materials",
        title: "Construction Material Supply",
        summary: "Cement, rebar, fencing systems, plywood, scaffolding and other site materials for civil, industrial and infrastructure projects across Saudi Arabia.",
        image: { src: images.ksa.materialsYard.src, alt: "Construction materials yard with timber, pipes and steel stock" },
      },
      {
        id: "oilfield",
        title: "Industrial Equipment & Oilfield Supplies",
        summary: "Pipes, valves, fittings and engineered steel items aligned with project specifications and client standards for oil and gas, utilities and industrial facilities.",
        image: { src: images.ksa.valvesFlanges.src, alt: "Industrial gate valves and flanges on pallets in a warehouse" },
      },
      {
        id: "marine",
        title: "Marine & Navigation Systems",
        summary: "Radar upgrades and navigation equipment supply for vessels, offshore units and port facilities, including compliant marine electronics and accessories.",
        image: { src: images.ksa.marineRadar.src, alt: "Marine radar antenna on a vessel mast at blue hour" },
      },
      {
        id: "manpower",
        title: "Skilled & Unskilled Manpower",
        summary: "Skilled, semi-skilled and general labour for construction, industrial, oilfield and shutdown projects, including supervisors and technicians.",
        image: { src: images.ksa.manpowerSite.src, alt: "Aerial view of an industrial construction site at dawn" },
      },
      {
        id: "civil",
        title: "Contracting & Civil Works Support",
        summary: "Temporary and permanent fencing, concrete foundations and associated civil works to support site safety, equipment installation and project progress.",
        image: { src: images.ksa.substationFence.src, alt: "Chain-link security fence around an electrical substation in the desert" },
      },
      {
        id: "logistics",
        title: "Project Logistics & Procurement Support",
        summary: "Coordination of sourcing, inspection, documentation and delivery to site, including international procurement and shipping support where required.",
        image: { src: images.ksa.logisticsTrucks.src, alt: "Flatbed trucks carrying pipe bundles on a desert highway" },
      },
    ],
  },
  projects: {
    intro: {
      kicker: "Projects & case studies",
      title: "Selected references — industrial, oilfield, power and marine.",
      body: "A selection of projects that show our work in industrial, oilfield, power transmission and marine environments across Saudi Arabia and the wider GCC.",
    },
    segments: [
      { title: "Steel, fencing & construction materials", body: "Industrial farms, substations, HVDC corridors and infrastructure works in the Eastern Province and across Saudi Arabia." },
      { title: "Piping, valves & oilfield materials", body: "Carbon steel piping, valves, fittings and project-specific materials for energy, petrochemical and process-industry contractors." },
      { title: "Navigation systems & skilled workforce", body: "Navigation upgrades for vessels and multi-discipline manpower for industrial, energy and marine projects." },
    ],
    items: [
      {
        id: "jubail",
        segment: "Industrial / Infrastructure",
        title: "Industrial material supply for farm & utility expansion",
        client: "Green North Supply Co.",
        location: "Jubail Industrial Area, Saudi Arabia",
        status: "Completed",
        summary: "ABAFCO supported the expansion of an industrial farm and utility facilities in Jubail, supplying carbon steel pipes, plates, fencing materials and accessories aligned with client specifications and timelines.",
        listA: {
          title: "Scope of supply",
          items: ["Carbon steel pipe and flanges", "Steel plates and structural profiles", "Chain-link fencing systems and posts", "Concrete blocks and foundation accessories"],
        },
        listB: {
          title: "ABAFCO role",
          items: ["Sourcing from approved mills and stockists", "Matching technical specs to project requirements", "Coordinating inspection, documentation and delivery", "Optimising delivery batches to suit the site schedule"],
        },
        image: { src: images.ksa.projectJubail.src, alt: "Pipe bundles being loaded onto a trailer in an industrial area" },
      },
      {
        id: "skec",
        segment: "Oil & Gas / Manpower",
        title: "Multi-discipline manpower support — ADNOC-linked EPC project",
        client: "SK Engineering & Construction",
        location: "GCC (ADNOC-linked project)",
        status: "Ongoing / Repeat",
        summary: "ABAFCO provided multi-discipline manpower for a large-scale EPC development in the energy sector. The client recognised our performance with an official Certificate of Recognition for safety, reliability and responsiveness.",
        listA: {
          title: "Key roles supplied",
          items: ["Skilled technicians and supervisors", "General labour for construction support", "Safety assistants and permit coordinators", "Logistics and material handlers"],
        },
        listB: {
          title: "Outcome",
          items: ["Timely mobilisation and demobilisation of staff", "Positive HSE and performance feedback from the site team", "Formal Certificate of Recognition from SK E&C", "A strengthened relationship for future manpower phases"],
        },
        image: { src: images.ksa.projectEpc.src, alt: "Workers in silhouette at an energy-sector construction site at sunset" },
      },
      {
        id: "hvdc",
        segment: "Power Transmission / Infrastructure",
        title: "Temporary & permanent fencing — HVDC transmission project",
        client: "Desert Star Contracting",
        location: "Eastern Province, KSA",
        status: pending("Project status"),
        summary: "ABAFCO supplied temporary and permanent fencing systems for a high-voltage DC transmission project, including design coordination, portable steel panels, chain-link sections and concrete foundations to secure the corridor.",
        listA: {
          title: "Scope components",
          items: ["Portable steel fence panels and posts", "Chain-link fence with accessories", "Precast concrete bases and supports", "Fixings and site installation materials"],
        },
        listB: {
          title: "Key deliverables",
          items: ["Material compliance with project specifications", "Phased deliveries according to site priorities", "Coordination with the contractor's construction schedule", "Documentation for site and consultant approvals"],
        },
        image: { src: images.ksa.projectHvdc.src, alt: "Aerial view of a high-voltage transmission corridor across desert dunes" },
      },
      {
        id: "msc",
        segment: "Marine & Navigation",
        title: "Navigation & radar system procurement — commercial vessels",
        client: "MSC Shipping",
        location: pending("Project location"),
        status: "Notice to Award",
        summary: "ABAFCO supported a shipping operator with the sourcing and proposal of marine radar and navigation packages for vessel upgrades: technical matching, liaison with international OEMs and consolidated commercial offers.",
        listA: {
          title: "ABAFCO involvement",
          items: ["Collecting and reviewing vessel technical data", "Shortlisting suitable radar and navigation systems", "Coordinating OEM quotations and compliance notes", "Preparing consolidated commercial proposals"],
        },
        listB: {
          title: "Value to client",
          items: ["A single point of contact for multiple OEMs", "Clear comparison of options, costs and lead times", "Alignment with class and regulatory requirements", "Faster decisions for the vessel upgrade programme"],
        },
        image: { src: images.ksa.projectVessel.src, alt: "Aerial view of a container vessel at sea at dusk" },
      },
    ],
  },
  recognition: {
    intro: {
      kicker: "Quality & recognition",
      title: "Recognised by the contractors we work with.",
      body: "Our manpower and supply work has been recognised by regional and international contractors. Further certificates and approvals will be published here once confirmed.",
    },
    certificate: {
      image: { src: images.ksa.certSkec.src, alt: "Certificate of Recognition issued to ABAFCO by SK Engineering & Construction" },
      caption: "Certificate of Recognition — SK Engineering & Construction, 10 August 2021",
    },
    pendingSlots: ["Certificate or approval", "Certificate or approval"],
  },
  capabilities: {
    intro: {
      kicker: "Capabilities",
      title: "Fourteen further service lines, across sectors.",
      body: "Beyond our core industrial work, ABAFCO supports public and private clients with a broad portfolio of services — from aquaculture and mining to power, logistics, real estate, facility management and personal services.",
    },
    image: { src: images.ksa.capabilitiesZone.src, alt: "Aerial view of a mixed industrial zone on the Gulf coast" },
    pillars: [
      { title: "End-to-end support", body: "From extraction and production to logistics, operations and aftercare." },
      { title: "Multi-sector expertise", body: "Aquaculture, mining, industrial, infrastructure, real estate and services." },
      { title: "Flexible engagement", body: "Long-term contracts, project-based scopes or stand-alone support services." },
    ],
    items: [
      {
        id: "aquaculture",
        title: "Aquaculture & Fisheries",
        summary: "Practical services that connect production, operations and trading for marine and freshwater aquaculture projects.",
        scope: ["Marine and freshwater fish farming support", "Fish breeding, rearing and harvesting operations", "Trading and supply support for aquaculture projects"],
        applications: ["Commercial fish farms and hatcheries", "Integrated food supply and distribution chains", "Coastal and inland aquaculture developments"],
        note: "Can be packaged with logistics, cold-chain and facility services.",
      },
      {
        id: "mining",
        title: "Mining, Quarrying & Industrial Minerals",
        summary: "Field services combined with material supply and logistics for safe, efficient extraction and processing.",
        scope: ["Operation of quarries and extraction sites", "Mining of metallic and non-metallic ores", "Support services for mining and raw-material supply"],
        applications: ["Cement, aggregate and industrial mineral projects", "Feedstock supply for industrial plants", "Long-term quarrying concessions and leases"],
        note: "Can be linked to transport, storage and environmental support.",
      },
      {
        id: "metal",
        title: "Metal & Mechanical Industries",
        summary: "Support for metalworking, component manufacturing and light mechanical industries.",
        scope: ["Metal fabrication and forming", "Manufacturing of machines, tools and industrial parts", "Light and special-purpose mechanical industries"],
        applications: ["Industrial plants and workshops", "Custom mechanical assemblies and components", "Maintenance, modification and retrofit"],
        note: "Can be combined with sourcing of raw materials, spares and tooling.",
      },
      {
        id: "power",
        title: "Power, Energy & Fuel Distribution",
        summary: "Services that bridge generation, distribution and fuel logistics.",
        scope: ["Power generation and energy supply services", "Electricity distribution and related support", "Gas, steam and hot-air supply systems", "Fuel and gas transportation through pipelines"],
        applications: ["Industrial power plants and utility providers", "District energy, steam and hot-air systems", "Pipeline fuel distribution to industrial users"],
        note: "Integration with civil, mechanical and control systems can be explored per project.",
      },
      {
        id: "water",
        title: "Water, Wastewater & Environmental Services",
        summary: "Supply, operations and material recovery for water, wastewater and environmental responsibilities.",
        scope: ["Potable and process water supply", "Design, operation and support of sewage and drainage systems", "Collection and transport of non-hazardous and hazardous waste", "Treatment, recycling and safe disposal of waste", "Recovery of materials from waste streams"],
        applications: ["Municipal and industrial water systems", "Industrial estates, camps and remote facilities", "Environmental compliance and sustainability programmes"],
        note: "Aligned with local regulations and client HSE frameworks.",
      },
      {
        id: "civil-infra",
        title: "Civil Construction & Infrastructure",
        summary: "Coordinated, multi-discipline execution from buildings to infrastructure networks.",
        scope: ["Residential, commercial and industrial buildings", "Roads, rail and infrastructure networks", "Special civil and industrial construction", "Demolition and site preparation", "Electrical, plumbing, HVAC and mechanical works", "Finishing, fit-out and completion"],
        applications: ["Industrial plants, logistics hubs and warehouses", "Housing, commercial and mixed-use developments", "Infrastructure corridors and utility networks"],
        note: "Can be integrated with material supply, manpower and logistics.",
      },
      {
        id: "transport",
        title: "Transport, Logistics & Storage",
        summary: "Land, marine and logistics support to keep materials, equipment and people moving.",
        scope: ["Land transport of passengers and freight", "Marine and coastal transport of passengers and cargo", "Inland waterway transport", "Air cargo and passenger transport support (with partners)", "Cargo handling, loading and warehousing"],
        applications: ["Project logistics for EPC and industrial projects", "Workforce and crew movement between sites", "Storage and distribution for trading and supply"],
        note: "Tailored to specific routes, timelines and cargo types.",
      },
      {
        id: "accommodation",
        title: "Accommodation, Catering & Hospitality",
        summary: "Accommodation and catering designed for comfort, hygiene and operational continuity.",
        scope: ["Short-term accommodation and camp services", "Staff, workforce and site-based accommodation", "Catering for events, camps and corporate clients", "Food and beverage service management"],
        applications: ["Construction camps and industrial sites", "Corporate canteens and staff facilities", "Events, conferences and temporary deployments"],
        note: "Can be integrated with facility management, cleaning and logistics.",
      },
      {
        id: "travel",
        title: "Travel, Tourism & Booking Services",
        summary: "Travel coordination and booking support for business and leisure.",
        scope: ["Travel agency services and itinerary support", "Tour operation and organised group trips", "Reservation and booking coordination"],
        applications: ["Corporate travel for staff and executives", "Group tours and incentive trips", "Travel for project mobilisation and events"],
        note: "Can be connected with accommodation and transport.",
      },
      {
        id: "real-estate",
        title: "Real Estate & Property Services",
        summary: "Management of income-generating properties, aligned with owner and tenant expectations.",
        scope: ["Leasing and management of owned or leased real estate", "Operational management of income-generating properties", "Contract-based and fee-based real-estate services"],
        applications: ["Residential, commercial and mixed-use properties", "Industrial and logistics facilities", "Long-term leasing and portfolio management"],
        note: "Can be combined with facility management and maintenance.",
      },
      {
        id: "facility",
        title: "Facility Management, Cleaning & Support",
        summary: "Integrated facility services that keep buildings, sites and workplaces clean and efficient.",
        scope: ["Integrated facility management", "General and industrial cleaning", "Landscaping and external maintenance", "Office support and document preparation", "Exhibitions, conferences and events", "B2B payment follow-up services", "Packing and packaging"],
        applications: ["Offices, commercial centres and public facilities", "Industrial plants, warehouses and yards", "Events, exhibitions and temporary venues"],
        note: "Packages can be customised to SLA, schedule and budget.",
      },
      {
        id: "rental",
        title: "Vehicles, Equipment & Asset Rental",
        summary: "Flexible rental and leasing so clients can scale without heavy upfront investment.",
        scope: ["Motor vehicles and commercial fleets", "Sports, leisure and entertainment equipment", "Machinery, tools and industrial equipment", "Leasing of real assets and selected licensed rights"],
        applications: ["Project-based equipment mobilisation", "Temporary fleet expansion", "Events, sports and leisure deployments"],
        note: "Terms defined by project duration and utilisation.",
      },
      {
        id: "it",
        title: "Technical, IT & Electronics Services",
        summary: "Repair and maintenance that keeps IT and electronic systems running.",
        scope: ["Computers and peripherals", "Telecommunication equipment", "Consumer electronics and electrical appliances"],
        applications: ["Offices, shops and small businesses", "Residential and personal-use equipment", "Facility-wide IT and electronic assets"],
        note: "Can be combined with facility management and on-site support.",
      },
      {
        id: "laundry",
        title: "Laundry & Personal Services",
        summary: "Laundry and personal-care services for individuals, camps and facilities.",
        scope: ["Laundry and dry-cleaning", "Carpet, upholstery and furnishing care", "Personal care and grooming services"],
        applications: ["Staff housing, camps and residential buildings", "Hotels and serviced apartments", "Events, hospitality and VIP services"],
        note: "Can be integrated into accommodation and facility packages.",
      },
    ],
  },
  contactIntro: {
    kicker: "Get a quote",
    title: "Share your material list, manpower requirement or marine scope.",
    body: "Our team will respond with a tailored proposal aligned with your project schedule and specifications.",
  },
  contact: {
    location: "Al Khobar, Eastern Province, Saudi Arabia",
    email: "info@abaf.co",
    phones: ["+966 53 510 9403"],
    whatsapp: "966535109403",
    quoteForm: "https://forms.gle/aj24xqQmDfx4VDzc9",
  },
  contactImage: { src: images.ksa.contactSkyline.src, alt: "Gulf coastal city skyline at dusk" },
  footerNote: "Industrial supply, manpower and marine procurement in Saudi Arabia.",
};
