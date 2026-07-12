import type { Modifier, Noun } from "../types";

export const modifiers: Modifier[] = [
  { id: "mod-ball", name: "BALL", definition: "Rolling element with ball contact geometry.", status: "Active" },
  { id: "mod-roller", name: "ROLLER", definition: "Rolling element with cylindrical roller geometry.", status: "Active" },
  { id: "mod-spherical", name: "SPHERICAL", definition: "Self-aligning spherical rolling profile.", status: "Active" },
  { id: "mod-cylindrical", name: "CYLINDRICAL", definition: "Cylindrical profile for radial loads.", status: "Active" },
  { id: "mod-tapered", name: "TAPERED", definition: "Tapered geometry for combined loads.", status: "Active" },
  { id: "mod-thrust", name: "THRUST", definition: "Axial load application.", status: "Active" },
  { id: "mod-needle", name: "NEEDLE", definition: "Needle roller form factor.", status: "Active" },
  { id: "mod-ac", name: "AC", definition: "Alternating current driven.", status: "Active" },
  { id: "mod-dc", name: "DC", definition: "Direct current driven.", status: "Active" },
  { id: "mod-induction", name: "INDUCTION", definition: "Induction motor design.", status: "Active" },
  { id: "mod-centrifugal", name: "CENTRIFUGAL", definition: "Centrifugal fluid movement.", status: "Active" },
  { id: "mod-gear", name: "GEAR", definition: "Positive displacement gear design.", status: "Active" },
  { id: "mod-helical", name: "HELICAL", definition: "Helical gear tooth profile.", status: "Active" },
  { id: "mod-screw", name: "SCREW", definition: "Screw driven displacement.", status: "Active" },
  { id: "mod-diaphragm", name: "DIAPHRAGM", definition: "Diaphragm actuation.", status: "Active" },
  { id: "mod-submersible", name: "SUBMERSIBLE", definition: "Designed for submerged service.", status: "Active" },
  { id: "mod-reciprocating", name: "RECIPROCATING", definition: "Reciprocating action design.", status: "Active" },
  { id: "mod-gate", name: "GATE", definition: "Linear gate closure.", status: "Active" },
  { id: "mod-globe", name: "GLOBE", definition: "Globe valve body and trim.", status: "Active" },
  { id: "mod-ball-valve", name: "BALL", definition: "Quarter-turn ball closure.", status: "Active" },
  { id: "mod-butterfly", name: "BUTTERFLY", definition: "Quarter-turn disc closure.", status: "Active" },
  { id: "mod-check", name: "CHECK", definition: "Non-return flow service.", status: "Active" },
  { id: "mod-hex", name: "HEX", definition: "Hexagonal head or profile.", status: "Active" },
  { id: "mod-ht", name: "HT", definition: "High tensile grade.", status: "Active" },
  { id: "mod-ss", name: "SS", definition: "Stainless steel construction.", status: "Active" },
  { id: "mod-flexible", name: "FLEXIBLE", definition: "Flexible construction.", status: "Active" },
  { id: "mod-armoured", name: "ARMOURED", definition: "Armoured cable protection.", status: "Active" },
  { id: "mod-temp", name: "TEMPERATURE", definition: "Temperature measurement.", status: "Active" },
  { id: "mod-pressure", name: "PRESSURE", definition: "Pressure measurement.", status: "Active" },
  { id: "mod-level", name: "LEVEL", definition: "Level measurement.", status: "Active" },
  { id: "mod-flow", name: "FLOW", definition: "Flow measurement.", status: "Active" },
  { id: "mod-hydraulic", name: "HYDRAULIC", definition: "Hydraulic service.", status: "Active" },
  { id: "mod-pneumatic", name: "PNEUMATIC", definition: "Pneumatic service.", status: "Active" },
  { id: "mod-mechanical", name: "MECHANICAL", definition: "Mechanical service.", status: "Active" },
  { id: "mod-rubber", name: "RUBBER", definition: "Rubber elastomer construction.", status: "Active" },
  { id: "mod-ptfe", name: "PTFE", definition: "PTFE construction.", status: "Active" },
  { id: "mod-worm", name: "WORM", definition: "Worm gear reduction geometry.", status: "Active" },
  { id: "mod-planetary", name: "PLANETARY", definition: "Planetary / epicyclic gear arrangement.", status: "Active" },
  { id: "mod-spiral", name: "SPIRAL", definition: "Spiral bevel geometry.", status: "Active" }
];

export const nouns: Noun[] = [
  {
    id: "noun-bearing",
    name: "BEARING",
    definition: "Machine element that supports rotating shafts and reduces friction.",
    categoryId: "cat-bearing",
    modifierIds: ["mod-ball", "mod-roller", "mod-spherical", "mod-cylindrical", "mod-tapered", "mod-thrust", "mod-needle"],
    attributeTemplateId: "tmpl-bearing",
    status: "Active"
  },
  {
    id: "noun-motor",
    name: "MOTOR",
    definition: "Electrical prime mover that converts electrical energy into rotary motion.",
    categoryId: "cat-motors",
    modifierIds: ["mod-ac", "mod-dc", "mod-induction"],
    attributeTemplateId: "tmpl-motor",
    status: "Active"
  },
  {
    id: "noun-pump",
    name: "PUMP",
    definition: "Equipment used to move fluids through mechanical action.",
    categoryId: "cat-pumps",
    modifierIds: ["mod-centrifugal", "mod-gear", "mod-screw", "mod-diaphragm", "mod-submersible", "mod-reciprocating"],
    attributeTemplateId: "tmpl-pump",
    status: "Active"
  },
  {
    id: "noun-valve",
    name: "VALVE",
    definition: "Flow control item that starts, stops, regulates, or prevents reverse flow.",
    categoryId: "cat-valves",
    modifierIds: ["mod-gate", "mod-globe", "mod-ball-valve", "mod-butterfly", "mod-check"],
    attributeTemplateId: "tmpl-valve",
    status: "Active"
  },
  {
    id: "noun-bolt",
    name: "BOLT",
    definition: "Externally threaded fastener used with a nut or threaded hole.",
    categoryId: "cat-fasteners",
    modifierIds: ["mod-hex", "mod-ht", "mod-ss"],
    attributeTemplateId: "tmpl-bolt",
    status: "Active"
  },
  {
    id: "noun-nut",
    name: "NUT",
    definition: "Internally threaded fastener used with a mating bolt or stud.",
    categoryId: "cat-fasteners",
    modifierIds: ["mod-hex", "mod-ht", "mod-ss"],
    attributeTemplateId: "tmpl-nut",
    status: "Active"
  },
  {
    id: "noun-gearbox",
    name: "GEARBOX",
    definition: "Mechanical power transmission assembly for speed and torque conversion.",
    categoryId: "cat-power",
    modifierIds: ["mod-gear", "mod-helical"],
    attributeTemplateId: "tmpl-gearbox",
    status: "Active"
  },
  {
    id: "noun-sensor",
    name: "SENSOR",
    definition: "Device that detects a physical parameter and provides a signal.",
    categoryId: "cat-sensors",
    modifierIds: ["mod-temp", "mod-pressure", "mod-level", "mod-flow"],
    attributeTemplateId: "tmpl-sensor",
    status: "Active"
  },
  {
    id: "noun-transmitter",
    name: "TRANSMITTER",
    definition: "Instrument that transmits measured process values to control systems.",
    categoryId: "cat-transmitters",
    modifierIds: ["mod-temp", "mod-pressure", "mod-level", "mod-flow"],
    attributeTemplateId: "tmpl-transmitter",
    status: "Active"
  },
  {
    id: "noun-switch",
    name: "SWITCH",
    definition: "Electrical or instrument switching device.",
    categoryId: "cat-elect",
    modifierIds: ["mod-pressure", "mod-level", "mod-flow"],
    attributeTemplateId: "tmpl-switch",
    status: "Active"
  },
  {
    id: "noun-cable",
    name: "CABLE",
    definition: "Electrical conductor assembly with insulation and sheathing.",
    categoryId: "cat-cables",
    modifierIds: ["mod-flexible", "mod-armoured"],
    attributeTemplateId: "tmpl-cable",
    status: "Active"
  },
  {
    id: "noun-pipe",
    name: "PIPE",
    definition: "Tubular item for carrying fluids or gases.",
    categoryId: "cat-pipes",
    modifierIds: ["mod-ss", "mod-ptfe"],
    attributeTemplateId: "tmpl-pipe",
    status: "Active"
  },
  {
    id: "noun-hose",
    name: "HOSE",
    definition: "Flexible tube assembly for fluid or pneumatic conveyance.",
    categoryId: "cat-hoses",
    modifierIds: ["mod-hydraulic", "mod-pneumatic", "mod-rubber"],
    attributeTemplateId: "tmpl-hose",
    status: "Active"
  },
  {
    id: "noun-filter",
    name: "FILTER",
    definition: "Device or element used to remove contaminants from process media.",
    categoryId: "cat-filtration",
    modifierIds: ["mod-hydraulic", "mod-pneumatic"],
    attributeTemplateId: "tmpl-filter",
    status: "Active"
  },
  {
    id: "noun-seal",
    name: "SEAL",
    definition: "Component used to prevent leakage at rotating or static interfaces.",
    categoryId: "cat-sealing",
    modifierIds: ["mod-mechanical", "mod-rubber", "mod-ptfe"],
    attributeTemplateId: "tmpl-seal",
    status: "Active"
  },
  {
    id: "noun-gasket",
    name: "GASKET",
    definition: "Static sealing component placed between mating surfaces.",
    categoryId: "cat-sealing",
    modifierIds: ["mod-rubber", "mod-ptfe", "mod-ss"],
    attributeTemplateId: "tmpl-gasket",
    status: "Active"
  },
  {
    id: "noun-roller",
    name: "ROLLER",
    definition: "Cylindrical conveyor or machine support component.",
    categoryId: "cat-heavy",
    modifierIds: ["mod-mechanical", "mod-rubber"],
    attributeTemplateId: "tmpl-roller",
    status: "Active"
  },
  {
    id: "noun-shaft",
    name: "SHAFT",
    definition: "Rotating machine element transmitting torque or motion.",
    categoryId: "cat-power",
    modifierIds: ["mod-ss", "mod-mechanical"],
    attributeTemplateId: "tmpl-shaft",
    status: "Active"
  },
  {
    id: "noun-coupling",
    name: "COUPLING",
    definition: "Mechanical connector joining two shafts for power transmission.",
    categoryId: "cat-power",
    modifierIds: ["mod-flexible", "mod-gear", "mod-mechanical"],
    attributeTemplateId: "tmpl-coupling",
    status: "Active"
  }
];

export const modifierById = (id: string) => modifiers.find((modifier) => modifier.id === id);
export const nounById = (id: string) => nouns.find((noun) => noun.id === id);
