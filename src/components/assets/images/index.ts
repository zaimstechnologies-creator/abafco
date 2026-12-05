/**
 * All site images, bundled from src (moved out of public/ on 2026-12-05).
 * Content files use `images.<group>.<name>.src`; components can pass the
 * imported object straight to next/image.
 */
import brandAbafcoLogo from "./brand/abafco-logo.png";
import flagsIraq from "./flags/iraq.png";
import flagsSaudi from "./flags/saudi.png";
import iraqCampBlocks from "./iraq/camp-blocks.jpg";
import iraqCatering from "./iraq/catering.jpg";
import iraqCivil from "./iraq/civil.jpg";
import iraqEquipment from "./iraq/equipment.jpg";
import iraqFacilityHvac from "./iraq/facility-hvac.jpg";
import iraqFuel from "./iraq/fuel.jpg";
import iraqHeroCampAerial from "./iraq/hero-camp-aerial.jpg";
import iraqTanks from "./iraq/tanks.jpg";
import iraqTransportConvoy from "./iraq/transport-convoy.jpg";
import iraqWaste from "./iraq/waste.jpg";
import ksaAboutCoastline from "./ksa/about-coastline.jpg";
import ksaCapabilitiesZone from "./ksa/capabilities-zone.jpg";
import ksaCertSkec from "./ksa/cert-skec.jpg";
import ksaContactSkyline from "./ksa/contact-skyline.jpg";
import ksaHeroSteelYard from "./ksa/hero-steel-yard.jpg";
import ksaLogisticsTrucks from "./ksa/logistics-trucks.jpg";
import ksaManpowerSite from "./ksa/manpower-site.jpg";
import ksaMarineRadar from "./ksa/marine-radar.jpg";
import ksaMaterialsYard from "./ksa/materials-yard.jpg";
import ksaProjectEpc from "./ksa/project-epc.jpg";
import ksaProjectHvdc from "./ksa/project-hvdc.jpg";
import ksaProjectJubail from "./ksa/project-jubail.jpg";
import ksaProjectVessel from "./ksa/project-vessel.jpg";
import ksaSubstationFence from "./ksa/substation-fence.jpg";
import ksaValvesFlanges from "./ksa/valves-flanges.jpg";
import uaeFreeZone from "./uae/free-zone.jpg";
import uaeHeroPort from "./uae/hero-port.jpg";
import uaeWarehouse from "./uae/warehouse.jpg";

export const images = {
  brand: {
    abafcoLogo: brandAbafcoLogo,
  },
  flags: {
    iraq: flagsIraq,
    saudi: flagsSaudi,
  },
  iraq: {
    campBlocks: iraqCampBlocks,
    catering: iraqCatering,
    civil: iraqCivil,
    equipment: iraqEquipment,
    facilityHvac: iraqFacilityHvac,
    fuel: iraqFuel,
    heroCampAerial: iraqHeroCampAerial,
    tanks: iraqTanks,
    transportConvoy: iraqTransportConvoy,
    waste: iraqWaste,
  },
  ksa: {
    aboutCoastline: ksaAboutCoastline,
    capabilitiesZone: ksaCapabilitiesZone,
    certSkec: ksaCertSkec,
    contactSkyline: ksaContactSkyline,
    heroSteelYard: ksaHeroSteelYard,
    logisticsTrucks: ksaLogisticsTrucks,
    manpowerSite: ksaManpowerSite,
    marineRadar: ksaMarineRadar,
    materialsYard: ksaMaterialsYard,
    projectEpc: ksaProjectEpc,
    projectHvdc: ksaProjectHvdc,
    projectJubail: ksaProjectJubail,
    projectVessel: ksaProjectVessel,
    substationFence: ksaSubstationFence,
    valvesFlanges: ksaValvesFlanges,
  },
  uae: {
    freeZone: uaeFreeZone,
    heroPort: uaeHeroPort,
    warehouse: uaeWarehouse,
  },
};
