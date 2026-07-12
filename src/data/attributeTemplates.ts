import type { Attribute, AttributeTemplate } from "../types";

const attr = (
  id: string,
  label: string,
  mandatory: boolean,
  unit: string | undefined,
  dataType: Attribute["dataType"],
  sequence: number,
  allowedValues?: string[],
  descriptionRole?: Attribute["descriptionRole"],
  helpText?: string
): Attribute => ({
  id,
  label,
  key: id,
  mandatory,
  unit,
  dataType,
  sequence,
  allowedValues,
  descriptionRole,
  helpText
});

/**
 * Curated item names for the SPARE catch-all templates (OEM / As Per Drawing).
 * Governance can extend this list from the Template Manager (Allowed Values).
 */
export const SPARE_ITEM_NAMES = [
  "IMPELLER",
  "SHAFT",
  "SHAFT SLEEVE",
  "SLEEVE",
  "BUSH",
  "BEARING HOUSING",
  "HOUSING",
  "CASING",
  "COVER",
  "END COVER",
  "GEAR",
  "PINION",
  "GEAR WHEEL",
  "WORM WHEEL",
  "PISTON",
  "PISTON ROD",
  "ROD",
  "RING",
  "WEAR RING",
  "RETAINING RING",
  "DISC",
  "BLADE",
  "VANE",
  "WHEEL",
  "DRUM",
  "ROLLER",
  "SHELL",
  "LINER",
  "LINER PLATE",
  "WEAR PLATE",
  "GRATE BAR",
  "HAMMER",
  "TOOTH",
  "TOOTH POINT",
  "BLOW BAR",
  "NOZZLE",
  "ORIFICE PLATE",
  "MANIFOLD",
  "BLOCK",
  "BRACKET",
  "PIN",
  "KEY",
  "SPACER",
  "SHIM",
  "DIAPHRAGM",
  "MEMBRANE",
  "SPIDER",
  "STAR WHEEL",
  "SCRAPER",
  "SEGMENT",
  "REPAIR KIT",
  "SEAL KIT",
  "OVERHAUL KIT",
  "PCB CARD",
  "DISPLAY UNIT",
  "SENSOR PROBE",
  "COIL",
  "OTHER"
];

export const attributeTemplates: AttributeTemplate[] = [
  {
    id: "tmpl-bearing",
    name: "Bearing Technical Template",
    nounId: "noun-bearing",
    attributes: [
      attr("bearingType", "Bearing Type", true, undefined, "Dropdown", 1, ["DEEP GROOVE", "ANGULAR CONTACT", "SELF ALIGNING", "PLUMMER BLOCK"], "primary"),
      attr("boreDiameter", "Bore Diameter", true, "MM", "Number", 2, undefined, "primary"),
      attr("outsideDiameter", "Outside Diameter", true, "MM", "Number", 3, undefined, "primary"),
      attr("width", "Width", true, "MM", "Number", 4, undefined, "primary"),
      attr("sealType", "Seal Type", false, undefined, "Dropdown", 5, ["OPEN", "ZZ", "2RS", "RS", "DU"], "secondary"),
      attr("clearance", "Clearance", false, undefined, "Dropdown", 6, ["C2", "CN", "C3", "C4"]),
      attr("material", "Material", false, undefined, "Dropdown", 7, ["CHROME STEEL", "SS", "CERAMIC", "BRASS"]),
      attr("loadRating", "Load Rating", false, "KN", "Number", 8),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 9, undefined, "manufacturer"),
      attr("model", "Model Number", false, undefined, "Text", 10, undefined, "model"),
      attr("partNumber", "Part Number", false, undefined, "Text", 11, undefined, "partNumber"),
      attr("standard", "Standard", false, undefined, "Text", 12)
    ],
    status: "Active"
  },
  {
    id: "tmpl-motor",
    name: "Motor Technical Template",
    nounId: "noun-motor",
    attributes: [
      attr("powerRating", "Power Rating", true, "KW", "Number", 1, undefined, "primary"),
      attr("voltage", "Voltage", true, "V", "Number", 2, undefined, "primary"),
      attr("phase", "Phase", true, undefined, "Dropdown", 3, ["1 PH", "3 PH"], "primary"),
      attr("speed", "Speed", true, "RPM", "Number", 4, undefined, "secondary"),
      attr("frameSize", "Frame Size", false, undefined, "Text", 5),
      attr("mounting", "Mounting", false, undefined, "Dropdown", 6, ["B3", "B5", "B35", "V1"]),
      attr("insulationClass", "Insulation Class", false, undefined, "Dropdown", 7, ["F", "H"]),
      attr("protection", "Protection", false, undefined, "Dropdown", 8, ["IP55", "IP65", "IP66"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 9, undefined, "manufacturer"),
      attr("model", "Model Number", false, undefined, "Text", 10, undefined, "model"),
      attr("partNumber", "Part Number", false, undefined, "Text", 11, undefined, "partNumber")
    ],
    status: "Active"
  },
  {
    id: "tmpl-pump",
    name: "Pump Technical Template",
    nounId: "noun-pump",
    attributes: [
      attr("capacity", "Capacity", true, "M3/HR", "Number", 1, undefined, "primary"),
      attr("head", "Head", true, "M", "Number", 2, undefined, "primary"),
      attr("medium", "Medium", true, undefined, "Dropdown", 3, ["WATER", "SLURRY", "OIL", "CHEMICAL", "AIR"], "primary"),
      attr("connectionSize", "Connection Size", false, "MM", "Number", 4, undefined, "secondary"),
      attr("material", "Material", false, undefined, "Dropdown", 5, ["CI", "CS", "SS", "BRONZE"]),
      attr("sealType", "Seal Type", false, undefined, "Dropdown", 6, ["GLAND", "MECHANICAL", "CARTRIDGE"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 7, undefined, "manufacturer"),
      attr("model", "Model Number", false, undefined, "Text", 8, undefined, "model"),
      attr("partNumber", "Part Number", false, undefined, "Text", 9, undefined, "partNumber")
    ],
    status: "Active"
  },
  {
    id: "tmpl-valve",
    name: "Valve Technical Template",
    nounId: "noun-valve",
    attributes: [
      attr("size", "Size", true, "MM", "Number", 1, undefined, "primary"),
      attr("pressureClass", "Pressure Class", true, undefined, "Dropdown", 2, ["PN10", "PN16", "PN25", "150#", "300#", "600#"], "primary"),
      attr("bodyMaterial", "Body Material", true, undefined, "Dropdown", 3, ["CI", "CS", "SS", "BRONZE"], "primary"),
      attr("endConnection", "End Connection", false, undefined, "Dropdown", 4, ["FLANGED", "THREADED", "WAFER", "BUTT WELD"], "secondary"),
      attr("seatMaterial", "Seat Material", false, undefined, "Dropdown", 5, ["EPDM", "PTFE", "METAL", "NBR"]),
      attr("operation", "Operation", false, undefined, "Dropdown", 6, ["HANDWHEEL", "LEVER", "GEAR OPERATED", "PNEUMATIC"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 7, undefined, "manufacturer"),
      attr("model", "Model Number", false, undefined, "Text", 8, undefined, "model"),
      attr("partNumber", "Part Number", false, undefined, "Text", 9, undefined, "partNumber")
    ],
    status: "Active"
  },
  {
    id: "tmpl-gearbox",
    name: "Gearbox Technical Template",
    nounId: "noun-gearbox",
    attributes: [
      attr("ratio", "Ratio", true, undefined, "Text", 1, undefined, "primary"),
      attr("ratedTorque", "Rated Torque", true, "NM", "Number", 2, undefined, "primary"),
      attr("inputSpeed", "Input Speed", false, "RPM", "Number", 3, undefined, "secondary"),
      attr("mounting", "Mounting", false, undefined, "Dropdown", 4, ["FOOT", "FLANGE", "SHAFT MOUNTED"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 5, undefined, "manufacturer"),
      attr("model", "Model Number", false, undefined, "Text", 6, undefined, "model"),
      attr("partNumber", "Part Number", false, undefined, "Text", 7, undefined, "partNumber")
    ],
    status: "Active"
  },
  {
    id: "tmpl-bolt",
    name: "Bolt Technical Template",
    nounId: "noun-bolt",
    attributes: [
      attr("threadSize", "Thread Size", true, undefined, "Text", 1, undefined, "primary"),
      attr("length", "Length", true, "MM", "Number", 2, undefined, "primary"),
      attr("grade", "Grade", true, undefined, "Dropdown", 3, ["4.6", "8.8", "10.9", "12.9", "A2-70", "A4-80"], "primary"),
      attr("material", "Material", false, undefined, "Dropdown", 4, ["MS", "HT", "SS", "GALVANIZED"], "secondary"),
      attr("standard", "Standard", false, undefined, "Text", 5),
      attr("finish", "Finish", false, undefined, "Dropdown", 6, ["PLAIN", "ZINC", "HDG", "BLACKODIZED"])
    ],
    status: "Active"
  },
  {
    id: "tmpl-nut",
    name: "Nut Technical Template",
    nounId: "noun-nut",
    attributes: [
      attr("threadSize", "Thread Size", true, undefined, "Text", 1, undefined, "primary"),
      attr("grade", "Grade", true, undefined, "Dropdown", 2, ["4", "8", "10", "A2-70", "A4-80"], "primary"),
      attr("material", "Material", false, undefined, "Dropdown", 3, ["MS", "HT", "SS", "GALVANIZED"], "secondary"),
      attr("standard", "Standard", false, undefined, "Text", 4),
      attr("finish", "Finish", false, undefined, "Dropdown", 5, ["PLAIN", "ZINC", "HDG", "BLACKODIZED"])
    ],
    status: "Active"
  },
  {
    id: "tmpl-cable",
    name: "Cable Technical Template",
    nounId: "noun-cable",
    attributes: [
      attr("core", "Core", true, undefined, "Text", 1, undefined, "primary"),
      attr("size", "Conductor Size", true, "SQMM", "Number", 2, undefined, "primary"),
      attr("voltageGrade", "Voltage Grade", true, "KV", "Number", 3, undefined, "primary"),
      attr("conductor", "Conductor", false, undefined, "Dropdown", 4, ["COPPER", "ALUMINIUM"], "secondary"),
      attr("insulation", "Insulation", false, undefined, "Dropdown", 5, ["PVC", "XLPE", "EPR"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer"),
      attr("model", "Model Number", false, undefined, "Text", 7, undefined, "model"),
      attr("partNumber", "Part Number", false, undefined, "Text", 8, undefined, "partNumber")
    ],
    status: "Active"
  },
  {
    id: "tmpl-sensor",
    name: "Sensor Technical Template",
    nounId: "noun-sensor",
    attributes: [
      attr("range", "Range", true, undefined, "Text", 1, undefined, "primary"),
      attr("output", "Output", true, undefined, "Dropdown", 2, ["4-20MA", "0-10V", "PNP", "NPN", "RTD"], "primary"),
      attr("connection", "Connection", false, undefined, "Text", 3, undefined, "secondary"),
      attr("bodyMaterial", "Body Material", false, undefined, "Dropdown", 4, ["SS", "BRASS", "PLASTIC"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 5, undefined, "manufacturer"),
      attr("model", "Model Number", false, undefined, "Text", 6, undefined, "model"),
      attr("partNumber", "Part Number", false, undefined, "Text", 7, undefined, "partNumber")
    ],
    status: "Active"
  },
  {
    id: "tmpl-transmitter",
    name: "Transmitter Technical Template",
    nounId: "noun-transmitter",
    attributes: [
      attr("range", "Range", true, undefined, "Text", 1, undefined, "primary"),
      attr("output", "Output", true, undefined, "Dropdown", 2, ["4-20MA", "HART", "FOUNDATION FIELDBUS"], "primary"),
      attr("accuracy", "Accuracy", false, "%", "Number", 3, undefined, "secondary"),
      attr("processConnection", "Process Connection", false, undefined, "Text", 4),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 5, undefined, "manufacturer"),
      attr("model", "Model Number", false, undefined, "Text", 6, undefined, "model"),
      attr("partNumber", "Part Number", false, undefined, "Text", 7, undefined, "partNumber")
    ],
    status: "Active"
  },
  {
    id: "tmpl-switch",
    name: "Switch Technical Template",
    nounId: "noun-switch",
    attributes: [
      attr("rating", "Rating", true, undefined, "Text", 1, undefined, "primary"),
      attr("contactType", "Contact Type", true, undefined, "Dropdown", 2, ["NO", "NC", "1NO+1NC", "2NO+2NC"], "primary"),
      attr("enclosure", "Enclosure", false, undefined, "Dropdown", 3, ["IP55", "IP65", "FLAMEPROOF"], "secondary"),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 4, undefined, "manufacturer"),
      attr("model", "Model Number", false, undefined, "Text", 5, undefined, "model")
    ],
    status: "Active"
  },
  {
    id: "tmpl-pipe",
    name: "Pipe Technical Template",
    nounId: "noun-pipe",
    attributes: [
      attr("nominalBore", "Nominal Bore", true, "MM", "Number", 1, undefined, "primary"),
      attr("schedule", "Schedule", true, undefined, "Dropdown", 2, ["SCH 40", "SCH 80", "SCH 160", "STD"], "primary"),
      attr("material", "Material", true, undefined, "Dropdown", 3, ["MS", "CS", "SS", "GI", "HDPE"], "primary"),
      attr("standard", "Standard", false, undefined, "Text", 4, undefined, "secondary"),
      attr("length", "Length", false, "M", "Number", 5)
    ],
    status: "Active"
  },
  {
    id: "tmpl-hose",
    name: "Hose Technical Template",
    nounId: "noun-hose",
    attributes: [
      attr("size", "Size", true, "MM", "Number", 1, undefined, "primary"),
      attr("length", "Length", true, "M", "Number", 2, undefined, "primary"),
      attr("pressureRating", "Pressure Rating", true, "BAR", "Number", 3, undefined, "primary"),
      attr("endFitting", "End Fitting", false, undefined, "Text", 4, undefined, "secondary"),
      attr("material", "Material", false, undefined, "Dropdown", 5, ["RUBBER", "SS BRAIDED", "PU", "PTFE"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer")
    ],
    status: "Active"
  },
  {
    id: "tmpl-filter",
    name: "Filter Technical Template",
    nounId: "noun-filter",
    attributes: [
      attr("filterType", "Filter Type", true, undefined, "Dropdown", 1, ["CARTRIDGE", "BAG", "ELEMENT", "STRAINER"], "primary"),
      attr("micronRating", "Micron Rating", true, "MICRON", "Number", 2, undefined, "primary"),
      attr("flowRate", "Flow Rate", false, "LPM", "Number", 3, undefined, "secondary"),
      attr("media", "Media", false, undefined, "Dropdown", 4, ["PAPER", "SS MESH", "FIBERGLASS", "POLYPROPYLENE"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 5, undefined, "manufacturer"),
      attr("partNumber", "Part Number", false, undefined, "Text", 6, undefined, "partNumber")
    ],
    status: "Active"
  },
  {
    id: "tmpl-seal",
    name: "Seal Technical Template",
    nounId: "noun-seal",
    attributes: [
      attr("shaftDiameter", "Shaft Diameter", true, "MM", "Number", 1, undefined, "primary"),
      attr("sealFace", "Seal Face", true, undefined, "Dropdown", 2, ["CARBON", "SIC", "TC", "CERAMIC"], "primary"),
      attr("elastomer", "Elastomer", false, undefined, "Dropdown", 3, ["NBR", "VITON", "EPDM", "PTFE"], "secondary"),
      attr("springMaterial", "Spring Material", false, undefined, "Dropdown", 4, ["SS304", "SS316", "HASTELLOY"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 5, undefined, "manufacturer"),
      attr("partNumber", "Part Number", false, undefined, "Text", 6, undefined, "partNumber")
    ],
    status: "Active"
  },
  {
    id: "tmpl-gasket",
    name: "Gasket Technical Template",
    nounId: "noun-gasket",
    attributes: [
      attr("size", "Size", true, "MM", "Number", 1, undefined, "primary"),
      attr("thickness", "Thickness", true, "MM", "Number", 2, undefined, "primary"),
      attr("material", "Material", true, undefined, "Dropdown", 3, ["CAF", "PTFE", "GRAPHITE", "SPIRAL WOUND", "RUBBER"], "primary"),
      attr("pressureClass", "Pressure Class", false, undefined, "Dropdown", 4, ["PN10", "PN16", "150#", "300#"], "secondary"),
      attr("standard", "Standard", false, undefined, "Text", 5)
    ],
    status: "Active"
  },
  {
    id: "tmpl-coupling",
    name: "Coupling Technical Template",
    nounId: "noun-coupling",
    attributes: [
      attr("boreSize", "Bore Size", true, "MM", "Number", 1, undefined, "primary"),
      attr("outsideDiameter", "Outside Diameter", false, "MM", "Number", 2, undefined, "primary"),
      attr("torqueRating", "Torque Rating", true, "NM", "Number", 3, undefined, "primary"),
      attr("material", "Material", false, undefined, "Dropdown", 4, ["CI", "CS", "SS", "ALUMINIUM"], "secondary"),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 5, undefined, "manufacturer"),
      attr("model", "Model Number", false, undefined, "Text", 6, undefined, "model")
    ],
    status: "Active"
  },
  {
    id: "tmpl-roller",
    name: "Roller Technical Template",
    nounId: "noun-roller",
    attributes: [
      attr("diameter", "Diameter", true, "MM", "Number", 1, undefined, "primary"),
      attr("faceWidth", "Face Width", true, "MM", "Number", 2, undefined, "primary"),
      attr("shaftDiameter", "Shaft Diameter", false, "MM", "Number", 3, undefined, "secondary"),
      attr("shellMaterial", "Shell Material", false, undefined, "Dropdown", 4, ["MS", "SS", "RUBBER LAGGED"]),
      attr("bearing", "Bearing", false, undefined, "Text", 5)
    ],
    status: "Active"
  },
  {
    id: "tmpl-shaft",
    name: "Shaft Technical Template",
    nounId: "noun-shaft",
    attributes: [
      attr("diameter", "Diameter", true, "MM", "Number", 1, undefined, "primary"),
      attr("length", "Length", true, "MM", "Number", 2, undefined, "primary"),
      attr("material", "Material", true, undefined, "Dropdown", 3, ["EN8", "EN24", "SS304", "SS316"], "primary"),
      attr("drawingNumber", "Drawing Number", false, undefined, "Text", 4, undefined, "secondary")
    ],
    status: "Active"
  },

  // ---------------------------------------------------------------------------
  // UNSPSC-referenced draft templates — status "Draft" until data governance
  // confirms the UNSPSC code ("TBD" where unverified) and the attribute set.
  // ---------------------------------------------------------------------------
  {
    id: "tmpl-washer",
    name: "Washer Technical Template",
    nounId: "noun-washer",
    unspsc: "31161800",
    attributes: [
      attr("washerType", "Washer Type", true, undefined, "Dropdown", 1, ["PLAIN", "SPRING", "TAB", "STAR"], "primary"),
      attr("size", "Size", true, undefined, "Text", 2, undefined, "primary"),
      attr("material", "Material", true, undefined, "Dropdown", 3, ["MS", "SS", "HT", "COPPER"], "primary"),
      attr("thickness", "Thickness", false, "MM", "Number", 4, undefined, "secondary"),
      attr("finish", "Finish", false, undefined, "Dropdown", 5, ["PLAIN", "ZINC", "HDG"]),
      attr("standard", "Standard", false, undefined, "Text", 6)
    ],
    status: "Draft"
  },
  {
    id: "tmpl-belt",
    name: "Belt Technical Template",
    nounId: "noun-belt",
    unspsc: "TBD",
    attributes: [
      attr("section", "Section / Profile", true, undefined, "Text", 1, undefined, "primary"),
      attr("length", "Length", true, "MM", "Number", 2, undefined, "primary"),
      attr("width", "Width", false, "MM", "Number", 3, undefined, "secondary"),
      attr("plies", "Plies", false, undefined, "Number", 4),
      attr("material", "Material", false, undefined, "Dropdown", 5, ["RUBBER", "PU", "NEOPRENE"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer"),
      attr("model", "Model Number", false, undefined, "Text", 7, undefined, "model"),
      attr("partNumber", "Part Number", false, undefined, "Text", 8, undefined, "partNumber")
    ],
    status: "Draft"
  },
  {
    id: "tmpl-chain",
    name: "Chain Technical Template",
    nounId: "noun-chain",
    unspsc: "TBD",
    attributes: [
      attr("pitch", "Pitch", true, "MM", "Number", 1, undefined, "primary"),
      attr("strands", "Strands", true, undefined, "Dropdown", 2, ["SIMPLEX", "DUPLEX", "TRIPLEX"], "primary"),
      attr("breakingLoad", "Breaking Load", false, "KN", "Number", 3, undefined, "secondary"),
      attr("standard", "Standard", false, undefined, "Text", 4, undefined, "secondary"),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 5, undefined, "manufacturer"),
      attr("partNumber", "Part Number", false, undefined, "Text", 6, undefined, "partNumber")
    ],
    status: "Draft"
  },
  {
    id: "tmpl-sprocket",
    name: "Sprocket Technical Template",
    nounId: "noun-sprocket",
    unspsc: "TBD",
    attributes: [
      attr("teeth", "Number of Teeth", true, undefined, "Number", 1, undefined, "primary"),
      attr("pitch", "Chain Pitch", true, "MM", "Number", 2, undefined, "primary"),
      attr("boreDiameter", "Bore Diameter", false, "MM", "Number", 3, undefined, "secondary"),
      attr("material", "Material", false, undefined, "Dropdown", 4, ["EN8", "EN19", "CAST IRON"]),
      attr("hardening", "Tooth Hardening", false, undefined, "Dropdown", 5, ["INDUCTION", "CASE", "NONE"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer"),
      attr("partNumber", "Part Number", false, undefined, "Text", 7, undefined, "partNumber")
    ],
    status: "Draft"
  },
  {
    id: "tmpl-cylinder",
    name: "Cylinder Technical Template",
    nounId: "noun-cylinder",
    unspsc: "TBD",
    attributes: [
      attr("boreDiameter", "Bore Diameter", true, "MM", "Number", 1, undefined, "primary"),
      attr("strokeLength", "Stroke Length", true, "MM", "Number", 2, undefined, "primary"),
      attr("rodDiameter", "Rod Diameter", false, "MM", "Number", 3, undefined, "secondary"),
      attr("pressureRating", "Pressure Rating", false, "BAR", "Number", 4, undefined, "secondary"),
      attr("mounting", "Mounting", false, undefined, "Dropdown", 5, ["CLEVIS", "FLANGE", "TRUNNION", "FOOT"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer"),
      attr("model", "Model Number", false, undefined, "Text", 7, undefined, "model"),
      attr("partNumber", "Part Number", false, undefined, "Text", 8, undefined, "partNumber")
    ],
    status: "Draft"
  },
  {
    id: "tmpl-breaker",
    name: "Circuit Breaker Technical Template",
    nounId: "noun-breaker",
    unspsc: "39121600",
    attributes: [
      attr("ratedCurrent", "Rated Current", true, "A", "Number", 1, undefined, "primary"),
      attr("poles", "Poles", true, undefined, "Dropdown", 2, ["1P", "2P", "3P", "4P"], "primary"),
      attr("breakingCapacity", "Breaking Capacity", false, "KA", "Number", 3, undefined, "secondary"),
      attr("voltage", "Rated Voltage", false, "V", "Number", 4, undefined, "secondary"),
      attr("tripCurve", "Trip Curve", false, undefined, "Dropdown", 5, ["B", "C", "D"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer"),
      attr("model", "Model Number", false, undefined, "Text", 7, undefined, "model"),
      attr("partNumber", "Part Number", false, undefined, "Text", 8, undefined, "partNumber")
    ],
    status: "Draft"
  },
  {
    id: "tmpl-contactor",
    name: "Contactor Technical Template",
    nounId: "noun-contactor",
    unspsc: "39121500",
    attributes: [
      attr("ratedCurrent", "Rated Current", true, "A", "Number", 1, undefined, "primary"),
      attr("coilVoltage", "Coil Voltage", true, "V", "Number", 2, undefined, "primary"),
      attr("poles", "Poles", false, undefined, "Dropdown", 3, ["3P", "4P"], "secondary"),
      attr("duty", "Utilisation Category", false, undefined, "Dropdown", 4, ["AC1", "AC3", "AC4", "DC1"]),
      attr("auxContacts", "Auxiliary Contacts", false, undefined, "Text", 5),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer"),
      attr("model", "Model Number", false, undefined, "Text", 7, undefined, "model"),
      attr("partNumber", "Part Number", false, undefined, "Text", 8, undefined, "partNumber")
    ],
    status: "Draft"
  },
  {
    id: "tmpl-fuse",
    name: "Fuse Technical Template",
    nounId: "noun-fuse",
    unspsc: "39121600",
    attributes: [
      attr("ratedCurrent", "Rated Current", true, "A", "Number", 1, undefined, "primary"),
      attr("voltage", "Rated Voltage", false, "V", "Number", 2, undefined, "primary"),
      attr("breakingCapacity", "Breaking Capacity", false, "KA", "Number", 3, undefined, "secondary"),
      attr("size", "Fuse Size / Reference", false, undefined, "Text", 4, undefined, "secondary"),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 5, undefined, "manufacturer"),
      attr("partNumber", "Part Number", false, undefined, "Text", 6, undefined, "partNumber")
    ],
    status: "Draft"
  },
  {
    id: "tmpl-lamp",
    name: "Lamp / Luminaire Technical Template",
    nounId: "noun-lamp",
    unspsc: "39101600",
    attributes: [
      attr("wattage", "Wattage", true, "W", "Number", 1, undefined, "primary"),
      attr("voltage", "Voltage", false, "V", "Number", 2, undefined, "primary"),
      attr("baseType", "Base / Cap Type", false, undefined, "Text", 3, undefined, "secondary"),
      attr("lumen", "Luminous Flux", false, "LM", "Number", 4),
      attr("protection", "Protection", false, undefined, "Dropdown", 5, ["IP54", "IP65", "IP66", "FLAMEPROOF"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer"),
      attr("model", "Model Number", false, undefined, "Text", 7, undefined, "model")
    ],
    status: "Draft"
  },
  {
    id: "tmpl-grease",
    name: "Grease Technical Template",
    nounId: "noun-grease",
    unspsc: "15121500",
    attributes: [
      attr("nlgiGrade", "NLGI Grade", true, undefined, "Dropdown", 1, ["0", "1", "2", "3"], "primary"),
      attr("baseOil", "Base Oil", false, undefined, "Dropdown", 2, ["MINERAL", "SYNTHETIC", "SEMI-SYNTHETIC"], "primary"),
      attr("temperatureRange", "Temperature Range", false, undefined, "Text", 3, undefined, "secondary"),
      attr("packSize", "Pack Size", false, undefined, "Text", 4, undefined, "secondary"),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 5, undefined, "manufacturer"),
      attr("model", "Brand / Grade Name", false, undefined, "Text", 6, undefined, "model")
    ],
    status: "Draft"
  },
  {
    id: "tmpl-electrode",
    name: "Welding Electrode Technical Template",
    nounId: "noun-electrode",
    unspsc: "TBD",
    attributes: [
      attr("awsClass", "AWS / IS Class", true, undefined, "Text", 1, undefined, "primary"),
      attr("diameter", "Diameter", true, "MM", "Number", 2, undefined, "primary"),
      attr("length", "Length", false, "MM", "Number", 3, undefined, "secondary"),
      attr("current", "Current Range", false, "A", "Text", 4),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 5, undefined, "manufacturer"),
      attr("partNumber", "Part Number", false, undefined, "Text", 6, undefined, "partNumber")
    ],
    status: "Draft"
  },
  {
    id: "tmpl-brick",
    name: "Refractory Brick Technical Template",
    nounId: "noun-brick",
    unspsc: "TBD",
    attributes: [
      attr("composition", "Composition Grade", true, undefined, "Text", 1, undefined, "primary"),
      attr("dimensions", "Dimensions", true, "MM", "Text", 2, undefined, "primary"),
      attr("aluminaContent", "Alumina Content", false, "%", "Number", 3, undefined, "secondary"),
      attr("serviceTemp", "Max Service Temperature", false, undefined, "Text", 4, undefined, "secondary"),
      attr("density", "Bulk Density", false, undefined, "Number", 5),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer")
    ],
    status: "Draft"
  },
  {
    id: "tmpl-liner",
    name: "Wear Liner Technical Template",
    nounId: "noun-liner",
    unspsc: "TBD",
    attributes: [
      attr("equipment", "Parent Equipment", true, undefined, "Text", 1, undefined, "primary"),
      attr("dimensions", "Dimensions", true, "MM", "Text", 2, undefined, "primary"),
      attr("thickness", "Thickness", false, "MM", "Number", 3, undefined, "secondary"),
      attr("hardness", "Hardness", false, undefined, "Text", 4, undefined, "secondary"),
      attr("drawingNumber", "Drawing Number", false, undefined, "Text", 5),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer"),
      attr("partNumber", "Part Number", false, undefined, "Text", 7, undefined, "partNumber")
    ],
    status: "Draft"
  },
  {
    id: "tmpl-oring",
    name: "O-Ring Technical Template",
    nounId: "noun-oring",
    unspsc: "TBD",
    attributes: [
      attr("insideDiameter", "Inside Diameter", true, "MM", "Number", 1, undefined, "primary"),
      attr("crossSection", "Cross Section", true, "MM", "Number", 2, undefined, "primary"),
      attr("material", "Material", true, undefined, "Dropdown", 3, ["NBR", "VITON", "SILICONE", "EPDM"], "primary"),
      attr("hardness", "Hardness", false, undefined, "Text", 4, undefined, "secondary"),
      attr("standard", "Standard", false, undefined, "Text", 5),
      attr("partNumber", "Part Number", false, undefined, "Text", 6, undefined, "partNumber")
    ],
    status: "Draft"
  },

  // ---------------------------------------------------------------------------
  // Governance catch-all templates for the SPARE noun. These are resolved by
  // modifier (modifierIds), not only by noun — see resolveTemplate().
  // ---------------------------------------------------------------------------
  {
    id: "tmpl-oem",
    name: "OEM Spare Template",
    nounId: "noun-spare",
    modifierIds: ["mod-oem"],
    seedRevision: 2,
    attributes: [
      attr("itemName", "Item Name", true, undefined, "Dropdown", 1, SPARE_ITEM_NAMES, "primary",
        "What the spare actually is — leads the description after SPARE, OEM"),
      attr("equipmentName", "Parent Equipment", true, undefined, "Text", 2, undefined, "primary",
        "Machine the spare belongs to, e.g. JAW CRUSHER, SINTER FAN"),
      attr("equipmentModel", "Equipment Model / Type", true, undefined, "Text", 3, undefined, "secondary",
        "OEM model of the parent equipment, e.g. CH440, M2BAX 315"),
      attr("manufacturer", "Manufacturer (OEM)", true, undefined, "Text", 4, undefined, "manufacturer",
        "Original equipment manufacturer — mandatory for OEM spares"),
      attr("partNumber", "OEM Part Number", true, undefined, "Text", 5, undefined, "secondary",
        "OEM catalogue part number — mandatory; included in the short description"),
      attr("positionRef", "Position / Item Ref", false, undefined, "Text", 6, undefined, undefined,
        "Item reference in the OEM parts manual or BOM"),
      attr("oemDescription", "OEM Catalogue Description", false, undefined, "Text", 7, undefined, undefined,
        "Description exactly as printed in the OEM parts catalogue"),
      attr("machineSerial", "Machine Serial No", false, undefined, "Text", 8, undefined, undefined,
        "Serial number when the spare is serial-specific"),
      attr("model", "Model Number", false, undefined, "Text", 9, undefined, "model")
    ],
    status: "Active"
  },
  {
    id: "tmpl-apd",
    name: "As Per Drawing Template",
    nounId: "noun-spare",
    modifierIds: ["mod-apd"],
    seedRevision: 2,
    attributes: [
      attr("itemName", "Item Name", true, undefined, "Dropdown", 1, SPARE_ITEM_NAMES, "primary",
        "What the fabricated item actually is — leads the description after SPARE, AS PER DRAWING"),
      attr("drawingNumber", "Drawing Number", true, undefined, "Text", 2, undefined, "primary",
        "Engineering drawing number — mandatory; included in the short description"),
      attr("revision", "Drawing Revision", true, undefined, "Text", 3, undefined, "secondary",
        "Revision of the drawing the item must be made to"),
      attr("itemNumber", "Item / Position No", false, undefined, "Text", 4, undefined, "secondary",
        "Position number on the drawing when it covers an assembly"),
      attr("materialOfConstruction", "Material of Construction", false, undefined, "Dropdown", 5,
        ["MS", "CS", "SS304", "SS316", "EN8", "EN19", "EN24", "CI", "BRONZE"], undefined,
        "MOC as specified on the drawing"),
      attr("dimensions", "Overall Dimensions", false, "MM", "Text", 6, undefined, undefined,
        "Key envelope dimensions, e.g. 250 X 120 X 40"),
      attr("weight", "Unit Weight", false, "KG", "Number", 7),
      attr("heatTreatment", "Heat Treatment / Hardness", false, undefined, "Text", 8),
      attr("manufacturer", "Fabricator / Vendor", false, undefined, "Text", 9, undefined, "manufacturer",
        "Approved fabricator, if restricted"),
      attr("partNumber", "Part Number", false, undefined, "Text", 10, undefined, "partNumber")
    ],
    status: "Active"
  },

  // ===========================================================================
  // STEEL-PLANT MATERIAL FAMILIES
  // Active, ready-to-use templates for MRO items across coke ovens, sinter,
  // blast furnace, steel melt shop, continuous casting, rolling mills, material
  // handling, utilities and shops. UNSPSC codes to be assigned by governance.
  // ===========================================================================

  // ---- Refractory & Continuous Casting ----
  {
    id: "tmpl-nozzle",
    name: "Casting Nozzle Template",
    nounId: "noun-nozzle",
    attributes: [
      attr("nozzleType", "Nozzle Type", true, undefined, "Dropdown", 1, ["SUBMERGED ENTRY", "LADLE SHROUD", "MONOBLOCK STOPPER", "TUNDISH NOZZLE"], "primary"),
      attr("boreDiameter", "Bore Diameter", true, "MM", "Number", 2, undefined, "primary"),
      attr("length", "Length", true, "MM", "Number", 3, undefined, "secondary"),
      attr("material", "Material", false, undefined, "Dropdown", 4, ["ALUMINA GRAPHITE", "ZIRCONIA GRAPHITE", "MAGNESIA CARBON"], "secondary"),
      attr("application", "Application", false, undefined, "Text", 5, undefined, undefined, "e.g. LADLE TO TUNDISH"),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer"),
      attr("partNumber", "Part Number", false, undefined, "Text", 7, undefined, "partNumber")
    ],
    status: "Active"
  },
  {
    id: "tmpl-castable",
    name: "Refractory Castable Template",
    nounId: "noun-castable",
    attributes: [
      attr("grade", "Grade / Composition", true, undefined, "Text", 1, undefined, "primary", "e.g. 60% ALUMINA LC CASTABLE"),
      attr("aluminaContent", "Alumina Content", true, "%", "Number", 2, undefined, "primary"),
      attr("maxServiceTemp", "Max Service Temperature", false, "C", "Number", 3, undefined, "secondary"),
      attr("application", "Application", false, undefined, "Text", 4, undefined, undefined, "e.g. LADLE LINING, RUNNER"),
      attr("packSize", "Pack Size", false, undefined, "Text", 5, undefined, "secondary"),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer")
    ],
    status: "Active"
  },
  {
    id: "tmpl-rammingmass",
    name: "Ramming Mass Template",
    nounId: "noun-rammingmass",
    attributes: [
      attr("massType", "Chemistry", true, undefined, "Dropdown", 1, ["ACID", "BASIC", "NEUTRAL"], "primary"),
      attr("composition", "Composition", true, undefined, "Text", 2, undefined, "primary", "e.g. SILICA 98%, BORIC ACID"),
      attr("grainSize", "Grain Size", false, "MM", "Text", 3, undefined, "secondary"),
      attr("application", "Application", false, undefined, "Text", 4, undefined, undefined, "e.g. INDUCTION FURNACE LINING"),
      attr("packSize", "Pack Size", false, undefined, "Text", 5, undefined, "secondary"),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer")
    ],
    status: "Active"
  },
  {
    id: "tmpl-slidegate",
    name: "Slide Gate Plate Template",
    nounId: "noun-slidegate",
    attributes: [
      attr("position", "Position", true, undefined, "Dropdown", 1, ["UPPER", "LOWER", "MIDDLE"], "primary"),
      attr("size", "Size / Reference", true, undefined, "Text", 2, undefined, "primary"),
      attr("material", "Material", false, undefined, "Dropdown", 3, ["ALUMINA CARBON", "MAGNESIA CARBON", "ZIRCONIA"], "secondary"),
      attr("application", "Application", false, undefined, "Text", 4, undefined, undefined, "e.g. LADLE / TUNDISH"),
      attr("drawingNumber", "Drawing Number", false, undefined, "Text", 5, undefined, "secondary"),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer")
    ],
    status: "Active"
  },
  {
    id: "tmpl-purgingplug",
    name: "Purging Plug Template",
    nounId: "noun-purgingplug",
    attributes: [
      attr("plugType", "Plug Type", true, undefined, "Dropdown", 1, ["POROUS", "SLOT", "DIRECTIONAL"], "primary"),
      attr("dimensions", "Dimensions", true, "MM", "Text", 2, undefined, "primary", "e.g. 150 X 200"),
      attr("porousMaterial", "Material", false, undefined, "Dropdown", 3, ["ALUMINA", "MAGNESIA", "CHROME CORUNDUM"], "secondary"),
      attr("application", "Application", false, undefined, "Text", 4, undefined, undefined, "e.g. LADLE BOTTOM PURGING"),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 5, undefined, "manufacturer")
    ],
    status: "Active"
  },
  {
    id: "tmpl-mould",
    name: "Continuous Casting Mould Template",
    nounId: "noun-mould",
    attributes: [
      attr("section", "Caster Section", true, undefined, "Dropdown", 1, ["BILLET", "BLOOM", "SLAB"], "primary"),
      attr("sectionSize", "Section Size", true, "MM", "Text", 2, undefined, "primary", "e.g. 150 X 150"),
      attr("length", "Length", false, "MM", "Number", 3, undefined, "secondary"),
      attr("material", "Material", false, undefined, "Dropdown", 4, ["COPPER", "CU-CR-ZR", "CU-AG"], "secondary"),
      attr("plating", "Plating", false, undefined, "Dropdown", 5, ["CHROME", "NICKEL", "NONE"]),
      attr("drawingNumber", "Drawing Number", false, undefined, "Text", 6),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 7, undefined, "manufacturer")
    ],
    status: "Active"
  },

  // ---- Rolling Mill ----
  {
    id: "tmpl-millroll",
    name: "Mill Roll Template",
    nounId: "noun-millroll",
    attributes: [
      attr("rollType", "Roll Type", true, undefined, "Dropdown", 1, ["WORK", "BACK UP", "INTERMEDIATE"], "primary"),
      attr("barrelDiameter", "Barrel Diameter", true, "MM", "Number", 2, undefined, "primary"),
      attr("barrelLength", "Barrel Length", true, "MM", "Number", 3, undefined, "secondary"),
      attr("material", "Material Grade", false, undefined, "Dropdown", 4, ["ADAMITE", "HSS", "ICDP", "SG IRON", "FORGED STEEL"], "secondary"),
      attr("hardness", "Barrel Hardness", false, undefined, "Text", 5, undefined, undefined, "e.g. 55-60 HSC"),
      attr("drawingNumber", "Drawing Number", false, undefined, "Text", 6, undefined, undefined, "Roll drawing / GA number"),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 7, undefined, "manufacturer")
    ],
    status: "Active"
  },
  {
    id: "tmpl-guide",
    name: "Mill Guide Template",
    nounId: "noun-guide",
    attributes: [
      attr("guideType", "Guide Type", true, undefined, "Dropdown", 1, ["ENTRY", "DELIVERY", "ROLLER", "TWIST"], "primary"),
      attr("drawingNumber", "Drawing Number", true, undefined, "Text", 2, undefined, "primary", "Guide drawing number"),
      attr("standNumber", "Stand Number", false, undefined, "Text", 3, undefined, "secondary"),
      attr("millSection", "Mill / Product Section", false, undefined, "Text", 4, undefined, undefined, "e.g. 8MM TMT"),
      attr("material", "Material", false, undefined, "Text", 5),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer")
    ],
    status: "Active"
  },

  // ---- Material Handling ----
  {
    id: "tmpl-idler",
    name: "Conveyor Idler Template",
    nounId: "noun-idler",
    attributes: [
      attr("idlerType", "Idler Type", true, undefined, "Dropdown", 1, ["CARRYING", "RETURN", "IMPACT", "TRAINING"], "primary"),
      attr("rollDiameter", "Roll Diameter", true, "MM", "Number", 2, undefined, "primary"),
      attr("beltWidth", "Belt Width", true, "MM", "Number", 3, undefined, "secondary"),
      attr("shaftDiameter", "Shaft Diameter", false, "MM", "Number", 4),
      attr("length", "Roll Length", false, "MM", "Number", 5),
      attr("bearingNumber", "Bearing Number", false, undefined, "Text", 6, undefined, undefined, "e.g. 6310"),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 7, undefined, "manufacturer")
    ],
    status: "Active"
  },
  {
    id: "tmpl-pulley",
    name: "Conveyor Pulley Template",
    nounId: "noun-pulley",
    attributes: [
      attr("pulleyType", "Pulley Type", true, undefined, "Dropdown", 1, ["DRIVE", "TAIL", "SNUB", "BEND", "TAKE-UP"], "primary"),
      attr("diameter", "Diameter", true, "MM", "Number", 2, undefined, "primary"),
      attr("faceWidth", "Face Width", true, "MM", "Number", 3, undefined, "secondary"),
      attr("shaftDiameter", "Shaft Diameter", false, "MM", "Number", 4),
      attr("lagging", "Lagging", false, undefined, "Dropdown", 5, ["PLAIN", "RUBBER", "CERAMIC"]),
      attr("drawingNumber", "Drawing Number", false, undefined, "Text", 6),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 7, undefined, "manufacturer")
    ],
    status: "Active"
  },
  {
    id: "tmpl-screenpanel",
    name: "Screen Panel Template",
    nounId: "noun-screenpanel",
    attributes: [
      attr("panelMaterial", "Panel Material", true, undefined, "Dropdown", 1, ["POLYURETHANE", "RUBBER", "WIRE MESH", "WEDGE WIRE"], "primary"),
      attr("aperture", "Aperture", true, "MM", "Text", 2, undefined, "primary", "e.g. 12 X 12"),
      attr("panelSize", "Panel Size", true, "MM", "Text", 3, undefined, "secondary", "e.g. 305 X 305"),
      attr("thickness", "Thickness", false, "MM", "Number", 4),
      attr("fixingType", "Fixing Type", false, undefined, "Text", 5),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer")
    ],
    status: "Active"
  },

  // ---- Pipe Fittings ----
  {
    id: "tmpl-flange",
    name: "Flange Template",
    nounId: "noun-flange",
    attributes: [
      attr("flangeType", "Flange Type", true, undefined, "Dropdown", 1, ["WELD NECK", "SLIP ON", "BLIND", "SOCKET WELD", "LAP JOINT"], "primary"),
      attr("nominalSize", "Nominal Size", true, undefined, "Text", 2, undefined, "primary", "e.g. 4 IN / DN100"),
      attr("pressureClass", "Pressure Class", true, undefined, "Dropdown", 3, ["150", "300", "600", "900", "PN10", "PN16", "PN40"], "secondary"),
      attr("material", "Material", false, undefined, "Dropdown", 4, ["CS", "SS304", "SS316", "ALLOY STEEL"], "secondary"),
      attr("faceType", "Face Type", false, undefined, "Dropdown", 5, ["RF", "FF", "RTJ"]),
      attr("standard", "Standard", false, undefined, "Text", 6, undefined, undefined, "e.g. ASME B16.5"),
      attr("partNumber", "Part Number", false, undefined, "Text", 7, undefined, "partNumber")
    ],
    status: "Active"
  },
  {
    id: "tmpl-elbow",
    name: "Elbow Template",
    nounId: "noun-elbow",
    attributes: [
      attr("angle", "Angle", true, undefined, "Dropdown", 1, ["90", "45", "180"], undefined, "Modifier states the angle; captured here as a discrete value"),
      attr("nominalSize", "Nominal Size", true, undefined, "Text", 2, undefined, "primary", "e.g. 3 IN / DN80"),
      attr("radius", "Radius", false, undefined, "Dropdown", 3, ["LONG RADIUS", "SHORT RADIUS"], "secondary"),
      attr("schedule", "Schedule", false, undefined, "Text", 4, undefined, undefined, "e.g. SCH40"),
      attr("material", "Material", false, undefined, "Dropdown", 5, ["CS", "SS304", "SS316", "ALLOY STEEL"]),
      attr("standard", "Standard", false, undefined, "Text", 6, undefined, undefined, "e.g. ASME B16.9")
    ],
    status: "Active"
  },
  {
    id: "tmpl-strainer",
    name: "Strainer Template",
    nounId: "noun-strainer",
    attributes: [
      attr("strainerType", "Strainer Type", true, undefined, "Dropdown", 1, ["Y TYPE", "BASKET", "T TYPE"], "primary"),
      attr("size", "Size", true, undefined, "Text", 2, undefined, "primary", "e.g. 2 IN / DN50"),
      attr("meshSize", "Mesh / Perforation", false, undefined, "Text", 3, undefined, "secondary"),
      attr("bodyMaterial", "Body Material", false, undefined, "Dropdown", 4, ["CI", "CS", "SS304", "SS316"]),
      attr("endConnection", "End Connection", false, undefined, "Dropdown", 5, ["FLANGED", "THREADED", "WELDED"]),
      attr("pressureRating", "Pressure Rating", false, "BAR", "Number", 6),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 7, undefined, "manufacturer")
    ],
    status: "Active"
  },
  {
    id: "tmpl-expjoint",
    name: "Expansion Joint Template",
    nounId: "noun-expjoint",
    attributes: [
      attr("jointType", "Joint Type", true, undefined, "Dropdown", 1, ["RUBBER", "METALLIC", "FABRIC", "PTFE"], "primary"),
      attr("size", "Size", true, undefined, "Text", 2, undefined, "primary", "e.g. 8 IN / DN200"),
      attr("movement", "Movement", false, undefined, "Text", 3, undefined, "secondary", "axial / lateral / angular"),
      attr("material", "Material", false, undefined, "Text", 4),
      attr("endConnection", "End Connection", false, undefined, "Dropdown", 5, ["FLANGED", "WELDED"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer")
    ],
    status: "Active"
  },
  {
    id: "tmpl-steamtrap",
    name: "Steam Trap Template",
    nounId: "noun-steamtrap",
    attributes: [
      attr("trapType", "Trap Type", true, undefined, "Dropdown", 1, ["FLOAT", "THERMODYNAMIC", "THERMOSTATIC", "INVERTED BUCKET"], "primary"),
      attr("size", "Size", true, undefined, "Text", 2, undefined, "primary", "e.g. 1 IN / DN25"),
      attr("endConnection", "End Connection", false, undefined, "Dropdown", 3, ["FLANGED", "THREADED", "SOCKET WELD"], "secondary"),
      attr("maxPressure", "Max Pressure", false, "BAR", "Number", 4),
      attr("material", "Body Material", false, undefined, "Dropdown", 5, ["CI", "CS", "SS"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer")
    ],
    status: "Active"
  },

  // ---- Electrical ----
  {
    id: "tmpl-transformer",
    name: "Transformer Template",
    nounId: "noun-transformer",
    attributes: [
      attr("transformerType", "Transformer Type", true, undefined, "Dropdown", 1, ["POWER", "DISTRIBUTION", "CURRENT", "POTENTIAL", "FURNACE"], "primary"),
      attr("rating", "Rating", true, undefined, "Text", 2, undefined, "primary", "e.g. 2 MVA / 100 KVA / 800:1 A"),
      attr("primaryVoltage", "Primary Voltage", true, undefined, "Text", 3, undefined, "secondary", "e.g. 33 KV"),
      attr("secondaryVoltage", "Secondary Voltage", false, undefined, "Text", 4, undefined, undefined, "e.g. 433 V"),
      attr("vectorGroup", "Vector Group", false, undefined, "Text", 5, undefined, undefined, "e.g. Dyn11"),
      attr("cooling", "Cooling", false, undefined, "Dropdown", 6, ["ONAN", "ONAF", "OFAF", "DRY TYPE"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 7, undefined, "manufacturer"),
      attr("model", "Model Number", false, undefined, "Text", 8, undefined, "model")
    ],
    status: "Active"
  },
  {
    id: "tmpl-relay",
    name: "Relay Template",
    nounId: "noun-relay",
    attributes: [
      attr("relayType", "Relay Type", true, undefined, "Dropdown", 1, ["CONTROL", "PROTECTION", "TIMER", "AUXILIARY"], "primary"),
      attr("coilVoltage", "Coil / Aux Voltage", true, "V", "Number", 2, undefined, "primary"),
      attr("contactConfig", "Contact Configuration", false, undefined, "Text", 3, undefined, "secondary", "e.g. 2NO+2NC"),
      attr("mounting", "Mounting", false, undefined, "Dropdown", 4, ["DIN RAIL", "PANEL", "PLUG-IN"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 5, undefined, "manufacturer"),
      attr("model", "Model Number", false, undefined, "Text", 6, undefined, "model")
    ],
    status: "Active"
  },
  {
    id: "tmpl-pushbutton",
    name: "Push Button Template",
    nounId: "noun-pushbutton",
    attributes: [
      attr("buttonType", "Button Type", true, undefined, "Dropdown", 1, ["PUSH", "EMERGENCY STOP", "SELECTOR", "ILLUMINATED"], "primary"),
      attr("color", "Colour", true, undefined, "Dropdown", 2, ["GREEN", "RED", "YELLOW", "BLUE", "BLACK", "WHITE"], "primary"),
      attr("contactConfig", "Contact Configuration", false, undefined, "Text", 3, undefined, "secondary", "e.g. 1NO+1NC"),
      attr("diameter", "Mounting Diameter", false, "MM", "Number", 4, undefined, undefined, "e.g. 22"),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 5, undefined, "manufacturer")
    ],
    status: "Active"
  },
  {
    id: "tmpl-cablegland",
    name: "Cable Gland Template",
    nounId: "noun-cablegland",
    attributes: [
      attr("glandType", "Gland Type", true, undefined, "Dropdown", 1, ["SINGLE COMPRESSION", "DOUBLE COMPRESSION", "FLAMEPROOF"], "primary"),
      attr("size", "Size", true, undefined, "Text", 2, undefined, "primary", "e.g. 20MM / M25"),
      attr("material", "Material", false, undefined, "Dropdown", 3, ["BRASS", "SS", "NYLON"], "secondary"),
      attr("cableRange", "Cable Range", false, "MM", "Text", 4),
      attr("thread", "Thread", false, undefined, "Text", 5),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer")
    ],
    status: "Active"
  },
  {
    id: "tmpl-drive",
    name: "Variable Speed Drive Template",
    nounId: "noun-drive",
    attributes: [
      attr("driveType", "Drive Type", true, undefined, "Dropdown", 1, ["AC VFD", "DC DRIVE", "SERVO", "SOFT STARTER"], undefined, "AC/DC modifier gives the family; this captures the exact drive type"),
      attr("powerRating", "Power Rating", true, "KW", "Number", 2, undefined, "primary"),
      attr("voltage", "Voltage", true, "V", "Number", 3, undefined, "secondary"),
      attr("current", "Rated Current", false, "A", "Number", 4),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 5, undefined, "manufacturer"),
      attr("model", "Model Number", false, undefined, "Text", 6, undefined, "model"),
      attr("partNumber", "Part Number", false, undefined, "Text", 7, undefined, "partNumber")
    ],
    status: "Active"
  },

  // ---- Instrumentation ----
  {
    id: "tmpl-thermocouple",
    name: "Thermocouple Template",
    nounId: "noun-thermocouple",
    attributes: [
      attr("tcType", "Thermocouple Type", true, undefined, "Dropdown", 1, ["K", "J", "R", "S", "T", "B", "N"], undefined, "Modifier already states the type; captured here for records"),
      attr("sheathDiameter", "Sheath Diameter", true, "MM", "Number", 2, undefined, "primary"),
      attr("length", "Insertion Length", true, "MM", "Number", 3, undefined, "secondary"),
      attr("connection", "Connection", false, undefined, "Dropdown", 4, ["HEAD", "CABLE", "PLUG"]),
      attr("calibration", "Calibration / Tolerance", false, undefined, "Text", 5),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer")
    ],
    status: "Active"
  },
  {
    id: "tmpl-gauge",
    name: "Gauge Template",
    nounId: "noun-gauge",
    attributes: [
      attr("gaugeType", "Gauge Type", true, undefined, "Dropdown", 1, ["PRESSURE", "TEMPERATURE", "DIFFERENTIAL", "VACUUM"], "primary"),
      attr("dialSize", "Dial Size", true, "MM", "Number", 2, undefined, "primary"),
      attr("range", "Range", true, undefined, "Text", 3, undefined, "secondary", "e.g. 0-10 BAR"),
      attr("connection", "Connection", false, undefined, "Dropdown", 4, ["BOTTOM", "BACK"]),
      attr("accuracy", "Accuracy", false, undefined, "Text", 5),
      attr("material", "Case Material", false, undefined, "Dropdown", 6, ["SS", "MS"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 7, undefined, "manufacturer")
    ],
    status: "Active"
  },

  // ---- Hydraulics / Pneumatics ----
  {
    id: "tmpl-solenoidvalve",
    name: "Solenoid Valve Template",
    nounId: "noun-solenoidvalve",
    attributes: [
      attr("ports", "Ports", true, undefined, "Dropdown", 1, ["2 WAY", "3 WAY", "5 WAY"], "primary"),
      attr("size", "Size", true, undefined, "Text", 2, undefined, "primary", "e.g. 1/4 IN / 15MM"),
      attr("coilVoltage", "Coil Voltage", true, "V", "Number", 3, undefined, "secondary"),
      attr("pressureRange", "Pressure Range", false, "BAR", "Text", 4),
      attr("action", "Action", false, undefined, "Dropdown", 5, ["DIRECT ACTING", "PILOT OPERATED"]),
      attr("material", "Body Material", false, undefined, "Dropdown", 6, ["BRASS", "SS", "ALUMINIUM"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 7, undefined, "manufacturer")
    ],
    status: "Active"
  },

  // ---- Consumables: Welding & Abrasives ----
  {
    id: "tmpl-weldingwire",
    name: "Welding Consumable Template",
    nounId: "noun-weldingwire",
    attributes: [
      attr("process", "Process", true, undefined, "Dropdown", 1, ["MIG", "TIG", "FLUX CORED", "SUBMERGED ARC"], "primary"),
      attr("awsClass", "AWS / IS Class", true, undefined, "Text", 2, undefined, "primary", "e.g. ER70S-6"),
      attr("diameter", "Diameter", true, "MM", "Number", 3, undefined, "secondary"),
      attr("spoolWeight", "Spool / Pack Weight", false, "KG", "Number", 4),
      attr("material", "Material", false, undefined, "Dropdown", 5, ["MILD STEEL", "STAINLESS STEEL", "ALUMINIUM", "HARDFACING"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer")
    ],
    status: "Active"
  },
  {
    id: "tmpl-grindingwheel",
    name: "Grinding Wheel Template",
    nounId: "noun-grindingwheel",
    attributes: [
      attr("wheelType", "Wheel Type", true, undefined, "Dropdown", 1, ["DEPRESSED CENTRE", "CUT OFF", "FLAP", "STRAIGHT"], "primary"),
      attr("diameter", "Diameter", true, "MM", "Number", 2, undefined, "primary"),
      attr("thickness", "Thickness", true, "MM", "Number", 3, undefined, "secondary"),
      attr("bore", "Bore", false, "MM", "Number", 4),
      attr("grit", "Grit / Grade", false, undefined, "Text", 5),
      attr("maxRpm", "Max RPM", false, "RPM", "Number", 6),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 7, undefined, "manufacturer")
    ],
    status: "Active"
  },

  // ---- Safety / PPE ----
  {
    id: "tmpl-helmet",
    name: "Safety Helmet Template",
    nounId: "noun-helmet",
    attributes: [
      attr("shellMaterial", "Shell Material", true, undefined, "Dropdown", 1, ["HDPE", "ABS", "FIBERGLASS"], "primary"),
      attr("ventilation", "Ventilation", true, undefined, "Dropdown", 2, ["VENTILATED", "NON VENTILATED"], "primary"),
      attr("color", "Colour", false, undefined, "Dropdown", 3, ["WHITE", "YELLOW", "BLUE", "RED", "GREEN"], "secondary"),
      attr("harness", "Harness", false, undefined, "Dropdown", 4, ["RATCHET", "PIN LOCK"]),
      attr("standard", "Standard", false, undefined, "Text", 5, undefined, undefined, "e.g. IS 2925"),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer")
    ],
    status: "Active"
  },
  {
    id: "tmpl-glove",
    name: "Safety Glove Template",
    nounId: "noun-glove",
    attributes: [
      attr("gloveMaterial", "Material", true, undefined, "Dropdown", 1, ["LEATHER", "HEAT RESISTANT", "COTTON", "NITRILE", "KEVLAR"], "primary"),
      attr("size", "Size", true, undefined, "Dropdown", 2, ["S", "M", "L", "XL"], "primary"),
      attr("length", "Length", false, "MM", "Number", 3, undefined, "secondary"),
      attr("application", "Application", false, undefined, "Text", 4, undefined, undefined, "e.g. FURNACE HANDLING"),
      attr("standard", "Standard", false, undefined, "Text", 5),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer")
    ],
    status: "Active"
  },

  // ===========================================================================
  // ELECTRICAL — comprehensive coverage: switchgear & panels, earthing &
  // lightning protection, power backup & conversion, rotating machines &
  // accessories, lighting, and cable accessories.
  // ===========================================================================

  // ---- Switchgear & Panels ----
  {
    id: "tmpl-switchgear",
    name: "Switchgear Template",
    nounId: "noun-switchgear",
    attributes: [
      attr("voltageClass", "Voltage Class", true, undefined, "Dropdown", 1, ["LT", "HT"], undefined, "Modifier already states LT/HT; captured here for filtering"),
      attr("ratedVoltage", "Rated Voltage", true, "KV", "Number", 2, undefined, "primary"),
      attr("ratedCurrent", "Rated Current", true, "A", "Number", 3, undefined, "primary"),
      attr("breakingCapacity", "Short Circuit Breaking Capacity", false, "KA", "Number", 4, undefined, "secondary"),
      attr("busbarConfig", "Busbar Configuration", false, undefined, "Dropdown", 5, ["SINGLE BUS", "DOUBLE BUS", "RING MAIN"]),
      attr("ipRating", "IP / Protection", false, undefined, "Text", 6),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 7, undefined, "manufacturer"),
      attr("model", "Model Number", false, undefined, "Text", 8, undefined, "model")
    ],
    status: "Active"
  },
  {
    id: "tmpl-panel",
    name: "Electrical Panel Template",
    nounId: "noun-panel",
    attributes: [
      attr("panelType", "Panel Type", true, undefined, "Dropdown", 1, ["MCC", "PCC", "PDB", "LDB", "CONTROL", "PLC"], undefined, "Modifier already states the panel type; captured here for filtering"),
      attr("ratedVoltage", "Rated Voltage", true, "V", "Number", 2, undefined, "primary"),
      attr("ratedCurrent", "Rated Current", true, "A", "Number", 3, undefined, "primary"),
      attr("numberOfFeeders", "Number of Feeders", false, undefined, "Number", 4, undefined, "secondary"),
      attr("mounting", "Mounting", false, undefined, "Dropdown", 5, ["FLOOR", "WALL", "FREE STANDING"]),
      attr("ipRating", "IP / Protection", false, undefined, "Text", 6),
      attr("drawingNumber", "Drawing / GA Number", false, undefined, "Text", 7),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 8, undefined, "manufacturer")
    ],
    status: "Active"
  },
  {
    id: "tmpl-busduct",
    name: "Bus Duct Template",
    nounId: "noun-busduct",
    attributes: [
      attr("conductorMaterial", "Conductor Material", true, undefined, "Dropdown", 1, ["COPPER", "ALUMINIUM"], undefined, "Modifier already states conductor material"),
      attr("ratedCurrent", "Rated Current", true, "A", "Number", 2, undefined, "primary"),
      attr("ratedVoltage", "Rated Voltage", true, "V", "Number", 3, undefined, "primary"),
      attr("length", "Length", false, "M", "Number", 4, undefined, "secondary"),
      attr("enclosureType", "Enclosure Type", false, undefined, "Dropdown", 5, ["INDOOR", "OUTDOOR"]),
      attr("ipRating", "IP / Protection", false, undefined, "Text", 6),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 7, undefined, "manufacturer")
    ],
    status: "Active"
  },
  {
    id: "tmpl-isolator",
    name: "Isolator Template",
    nounId: "noun-isolator",
    attributes: [
      attr("isolatorType", "Isolator Type", true, undefined, "Dropdown", 1, ["LOAD BREAK", "DISCONNECT", "ROTARY"], undefined, "Modifier already states isolator type"),
      attr("ratedCurrent", "Rated Current", true, "A", "Number", 2, undefined, "primary"),
      attr("ratedVoltage", "Rated Voltage", true, "V", "Number", 3, undefined, "primary"),
      attr("poles", "Poles", false, undefined, "Dropdown", 4, ["1P", "2P", "3P", "4P"], "secondary"),
      attr("mounting", "Mounting", false, undefined, "Dropdown", 5, ["PANEL", "DIN RAIL", "DOOR INTERLOCKED"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer"),
      attr("partNumber", "Part Number", false, undefined, "Text", 7, undefined, "partNumber")
    ],
    status: "Active"
  },
  {
    id: "tmpl-capacitorbank",
    name: "Capacitor Bank Template",
    nounId: "noun-capacitorbank",
    attributes: [
      attr("bankType", "Bank Type", true, undefined, "Dropdown", 1, ["FIXED", "AUTOMATIC"], undefined, "Modifier already states bank type"),
      attr("ratedKvar", "Rated Reactive Power", true, "KVAR", "Number", 2, undefined, "primary"),
      attr("ratedVoltage", "Rated Voltage", true, "V", "Number", 3, undefined, "primary"),
      attr("numberOfSteps", "Number of Steps", false, undefined, "Number", 4, undefined, "secondary"),
      attr("connection", "Connection", false, undefined, "Dropdown", 5, ["STAR", "DELTA"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer")
    ],
    status: "Active"
  },
  {
    id: "tmpl-reactor",
    name: "Reactor Template",
    nounId: "noun-reactor",
    attributes: [
      attr("reactorType", "Reactor Type", true, undefined, "Dropdown", 1, ["SHUNT", "SERIES", "CURRENT LIMITING"], undefined, "Modifier already states reactor type"),
      attr("ratedCurrent", "Rated Current", true, "A", "Number", 2, undefined, "primary"),
      attr("ratedVoltage", "Rated Voltage", true, "V", "Number", 3, undefined, "primary"),
      attr("impedance", "Impedance", false, "%", "Number", 4, undefined, "secondary"),
      attr("cooling", "Cooling", false, undefined, "Dropdown", 5, ["AIR CORE", "OIL IMMERSED", "DRY TYPE"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer")
    ],
    status: "Active"
  },

  // ---- Earthing & Lightning Protection ----
  {
    id: "tmpl-earthingelectrode",
    name: "Earthing Electrode Template",
    nounId: "noun-earthingelectrode",
    attributes: [
      attr("electrodeType", "Electrode Type", true, undefined, "Dropdown", 1, ["GI", "COPPER", "CHEMICAL"], undefined, "Modifier already states electrode type"),
      attr("diameter", "Diameter", true, "MM", "Number", 2, undefined, "primary"),
      attr("length", "Length", true, "M", "Number", 3, undefined, "primary"),
      attr("resistance", "Earth Resistance", false, "OHM", "Number", 4, undefined, "secondary"),
      attr("standard", "Standard", false, undefined, "Text", 5),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer")
    ],
    status: "Active"
  },
  {
    id: "tmpl-surgearrester",
    name: "Surge Arrester Template",
    nounId: "noun-surgearrester",
    attributes: [
      attr("arresterType", "Arrester Type", true, undefined, "Dropdown", 1, ["GAPLESS", "ROD"], undefined, "Modifier already states arrester type"),
      attr("ratedVoltage", "Rated Voltage", true, "KV", "Number", 2, undefined, "primary"),
      attr("dischargeCurrent", "Nominal Discharge Current", true, "KA", "Number", 3, undefined, "primary"),
      attr("class", "Protection Class", false, undefined, "Text", 4, undefined, "secondary"),
      attr("mounting", "Mounting", false, undefined, "Dropdown", 5, ["POLE", "PANEL", "STATION"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer")
    ],
    status: "Active"
  },

  // ---- Power Backup & Conversion ----
  {
    id: "tmpl-ups",
    name: "UPS Template",
    nounId: "noun-ups",
    attributes: [
      attr("topology", "Topology", true, undefined, "Dropdown", 1, ["ONLINE", "OFFLINE", "LINE INTERACTIVE"], undefined, "Modifier already states the topology"),
      attr("capacity", "Capacity", true, "KVA", "Number", 2, undefined, "primary"),
      attr("backupTime", "Backup Time", false, "MIN", "Number", 3, undefined, "primary"),
      attr("inputVoltage", "Input Voltage", false, "V", "Number", 4, undefined, "secondary"),
      attr("outputVoltage", "Output Voltage", false, "V", "Number", 5),
      attr("batteryType", "Battery Type", false, undefined, "Dropdown", 6, ["VRLA", "LI-ION", "LEAD ACID"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 7, undefined, "manufacturer"),
      attr("model", "Model Number", false, undefined, "Text", 8, undefined, "model")
    ],
    status: "Active"
  },
  {
    id: "tmpl-batterycharger",
    name: "Battery Charger Template",
    nounId: "noun-batterycharger",
    attributes: [
      attr("chargerType", "Charger Type", true, undefined, "Dropdown", 1, ["FLOAT CUM BOOST", "SMPS BASED"], undefined, "Modifier already states charger type"),
      attr("outputVoltage", "Output Voltage", true, "V", "Number", 2, undefined, "primary"),
      attr("outputCurrent", "Output Current", true, "A", "Number", 3, undefined, "primary"),
      attr("inputSupply", "Input Supply", false, undefined, "Text", 4, undefined, "secondary", "e.g. 415V 3PH AC"),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 5, undefined, "manufacturer"),
      attr("model", "Model Number", false, undefined, "Text", 6, undefined, "model")
    ],
    status: "Active"
  },
  {
    id: "tmpl-rectifier",
    name: "Rectifier Template",
    nounId: "noun-rectifier",
    attributes: [
      attr("rectifierType", "Rectifier Type", true, undefined, "Dropdown", 1, ["SILICON", "THYRISTOR"], undefined, "Modifier already states rectifier type"),
      attr("outputVoltage", "Output Voltage", true, "V", "Number", 2, undefined, "primary"),
      attr("outputCurrent", "Output Current", true, "A", "Number", 3, undefined, "primary"),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 4, undefined, "manufacturer"),
      attr("model", "Model Number", false, undefined, "Text", 5, undefined, "model")
    ],
    status: "Active"
  },
  {
    id: "tmpl-inverter",
    name: "Inverter Template",
    nounId: "noun-inverter",
    attributes: [
      attr("inverterType", "Inverter Type", true, undefined, "Dropdown", 1, ["SOLAR", "STANDALONE"], undefined, "Modifier already states inverter type"),
      attr("capacity", "Capacity", true, "KW", "Number", 2, undefined, "primary"),
      attr("inputVoltage", "Input DC Voltage", false, "V", "Number", 3, undefined, "primary"),
      attr("outputVoltage", "Output AC Voltage", false, "V", "Number", 4, undefined, "secondary"),
      attr("efficiency", "Efficiency", false, "%", "Number", 5),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer"),
      attr("model", "Model Number", false, undefined, "Text", 7, undefined, "model")
    ],
    status: "Active"
  },

  // ---- Rotating Machines & Accessories ----
  {
    id: "tmpl-generator",
    name: "Generator Template",
    nounId: "noun-generator",
    attributes: [
      attr("driveType", "Drive Type", true, undefined, "Dropdown", 1, ["DIESEL", "AC", "DC"], undefined, "Modifier already states the drive type"),
      attr("powerRating", "Power Rating", true, "KVA", "Number", 2, undefined, "primary"),
      attr("ratedVoltage", "Rated Voltage", true, "V", "Number", 3, undefined, "primary"),
      attr("speed", "Speed", false, "RPM", "Number", 4, undefined, "secondary"),
      attr("frequency", "Frequency", false, "HZ", "Number", 5),
      attr("phase", "Phase", false, undefined, "Dropdown", 6, ["SINGLE", "THREE"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 7, undefined, "manufacturer"),
      attr("model", "Model Number", false, undefined, "Text", 8, undefined, "model")
    ],
    status: "Active"
  },
  {
    id: "tmpl-carbonbrush",
    name: "Carbon Brush Template",
    nounId: "noun-carbonbrush",
    attributes: [
      attr("grade", "Grade", true, undefined, "Dropdown", 1, ["ELECTROGRAPHITE", "RESIN BONDED", "METAL GRAPHITE"], undefined, "Modifier already states the grade"),
      attr("width", "Width", true, "MM", "Number", 2, undefined, "primary"),
      attr("thickness", "Thickness", true, "MM", "Number", 3, undefined, "primary"),
      attr("length", "Length", false, "MM", "Number", 4, undefined, "secondary"),
      attr("pigtailType", "Pigtail / Terminal", false, undefined, "Text", 5),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer"),
      attr("partNumber", "Part Number", false, undefined, "Text", 7, undefined, "partNumber")
    ],
    status: "Active"
  },
  {
    id: "tmpl-slipring",
    name: "Slip Ring Template",
    nounId: "noun-slipring",
    attributes: [
      attr("construction", "Construction", true, undefined, "Dropdown", 1, ["STANDARD", "INSULATED"], undefined, "Modifier already states construction"),
      attr("boreDiameter", "Bore Diameter", true, "MM", "Number", 2, undefined, "primary"),
      attr("outsideDiameter", "Outside Diameter", true, "MM", "Number", 3, undefined, "primary"),
      attr("numberOfRings", "Number of Rings", false, undefined, "Number", 4, undefined, "secondary"),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 5, undefined, "manufacturer"),
      attr("partNumber", "Part Number", false, undefined, "Text", 6, undefined, "partNumber")
    ],
    status: "Active"
  },

  // ---- Lighting ----
  {
    id: "tmpl-luminaire",
    name: "Luminaire Template",
    nounId: "noun-luminaire",
    attributes: [
      attr("luminaireType", "Luminaire Type", true, undefined, "Dropdown", 1, ["FLOOD LIGHT", "STREET LIGHT", "WELL GLASS", "BULKHEAD", "EMERGENCY"], undefined, "Modifier already states the luminaire type"),
      attr("wattage", "Wattage", true, "W", "Number", 2, undefined, "primary"),
      attr("voltage", "Voltage", false, "V", "Number", 3, undefined, "primary"),
      attr("lampType", "Lamp Type", false, undefined, "Dropdown", 4, ["LED", "CFL", "SODIUM", "METAL HALIDE", "HALOGEN"], "secondary"),
      attr("protection", "Protection", false, undefined, "Dropdown", 5, ["IP54", "IP65", "IP66", "FLAMEPROOF"]),
      attr("bodyMaterial", "Body Material", false, undefined, "Dropdown", 6, ["ALUMINIUM", "GI", "PC", "SS"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 7, undefined, "manufacturer"),
      attr("model", "Model Number", false, undefined, "Text", 8, undefined, "model")
    ],
    status: "Active"
  },

  // ---- Cable Accessories ----
  {
    id: "tmpl-cabletray",
    name: "Cable Tray Template",
    nounId: "noun-cabletray",
    attributes: [
      attr("trayType", "Tray Type", true, undefined, "Dropdown", 1, ["PERFORATED", "LADDER", "TRUNKING"], undefined, "Modifier already states the tray type"),
      attr("width", "Width", true, "MM", "Number", 2, undefined, "primary"),
      attr("height", "Height", false, "MM", "Number", 3, undefined, "primary"),
      attr("length", "Length", false, "M", "Number", 4, undefined, "secondary"),
      attr("material", "Material", false, undefined, "Dropdown", 5, ["GI", "SS304", "SS316", "ALUMINIUM", "FRP"]),
      attr("thickness", "Sheet Thickness", false, "MM", "Number", 6),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 7, undefined, "manufacturer")
    ],
    status: "Active"
  },
  {
    id: "tmpl-cablelug",
    name: "Cable Lug Template",
    nounId: "noun-cablelug",
    attributes: [
      attr("material", "Material", true, undefined, "Dropdown", 1, ["COPPER", "ALUMINIUM", "BIMETALLIC"], undefined, "Modifier already states the material"),
      attr("cableSize", "Cable Size", true, "SQMM", "Number", 2, undefined, "primary"),
      attr("holeSize", "Stud / Hole Size", false, "MM", "Number", 3, undefined, "secondary"),
      attr("lugType", "Lug Type", false, undefined, "Dropdown", 4, ["RING", "PIN", "FORK"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 5, undefined, "manufacturer")
    ],
    status: "Active"
  },
  {
    id: "tmpl-terminalblock",
    name: "Terminal Block Template",
    nounId: "noun-terminalblock",
    attributes: [
      attr("blockType", "Block Type", true, undefined, "Dropdown", 1, ["FEED THROUGH", "EARTH", "FUSED", "DISCONNECT"], undefined, "Modifier already states the block type"),
      attr("ratedCurrent", "Rated Current", true, "A", "Number", 2, undefined, "primary"),
      attr("ratedVoltage", "Rated Voltage", true, "V", "Number", 3, undefined, "primary"),
      attr("conductorSize", "Conductor Size", false, "SQMM", "Text", 4, undefined, "secondary"),
      attr("mounting", "Mounting", false, undefined, "Dropdown", 5, ["DIN RAIL", "PANEL"]),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer")
    ],
    status: "Active"
  },
  {
    id: "tmpl-junctionbox",
    name: "Junction Box Template",
    nounId: "noun-junctionbox",
    attributes: [
      attr("boxType", "Box Type", true, undefined, "Dropdown", 1, ["FLAMEPROOF", "WEATHERPROOF", "GI"], undefined, "Modifier already states the box type"),
      attr("dimensions", "Dimensions", true, "MM", "Text", 2, undefined, "primary", "e.g. 300 X 300 X 150"),
      attr("numberOfTerminals", "Number of Terminals", false, undefined, "Number", 3, undefined, "secondary"),
      attr("material", "Material", false, undefined, "Dropdown", 4, ["MS", "SS304", "GI", "PC"]),
      attr("protection", "Protection", false, undefined, "Text", 5, undefined, undefined, "e.g. IP65, Ex d IIB T4"),
      attr("manufacturer", "Manufacturer", false, undefined, "Text", 6, undefined, "manufacturer")
    ],
    status: "Active"
  }
];

export const templateById = (id: string, templates = attributeTemplates) =>
  templates.find((template) => template.id === id);
