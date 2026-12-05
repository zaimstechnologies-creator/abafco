import { pending, type UaeContent } from "../types";
import { images } from "@/components/assets/images";

/**
 * UAE — English. The previous website had no UAE-specific content, so every
 * company fact here is `pending(...)`. Only the group email is reused.
 */
export const content: UaeContent = {
  name: "ABAFCO UAE",
  tagline: "United Arab Emirates",
  meta: {
    home: {
      title: "United Arab Emirates",
      description: "ABAFCO in the United Arab Emirates. Company details for this region are being prepared.",
    },
    about: {
      title: "About ABAFCO UAE",
      description: "About ABAFCO's presence in the United Arab Emirates.",
    },
    services: {
      title: "Services — UAE",
      description: "Services offered by ABAFCO in the United Arab Emirates.",
    },
    contact: {
      title: "Contact — UAE",
      description: "Contact ABAFCO in the United Arab Emirates.",
    },
  },
  nav: [
    { href: "", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/contact", label: "Contact" },
  ],
  hero: {
    kicker: "United Arab Emirates",
    title: "ABAFCO in the Emirates.",
    body: "This regional website is being prepared. Company details, services and contacts for the UAE will be published once confirmed.",
    image: { src: images.uae.heroPort.src, alt: "Container port with gantry cranes at blue hour and a city skyline beyond" },
  },
  about: {
    intro: {
      kicker: "About ABAFCO UAE",
      title: "Our UAE presence.",
      body: pending("Company overview for the UAE"),
    },
    image: { src: images.uae.freeZone.src, alt: "Aerial view of a coastal industrial and logistics zone at sunset" },
    facts: [
      { value: pending("Legal entity / licence"), label: "Entity" },
      { value: pending("Emirate and office address"), label: "Office" },
      { value: pending("Year established"), label: "Established" },
      { value: pending("Main sectors served"), label: "Sectors" },
    ],
  },
  services: {
    intro: {
      kicker: "Services",
      title: "UAE service lines.",
      body: pending("List of services offered in the UAE"),
    },
    image: { src: images.uae.warehouse.src, alt: "Interior of a logistics warehouse with tall pallet racking and a forklift" },
    items: [
      { id: "s1", title: "Service line 01", summary: pending("Service name and description") },
      { id: "s2", title: "Service line 02", summary: pending("Service name and description") },
      { id: "s3", title: "Service line 03", summary: pending("Service name and description") },
    ],
  },
  contactIntro: {
    kicker: "Contact",
    title: "Get in touch.",
    body: "UAE contact details are pending. Meanwhile, you can reach ABAFCO at the group email below.",
  },
  contact: {
    location: pending("UAE office address"),
    email: "info@abaf.co",
    phones: [pending("UAE phone number")],
  },
  footerNote: "ABAFCO in the United Arab Emirates.",
};
