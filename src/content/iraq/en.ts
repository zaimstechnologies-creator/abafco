import type { IraqContent } from "../types";
import { images } from "@/components/assets/images";

const i = images.iraq;

/**
 * Iraq — English. Source: the company profile PDF "ABAF Co Profile 2026 (Email).pdf"
 * (head office Basra). Text and photos are taken only from that PDF, UAE references included.
 */
export const content: IraqContent = {
  name: "ABAFCO Iraq",
  tagline: "Engineering · Logistics · Infrastructure",
  meta: {
    home: {
      title: "Iraq — Infrastructure, Logistics & Industrial Support",
      description:
        "ABAFCO provides tank construction, waste management, civil engineering, camps and life support, technical supplies, catering, fuel management, equipment rental, facility management and transport.",
    },
    about: {
      title: "About ABAFCO Iraq",
      description: "Vision, mission and core values of Aswar Bawabat Al-Fayhaa General Trading & Contracting Co. Ltd.",
    },
    services: {
      title: "Services — Iraq",
      description: "A comprehensive suite of industrial services for the oil & gas, infrastructure, logistics and defense sectors.",
    },
    reach: {
      title: "Reach — Iraq",
      description: "Geographical reach and milestones of ABAFCO.",
    },
    contact: {
      title: "Contact — Iraq",
      description: "Head office in Basra, Iraq. Phone, email and address of ABAFCO.",
    },
  },
  nav: [
    { href: "", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/reach", label: "Reach" },
    { href: "/contact", label: "Contact" },
  ],
  hero: {
    kicker: "Engineering · Logistics · Infrastructure",
    title: "Excellence in infrastructure, logistics & industrial support services.",
    body: "From tank construction to waste management and manpower deployment, we serve oil & gas, construction, infrastructure, and defense sectors with excellence and accountability.",
    image: { src: i.heroSkyline.src, alt: "City skyline of glass towers at sunrise" },
  },
  place: "Basra",
  heroCtas: { services: "Explore services", contact: "Contact the Iraq team" },
  heroServices: {
    tanks: "API 650 / 620 / 653",
    camps: "Turnkey camp solutions",
    catering: "Up to 25,000 meals per day",
    fuel: "Supply, storage and monitoring",
  },
  about: {
    intro: {
      kicker: "About ABAFCO",
      title: "A leading provider of industrial support services.",
      body: "Aswar Bawabat Al-Fayhaa Company (ABAFCO) is a leading provider of industrial support services across the United Arab Emirates, Kingdom of Saudi Arabia, Iraq, Oman, and Qatar. Our operations span a broad geographical network, allowing us to efficiently serve complex projects in both urban and remote areas. From tank construction to waste management and manpower deployment, we serve oil & gas, construction, infrastructure, and defense sectors with excellence and accountability. With regional offices and operational hubs in each of these countries, ABAFCO ensures timely delivery, local compliance, and cross-border resource optimization.",
    },
    vision: "To be a trusted name in industrial services by setting new benchmarks in safety, quality, and performance.",
    mission: "Delivering reliable, innovative, and cost-effective service solutions to enhance our clients' operations.",
    values: ["Safety First", "Integrity", "Operational Excellence", "Sustainability", "Client Satisfaction"],
    labels: { vision: "Vision", mission: "Mission", values: "Core values" },
    image: { src: i.coverRefinery.src, alt: "Refinery towers and pipe racks lit up at dusk" },
  },
  services: {
    intro: {
      kicker: "Our services",
      title: "Our service specialties.",
      body: "ABAFCO provides a comprehensive suite of industrial services tailored for the oil & gas, infrastructure, logistics, and defense sectors across the GCC. With a commitment to engineering precision and operational efficiency, we deliver excellence in every service we offer. Our diverse portfolio ensures end-to-end solutions for clients needing critical infrastructure, environmental safety, human resource deployment, and logistics.",
    },
    more: "With over 600+ trained personnel, a fleet of 150+ service vehicles, and a track record of 50+ completed major projects, ABAFCO stands as a trusted partner in complex environments. Whether you require heavy tank construction, waste logistics, or large-scale camp services, our scalable model ensures we meet tight deadlines and uphold international standards.",
    items: [
      {
        id: "tanks",
        title: "Steel Tank Construction & Fabrication",
        summary:
          "ABAFCO is a recognized leader in the design, fabrication, and erection of aboveground storage tanks (ASTs) for the oil, gas, water, and process industries. Our expertise covers fixed and floating roof tanks, built to API 650, 620, and 653 standards, ensuring operational reliability and regulatory compliance.",
        image: { src: i.tanksFarm.src, alt: "Row of large white steel storage tanks at an industrial site" },
        paragraphs: [
          "Our tank construction methodology follows internationally accepted practices from site preparation to final hydro-testing and commissioning.",
          "ABAFCO specializes in constructing a wide range of industrial-grade storage tanks tailored to meet the demands of petroleum, chemical, water, and process industries. Our capabilities include the fabrication and erection of fixed and floating roof tanks in various dimensions, ranging from compact 500 m³ diesel tanks to large-scale 100,000 m³ crude oil terminals. Each tank is designed and engineered to meet API 650, 620, or 653 standards with precise considerations for seismic zones, temperature ranges, and site-specific environmental factors. Our tanks are equipped with advanced safety features such as foam chambers, emergency vents, and internal floating roofs, making them ideal for hazardous and non-hazardous applications. From design through commissioning, ABAFCO ensures structural integrity, regulatory compliance, and long-term operational reliability for each tank we deliver.",
          "Integrated EPC services, from concept to commissioning: at ABAFCO, we offer complete Engineering, Procurement, and Construction (EPC) services for bulk liquid storage systems. We act as a single-point solution provider with multidisciplinary project management, ensuring seamless coordination across all phases. From early conceptual designs to procurement logistics and civil/mechanical commissioning, our tanks are delivered on time, within budget, and up to API/ASME standards.",
        ],
        groups: [
          {
            title: "Core capabilities",
            items: [
              "API 650 / API 620 / API 653-certified tank construction",
              "Fixed Cone Roof, Dome Roof, and Floating Roof designs",
              "Stainless steel, carbon steel, and clad material options",
              "Storage tanks for crude oil, fuel, chemicals, and water",
              "Turnkey Engineering, Procurement & Construction (EPC)",
            ],
          },
          { title: "1. Design & engineering", items: ["3D modeling & stress analysis", "Seismic zone and wind-load calculations", "Material selection as per ASTM/API/ASME"] },
          { title: "2. Fabrication", items: ["Shell, floor, and roof plate cutting & forming", "Nozzle & manway fabrication", "Sandblasting & protective coating"] },
          { title: "3. Construction & erection", items: ["Bottom plate laying on leveled foundation", "Shell erection using jacking or scaffold methods", "Roof installation (fixed/floating/pontoon-type)"] },
          { title: "4. Inspection & commissioning", items: ["Radiographic weld testing (RT), Magnetic Particle Inspection (MPI)", "Hydrostatic testing as per API 650/653", "Calibration, venting, and leak testing"] },
          { title: "Industry applications", items: ["Oil refineries & depots", "Petrochemical terminals", "Desalination plants", "Power & energy facilities", "Emergency firefighting water tanks"] },
          { title: "Safety & compliance", items: ["Earthquake-resistant anchoring", "Lightning protection systems", "API 2000-compliant venting", "Foam systems for fire suppression"] },
          {
            title: "Key EPC capabilities",
            items: [
              { term: "Design & FEED Studies", text: "3D CAD + FEA analysis, foundation & ring wall design, piping & manifold layout" },
              { term: "Procurement & Fabrication", text: "Vendor sourcing, plate rolling, robotic welding, prefabricated panel deliveries" },
              { term: "Civil & Mechanical Construction", text: "Earthworks, pad compaction, anchor bolts, nozzle/ladder/railing fitment" },
              { term: "Instrumentation & Integration", text: "SCADA compatibility, tank gauging, floating roof sealers & vents" },
              { term: "Commissioning & Handover", text: "Testing (UT/RT/MP), hydrostatic tests, HSE audit, calibration & documentation" },
            ],
          },
        ],
        table: {
          title: "Typical tank sizes we build",
          cols: ["Capacity", "Diameter", "Height", "Application"],
          rows: [
            ["500 m³", "8 m", "10 m", "Diesel storage"],
            ["5,000 m³", "20 m", "15 m", "Crude oil terminal"],
            ["15,000 m³", "35 m", "20 m", "Aviation fuel or chemicals"],
            ["100,000 m³+", "80 m+", "20 m+", "National reserve/strategic use"],
          ],
        },
        note: "Whether it's a fuel depot, refinery, or terminal farm, ABAFCO delivers tanks with precision and durability, ready to meet both commercial and defense sector demands. ABAFCO employs certified welders and engineers with Level II/III NDT qualifications and ASME/API compliance experience.",
        gallery: [
          { src: i.tanksWaterfront.src, alt: "Storage tanks on a waterfront terminal at sunset" },
          { src: i.tanksConstruction.src, alt: "Domed storage tanks under construction with tower cranes" },
          { src: i.tankCutawayFixed.src, alt: "Labelled cutaway drawing of a fixed roof storage tank" },
          { src: i.tankCutawayOpen.src, alt: "Labelled drawing of an open-top storage tank with a floating roof" },
          { src: i.tankCutawayFloating.src, alt: "Labelled cutaway drawing of an internal floating roof tank" },
        ],
      },
      {
        id: "waste",
        title: "Waste Management & Garbage Removal",
        summary:
          "ABAFCO delivers reliable, efficient, and fully compliant waste management services tailored to industrial, municipal, defense, and remote field operations. With growing urbanization and expanding industrial activity in the GCC, the need for effective waste management is more critical than ever.",
        image: { src: i.wasteTruck.src, alt: "White ABAFCO waste compactor truck on a city street" },
        paragraphs: [
          "ABAFCO serves as a key partner to oil refineries, construction zones, EPC contractors, government municipalities, and military field bases by offering end-to-end waste logistics with an emphasis on environmental responsibility and regulatory compliance.",
          "Our waste operations are driven by a dedicated team of over 200 trained personnel and a specialized fleet of 150+ vehicles, ensuring seamless daily operations and emergency responsiveness. ABAFCO waste services align with ISO 14001, OSHA, and regional municipal regulations to ensure both legal and ecological responsibility.",
        ],
        groups: [
          {
            title: "Service categories & capabilities",
            items: [
              { term: "Routine & Scheduled Waste Collection", text: "Daily, weekly, and custom-frequency pickups across industrial zones and camps." },
              { term: "Construction & Demolition Waste Disposal", text: "On-site segregation, heavy debris handling, and landfill coordination." },
              { term: "Hazardous Waste Logistics", text: "Medical, chemical, and oil-based waste transport under strict containment guidelines." },
              { term: "Sewage & Septic Solutions", text: "Mechanical suction, sludge dewatering, and septic tank maintenance." },
              { term: "Camp & Remote Operations Waste Services", text: "Integrated field waste support for military and exploration camps." },
              { term: "Landfill & Transfer Station Management", text: "Documentation, transportation, and authorized disposal." },
              { term: "Recycling Programs", text: "Segregated recycling initiatives for plastics, paper, metals, and organic waste." },
              { term: "Compliance Services", text: "Waste manifest preparation, audit support, and traceability reporting." },
            ],
          },
          {
            title: "Fleet & equipment highlights",
            items: [
              "Compactor Trucks: 7 m³ to 18 m³",
              "Skip Loaders & Containers: 5 to 20 yd³ capacity",
              "Suction & Sludge Tankers: high-capacity vacuum systems",
              "Rear Loaders with Hydraulic Bin Lifts",
              "GPS-Controlled Route Optimization & RFID-Enabled Bin Tracking",
              "Spill Control Kits & On-Board Safety Equipment",
            ],
          },
          {
            title: "Tools, monitoring, and reporting",
            items: ["RFID smart tags for container management", "Real-time GPS tracking for optimized routing", "Smart scheduling software for waste pickup efficiency", "Waste audit dashboards and compliance documentation systems"],
          },
          { title: "Clients & target audience", items: ["Oil & Gas Fields and Refineries", "EPC and Civil Contractors", "Military Bases and Government Camps", "Hospitals and Hazardous Waste Generators", "Urban Municipalities"] },
          {
            title: "Compliance & safety standards",
            items: ["ISO 14001 Environmental Management", "OSHA Hazard Communication", "Municipality & Environment Authority Certified", "PPE & Spill Response Protocols", "Environmental Impact Reduction Plans"],
          },
        ],
        gallery: [
          { src: i.wasteTablet.src, alt: "Supervisor checking a tablet beside green ABAFCO waste trucks" },
          { src: i.wasteBins.src, alt: "Green ABAFCO waste bin and collection truck in a city street" },
        ],
      },
      {
        id: "civil",
        title: "Civil Engineering & Construction Services",
        summary:
          "ABAFCO provides robust civil engineering and construction solutions designed to meet the infrastructure demands of industrial, commercial, and defense sectors. With a team of certified engineers, modern equipment, and decades of on-ground experience, ABAFCO undertakes both greenfield and brownfield projects with full compliance to international construction codes and safety standards.",
        image: { src: i.civilSite.src, alt: "Excavated trench with concrete blocks and machinery on a construction site" },
        groups: [
          {
            title: "Our civil engineering services include",
            items: [
              "Site Grading, Surveying & Earthworks",
              "Structural Design & Foundation Engineering",
              "Concrete Works (Slabs, Beams, Retaining Walls, etc.)",
              "Drainage & Stormwater Systems",
              "Utility Infrastructure (Water, Sewage, Electrical)",
              "Road & Paving Construction",
              "Industrial Sheds & Pre-Engineered Buildings (PEBs)",
              "Steel Structure Erection & Cladding",
              "MEP Works & Fire Safety Installations",
            ],
          },
          { title: "Project scope", items: ["Industrial Complexes", "Oil & Gas Installations", "Government & Municipal Buildings", "Storage Yards & Warehousing", "Border & Security Infrastructure"] },
          {
            title: "Technical strengths",
            items: [
              "In-house CAD & Structural Design Teams",
              "Licensed HSE Engineers for On-Site Safety",
              "Modern Surveying, Excavation & Formwork Equipment",
              "Rapid Mobilization Across Regions",
              "Quality Assurance Protocols (ISO/QS Standards)",
            ],
          },
        ],
        gallery: [{ src: i.civilEngineers.src, alt: "Engineers in hard hats reviewing drawings at a table" }],
      },
      {
        id: "camps",
        title: "Camp Construction & Life Support Services",
        summary:
          "ABAFCO specializes in designing, building, and maintaining turnkey camp solutions and comprehensive life support services for remote, defense, and oilfield operations. Our modular and prefabricated camp facilities are engineered for quick deployment, harsh environments, and multi-functional use across industries such as oil & gas, defense, and humanitarian missions.",
        image: { src: i.campAerial.src, alt: "Aerial view of a modular workforce camp in a desert valley" },
        groups: [
          {
            title: "Our capabilities include",
            items: [
              "Design & Planning of Modular and Pre-Fab Camps",
              "Earthworks, Civil Foundations & Utility Networks",
              "Portable Housing Units (PHUs) and Containerized Solutions",
              "Dining, Kitchen, Laundry & Recreational Infrastructure",
              "Water & Wastewater Treatment Systems",
              "Power Generation & Distribution Systems",
              "Fire Safety, HVAC & MEP Installations",
              "O&M (Operation & Maintenance) Services for Camp Facilities",
              "Facility Management & 24/7 Camp Support Crew",
            ],
          },
          {
            title: "Support services",
            items: [
              "Housekeeping and Janitorial Services",
              "Catering and Ration Supply Logistics",
              "Security Staffing & Access Control Solutions",
              "Waste Management & Sanitation Programs",
              "Pest Control, Landscaping & Laundry Support",
            ],
          },
          {
            title: "Fleet & resources",
            items: [
              "Heavy Equipment for Site Development",
              "Mobile Kitchen & Cold Storage Units",
              "On-Site Power Generators (Diesel/Hybrid)",
              "Prefabrication Yard with Logistics Support",
              "Skilled Multinational Labor Force",
            ],
          },
          {
            title: "Target clients",
            items: ["Oil & Gas Exploration Companies", "EPC Contractors", "Armed Forces & Military Camps", "UN/NGO Emergency Relief Operations", "Remote Mining & Construction Sites"],
          },
        ],
        gallery: [{ src: i.campRow.src, alt: "Row of portable housing units along a dirt road at sunset" }],
      },
      {
        id: "technical",
        title: "Advanced Technical Supplies & Public Infrastructure Solutions",
        summary:
          "ABAFCO delivers a broad range of certified technical equipment and infrastructure solutions tailored for public and commercial use. Our offerings include surveillance systems, emergency response tools, communication technologies, and other mission-critical supplies that support infrastructure development, safety enforcement, and operational continuity.",
        image: { src: i.techEmergency.src, alt: "Drones, light towers and generators set up for a night-time emergency response" },
        paragraphs: [
          "We source high-quality products from trusted manufacturers and ensure full compliance with applicable safety and technical standards. From tender-based projects to direct procurement, ABAFCO provides reliable supply solutions with complete documentation, logistics, and technical support.",
        ],
        groups: [
          {
            title: "1. Communication & command systems",
            items: [
              "VHF/UHF Radio Communication Equipment (Motorola, Hytera, etc.)",
              "Emergency dispatch consoles & field communication units",
              "Satellite phones for remote operations",
              "Public address systems for evacuation zones",
            ],
          },
          {
            title: "2. Emergency response equipment",
            items: [
              "Mobile lighting towers for night-time emergency response",
              "Portable power generators (5 kVA to 125 kVA)",
              "Rescue tools (cutters, spreaders, hydraulic jacks)",
              "Search and rescue drones (non-restricted commercial models)",
            ],
          },
          {
            title: "3. Perimeter protection & intrusion systems",
            items: ["Portable fencing and vehicle barriers", "Anti-ram bollards and spike barriers", "Laser motion detectors and proximity sensors", "Night-vision surveillance systems"],
          },
          {
            title: "4. Tactical & operational gear (non-restricted)",
            items: [
              "Safety helmets, ballistic-rated vests (civilian version)",
              "Tactical boots and uniforms (non-military grade)",
              "Civil-use riot control shields and batons",
              "Weatherproof field tents and command posts",
            ],
          },
          {
            title: "5. Detection & monitoring equipment",
            items: [
              "Radiation detectors (Geiger counters, civil grade)",
              "Gas and chemical leak detectors for H2S, CH4, CO2",
              "Seismic and vibration detection kits for infrastructure safety",
              "Environmental monitoring kits (air, water, soil)",
            ],
          },
          {
            title: "6. Fire & hazard control systems",
            items: ["Foam fire suppression kits (portable & mounted)", "Mobile fire pump trailers", "Automatic extinguishing systems (kitchen, server room)", "Fire blankets, extinguishers, and PPE packs"],
          },
          {
            title: "7. Vehicle-based equipment",
            items: [
              "Armored cash vans (NIJ Level III compliant)",
              "Remote area response vehicles (with surveillance towers)",
              "Mobile command units (built on pickup or van chassis)",
              "Utility trailers with generator/water/fire-fighting equipment",
            ],
          },
          {
            title: "Technical highlights",
            items: [
              "Compliant with Civil Defense & MoI Standards in Iraq, KSA, and UAE",
              "Products sourced from trusted OEMs and ISO-certified brands",
              "Integration-ready with existing site BMS and SCADA frameworks",
              "Configuration, pre-testing, and on-site deployment support",
              "Equipment comes with full documentation, data sheets, and warranty",
            ],
          },
          {
            title: "Supply & delivery support",
            items: [
              "Pre-packaged delivery for rapid mobilization projects",
              "Delivery across remote, guarded, or restricted access sites",
              "Export clearance, customs coordination, and import certifications",
              "Trained team for installation supervision (if required)",
            ],
          },
          {
            title: "Ideal for",
            items: ["Public and Government Sector Projects", "Civil Defense Infrastructure", "Oil & Gas Security Zones", "Construction Camps & Field Offices", "Municipal Projects & Smart City Zones"],
          },
        ],
        note: "ABAFCO is committed to enhancing the operational readiness of national safety forces through dependable, scalable, and smart supply solutions. Whether it's equipping a frontline emergency response team or outfitting an entire base camp, we deliver with precision and purpose.",
        gallery: [
          { src: i.techComms.src, alt: "Assortment of radio, telephone and dispatch communication equipment" },
          { src: i.techRadios.src, alt: "Handheld radios and communication units on a table" },
          { src: i.techControl.src, alt: "Control room desk with maps and monitoring screens" },
        ],
      },
      {
        id: "catering",
        title: "Catering Services",
        summary:
          "ABAFCO provides professional and large-scale catering services designed to meet the nutritional and cultural requirements of diverse client bases across industrial, defense, and remote site operations. Our approach to catering is rooted in delivering safe, hygienic, nutritious, and timely meals while maintaining flexibility to suit varying dietary preferences, religious constraints, and operational conditions.",
        image: { src: i.cateringLine.src, alt: "Kitchen staff in hard hats plating meals along a serving line" },
        groups: [
          {
            title: "Core offerings & capabilities",
            items: [
              { term: "Bulk Meal Production", text: "Capacity to deliver up to 25,000 meals per day across multiple kitchens." },
              { term: "Menu Customization", text: "Diverse cuisines including Arabic, Indian, Western, Continental, and Vegetarian options tailored to site-specific requests." },
              { term: "Nutrition Planning", text: "Meals designed by qualified dieticians and food safety experts for balanced caloric and nutritional intake." },
              { term: "Mobile & Remote Kitchen Units", text: "Deployable field kitchens with all essentials for quick-serve or mess-style setups." },
              { term: "Ration Supply & Food Logistics", text: "Integrated food storage, transportation (chilled and dry), and supply chain continuity." },
              { term: "24/7 Dining & Snack Options", text: "Shift-based support, midnight meals, hydration stations, and snack counters." },
            ],
          },
          {
            title: "Technical infrastructure",
            items: [
              "HACCP-compliant Central Kitchens",
              "ISO 22000 Certified Food Safety Management Systems",
              "Hot & Cold Chain Delivery Vans with Temperature Monitoring",
              "Modern Kitchen Equipment: Steamers, Combi-Ovens, Hot-Holding Units",
              "Pest-Free Storage & FIFO Inventory Management",
              "Fully Trained Kitchen Staff with Food Handling Certifications",
            ],
          },
          {
            title: "Safety & hygiene protocols",
            items: [
              "Daily Sanitization of All Food Preparation Zones",
              "Regular Health Checks for Food Handlers",
              "Monitoring of Critical Control Points (CCPs)",
              "Use of Color-Coded Equipment to Avoid Cross-Contamination",
              "Strict Allergen Labeling and Storage Protocols",
            ],
          },
          {
            title: "Target sectors",
            items: ["Oil & Gas Camps and Refineries", "Military and Defense Installations", "Remote Construction Projects", "Emergency Response Camps (UN/NGOs)", "Educational and Government Institutions"],
          },
          {
            title: "Service models",
            items: [
              { term: "On-Site Catering", text: "Full-service meal production at client location." },
              { term: "Off-Site Catering & Delivery", text: "Meals prepared at ABAFCO central kitchen and delivered hot/fresh." },
              { term: "Event & VIP Catering", text: "Special setups with high-standard presentation and international buffet options." },
            ],
          },
          {
            title: "Performance standards",
            items: ["Zero foodborne illness incidents since inception", "Average delivery SLA: 98% on-time rate", "Daily inspections and reporting via digital dashboards"],
          },
          { title: "Value-added services", items: ["Monthly Health & Nutrition Awareness Campaigns", "Waste Management for Food Disposals", "Kitchen Design Consultancy for New Camps"] },
        ],
        note: "With a deep understanding of operational logistics, dietary requirements, and cultural nuances, ABAFCO's Catering Division operates as a complete food service partner, delivering consistency, quality, and satisfaction at scale.",
        gallery: [{ src: i.cateringKitchen.src, alt: "Kitchen staff in hairnets and masks preparing vegetables" }],
      },
      {
        id: "fuel",
        title: "Fuel Management Services",
        summary:
          "ABAFCO's Fuel Management Division provides integrated solutions for the procurement, storage, distribution, and monitoring of diesel and other petroleum products across large-scale industrial, oilfield, defense, and construction environments. Ensuring consistent fuel supply and consumption control is critical for uninterrupted operations; ABAFCO ensures this through technical reliability, compliance, and transparency.",
        image: { src: i.fuelDispensers.src, alt: "Row of electronic fuel dispensers in an indoor depot" },
        groups: [
          {
            title: "Core capabilities",
            items: [
              { term: "Bulk Fuel Supply & Delivery", text: "On-road and off-road delivery to camps, heavy machinery sites, and depots." },
              { term: "On-Site Fuel Dispensing Stations", text: "Setup and operation of mobile or fixed dispensing stations with metered nozzles." },
              { term: "Fuel Tanker Fleet", text: "Equipped with GPS tracking, electronic flow meters, and spill-prevention systems." },
              { term: "Fuel Storage Facilities", text: "Design and deployment of bunded fuel tanks (5,000 L to 50,000 L) with filtration units." },
              { term: "Remote Monitoring Systems", text: "IoT-based fuel level sensors, consumption tracking, and real-time data access." },
            ],
          },
          {
            title: "Technical features",
            items: [
              "Double-walled, bunded tanks compliant with API 650/UL142 standards",
              "Electronic dispensers with tamper-proof meters and RFID reader options",
              "Automated refueling logs with cloud integration",
              "24/7 fleet dispatching and delivery tracking systems",
              "HSE-compliant fire suppression and spill response gear",
            ],
          },
          {
            title: "Compliance & quality assurance",
            items: [
              "ADNOC & Aramco fuel quality standards",
              "Daily fuel quality testing and record logging",
              "ISO 45001 safety standards for handling flammables",
              "Ministry of Energy & Infrastructure licensing (UAE & KSA)",
            ],
          },
          {
            title: "Key clients & target markets",
            items: ["Oil & Gas Rigs and Refineries", "Remote Construction Camps & Sites", "Infrastructure Development Projects", "Defense & Military Camps", "Power Plant Operators"],
          },
          {
            title: "Value-added benefits",
            items: [
              "Consumption Analysis Reports & Monthly Fuel Reconciliation",
              "Scheduled & Emergency Refueling Support",
              "Spill Prevention & Response Plans",
              "Integration with Fleet Management & Site Operations",
            ],
          },
        ],
        note: "ABAFCO's fuel services not only ensure reliable and timely delivery but provide complete visibility into fuel usage trends, enabling clients to make informed operational and cost-saving decisions. Our disciplined approach to safety, compliance, and technology integration makes us a trusted partner in fuel logistics across the GCC region.",
        gallery: [
          { src: i.fuelStation.src, alt: "Fuel station canopy lit in red at dusk" },
          { src: i.fuelShip.src, alt: "Gas carrier ship sailing at sunset" },
        ],
      },
      {
        id: "equipment",
        title: "Equipment Rental Services",
        summary:
          "ABAFCO offers a broad and modern fleet of industrial and construction equipment available for short-term and long-term rental. Our Equipment Rental Division is structured to support a wide range of projects across oil & gas, infrastructure, utilities, and remote area developments, enabling clients to scale operations quickly and efficiently without the burden of ownership.",
        image: { src: i.rentalEquipment.src, alt: "Yellow excavator working at a construction site" },
        cards: [
          { title: "Earthmoving Equipment", text: "Excavators, Bulldozers, Graders, Backhoe Loaders", image: { src: i.rentalEarthmoving.src, alt: "Yellow backhoe loader on a dirt mound" } },
          { title: "Lifting Equipment", text: "Mobile Cranes (25–200 tons), Boom Trucks, Forklifts, Telehandlers", image: { src: i.rentalLifting.src, alt: "Row of mobile cranes with booms raised" } },
          { title: "Transport Vehicles", text: "Flatbeds, Lowbeds, Water Tankers, Diesel Tankers", image: { src: i.rentalTransport.src, alt: "Tanker trucks on a wet road" } },
          { title: "Power Generation", text: "Diesel Generators (30 kVA – 1000+ kVA), Load Banks", image: { src: i.rentalPower.src, alt: "Large diesel generator sets in a hall" } },
          { title: "Lighting & Towers", text: "LED Light Towers for construction & emergency sites", image: { src: i.rentalLighting.src, alt: "Light towers lighting a site at night" } },
          { title: "Compaction Equipment", text: "Rollers, Plate Compactors", image: { src: i.rentalCompaction.src, alt: "Yellow road roller on gravel" } },
          { title: "Site Support", text: "Tower Lights, Welding Machines, Compressors, Pumps", image: { src: i.rentalSite.src, alt: "Site support equipment and towers at dusk" } },
        ],
        groups: [
          {
            title: "Scope of services",
            items: [
              "Equipment Rental with or without operators",
              "Full maintenance and technical support",
              "Mobilization and demobilization logistics",
              "On-site standby technicians for critical operations",
              "24/7 emergency call-out services",
            ],
          },
          {
            title: "Operational benefits",
            items: [
              "Well-maintained fleet ensuring minimum downtime",
              "Real-time equipment usage tracking (GPS enabled)",
              "Fleet replacement guarantees for breakdowns",
              "Flexible rental terms (Daily/Weekly/Monthly)",
              "Scalable deployment for multiple project sites",
            ],
          },
        ],
      },
      {
        id: "facility",
        title: "Facility Management Services",
        summary:
          "ABAFCO offers complete Facility Management (FM) solutions to support operational excellence, infrastructure longevity, and environmental safety across commercial, industrial, and remote sites. Our FM division integrates manpower, systems, and technologies to ensure seamless operations while meeting local authority regulations and client-specific KPIs.",
        image: { src: i.facilityLobby.src, alt: "Maintenance staff in hard hats inspecting a bright building lobby" },
        groups: [
          {
            title: "Core FM services",
            items: [
              { term: "Building Maintenance", text: "Electrical, HVAC, plumbing, civil maintenance" },
              { term: "Cleaning & Janitorial", text: "Commercial cleaning, sanitation, disinfection, and housekeeping" },
              { term: "Pest Control", text: "Licensed and environmentally responsible pest management" },
              { term: "Waste Handling", text: "On-site segregation, container management, and collection" },
              { term: "Groundskeeping", text: "Landscape maintenance and beautification" },
              { term: "Security & Surveillance", text: "Guard services, CCTV system monitoring" },
            ],
          },
          {
            title: "Specialized industrial services",
            items: [
              "Tank cleaning & confined space entry services",
              "Camp utilities maintenance (RO plants, sewage systems)",
              "Generator and lighting system maintenance",
              "Heavy equipment workshop support",
            ],
          },
          {
            title: "Client segments",
            items: [
              "Defense Camps & Bases",
              "Government Facilities",
              "Hospitals and Healthcare Complexes",
              "Educational Institutions",
              "Industrial Plants and Warehouses",
              "Commercial & Residential Towers",
            ],
          },
          {
            title: "Sustainability & compliance",
            items: [
              "Green cleaning practices and biodegradable supplies",
              "Regular safety drills and audits",
              "SLA/KPI reporting for performance evaluation",
              "Compliance with local municipality and health standards",
            ],
          },
          {
            title: "Value proposition",
            items: [
              "One-stop FM partner for soft and hard services",
              "Customizable service plans to fit client needs",
              "Cost optimization through predictive maintenance",
              "Enhancing asset lifecycle and user comfort",
            ],
          },
        ],
        note: "Whether for temporary project sites or long-term infrastructure, ABAFCO ensures safe, clean, and functional facilities that support smooth operations and regulatory compliance.",
        gallery: [{ src: i.facilityCorridor.src, alt: "Clean hospital corridor with blue floor" }],
      },
      {
        id: "transport",
        title: "Transport & Logistics Services",
        summary:
          "ABAFCO delivers dependable, scalable, and regionally compliant transport and logistics services to support dynamic project needs in construction, oil & gas, infrastructure, and humanitarian sectors. Our logistics division offers a fully integrated approach, from goods movement to workforce transport, ensuring precision, timeliness, and regulatory compliance across the supply chain.",
        image: { src: i.transportFleet.src, alt: "Row of black SUVs parked outside a building" },
        groups: [
          {
            title: "Core transport solutions",
            items: [
              { term: "Heavy Haulage", text: "Transportation of oversized equipment, machinery, and pre-engineered structures" },
              { term: "Flatbed & Lowbed Trailers", text: "For bulk cargo, steel, pipes, and construction materials" },
              { term: "Fuel & Water Tankers", text: "Compliant with ADNOC and Aramco safety guidelines" },
              { term: "Tippers & Dumpers", text: "For excavation, quarry, and aggregate projects" },
              { term: "Refrigerated Trucks", text: "Temperature-controlled logistics for perishables and medicines" },
            ],
          },
          {
            title: "Workforce mobility",
            items: [
              { term: "Staff Buses & Minibuses", text: "For daily workforce transport" },
              { term: "4x4 and SUV Fleets", text: "For rough terrain access and remote project areas" },
              { term: "Driver + Vehicle Options", text: "Licensed, trained operators with service contracts" },
            ],
          },
          {
            title: "Warehousing & distribution support",
            items: ["Short-term and long-term material storage solutions", "Loading/unloading, palletizing, repackaging", "Route optimization and GPS-monitored dispatching"],
          },
          {
            title: "Technical capabilities",
            items: ["Real-time tracking via GPS and fleet management software", "Integration with site logistics & fuel management systems", "Compliance with GCC cross-border transport protocols"],
          },
          {
            title: "Logistics fleet overview",
            items: ["80+ Transport Vehicles (Light to Heavy Duty)", "40+ Drivers and On-Site Logistics Personnel", "Region-wide Dispatch Centers in UAE, KSA & Iraq"],
          },
        ],
        note: "ABAFCO's transport and logistics capabilities empower our clients to execute critical deliveries, maintain consistent project momentum, and streamline operational workflows. From the first mile to the last, our logistics team ensures performance with precision.",
        gallery: [{ src: i.transportTrucks.src, alt: "Container trucks driving on a desert highway" }],
      },
    ],
  },
  figures: {
    intro: {
      kicker: "Milestones",
      title: "Key milestones.",
    },
    items: [
      { value: "5", label: "Countries of operation" },
      { value: "50+", label: "Major projects" },
      { value: "150", label: "Fleet units" },
      { value: "500+", label: "Staff deployed" },
    ],
  },
  reach: {
    intro: {
      kicker: "Geographical reach",
      title: "Serving complex projects across the region.",
      body: "Our operations span a broad geographical network, allowing us to efficiently serve complex projects in both urban and remote areas.",
    },
    countries: ["United Arab Emirates", "Kingdom of Saudi Arabia", "Iraq", "Oman", "Qatar"],
    note: "With regional offices and operational hubs in each of these countries, ABAFCO ensures timely delivery, local compliance, and cross-border resource optimization.",
  },
  clients: {
    intro: {
      kicker: "Our valued clients",
      title: "Trusted across sectors and regions.",
      body: "Over the years, ABAFCO has earned the trust of a diverse client base across multiple sectors and regions. Our client relationships reflect our consistent delivery of quality, safety, and reliability in every project we undertake. From government bodies to multinational corporations, our portfolio showcases our ability to serve organizations with complex, large-scale, and mission-critical needs.",
    },
    names: [
      "OilServ",
      "JGC",
      "77 Group",
      "Lukoil",
      "Samsung Engineering",
      "Gazprom",
      "Halliburton",
      "Shell",
      "S.O.C.",
      "ExxonMobil",
      "Hyundai Engineering & Construction",
      "Fluor",
      "ALMCO",
      "Chemie-Tech",
      "PetroChina",
      "Daewoo E&C",
      "Eni",
      "Schlumberger",
    ],
  },
  contactIntro: {
    kicker: "Contact us",
    title: "Built on trust, driven by excellence.",
    body: "We appreciate your time in reviewing ABAFCO's company profile. With a strong regional presence, a commitment to excellence, and a proven record of delivering end-to-end industrial and logistical solutions, we look forward to being your trusted partner for future projects.",
  },
  contact: {
    location: "Head office (Iraq – Basra): Al-Jazair District, Near Sayyed Hamed Mosque, Basra, Iraq",
    email: "info@abaf.co",
    phones: ["+964 780 118 4444", "+964 780 118 7777"],
  },
  footerNote: "Infrastructure, logistics and industrial support services in Iraq.",
};
