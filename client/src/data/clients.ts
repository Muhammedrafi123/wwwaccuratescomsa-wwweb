// Import client logos
import absoluteSolutionsLogo from "@assets/Absolute Solutions Co.png";
import advancedLinesGroupLogo from "@assets/Advanced Lines Group.jpg";
import advancedLinesTransportationLogo from "@assets/Advanced Lines Transportation.png";
import alAtkaalLogo from "@assets/Al Atkaal.png";
import alFarajArtsLogo from "@assets/Al Faraj Arts.png";
import alKharoubiLogo from "@assets/Al Kharoubi Est..png";
import amdadSolutionsLogo from "@assets/Amdad Solutions.png";
import completeSolutionsLogo from "@assets/Complete Solutions.png";
import dammamNurseriesLogo from "@assets/Dammam Nurseries.png";
import dammamWireMeshLogo from "@assets/Dammam Wire Mesh Coating and Wires Company.png";
import dareenInternationalLogo from "@assets/Dareen International Security and Safety Co..png";
import delmasApparelsLogo from "@assets/Delmas Apparels (Pvt.) Ltd.​.jpg";
import gulfConsolidatedLogo from "@assets/Gulf Consolidated.png";
import gulfMarineLogo from "@assets/Gulf Marine.png";
import industrialTechnologyLogo from "@assets/Industrial Technology Co Ltd.png";
import innovationsEquipmentLogo from "@assets/Innovations Equipment Rental Co..png";
import nawafAlMelihiLogo from "@assets/Nawaf Al- Melihi Contracting Est..png";
import petrogistixLogo from "@assets/Petrogistix.png";
import relianceSteelLogo from "@assets/Reliance Steel Industries Company.png";
import saudiCyprianLogo from "@assets/Saudi Cyprian Construction Co.jpg";
import tanajibHoldingLogo from "@assets/Tanajib holding.png";
import technicalTradeLogo from "@assets/TECHNICAL TRADE COMPANY FOR TRADING.png";
import transformLineLogo from "@assets/Transform Line Trading Est..png";
import zamilEasternLogo from "@assets/Zamil Eastern Morris Cranes.png";
import zamilPromechLogo from "@assets/ZAMIL PROMECH.png";

const bechemsGroupLogo = "/bechems-group-logo.png";

export interface Client {
  name: string;
  location: string;
  logo: string;
}

export const clientsByCategory = {
  construction: [
    { 
      name: "Saudi Cyprian Construction Co. Ltd.", 
      location: "Al Jubail",
      logo: saudiCyprianLogo
    },
    { 
      name: "Al Atkaal Company Limited", 
      location: "Dammam",
      logo: alAtkaalLogo
    },
    { 
      name: "Nawaf Al-Melihi Contracting Est.", 
      location: "Riyadh",
      logo: nawafAlMelihiLogo
    }
  ],
  retail: [
    { 
      name: "Al Faraj Arts & Glass", 
      location: "Dammam",
      logo: alFarajArtsLogo
    },
    { 
      name: "Technical Trade Company", 
      location: "Riyadh",
      logo: technicalTradeLogo
    },
    { 
      name: "Dammam Nurseries", 
      location: "Dammam",
      logo: dammamNurseriesLogo
    },
    { 
      name: "Dareen International Security and Safety Co.", 
      location: "Jeddah",
      logo: dareenInternationalLogo
    }
  ],
  manufacturing: [
    { 
      name: "Zamil Eastern Morris Cranes", 
      location: "Dammam",
      logo: zamilEasternLogo
    },
    { 
      name: "Zamil Promech", 
      location: "Dammam",
      logo: zamilPromechLogo
    },
    { 
      name: "Dammam Wire Mesh Coating and Wires Company", 
      location: "Dammam",
      logo: dammamWireMeshLogo
    },
    { 
      name: "Reliance Steel Industries Company", 
      location: "Dammam",
      logo: relianceSteelLogo
    },
    { 
      name: "Industrial Technology Co. Ltd.", 
      location: "Jeddah",
      logo: industrialTechnologyLogo
    },
    { 
      name: "Transform Line Trading Est.", 
      location: "Al Khobar",
      logo: transformLineLogo
    }
  ],
  contracting: [
    { 
      name: "Petrogistix LLC", 
      location: "Jeddah",
      logo: petrogistixLogo
    },
    { 
      name: "Nawaf Al-Melihi Contracting Est.", 
      location: "Al Khobar",
      logo: nawafAlMelihiLogo
    },
    { 
      name: "Tanajib Holding", 
      location: "Al Khobar",
      logo: tanajibHoldingLogo
    },
    { 
      name: "Al Kharoubi Est.", 
      location: "Dammam",
      logo: alKharoubiLogo
    },
    { 
      name: "Amdad Solutions Company Ltd.", 
      location: "Qatif",
      logo: amdadSolutionsLogo
    },
    { 
      name: "Absolute Solutions Company for Iron", 
      location: "Al Jubail",
      logo: absoluteSolutionsLogo
    }
  ],
  rental: [
    { 
      name: "Advanced Lines Group", 
      location: "Al Khobar",
      logo: advancedLinesGroupLogo
    },
    { 
      name: "Innovations Equipment Rental Co.", 
      location: "Al Khobar",
      logo: innovationsEquipmentLogo
    },
    { 
      name: "Gulf Consolidated", 
      location: "Dammam",
      logo: gulfConsolidatedLogo
    }
  ],
  transportation: [
    { 
      name: "Advanced Lines Transportation", 
      location: "Al Khobar",
      logo: advancedLinesTransportationLogo
    },
    { 
      name: "Gulf Marine", 
      location: "Dammam",
      logo: gulfMarineLogo
    },
    { 
      name: "Delmas Apparels (Pvt.) Ltd.", 
      location: "Riyadh",
      logo: delmasApparelsLogo
    }
  ],
  chemical: [
    { 
      name: "Bechems Group - Bevil, Chembo, Mondo, Spechim", 
      location: "Belgium",
      logo: bechemsGroupLogo
    }
  ]
};
