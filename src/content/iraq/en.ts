import { pending, type IraqContent } from "../types";
import { images } from "@/components/assets/images";

/**
 * Iraq — English. Sources: the previous Iraq page (docs/content-inventory.md) and
 * the 2026 company profile PDF (head office Basra): intro, vision, mission, the
 * service scopes, the added services, clients, "Why ABAFCO" and the address.
 * Milestones and catering capacity come from abaf.co (checked 2026-12-07). Pipeline scope and water supply are
 * unverified (the profile itself says so for the last two), so they are pending.
 */
export const content: IraqContent = {
  name: "ABAFCO Iraq",
  tagline: "Engineering · Logistics · Infrastructure",
  meta: {
    home: {
      title: "Iraq — Infrastructure, Logistics & Industrial Support",
      description:
        "ABAFCO Iraq provides oil and gas support, EPC and industrial construction, steel tanks and fabrication, camps and life support, catering, fuel, equipment rental and transport.",
    },
    about: {
      title: "About ABAFCO Iraq",
      description: "Vision, mission and values of ABAFCO's industrial support services in Iraq.",
    },
    services: {
      title: "Services — Iraq",
      description: "Industrial support, engineering, construction, procurement and logistics services for oil & gas, construction, infrastructure and defense operations.",
    },
    reach: {
      title: "Reach — Iraq",
      description: "Markets and milestones of ABAFCO's industrial support services.",
    },
    contact: {
      title: "Contact — Iraq",
      description: "Enquiries, partnerships and service requests for ABAFCO Iraq.",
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
    title: "Infrastructure, logistics & industrial support services.",
    body: "From tank construction to camps, catering and fuel, ABAFCO serves oil & gas, construction, infrastructure and defense operations in urban and remote locations.",
    image: { src: images.iraq.heroCampAerial.src, alt: "Top-down aerial view of a remote support camp in the desert" },
  },
  place: "Basra",
  heroCtas: { services: "Explore services", contact: "Contact the Iraq team" },
  heroServices: {
    tanks: "API 650 / 620 / 653",
    camps: "Turnkey life support",
    catering: "HACCP-compliant kitchens",
    fuel: "Supply and dispensing",
  },
  about: {
    intro: {
      kicker: "About ABAFCO Iraq",
      title: "Industrial support services, delivered with accountability.",
      body: "Aswar Bawabat Al-Fayhaa General Trading & Contracting Co. Ltd. (ABAFCO) provides industrial support, engineering, construction, procurement and logistics solutions across the Middle East. Serving the oil and gas, infrastructure, construction and industrial sectors, ABAFCO combines technical expertise with project support capabilities to meet diverse operational requirements.",
    },
    vision: "To be a trusted industrial partner recognized for safety, quality and operational excellence.",
    mission: "To deliver reliable, efficient and cost-effective solutions that support our clients' project objectives.",
    values: ["Safety First", "Integrity", "Operational Excellence", "Sustainability", "Client Satisfaction"],
    labels: { vision: "Our vision", mission: "Our mission", values: "Core values" },
  },
  services: {
    intro: {
      kicker: "Our services",
      title: "Services for demanding operations.",
      body: "A comprehensive suite of industrial services for the oil & gas, infrastructure, logistics and defense sectors, delivered with engineering precision and operational efficiency.",
    },
    items: [
      {
        id: "tanks",
        title: "Steel Tank Construction",
        summary: "Design, fabrication and erection of aboveground storage tanks for oil, gas and water: fixed cone, dome and floating roof tanks to API 650, 620 and 653.",
        image: { src: images.iraq.tanks.src, alt: "Large white aboveground storage tanks at golden hour" },
      },
      {
        id: "waste",
        title: "Waste Management",
        summary: "Collection and disposal of construction and hazardous waste, and sewage solutions for industrial, municipal and remote operations.",
        image: { src: images.iraq.waste.src, alt: "Waste containers and a collection truck at a desert work site" },
      },
      {
        id: "civil",
        title: "Civil Engineering",
        summary: "Site grading, structural design, concrete works, drainage, utility infrastructure and pre-engineered buildings for industrial and defense sectors.",
        image: { src: images.iraq.civil.src, alt: "Concrete pour on a foundation slab at a desert site" },
      },
      {
        id: "camps",
        title: "Camp Construction",
        summary: "Turnkey camps and life support for remote, defense and oilfield operations: modular housing, catering, security, waste management and O&M.",
        scope: [
          "Modular and prefabricated accommodation",
          "Civil foundations and utility networks",
          "Power generation and distribution",
          "Kitchen, dining and laundry facilities",
          "Facility maintenance and housekeeping",
        ],
        image: { src: images.iraq.campBlocks.src, alt: "Rows of modular accommodation blocks in a workforce camp at dusk" },
      },
      {
        id: "catering",
        title: "Catering Services",
        summary: "Large-scale catering for industrial and remote sites from HACCP-compliant kitchens, with diverse, nutritious meals.",
        scope: ["Capacity of up to 25,000 meals per day"],
        image: { src: images.iraq.catering.src, alt: "Industrial catering kitchen with chefs preparing trays of food" },
      },
      {
        id: "fuel",
        title: "Fuel Management",
        summary: "Procurement, storage and distribution of petroleum products: bulk fuel supply, on-site dispensing stations and remote monitoring.",
        image: { src: images.iraq.fuel.src, alt: "Fuel tanker and storage tanks at a remote desert depot" },
      },
      {
        id: "equipment",
        title: "Equipment Rental",
        summary: "Earthmoving, lifting, transport vehicles and power generation units for rent, with maintenance and technical support, for construction, infrastructure, oilfield and remote-site operations.",
        scope: [
          "Excavators, bulldozers and graders",
          "Mobile cranes and lifting equipment",
          "Generators, compressors and pumps",
          "Flatbed and lowbed trailers",
          "Water and fuel tankers",
          "Workforce transportation vehicles",
        ],
        image: { src: images.iraq.equipment.src, alt: "Excavators, loaders and a mobile crane lined up in a yard" },
      },
      {
        id: "facility",
        title: "Facility Management",
        summary: "Building maintenance (electrical, HVAC, plumbing), cleaning, pest control, security and specialised industrial services.",
        image: { src: images.iraq.facilityHvac.src, alt: "Technician servicing rooftop HVAC units" },
      },
      {
        id: "transport",
        title: "Transport & Logistics",
        summary: "Heavy haulage, flatbed and lowbed trailers, fuel and water tankers and workforce mobility, with GPS tracking.",
        image: { src: images.iraq.transportConvoy.src, alt: "Heavy-haulage convoy carrying an industrial vessel on a desert road" },
      },
      {
        id: "oil-gas",
        title: "Oil & Gas Industry Solutions",
        summary: "Support for oil and gas projects through industrial construction, storage tank services, technical supplies, equipment and logistics, for industrial facilities, oilfields, refineries and remote project locations.",
        scope: [
          "Oilfield and refinery support",
          "Industrial storage tank construction",
          "Technical equipment and material supplies",
          "Fuel management and transportation",
          "Equipment rental and site logistics",
        ],
      },
      {
        id: "epc",
        title: "EPC, Pipeline & Industrial Construction",
        summary: "Integrated Engineering, Procurement and Construction (EPC) for industrial infrastructure and bulk liquid storage systems, combining engineering coordination, material procurement, civil works, mechanical construction and commissioning support.",
        scope: [
          "Engineering and technical planning",
          "Procurement and material coordination",
          "Civil and foundation works",
          "Industrial construction and installation",
          "Testing, inspection and commissioning",
          pending("Pipeline construction scope"),
        ],
      },
      {
        id: "steel",
        title: "Steel Structure Fabrication & Welding",
        summary: "Fabricated steel components, structural installations and storage infrastructure for industrial facilities, with attention to material selection, dimensional accuracy, welding quality and inspection.",
        scope: [
          "Steel tank fabrication and erection",
          "Structural steel installation",
          "Plate cutting, forming and assembly",
          "Industrial welding and metalwork",
          "Inspection and testing coordination",
        ],
      },
      {
        id: "materials",
        title: "Concrete Batch Plant & Construction Material Supply",
        summary: "Civil construction, technical procurement and logistics that support industrial and infrastructure projects, with coordinated sourcing and delivery to keep project schedules and site operations on track.",
        scope: [
          "Ready-mix concrete supply",
          "Batch plant operations",
          "Cement and construction materials",
          "Steel, pipes, fittings and related supplies",
          "Project material procurement and delivery",
        ],
      },
      {
        id: "water",
        title: "Water Supply",
        summary: "Water supply and tanker delivery for remote industrial, oilfield and construction sites.",
        scope: [pending("Supply arrangements, water sources and delivery capacity")],
      },
    ],
  },
  figures: {
    intro: {
      kicker: "Milestones",
      title: "Key milestones.",
    },
    items: [
      { value: "50+", label: "Major projects completed" },
      { value: "150+", label: "Fleet service units" },
      { value: "500+", label: "Skilled staff deployed" },
    ],
  },
  reach: {
    intro: {
      kicker: "Geographical reach",
      title: "Serving key markets across the region.",
      body: "Our operations span a broad geographical network, so we can serve complex projects in both urban and remote areas.",
    },
    countries: ["Iraq", "Saudi Arabia", "Oman", "Qatar"],
    note: "Serving key markets with dedicated regional offices and operational hubs.",
  },
  clients: {
    intro: {
      kicker: "Clients & partners",
      title: "Building industrial relationships.",
      body: "Client and industry references across engineering, construction, energy and industrial services, as listed in ABAFCO's 2026 company profile.",
    },
    names: [
      "OilServ",
      "JGC",
      "77 Group",
      "LUKOIL",
      "Samsung Engineering",
      "Gazprom",
      "Halliburton",
      "Shell",
      "S.O.C",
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
    whyLabel: "Why ABAFCO",
    why: [
      "Broad industrial service portfolio",
      "Engineering and procurement support",
      "Equipment and logistics coordination",
      "Regional operational presence",
      "Focus on safety and service delivery",
    ],
  },
  contactIntro: {
    kicker: "Contact us",
    title: "Built on trust, driven by excellence.",
    body: "We look forward to building strong and lasting partnerships. Call or email our Iraq team and we will get back to you.",
  },
  contact: {
    location: "Head office: Al-Jazair District, near Sayyed Hamed Mosque, Basra, Iraq",
    email: "info@abaf.co",
    phones: ["+964 780 118 4444", "+964 780 118 7777"],
  },
  footerNote: "Infrastructure, logistics and industrial support services in Iraq.",
};
