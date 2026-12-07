/* Client logos cut from the company profile's client sheet (pdf-page-33). Keyed by the client name used in content. */
import oilserv from "./oilserv.png";
import jgc from "./jgc.png";
import group77 from "./77-group.png";
import lukoil from "./lukoil.png";
import samsung from "./samsung-engineering.png";
import gazprom from "./gazprom.png";
import halliburton from "./halliburton.png";
import shell from "./shell.png";
import soc from "./soc.png";
import exxonmobil from "./exxonmobil.png";
import hyundai from "./hyundai-ec.png";
import fluor from "./fluor.png";
import almco from "./almco.png";
import chemieTech from "./chemie-tech.png";
import petrochina from "./petrochina.png";
import daewoo from "./daewoo-ec.png";
import eni from "./eni.png";
import schlumberger from "./schlumberger.png";
import catering from "./catering.jpg";
import certChamber from "./cert-chamber.jpg";
import certCommercialRegistration from "./cert-commercial-registration.jpg";
import certGosi from "./cert-gosi.jpg";
import certMisa from "./cert-misa.jpg";
import certVat from "./cert-vat.webp";
import certZakat from "./cert-zakat.webp";
import civilEarthworks from "./civil-earthworks.jpg";
import civilEngineering from "./civil-engineering.jpg";
import contactSite from "./contact-site.jpg";
import contactTruck from "./contact-truck.jpg";
import coverDumpTruck from "./cover-dump-truck.jpg";
import delivery from "./delivery.jpg";
import deploymentSupport from "./deployment-support.jpg";
import divisionsCrew from "./divisions-crew.jpg";
import epc from "./epc.jpg";
import equipmentRental from "./equipment-rental.jpg";
import generalSupply from "./general-supply.jpg";
import haulage from "./haulage.jpg";
import khobarCoast from "./khobar-coast.jpg";
import khobarFlyover from "./khobar-flyover.jpg";
import materialsSand from "./materials-sand.jpg";
import opsExcavator from "./ops-excavator.jpg";
import opsHaulRoad from "./ops-haul-road.jpg";
import opsQuarryUnload from "./ops-quarry-unload.jpg";
import opsSandDelivery from "./ops-sand-delivery.jpg";
import opsSandProcessing from "./ops-sand-processing.jpg";
import roWater from "./ro-water.jpg";
import sewerageValve from "./sewerage-valve.jpg";
import siteSupport from "./site-support.jpg";
import steelTank from "./steel-tank.jpg";
import technicalSupplies from "./technical-supplies.jpg";
import towerCranes from "./tower-cranes.jpg";
import trackContracts from "./track-contracts.jpg";
import trackRecognition from "./track-recognition.jpg";
import transportLogistics from "./transport-logistics.jpg";
import waste from "./waste.jpg";
import waterTanker from "./water-tanker.jpg";
import whoTrucks from "./who-trucks.jpg";
import improvedDesertStar from "./Desert Star Purchase Order.webp";
import improvedGulfHorizon from "./Gulf Horizon Contract Award Certificate.webp";
import improvedProfessionalPurchase from "./Professional Purchase Order Document.webp";
import improvedGreenNorth from "./Green North Industries Purchase Order.webp";

export const clientLogos: Record<string, typeof oilserv> = {
  OilServ: oilserv,
  JGC: jgc,
  "77 Group": group77,
  Lukoil: lukoil,
  "Samsung Engineering": samsung,
  Gazprom: gazprom,
  Halliburton: halliburton,
  Shell: shell,
  "S.O.C.": soc,
  ExxonMobil: exxonmobil,
  "Hyundai Engineering & Construction": hyundai,
  Fluor: fluor,
  ALMCO: almco,
  "Chemie-Tech": chemieTech,
  PetroChina: petrochina,
  "Daewoo E&C": daewoo,
  Eni: eni,
  Schlumberger: schlumberger,
};

export const ksaImages = {
  catering,
  certChamber,
  certCommercialRegistration,
  certGosi,
  certMisa,
  certVat,
  certZakat,
  civilEarthworks,
  civilEngineering,
  contactSite,
  contactTruck,
  coverDumpTruck,
  delivery,
  deploymentSupport,
  divisionsCrew,
  epc,
  equipmentRental,
  generalSupply,
  haulage,
  khobarCoast,
  khobarFlyover,
  materialsSand,
  opsExcavator,
  opsHaulRoad,
  opsQuarryUnload,
  opsSandDelivery,
  opsSandProcessing,
  roWater,
  sewage: sewerageValve,
  sewerageValve,
  siteSupport,
  steelTank,
  technicalSupplies,
  towerCranes,
  trackContracts,
  trackRecognition,
  docAwardGulfHorizon: improvedGulfHorizon,
  docPoArabianGulf: improvedProfessionalPurchase,
  docPoDesertStar: improvedDesertStar,
  docPoGulfNorth: trackContracts,
  docPoGreenNorth: improvedGreenNorth,
  docCertSkEc: trackRecognition,
  docAwardMsc: trackRecognition,
  docCertMoh: trackRecognition,
  transportLogistics,
  waste,
  waterTanker,
  whoTrucks,
  improvedDesertStar,
  improvedGulfHorizon,
  improvedProfessionalPurchase,
  improvedGreenNorth,
};
