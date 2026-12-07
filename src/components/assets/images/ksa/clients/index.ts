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
