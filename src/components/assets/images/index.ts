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
};
