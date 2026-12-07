import { pending, type Contact, type Figure, type Intro, type Line, type Meta, type NavItem, type Step, type TrackDoc } from "@/content/types";
import { ksaImages as i } from "@/components/assets/images/ksa";

/*
 * KSA site content (English), taken only from the ABAFCO KSA company profile PDF (2026).
 * Everything in the PDF is shown, UAE references included (owner's instruction, 2026-12-07).
 */

const contact: Contact = {
  location: "Building 3761, Al Ishreen Street, Ath Thuqbah District, Al Khobar 34624, Saudi Arabia",
  email: "info@abaf.co",
  phones: ["+966 53 805 3384"],
  quoteForm: "https://forms.gle/aj24xqQmDfx4VDzc9",
};

const nav: NavItem[] = [
  { href: "", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/clients", label: "Clients" },
  { href: "/contact", label: "Contact" },
];

const quote: Intro = {
  kicker: "Request a quotation",
  title: "Tell us what your project needs this week.",
  body: "Send us the material, quantity and site location, or the service you need, and we will come back with a clear quotation and schedule.",
};

/* ---------------- Core services (profile pages 6 to 12) ---------------- */
const services: Line[] = [
  {
    id: "haulage",
    nav: "Dump trucks",
    kicker: "Materials and haulage",
    title: "Dump trucks that keep the haul moving, week after week",
    body: "Our dump truck operation moves sand, aggregates, base course, fill and excavated material between quarries, stockpiles and project sites. We are currently hauling on live projects, working to weekly trip schedules agreed with each site team so the client always knows what is arriving and when.",
    image: { src: i.haulage, alt: "Tipper truck and trailer on an earthworks site with soil stockpiles" },
    groups: [
      { title: "What we haul", items: ["Fine sand and fill sand", "Aggregates and base course", "Excavated soil and backfill", "Construction and demolition debris"] },
      { title: "How we run it", items: ["Trip plan agreed per site, per week", "Every load recorded with a delivery note", "Licensed, site-inducted drivers", "Daily inspection of every truck"] },
    ],
    stats: [{ value: pending("trips per week"), label: "Regular capacity" }],
    note: { label: "Fleet expansion", text: "We are adding our own dump trucks to the fleet. More owned capacity means higher weekly trip numbers and firmer scheduling for clients on long-running projects." },
  },
  {
    id: "materials",
    nav: "Sand and aggregates",
    kicker: "Materials and haulage",
    title: "The right material, to specification, delivered by our own trucks",
    body: "We supply construction materials for road layers, building works and commercial requirements. Orders range from a single load for a commercial site to continuous supply scheduled against a road programme. Material is sourced from established quarries and graded to the project specification.",
    image: { src: i.materialsSand, alt: "Stockpile of fine sand under a conveyor at a quarry" },
    table: {
      cols: ["Material", "Typical use", "Supplied for"],
      rows: [
        ["Fine sand", "Road layers, pipe bedding, backfill, block and plaster work", "Road projects, construction sites, commercial orders"],
        ["Aggregates", "Concrete, asphalt, drainage layers, landscaping", "Contractors, batching plants, developers"],
        ["Base course and subbase", "Road base, pavements, yards, platforms", "Road and infrastructure works"],
        ["Fill material", "Site levelling, embankments, backfill", "Site preparation and earthworks"],
      ],
    },
    points: [
      { title: "Graded to spec", text: "Grading agreed before the first load." },
      { title: "Scheduled supply", text: "Daily or weekly call-offs to suit the works." },
      { title: "Documented", text: "Source and delivery records on request." },
    ],
  },
  {
    id: "delivery",
    nav: "Transport and delivery",
    kicker: "Materials and haulage",
    title: "Deliveries planned around the site, not the depot",
    body: "We transport materials, equipment and supplies to project sites for construction contractors and corporate clients. Each delivery is planned around site access, unloading space and working hours, so crews are not left waiting and gates are not blocked.",
    image: { src: i.delivery, alt: "Dump truck parked on a muddy construction site beside an industrial building" },
    groups: [
      { title: "What we move", items: ["Bulk materials to site", "Steel, pipes and building materials by flatbed", "Plant and equipment by lowbed", "Water by tanker"] },
      { title: "Who we deliver for", items: ["Main contractors and subcontractors", "Road and infrastructure projects", "Developers and facility managers", "Corporate and commercial clients"] },
    ],
    flow: [
      { title: "Order", text: "Quantity, site location, access and timing confirmed." },
      { title: "Schedule", text: "Truck, driver and delivery slot assigned." },
      { title: "Deliver", text: "Unloaded on site and signed off with a delivery note." },
    ],
  },
  {
    id: "sewerage",
    nav: "Sewerage works",
    kicker: "Infrastructure and construction",
    title: "Sewerage, from the first trench to the last tanker run",
    body: "We build sewer networks as part of infrastructure and construction projects, and we keep existing systems working through scheduled and emergency tanker services.",
    image: { src: i.sewerageValve, alt: "Blue gate valve on a water main in an open trench" },
    groups: [
      { title: "Network construction", items: ["Trench excavation, pipe laying and backfill", "Manholes and inspection chambers", "Property and building connections", "Septic tanks and soakaways", "Line testing, reinstatement and handover"] },
      { title: "Tanker and maintenance services", items: ["Scheduled and emergency sewage collection", "Septic tank emptying and cleaning", "Sludge suction for camps and facilities", "Sewage removal from construction sites", "Disposal at authorised facilities, with records"] },
    ],
  },
  {
    id: "civil",
    nav: "Civil works and steel tanks",
    kicker: "Infrastructure and construction",
    title: "Civil and earthworks",
    body: "Site preparation and civil works for industrial, commercial and public projects, carried out with our own haulage and material supply behind them.",
    image: { src: i.civilEarthworks, alt: "Aerial view of an excavator loading broken concrete into a dump truck" },
    wideImage: true,
    groups: [
      {
        title: "Civil works",
        items: ["Site clearing and grading", "Excavation and compaction", "Subgrade, subbase and base layers", "Drainage and stormwater", "Concrete works and foundations", "Steel structures and PEB sheds"],
      },
    ],
    more: [
      {
        title: "Fabrication and erection of above-ground tanks",
        body: "Storage tanks for water, fuel and process liquids, designed and built to API 650 and API 620 and inspected before handover.",
        pills: ["Fixed cone roof", "Dome roof", "Floating roof"],
        flow: [
          { title: "Design", text: "Design, material selection and foundation." },
          { title: "Fabricate", text: "Plate fabrication and coating." },
          { title: "Erect", text: "Erection, welding and fit-out." },
          { title: "Test and hand over", text: "Weld inspection, hydrostatic test and handover." },
        ],
      },
    ],
  },
  {
    id: "waste",
    nav: "Waste collection",
    kicker: "Environmental and water",
    title: "Waste collection and removal",
    body: "Collection programmes for construction sites, labour camps, industrial facilities and municipal contracts.",
    image: { src: i.waste, alt: "Waste truck unloading mixed construction waste under a shade structure" },
    groups: [{ title: "Services", items: ["Routine and scheduled collection", "Construction and demolition waste", "Skips and containers on site", "Segregation for recycling", "Disposal at authorised landfills"] }],
  },
  {
    id: "water",
    nav: "RO and potable water",
    kicker: "Environmental and water",
    title: "RO and potable water supply",
    body: "Drinking and process water for camps, construction sites and industrial users, delivered and stored hygienically.",
    image: { src: i.waterTanker, alt: "Water tanker spraying water along a site road" },
    groups: [{ title: "Services", items: ["Bulk water delivery by tanker", "Mobile RO units for remote sites", "On-site storage and distribution", "Regular water quality testing", "Emergency and short-notice supply"] }],
  },
  {
    id: "site-support",
    nav: "Site support and supply",
    kicker: "Site support and supply",
    title: "Everything else a site needs to keep working",
    body: "Plant, supplies and services that clients can add to a haulage or materials contract, or order on their own.",
    image: { src: i.siteSupport, alt: "Yellow wheel loader on a sandy site at sunset" },
    points: [
      { title: "Equipment rental", text: "Excavators, loaders, graders, rollers, cranes, generators and light towers. With or without operators, on daily, weekly or monthly terms." },
      { title: "Construction and general supply", text: "Cement, blocks, rebar, formwork, pipes and fittings, electrical and mechanical items, sourced and delivered to site." },
      { title: "Safety and technical supply", text: "PPE, firefighting equipment, spill kits, site radios, temporary fencing and barriers for contractors and public projects." },
      { title: "Catering and workforce transport", text: "Meals for camps and sites, prepared on site or delivered, plus buses and vehicles for daily crew movement." },
    ],
    note: { label: "One order, one invoice", text: "Combine trucks, materials, equipment and site services under a single ABAFCO purchase order and a single point of contact." },
  },
];

/* ---------------- Specialist divisions (profile pages 13 to 28) ---------------- */
const divisions: Line[] = [
  {
    id: "waste-management",
    nav: "Waste management",
    kicker: "Environmental services",
    title: "End-to-end waste logistics for industry, municipalities and remote sites",
    body: "Rapid urban and industrial growth across the GCC makes effective waste management more critical than ever. ABAFCO partners with oil refineries, construction zones, EPC contractors, municipalities and military field bases, delivering complete waste logistics with a firm focus on environmental responsibility and regulatory compliance. More than 200 trained personnel and a specialised fleet of 150+ vehicles keep daily operations running and emergency response ready, in line with ISO 14001, OSHA and regional municipal regulations.",
    image: { src: i.waste, alt: "Waste truck unloading mixed construction waste under a shade structure" },
    groups: [
      {
        title: "Service categories",
        items: [
          { term: "Routine and scheduled collection", text: "Daily, weekly and custom-frequency pickups across industrial zones and camps." },
          { term: "Construction and demolition waste", text: "On-site segregation, heavy debris handling and landfill coordination." },
          { term: "Hazardous waste logistics", text: "Medical, chemical and oil-based waste moved under strict containment." },
          { term: "Sewage and septic", text: "Mechanical suction, sludge dewatering and septic tank maintenance." },
          { term: "Camp and remote operations", text: "Integrated field waste support for military and exploration camps." },
          { term: "Landfill and transfer stations", text: "Documentation, transport and authorised disposal." },
          { term: "Recycling programmes", text: "Segregated recycling of plastics, paper, metals and organic waste." },
          { term: "Compliance services", text: "Waste manifests, audit support and traceability reporting." },
        ],
      },
      { title: "Fleet and equipment", items: ["Compactor trucks, 7 m³ to 18 m³", "Skip loaders and containers, 5 to 20 yd³", "Suction and sludge tankers with high-capacity vacuum systems", "Rear loaders with hydraulic bin lifts", "GPS route optimisation and RFID bin tracking", "Spill control kits and on-board safety equipment"] },
      { title: "Tools, monitoring and reporting", items: ["RFID smart tags for container management", "Real-time GPS tracking for optimised routing", "Smart scheduling software for efficient pickups", "Waste audit dashboards and compliance documentation"] },
      { title: "Compliance and safety", items: ["ISO 14001 environmental management", "OSHA hazard communication", "Municipality and Environment Authority certified", "PPE and spill response protocols", "Environmental impact reduction plans"] },
      { title: "Clients we serve", items: ["Oil and gas fields and refineries", "EPC and civil contractors", "Military bases and government camps", "Hospitals and hazardous waste generators", "Urban municipalities"] },
    ],
    note: { label: "Vision 2030", text: "By combining GPS fleet monitoring, RFID-enabled bins and digital reporting with field expertise, ABAFCO supports the sustainability goals of Saudi Vision 2030." },
  },
  {
    id: "sewage",
    nav: "Sewage and wastewater",
    kicker: "Environmental services",
    title: "Safe, compliant sewage collection, transport and treatment",
    body: "Our sewage division handles the collection, transportation and treatment of sewage water across urban, industrial and remote camp operations, with full traceability from pickup to disposal.",
    image: { src: i.sewage, alt: "Blue gate valve on a pipeline in an open trench" },
    groups: [
      { title: "Service scope", items: ["Scheduled and emergency sewage collection", "Septic tank cleaning and maintenance", "Sludge suction and dewatering", "Wastewater treatment support, temporary and permanent", "Remote-site sewage for oil and gas, defence and construction camps", "Digital compliance documentation and traceability"] },
      { title: "Fleet and equipment", items: ["High-capacity vacuum suction tankers", "Mobile sludge dewatering units", "GPS-monitored sewage trucks", "Confined space safety kits and emergency response systems"] },
      { title: "Compliance and standards", items: ["Ministry of Environment, Water and Agriculture (MEWA) standards", "ISO 45001 occupational health and safety", "Aramco environmental and HSE guidelines", "PPE, confined space entry and spill containment procedures"] },
      { title: "Who we serve", items: ["Municipalities and government projects", "Oil and gas fields and refineries", "Industrial zones and factories", "Construction and EPC contractors", "Defence camps and military bases", "Hospitals and hazardous waste generators"] },
    ],
  },
  {
    id: "ro-water",
    nav: "RO water supply",
    kicker: "Water",
    title: "Reliable potable and process water, wherever the project is",
    body: "ABAFCO supplies Reverse Osmosis (RO) water to industrial, commercial and remote operations across the Kingdom. Our water solutions meet the highest quality, safety and environmental standards, ensuring a consistent supply of potable and process water.",
    image: { src: i.roWater, alt: "Stainless steel pipework and pump in a water treatment plant" },
    groups: [
      {
        title: "Capabilities",
        items: [
          { term: "Bulk RO water supply", text: "Potable and process-grade water to camps, sites, oilfields and industrial zones." },
          { term: "Mobile RO units", text: "Quick-deploy containerised systems for remote or emergency work." },
          { term: "On-site production", text: "Temporary or permanent RO plants for long-term projects." },
          { term: "Storage and distribution", text: "Tanker supply with safe, hygienic storage." },
          { term: "Emergency response", text: "Rapid deployment for crisis and contingency needs." },
        ],
      },
      { title: "Fleet and equipment", items: ["Hygienically maintained stainless steel RO tankers", "Containerised mobile RO plants, 50 to 500 m³/day", "Pumping and distribution systems with filtration", "Real-time water quality monitoring equipment"] },
      { title: "Quality standards", items: ["MEWA approvals", "WHO and GCC drinking water standards", "ISO 22000 food safety and hygiene", "Regular water quality testing and reporting"] },
      { title: "Target sectors", items: ["Oil and gas camps and refineries", "EPC and civil construction projects", "Remote camps and defence bases", "Municipal and industrial facilities", "Emergency and disaster relief operations"] },
    ],
  },
  {
    id: "steel-tanks",
    nav: "Steel tanks",
    kicker: "Engineering",
    title: "Above-ground storage tanks built to API standards",
    body: "ABAFCO designs, fabricates and erects above-ground storage tanks (ASTs) for the oil, gas, water and process industries. We build fixed and floating roof tanks to API 650, 620 and 653, delivering operational reliability and full regulatory compliance.",
    image: { src: i.steelTank, alt: "Welder in a protective mask working with sparks flying" },
    groups: [
      { title: "Core capabilities", items: ["API 650 / 620 / 653 certified tank construction", "Fixed cone roof, dome roof and floating roof designs", "Stainless steel, carbon steel and clad materials", "Tanks for crude oil, fuel, chemicals and water", "Turnkey engineering, procurement and construction"] },
      {
        title: "Method, from site to commissioning",
        items: [
          { term: "Design and engineering", text: "3D modelling and stress analysis; seismic and wind-load calculations; materials to ASTM/API/ASME." },
          { term: "Detailing", text: "Nozzle and manway layout; protective coating specification." },
          { term: "Construction and erection", text: "Bottom plate laying and shell erection to proven methods." },
          { term: "Inspection and commissioning", text: "RT weld testing, MPI, hydrostatic testing to API 650/653 and leak testing." },
        ],
      },
    ],
    more: [
      {
        title: "From 500 m³ diesel tanks to 100,000 m³ crude terminals",
        body: "Every tank is engineered to API 650, 620 or 653 with precise allowance for seismic zones, temperature ranges and site conditions. Foam chambers, emergency vents and internal floating roofs make our tanks suitable for hazardous and non-hazardous service alike, and we ensure structural integrity, compliance and long-term reliability from design through commissioning.",
        table: {
          cols: ["Capacity", "Diameter", "Height", "Application"],
          rows: [
            ["500 m³", "8 m", "10 m", "Diesel storage"],
            ["5,000 m³", "20 m", "15 m", "Crude oil terminal"],
            ["15,000 m³", "35 m", "20 m", "Aviation fuel or chemicals"],
            ["100,000 m³+", "80 m+", "20 m+", "National reserve and strategic use"],
          ],
        },
        groups: [
          { title: "Industry applications", items: ["Oil refineries and depots", "Petrochemical terminals", "Desalination plants", "Power and energy facilities", "Emergency firefighting water tanks"] },
          { title: "Safety and compliance", items: ["Earthquake-resistant anchoring", "Lightning protection systems", "API 2000-compliant venting", "Foam systems for fire suppression"] },
        ],
      },
    ],
  },
  {
    id: "epc",
    nav: "Integrated EPC",
    kicker: "Engineering",
    title: "One partner from concept to commissioning",
    body: "ABAFCO offers complete Engineering, Procurement and Construction (EPC) services for bulk liquid storage systems. As a single-point provider with multidisciplinary project management, we coordinate every phase, from conceptual design and procurement logistics to civil and mechanical commissioning, delivering on time, within budget and to API/ASME standards.",
    image: { src: i.epc, alt: "Engineer checking technical drawings beside a toolbox" },
    groups: [
      {
        title: "Key EPC capabilities",
        items: [
          { term: "Design and FEED studies", text: "3D CAD and FEA analysis, foundation and ring wall design, piping and manifold layout." },
          { term: "Procurement and fabrication", text: "Vendor sourcing, plate rolling, robotic welding and prefabricated panel delivery." },
          { term: "Civil and mechanical construction", text: "Earthworks, pad compaction, anchor bolts, nozzle, ladder and railing fitment." },
          { term: "Commissioning and handover", text: "UT/RT/MP testing, hydrostatic tests, HSE audit, calibration and documentation." },
          { term: "Instrumentation and integration", text: "SCADA compatibility, tank gauging, floating roof seals and vents." },
        ],
      },
    ],
  },
  {
    id: "civil-engineering",
    nav: "Civil engineering",
    kicker: "Construction",
    title: "Greenfield and brownfield construction to international codes",
    body: "ABAFCO delivers civil engineering and construction for industrial, commercial and defence infrastructure. Certified engineers, modern equipment and long field experience let us take on greenfield and brownfield projects in full compliance with international construction codes and safety standards.",
    image: { src: i.civilEngineering, alt: "Workers in hard hats and high-visibility vests tying rebar on a concrete deck" },
    groups: [
      { title: "Our services", items: ["Site grading, surveying and earthworks", "Structural design and foundation engineering", "Concrete works: slabs, beams, retaining walls", "Drainage and stormwater systems", "Utility infrastructure: water, sewage, electrical", "Road and paving construction", "Industrial sheds and pre-engineered buildings", "Steel structure erection and cladding", "MEP works and fire safety installations"] },
      { title: "Project scope", items: ["Industrial complexes", "Oil and gas installations", "Government and municipal buildings", "Storage yards and warehousing", "Border and security infrastructure"] },
      { title: "Technical strengths", items: ["In-house CAD and structural design teams", "Licensed HSE engineers on site", "Modern surveying, excavation and formwork equipment", "Rapid mobilisation across regions", "ISO/QS quality assurance protocols"] },
    ],
  },
  {
    id: "general-supply",
    nav: "General items supply",
    kicker: "Supporting construction and oilfield projects",
    title: "Everything a site needs, sourced and delivered on time",
    body: "We supply construction sites, oilfields and industrial operations through a network of trusted manufacturers and distributors, ensuring timely delivery, competitive pricing and compliance with international quality standards.",
    image: { src: i.generalSupply, alt: "Warehouse racking stocked with cartons and yellow parts bins" },
    groups: [
      { title: "Construction materials", items: ["Cement, aggregates, sand and building blocks", "Reinforcement and structural steel, rebar", "Scaffolding, shuttering plywood and formwork accessories", "Paints, coatings and waterproofing"] },
      { title: "Oilfield and industrial consumables", items: ["Carbon and stainless steel pipes, fittings, flanges", "Valves, gaskets and seals", "Welding rods, electrodes and industrial fasteners", "Lubricants, greases and hydraulic oils"] },
      { title: "Safety and PPE", items: ["Helmets, safety shoes, coveralls and gloves", "High-visibility jackets and harnesses", "Fire extinguishers, spill kits and first aid"] },
      { title: "Electrical, mechanical and site support", items: ["Power cables, switches, sockets and control panels", "Motors, pumps, compressors and spares", "LED, flood and tower lighting", "Generators, light towers, water and fuel tanks", "Hand and power tools, temporary fencing and barriers"] },
    ],
  },
  {
    id: "catering",
    nav: "Catering services",
    kicker: "Camp and site support",
    title: "Safe, nutritious meals at scale, on any site",
    body: "ABAFCO provides large-scale catering that meets the nutritional and cultural needs of diverse workforces across industrial, defence and remote operations. We deliver safe, hygienic, timely meals with the flexibility to suit dietary preferences, religious requirements and operating conditions.",
    image: { src: i.catering, alt: "Smiling chef in a black jacket and tall white hat" },
    stats: [
      { value: "Zero", label: "Foodborne illness incidents since inception" },
      { value: "98%", label: "Average on-time delivery rate" },
      { value: "Daily", label: "Inspections and digital dashboard reporting" },
    ],
    groups: [
      {
        title: "Core offerings and capabilities",
        items: [
          { term: "Bulk meal production", text: "Up to 25,000 meals per day across multiple kitchens." },
          { term: "Menu customisation", text: "Arabic, Indian, Western, Continental and vegetarian options tailored to each site." },
          { term: "Nutrition planning", text: "Balanced menus designed by qualified dieticians and food safety experts." },
          { term: "Mobile and remote kitchens", text: "Deployable field kitchens for quick-serve or mess-style setups." },
          { term: "Ration supply and food logistics", text: "Chilled and dry storage, transport and supply continuity." },
          { term: "24/7 dining", text: "Shift-based service, midnight meals, hydration stations and snack counters." },
        ],
      },
      { title: "Technical infrastructure", items: ["HACCP-compliant central kitchens", "ISO 22000 certified food safety management", "Hot and cold chain vans with temperature monitoring", "Steamers, combi-ovens and hot-holding units", "Pest-free storage and FIFO inventory", "Kitchen staff with food handling certification"] },
      { title: "Safety and hygiene protocols", items: ["Daily sanitisation of all preparation zones", "Regular health checks for food handlers", "Monitoring of critical control points", "Colour-coded equipment against cross-contamination", "Strict allergen labelling and storage"] },
      {
        title: "Service models",
        items: [
          { term: "On-site catering", text: "Full meal production at the client location." },
          { term: "Off-site catering", text: "Prepared in our central kitchen, delivered hot and fresh." },
          { term: "Event and VIP catering", text: "High-standard presentation and international buffets." },
        ],
      },
      { title: "Target sectors", items: ["Oil and gas camps and refineries", "Military and defence installations", "Remote construction projects", "Emergency response camps (UN/NGOs)", "Educational and government institutions"] },
      { title: "Value-added services", items: ["Monthly health and nutrition campaigns", "Food waste management", "Kitchen design consultancy for new camps"] },
    ],
    note: { label: "Our promise", text: "With a deep understanding of logistics, dietary needs and cultural nuance, our catering division is a complete food service partner, delivering consistency, quality and satisfaction at scale." },
  },
  {
    id: "technical-supplies",
    nav: "Technical supplies",
    kicker: "Public infrastructure solutions",
    title: "Certified equipment for safety, security and continuity",
    body: "ABAFCO supplies certified technical equipment and infrastructure solutions for public and commercial use, from surveillance and communications to emergency response. Products come from trusted manufacturers, fully compliant with safety and technical standards, and every order, whether tendered or direct, is backed by documentation, logistics and technical support.",
    image: { src: i.technicalSupplies, alt: "Painted security camera sign on a weathered wall" },
    groups: [
      { title: "Communication and command", items: ["VHF/UHF radios (Motorola, Hytera and others)", "Emergency dispatch consoles and field units", "Satellite phones for remote operations", "Public address systems for evacuation zones"] },
      { title: "Emergency response", items: ["Mobile lighting towers", "Portable generators, 5 to 125 kVA", "Rescue tools: cutters, spreaders, hydraulic jacks", "Search and rescue drones (commercial models)"] },
      { title: "Perimeter protection", items: ["Portable fencing and vehicle barriers", "Anti-ram bollards and spike barriers", "Laser motion detectors and proximity sensors", "Night-vision surveillance systems"] },
      { title: "Tactical and operational gear", items: ["Safety helmets, civilian-grade ballistic vests", "Tactical boots and non-military uniforms", "Civil-use riot shields and batons", "Weatherproof field tents and command posts"] },
    ],
    more: [
      {
        title: "Monitoring, fire control and vehicle-based solutions",
        groups: [
          { title: "Detection and monitoring", items: ["Civil-grade radiation detectors", "Gas leak detectors for H₂S, CH₄ and CO₂", "Seismic and vibration detection kits", "Air, water and soil monitoring kits"] },
          { title: "Fire and hazard control", items: ["Portable and mounted foam suppression kits", "Mobile fire pump trailers", "Automatic extinguishing for kitchens and server rooms", "Fire blankets, extinguishers and PPE packs"] },
          { title: "Vehicle-based equipment", items: ["Armoured cash vans (NIJ Level III)", "Remote response vehicles with surveillance towers", "Mobile command units on pickup or van chassis", "Utility trailers with generator, water or firefighting kit"] },
          { title: "Technical highlights", items: ["Compliant with Civil Defence and MoI standards in Iraq, KSA and UAE", "OEM and ISO-certified brands", "Integration-ready with BMS and SCADA", "Configuration, pre-testing and on-site deployment", "Full documentation, data sheets and warranty"] },
          { title: "Supply and delivery support", items: ["Pre-packaged delivery for rapid mobilisation", "Delivery to remote, guarded or restricted sites", "Export clearance, customs and import certification", "Installation supervision when required"] },
          { title: "Ideal for", items: ["Public and government projects", "Civil defence infrastructure", "Oil and gas security zones", "Construction camps and field offices", "Municipal and smart city projects"] },
        ],
      },
    ],
  },
  {
    id: "equipment-rental",
    nav: "Equipment rental",
    kicker: "Plant and machinery",
    title: "A modern fleet, ready when your project scales",
    body: "Our rental division offers industrial and construction equipment on short and long terms for oil and gas, infrastructure, utilities and remote developments, so clients can scale quickly without the burden of ownership.",
    image: { src: i.equipmentRental, alt: "Close view of a yellow wheel loader tyre and bucket on sand" },
    groups: [
      {
        title: "Rental fleet",
        items: [
          { term: "Earthmoving", text: "Excavators, bulldozers, graders, backhoe loaders." },
          { term: "Lifting", text: "Mobile cranes 25 to 200 t, boom trucks, forklifts, telehandlers." },
          { term: "Transport", text: "Flatbeds, lowbeds, water and diesel tankers." },
          { term: "Power", text: "Diesel generators 30 kVA to 1,000+ kVA, load banks." },
          { term: "Lighting", text: "LED light towers for construction and emergency sites." },
          { term: "Compaction", text: "Rollers and plate compactors." },
          { term: "Site support", text: "Welding machines, compressors, pumps." },
        ],
      },
      { title: "Scope of services", items: ["Rental with or without operators", "Full maintenance and technical support", "Mobilisation and demobilisation logistics", "On-site standby technicians for critical work", "24/7 emergency call-out"] },
      { title: "Operational benefits", items: ["Well-maintained fleet, minimum downtime", "GPS-enabled usage tracking", "Replacement guarantee for breakdowns", "Flexible daily, weekly or monthly terms", "Scalable across multiple sites"] },
    ],
  },
  {
    id: "transport-logistics",
    nav: "Transport and logistics",
    kicker: "Logistics",
    title: "From the first mile to the last, with precision",
    body: "ABAFCO provides dependable, scalable and regionally compliant transport and logistics for construction, oil and gas, infrastructure and humanitarian projects, covering everything from goods movement to workforce transport.",
    image: { src: i.transportLogistics, alt: "Aerial view of a container terminal with gantry cranes" },
    groups: [
      {
        title: "Core transport solutions",
        items: [
          { term: "Heavy haulage", text: "Oversized equipment, machinery and pre-engineered structures." },
          { term: "Flatbed and lowbed trailers", text: "Bulk cargo, steel, pipes and construction materials." },
          { term: "Fuel and water tankers", text: "Compliant with ADNOC and Aramco safety guidelines." },
          { term: "Tippers and dumpers", text: "Excavation, quarry and aggregate projects." },
          { term: "Refrigerated trucks", text: "Temperature-controlled perishables and medicines." },
        ],
      },
      { title: "Workforce mobility", items: ["Staff buses and minibuses", "4x4 and SUV fleets for rough terrain", "Driver-plus-vehicle service contracts"] },
      { title: "Warehousing and distribution", items: ["Short and long-term storage", "Loading, unloading, palletising, repackaging", "GPS-monitored dispatching"] },
      { title: "Logistics fleet", items: ["80+ light to heavy transport vehicles", "40+ drivers and logistics personnel", "Dispatch centres in UAE, KSA and Iraq", "GCC cross-border transport compliance"] },
    ],
  },
];

export const content = {
  meta: {
    home: { title: "Saudi Arabia: haulage, materials and infrastructure services", description: "Dump truck haulage, fine sand, aggregates and base course, sewerage works and site services for projects across the Kingdom. Al Khobar, Eastern Province." },
    about: { title: "About us, Saudi Arabia", description: "Aswar Bawabat Alfiha Company: a Saudi limited liability company in Al Khobar supplying trucks, materials and site services." },
    services: { title: "Core services, Saudi Arabia", description: "Dump trucks, sand and aggregates, material delivery, sewerage works, civil works and steel tanks, waste and water, and site support." },
    capabilities: { title: "Specialist divisions, Saudi Arabia", description: "Waste management, sewage, RO water, steel tanks, EPC, civil engineering, supply, catering, technical supplies, equipment rental and logistics." },
    projects: { title: "Track record, Saudi Arabia", description: "Contracts, purchase orders and recognition for ABAFCO projects in Saudi Arabia." },
    clients: { title: "Our clients, Saudi Arabia", description: "Organisations that have trusted ABAFCO across sectors and regions." },
    compliance: { title: "Registration and compliance, Saudi Arabia", description: "ABAFCO's company registrations and official Saudi certificates." },
    contact: { title: "Contact, Saudi Arabia", description: "Send us the material, quantity and site location, or the service you need. Al Khobar, Eastern Province." },
  } satisfies Record<string, Meta>,
  nav,
  contact,
  extraEmail: "ksa@abaf.co",
  footerNote: "Haulage, materials and infrastructure services for projects across the Kingdom.",
  /** Footer: legal name from the PDF; no "AI imagery" notice, the photos are the company's own */
  footer: { companyName: "Aswar Bawabat Alfiha Company", imageryNote: "" },
  labels: {
    ourServices: "Our services",
    vision: "Vision",
    mission: "Mission",
    values: "Values",
    onThisPage: "On this page",
    contact: "Contact",
    address: "Address",
    web: "Web",
    cr: "CR",
    reach: "Geographical reach",
    headOffice: "Head office",
  },
  /** Legal name in the page language, then in the other language */
  names: { main: "Aswar Bawabat Alfiha Company", other: "شركة أسوار بوابة الفيحاء", otherLang: "ar" },
  quote,

  home: {
    hero: {
      over: "Aswar Bawabat Alfiha Company",
      title: "Haulage, materials and infrastructure services for projects across the Kingdom",
      lead: "We supply the trucks, materials and site services that keep road and construction work on programme.",
      image: { src: i.coverDumpTruck, alt: "Large orange dump truck driving along a quarry haul road" },
      meta: ["Al Khobar, Eastern Province", "CR 7051534308"],
    },
    who: {
      over: "Who we are",
      title: "We handle the groundwork that every project depends on.",
      body: "Aswar Bawabat Alfiha Company (ABAFCO) is a Saudi limited liability company based in Al Khobar. We supply the trucks, materials and site services that keep road and construction work on programme: dump truck haulage, fine sand, aggregates and base course, sewerage works, and reliable delivery to site.",
      image: { src: i.whoTrucks, alt: "Tipper truck and water tanker parked on a desert road" },
    },
    figures: [
      { value: "5", label: "Countries of operation" },
      { value: "50+", label: "Major projects" },
      { value: "150", label: "Fleet units" },
      { value: "500+", label: "Staff deployed" },
    ] satisfies Figure[],
    lines: {
      over: "Scope of services",
      title: "Four service lines, one point of contact.",
      body: "Our work is organised around what a project needs from start to handover. Materials and haulage lead our offer. The other lines let clients add services without bringing in another supplier.",
      items: [
        { kicker: "Core business", title: "Materials and haulage", items: ["Dump trucks and heavy transport", "Fine sand supply", "Aggregates and base course", "Transport and material delivery"], href: "/services#haulage" },
        { kicker: "Contracting", title: "Infrastructure and construction", items: ["Sewerage works", "Earthworks and site preparation", "Road layers and drainage", "Concrete and structural works", "Steel storage tanks"], href: "/services#sewerage" },
        { kicker: "Site services", title: "Environmental and water", items: ["Waste collection and removal", "Sewage and septic tanker services", "RO and potable water supply"], href: "/services#waste" },
        { kicker: "Project support", title: "Site support and supply", items: ["Equipment rental", "Construction and general supply", "Safety and technical supply", "Camp catering", "Workforce transport"], href: "/services#site-support" },
      ],
    },
    core: { over: "Core services", title: "The trucks, materials and site services behind every programme.", link: "All core services" },
    divisions: {
      over: "Specialist divisions",
      title: "Beyond haulage and materials",
      body: "Environmental services, water, steel tanks, civil engineering, supply, catering, technical equipment, rental and logistics.",
      image: { src: i.divisionsCrew, alt: "Site crew in hard hats standing on a concrete deck beside rebar mats" },
      link: "Explore the divisions",
    },
    cta: {
      kicker: "One order, one invoice",
      title: "Combine trucks, materials, equipment and site services.",
      body: "Under a single ABAFCO purchase order and a single point of contact.",
    } satisfies Intro,
  },

  about: {
    hero: {
      over: "Who we are",
      title: "We handle the groundwork that every project depends on",
      lead: "Aswar Bawabat Alfiha Company (ABAFCO) is a Saudi limited liability company based in Al Khobar.",
      image: { src: i.whoTrucks, alt: "Tipper truck and water tanker parked on a desert road" },
    },
    story: [
      "We supply the trucks, materials and site services that keep road and construction work on programme: dump truck haulage, fine sand, aggregates and base course, sewerage works, and reliable delivery to site.",
      "Alongside this core, we support projects with civil works, waste and sewage removal, water supply, equipment rental and general site supply, so a contractor can cover several needs through one accountable partner.",
      "ABAFCO is wholly owned by Prioritize General Trading LLC of the United Arab Emirates and is registered with the Ministry of Investment. That gives us the backing and supplier network of an established group, combined with the speed of a local Eastern Province operator.",
      "Our clients are main contractors, subcontractors, developers and facility owners who need materials on site on the day promised, in the quantity ordered, with paperwork that stands up to audit.",
    ],
    /* Profile page 3, then page 4 (waste and sewage) */
    vision: [
      "To be the first call for contractors in the Eastern Province when a project needs material moved, supplied or removed.",
      "To be the trusted partner for waste and sewage services in the Kingdom, setting new benchmarks for safety, sustainability and operational efficiency.",
    ],
    mission: [
      "To deliver every load, service and document on time, safely, and exactly as agreed with the client.",
      "To deliver reliable, compliant and environmentally responsible waste and sewage solutions that improve community well-being and industrial performance.",
    ],
    values: ["Safety on every site", "Doing what we say", "Clear pricing and paperwork", "Respect for the environment", "Long-term partnerships", "Safety first", "Integrity", "Operational excellence", "Sustainability", "Client satisfaction"],
    /* Profile page 4 */
    reach: ["Kingdom of Saudi Arabia", "United Arab Emirates", "Iraq", "Qatar and Oman"],
    vmImage: { src: i.towerCranes, alt: "Building under construction wrapped in green safety netting with tower cranes" },
    glance: {
      over: "Company at a glance",
      rows: [
        ["Legal name", "Aswar Bawabat Alfiha Company"],
        ["Legal form", "Limited Liability Company (single shareholder)"],
        ["Commercial Registration", "7051534308"],
        ["Shareholder", "Prioritize General Trading LLC, UAE (100%)"],
        ["Registered capital", "SAR 7,000,000"],
        ["Head office", "Ath Thuqbah District, Al Khobar"],
        ["Licensed by", "Ministry of Commerce and Ministry of Investment (MISA)"],
      ] as [string, string][],
      note: "Saudi-registered, Al Khobar based, and backed by an established UAE trading group.",
    },
    where: {
      over: "Where we work",
      title: "Based in Al Khobar, working across the Kingdom",
      body: "Our office and yard are in Al Khobar, close to the quarries, ports and main highways of the Eastern Province. This puts our trucks and crews within short reach of project sites in the region and gives us direct routes to projects further afield.",
      note: "Registered and operating in the Kingdom of Saudi Arabia",
      image: { src: i.khobarCoast, alt: "Al Khobar waterfront at sunset with city lights along the shore" },
      image2: { src: i.khobarFlyover, alt: "Red truck crossing a highway flyover" },
    },
    how: {
      over: "How we work",
      title: "A simple way of working that clients can check at every step.",
      steps: [
        { title: "Understand", text: "Site visit or call to confirm quantities, access, timing and specification." },
        { title: "Quote", text: "An itemised price with schedule and terms, and no hidden extras." },
        { title: "Mobilise and deliver", text: "Trucks, crews and materials on site to plan, with progress reported daily." },
        { title: "Document and close", text: "Delivery notes, trip records and VAT-compliant invoices that match the order." },
      ] satisfies Step[],
      hse: { title: "Health, safety and environment", items: ["PPE and toolbox talks on every site", "Pre-shift vehicle inspections", "Speed and load control on haul routes", "Spill kits carried on all tankers", "Waste and sewage taken only to authorised facilities"] },
      sectors: { title: "Sectors we serve", items: ["Roads and infrastructure", "Construction and real estate", "Oil, gas and industrial", "Municipal and government", "Commercial and facility management", "Camps and remote sites"] },
      vision2030: "Our work supports the infrastructure and construction programmes driving Saudi Vision 2030.",
    },
    registration: {
      over: "Registration and compliance",
      title: "Fully registered and ready to contract.",
      body: "ABAFCO holds the registrations Saudi clients ask for at vendor onboarding. Copies of all certificates are available on request.",
      cols: ["Registration", "Number", "Issued by"],
      rows: [
        ["Commercial Registration", "7051534308", "Ministry of Commerce"],
        ["Investment Registration", "24925234634", "Ministry of Investment (MISA)"],
        ["VAT Registration", "314204090200003", "Zakat, Tax and Customs Authority"],
        ["Chamber of Commerce membership", "1133640", "Chamber of Commerce, Eastern Province"],
        ["Social Insurance registration", "656936142", "GOSI"],
        ["National Address", "EEDB3761", "Saudi Post (SPL)"],
      ],
      address: { label: "Registered address", text: "Building 3761, Al Ishreen Street, Ath Thuqbah District, Al Khobar 34624, Kingdom of Saudi Arabia" },
      shareholder: { label: "Shareholder", text: "Prioritize General Trading LLC, United Arab Emirates (100%)" },
    },
    certs: {
      over: "Official certificates",
      title: "Original registration certificates.",
      body: "Each certificate is issued by the relevant Saudi authority and carries its own QR code, so any client can scan and confirm its validity directly with the issuer.",
      items: [
        { title: "Commercial Registration", ar: "السجل التجاري", number: "CR 7051534308", image: { src: i.certCommercialRegistration, alt: "Commercial Registration certificate with QR code, Ministry of Commerce" } },
        { title: "VAT Registration", ar: "شهادة ضريبة القيمة المضافة", number: "VAT 314204090200003", image: { src: i.certVat, alt: "VAT Registration certificate, Zakat, Tax and Customs Authority" } },
        { title: "Zakat Certificate (ZATCA)", ar: "شهادة الزكاة", number: "No. 60001067746", image: { src: i.certZakat, alt: "Zakat certificate issued by ZATCA" } },
        { title: "Investment Registration (MISA)", ar: "شهادة تسجيل الاستثمار", number: "IR 24925234634", image: { src: i.certMisa, alt: "Investment Registration certificate, Ministry of Investment" } },
        { title: "Chamber of Commerce Membership", ar: "شهادة اشتراك الغرفة التجارية", number: "Membership 1133640", image: { src: i.certChamber, alt: "Chamber of Commerce membership certificate" } },
        { title: "GOSI Certificate", ar: "شهادة التأمينات الاجتماعية", number: "Code 104065655", image: { src: i.certGosi, alt: "GOSI social insurance certificate" } },
      ],
    },
  },

  services: {
    hero: {
      kicker: "Core services",
      title: "Trucks, materials and site services that keep work on programme.",
      body: "Materials and haulage lead our offer. The other lines let clients add services without bringing in another supplier.",
    } satisfies Intro,
    items: services,
  },

  capabilities: {
    hero: {
      over: "Specialist divisions",
      title: "The full range of ABAFCO capabilities",
      body: "Environmental services, water, steel tanks, civil engineering, supply, catering, technical equipment, rental and logistics: the full range of ABAFCO capabilities across the region.",
      image: { src: i.divisionsCrew, alt: "Site crew in hard hats standing on a concrete deck beside rebar mats" },
    },
    items: divisions,
  },

  projects: {
    hero: {
      kicker: "Track record",
      title: "Contracts, recognition and official registrations.",
      body: "A selection of awarded contracts, purchase orders, industry recognition and official Saudi registration certificates. These records reflect the trust clients and authorities place in ABAFCO.",
    } satisfies Intro,
    docs: [
      {
        over: "Our projects",
        title: "Awarded contracts and purchase orders",
        body: "An award of contract for sewage collection and septic tank management, alongside purchase orders from industrial and contracting clients.",
        image: { src: i.trackContracts, alt: "Award of contract for sewage collection and septic tank management, and purchase orders from Arabian Gulf Industrial Supplies, Desert Star, Gulf North and Green North" },
        items: [
          {
            kind: "Award of contract",
            issuer: "Gulf Horizon Contracting & Industrial Services L.L.C.",
            title: "Sewage Collection & Septic Tank Management",
            rows: [["Date", "02/09/2023"], ["Reference", "GHC/PO/2023/014"], ["Issued from", "Dammam, Saudi Arabia"]],
            image: { src: i.improvedGulfHorizon, alt: "Improved award of contract for sewage collection and septic tank management from Gulf Horizon Contracting & Industrial Services" },
          },
          {
            kind: "Purchase order",
            issuer: "Arabian Gulf Industrial Supplies FZC",
            title: "Sewage, waste and RO water services",
            items: ["Sewage suction tanker service (weekly, 6 months)", "Compactor truck waste removal, industrial zone", "Supply of RO water tankers (10,000 L/day, 3 months)"],
            rows: [["Date", "14/05/2024"]],
            image: { src: i.improvedProfessionalPurchase, alt: "Improved purchase order from Arabian Gulf Industrial Supplies FZC" },
          },
          {
            kind: "Purchase order",
            issuer: "Desert Star",
            title: "Purchase order No. 0200",
            rows: [["Number", "0200"]],
            image: { src: i.improvedDesertStar, alt: "Improved purchase order No. 0200 from Desert Star" },
          },
          {
            kind: "Purchase order",
            issuer: "Gulf North",
            title: "Supply of construction materials",
            rows: [],
            image: { src: i.docPoGulfNorth, alt: "Purchase order from Gulf North for construction materials" },
          },
          {
            kind: "Purchase order",
            issuer: "Green North Supply Co.",
            title: "Purchase order",
            rows: [],
            image: { src: i.improvedGreenNorth, alt: "Improved purchase order from Green North Industries" },
          },
        ] satisfies TrackDoc[],
      },
      {
        over: "Recognition",
        title: "Recognised by industry and government",
        body: "Industrial purchase orders alongside certificates of recognition and appreciation, including recognition from SK Engineering and Construction and a certificate of appreciation from the Saudi Ministry of Health for our contribution to its health employment programme.",
        image: { src: i.trackRecognition, alt: "SK Engineering and Construction certificate of recognition, MSC Shipping notice to award, and Ministry of Health certificate of appreciation" },
        items: [
          {
            kind: "Certificate of recognition",
            issuer: "SK Engineering & Construction",
            title: "Certificate of Recognition",
            text: "Presented to Aswar Bawabat Alfiha (KSA) for outstanding services in the provision of competent manpower to the MProject.",
            rows: [["Date", "10 August 2021"], ["Signed by", "Mr. Tae Su Kim, Admin/HR Manager, SK E&C M Project"]],
            image: { src: i.docCertSkEc, alt: "Certificate of recognition from SK Engineering & Construction to Aswar Bawabat Alfiha (KSA)" },
          },
          {
            kind: "Notice to award",
            issuer: "MSC Shipping",
            title: "Upgrade of navigational radar",
            rows: [["Addressed to", "Mr. Arif Hussain, Aswar Bawabat Alfiha Co. (ABAFCO)"]],
            image: { src: i.docAwardMsc, alt: "Notice to award from MSC Shipping for the upgrade of navigational radar" },
          },
          {
            kind: "Certificate of appreciation",
            issuer: "Ministry of Health",
            title: "Certificate of Appreciation",
            text: "In recognition of ABAFCO's ongoing contribution towards recruitment as per Ministry of Health guidelines and under the SAMR program, and its continuous contribution to the Saudi Health Employment Office.",
            rows: [["Date", "14 January 2022"], ["Office", "Royal Embassy of Saudi Arabia, Saudi Health Employment Office, New Delhi"], ["Signed by", "Alwan S. AlShmrani"]],
            image: { src: i.docCertMoh, alt: "Certificate of appreciation from the Saudi Ministry of Health to Aswar Bawabat Al-fiha Co." },
          },
        ] satisfies TrackDoc[],
      },
      {
        over: "Official registrations",
        title: "Original certificates and registrations",
        body: "Saudi registration certificates issued by the relevant authorities. Each certificate includes a QR code for direct verification.",
        image: { src: i.certCommercialRegistration, alt: "Saudi Commercial Registration certificate issued by the Ministry of Commerce" },
        items: [
          {
            kind: "Registration certificate",
            issuer: "Ministry of Commerce",
            title: "Commercial Registration",
            rows: [["Certificate number", "CR 7051534308"]],
            image: { src: i.certCommercialRegistration, alt: "Commercial Registration certificate with QR code, Ministry of Commerce" },
          },
          {
            kind: "Registration certificate",
            issuer: "Zakat, Tax and Customs Authority",
            title: "VAT Registration",
            rows: [["Certificate number", "VAT 314204090200003"]],
            image: { src: i.certVat, alt: "VAT Registration certificate, Zakat, Tax and Customs Authority" },
          },
          {
            kind: "Registration certificate",
            issuer: "Zakat, Tax and Customs Authority",
            title: "Zakat Certificate (ZATCA)",
            rows: [["Certificate number", "No. 60001067746"]],
            image: { src: i.certZakat, alt: "Zakat certificate issued by ZATCA" },
          },
          {
            kind: "Registration certificate",
            issuer: "Ministry of Investment",
            title: "Investment Registration (MISA)",
            rows: [["Certificate number", "IR 24925234634"]],
            image: { src: i.certMisa, alt: "Investment Registration certificate, Ministry of Investment" },
          },
          {
            kind: "Membership certificate",
            issuer: "Chamber of Commerce, Eastern Province",
            title: "Chamber of Commerce Membership",
            rows: [["Certificate number", "Membership 1133640"]],
            image: { src: i.certChamber, alt: "Chamber of Commerce membership certificate" },
          },
          {
            kind: "Registration certificate",
            issuer: "General Organization for Social Insurance (GOSI)",
            title: "GOSI Certificate",
            rows: [["Certificate number", "Code 104065655"]],
            image: { src: i.certGosi, alt: "GOSI social insurance certificate" },
          },
        ] satisfies TrackDoc[],
      },
    ],
    viewer: { open: "View details", close: "Close", prev: "Previous document", next: "Next document", issuedBy: "Issued by", scope: "Scope" },
    gallery: {
      over: "Operations in pictures",
      title: "Haulage, loading and material handling in operation.",
      items: [
        { caption: "Unloading at the quarry", image: { src: i.opsQuarryUnload, alt: "White dump truck tipping its load at a quarry" } },
        { caption: "Excavator loading on site", image: { src: i.opsExcavator, alt: "Excavator and articulated dump truck on an earthworks site" } },
        { caption: "Sand delivery to stockpile", image: { src: i.opsSandDelivery, alt: "Tipper truck unloading sand beside a worker in red coveralls" } },
        { caption: "Heavy haulage on quarry roads", image: { src: i.opsHaulRoad, alt: "Large haul truck on a quarry road" } },
        { caption: "Sand processing and stockpiles", image: { src: i.opsSandProcessing, alt: "Conveyor and sand stockpiles at a processing plant" } },
      ],
    },
    clients: {
      over: "Our valued clients",
      title: "Trusted by government bodies and global corporations.",
      body: "Over the years ABAFCO has earned the trust of a diverse client base across many sectors and regions. These relationships reflect our consistent delivery of quality, safety and reliability, and our ability to serve organisations with complex, large-scale and mission-critical needs.",
      names: ["OilServ", "JGC", "77 Group", "Lukoil", "Samsung Engineering", "Gazprom", "Halliburton", "Shell", "S.O.C.", "ExxonMobil", "Hyundai Engineering & Construction", "Fluor", "ALMCO", "Chemie-Tech", "PetroChina", "Daewoo E&C", "Eni", "Schlumberger"],
    },
  },

  contactPage: {
    hero: quote,
    image: { src: i.contactTruck, alt: "Truck on an open highway under a blue sky" },
    office: {
      over: "Office",
      title: "Visit us in Al Khobar",
      /* Profile page 37 */
      headOffice: "25th Yanbu St., Al Khobar, Saudi Arabia",
      thanks: "Thank you for taking the time to review ABAFCO's company profile. With a strong regional presence, a commitment to excellence and a proven record of end-to-end industrial and logistics solutions, we look forward to being your trusted partner on future projects.",
      image: { src: i.contactSite, alt: "Articulated dump truck, tanker and excavator on a hillside site" },
    },
  },
};

export type KsaContent = typeof content;
