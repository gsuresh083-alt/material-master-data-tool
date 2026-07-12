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
  { id: "mod-spiral", name: "SPIRAL", definition: "Spiral bevel geometry.", status: "Active" },
  // --- Modifiers for the UNSPSC draft template families ---
  { id: "mod-plain", name: "PLAIN", definition: "Plain / flat form without spring action.", status: "Active" },
  { id: "mod-spring", name: "SPRING", definition: "Spring-action locking form.", status: "Active" },
  { id: "mod-v", name: "V", definition: "V-section power transmission profile.", status: "Active" },
  { id: "mod-timing", name: "TIMING", definition: "Toothed synchronous drive profile.", status: "Active" },
  { id: "mod-conveyor", name: "CONVEYOR", definition: "Bulk material conveying service.", status: "Active" },
  { id: "mod-leaf", name: "LEAF", definition: "Leaf chain construction for lifting.", status: "Active" },
  { id: "mod-simplex", name: "SIMPLEX", definition: "Single strand construction.", status: "Active" },
  { id: "mod-duplex", name: "DUPLEX", definition: "Double strand construction.", status: "Active" },
  { id: "mod-triplex", name: "TRIPLEX", definition: "Triple strand construction.", status: "Active" },
  { id: "mod-mcb", name: "MCB", definition: "Miniature circuit breaker.", status: "Active" },
  { id: "mod-mccb", name: "MCCB", definition: "Moulded case circuit breaker.", status: "Active" },
  { id: "mod-acb", name: "ACB", definition: "Air circuit breaker.", status: "Active" },
  { id: "mod-vcb", name: "VCB", definition: "Vacuum circuit breaker.", status: "Active" },
  { id: "mod-hrc", name: "HRC", definition: "High rupturing capacity fuse link.", status: "Active" },
  { id: "mod-cartridge", name: "CARTRIDGE", definition: "Cartridge form factor.", status: "Active" },
  { id: "mod-led", name: "LED", definition: "Light emitting diode source.", status: "Active" },
  { id: "mod-flameproof", name: "FLAMEPROOF", definition: "Flameproof / explosion-protected enclosure.", status: "Active" },
  { id: "mod-lithium", name: "LITHIUM", definition: "Lithium soap thickened.", status: "Active" },
  { id: "mod-calcium", name: "CALCIUM", definition: "Calcium soap thickened.", status: "Active" },
  { id: "mod-ep", name: "EP", definition: "Extreme pressure additive package.", status: "Active" },
  { id: "mod-ms", name: "MS", definition: "Mild steel construction.", status: "Active" },
  { id: "mod-fireclay", name: "FIRECLAY", definition: "Fireclay refractory composition.", status: "Active" },
  { id: "mod-alumina", name: "HIGH ALUMINA", definition: "High alumina refractory composition.", status: "Active" },
  { id: "mod-magnesia", name: "MAGNESIA", definition: "Magnesia basic refractory composition.", status: "Active" },
  { id: "mod-manganese", name: "MANGANESE", definition: "Austenitic manganese steel wear grade.", status: "Active" },
  { id: "mod-ceramic", name: "CERAMIC", definition: "Ceramic wear-resistant construction.", status: "Active" },
  { id: "mod-nbr", name: "NBR", definition: "Nitrile rubber elastomer.", status: "Active" },
  { id: "mod-viton", name: "VITON", definition: "Fluoroelastomer (FKM) construction.", status: "Active" },
  { id: "mod-silicone", name: "SILICONE", definition: "Silicone elastomer construction.", status: "Active" },
  // --- Governance catch-all modifiers ---
  {
    id: "mod-oem",
    name: "OEM",
    definition: "Proprietary original equipment manufacturer spare, identified by OEM part number against parent equipment.",
    status: "Active"
  },
  {
    id: "mod-apd",
    name: "AS PER DRAWING",
    definition: "Item fabricated or procured strictly to an engineering drawing and revision.",
    status: "Active"
  },
  // --- Steel-plant modifiers: refractory & continuous casting ---
  { id: "mod-sen", name: "SUBMERGED ENTRY", definition: "Submerged entry nozzle (SEN) for mould feeding.", status: "Active" },
  { id: "mod-shroud", name: "LADLE SHROUD", definition: "Ladle-to-tundish shroud tube.", status: "Active" },
  { id: "mod-monoblock", name: "MONOBLOCK", definition: "Monoblock stopper geometry.", status: "Active" },
  { id: "mod-lowcement", name: "LOW CEMENT", definition: "Low cement castable formulation.", status: "Active" },
  { id: "mod-densecast", name: "DENSE", definition: "Dense castable formulation.", status: "Active" },
  { id: "mod-insulating", name: "INSULATING", definition: "Insulating (lightweight) formulation.", status: "Active" },
  { id: "mod-acidref", name: "ACID", definition: "Acidic refractory chemistry (silica based).", status: "Active" },
  { id: "mod-basicref", name: "BASIC", definition: "Basic refractory chemistry (magnesia based).", status: "Active" },
  { id: "mod-neutralref", name: "NEUTRAL", definition: "Neutral refractory chemistry (alumina/chrome).", status: "Active" },
  { id: "mod-upper", name: "UPPER", definition: "Upper position component.", status: "Active" },
  { id: "mod-lower", name: "LOWER", definition: "Lower position component.", status: "Active" },
  { id: "mod-porous", name: "POROUS", definition: "Porous gas-permeable construction.", status: "Active" },
  { id: "mod-slot", name: "SLOT", definition: "Slot / directional gas passage construction.", status: "Active" },
  { id: "mod-billet", name: "BILLET", definition: "Billet caster section.", status: "Active" },
  { id: "mod-bloom", name: "BLOOM", definition: "Bloom caster section.", status: "Active" },
  { id: "mod-slab", name: "SLAB", definition: "Slab caster section.", status: "Active" },
  // --- Rolling mill ---
  { id: "mod-work", name: "WORK", definition: "Work roll position.", status: "Active" },
  { id: "mod-backup", name: "BACK UP", definition: "Back-up roll position.", status: "Active" },
  { id: "mod-entry", name: "ENTRY", definition: "Entry-side guide.", status: "Active" },
  { id: "mod-delivery", name: "DELIVERY", definition: "Delivery-side guide.", status: "Active" },
  // --- Material handling ---
  { id: "mod-carrying", name: "CARRYING", definition: "Carrying (troughing) idler.", status: "Active" },
  { id: "mod-returnidler", name: "RETURN", definition: "Return idler.", status: "Active" },
  { id: "mod-impact", name: "IMPACT", definition: "Impact idler at loading points.", status: "Active" },
  { id: "mod-drivepulley", name: "DRIVE", definition: "Drive (head) pulley.", status: "Active" },
  { id: "mod-tailpulley", name: "TAIL", definition: "Tail pulley.", status: "Active" },
  { id: "mod-snub", name: "SNUB", definition: "Snub pulley.", status: "Active" },
  { id: "mod-pu", name: "POLYURETHANE", definition: "Polyurethane construction.", status: "Active" },
  { id: "mod-wiremesh", name: "WIRE MESH", definition: "Woven wire mesh construction.", status: "Active" },
  // --- Pipe fittings ---
  { id: "mod-weldneck", name: "WELD NECK", definition: "Weld neck flange.", status: "Active" },
  { id: "mod-slipon", name: "SLIP ON", definition: "Slip-on flange.", status: "Active" },
  { id: "mod-blind", name: "BLIND", definition: "Blind flange.", status: "Active" },
  { id: "mod-90deg", name: "90 DEG", definition: "90 degree bend.", status: "Active" },
  { id: "mod-45deg", name: "45 DEG", definition: "45 degree bend.", status: "Active" },
  { id: "mod-ytype", name: "Y TYPE", definition: "Y-type strainer body.", status: "Active" },
  { id: "mod-baskettype", name: "BASKET", definition: "Basket strainer body.", status: "Active" },
  { id: "mod-metallic", name: "METALLIC", definition: "Metallic bellows construction.", status: "Active" },
  { id: "mod-fabric", name: "FABRIC", definition: "Fabric expansion joint construction.", status: "Active" },
  { id: "mod-floattrap", name: "FLOAT", definition: "Float-type steam trap.", status: "Active" },
  { id: "mod-thermodynamic", name: "THERMODYNAMIC", definition: "Thermodynamic (disc) steam trap.", status: "Active" },
  { id: "mod-thermostatic", name: "THERMOSTATIC", definition: "Thermostatic steam trap.", status: "Active" },
  // --- Electrical ---
  { id: "mod-powertx", name: "POWER", definition: "Power transformer.", status: "Active" },
  { id: "mod-distribution", name: "DISTRIBUTION", definition: "Distribution transformer.", status: "Active" },
  { id: "mod-currenttx", name: "CURRENT", definition: "Current transformer (CT).", status: "Active" },
  { id: "mod-potentialtx", name: "POTENTIAL", definition: "Potential / voltage transformer (PT).", status: "Active" },
  { id: "mod-controlrelay", name: "CONTROL", definition: "Control relay.", status: "Active" },
  { id: "mod-protectionrelay", name: "PROTECTION", definition: "Protection relay.", status: "Active" },
  { id: "mod-timerrelay", name: "TIMER", definition: "Timer relay.", status: "Active" },
  { id: "mod-pushbtn", name: "PUSH", definition: "Momentary push actuator.", status: "Active" },
  { id: "mod-emergency", name: "EMERGENCY STOP", definition: "Emergency stop actuator.", status: "Active" },
  { id: "mod-selector", name: "SELECTOR", definition: "Selector switch actuator.", status: "Active" },
  { id: "mod-singlecomp", name: "SINGLE COMPRESSION", definition: "Single compression cable gland.", status: "Active" },
  { id: "mod-doublecomp", name: "DOUBLE COMPRESSION", definition: "Double compression cable gland.", status: "Active" },
  // --- Instrumentation ---
  { id: "mod-typek", name: "TYPE K", definition: "Type K thermocouple.", status: "Active" },
  { id: "mod-typej", name: "TYPE J", definition: "Type J thermocouple.", status: "Active" },
  { id: "mod-typer", name: "TYPE R", definition: "Type R thermocouple.", status: "Active" },
  { id: "mod-types", name: "TYPE S", definition: "Type S thermocouple.", status: "Active" },
  { id: "mod-differential", name: "DIFFERENTIAL", definition: "Differential measurement.", status: "Active" },
  // --- Hydraulics / pneumatics ---
  { id: "mod-2way", name: "2 WAY", definition: "2-way / 2-port valve.", status: "Active" },
  { id: "mod-3way", name: "3 WAY", definition: "3-way / 3-port valve.", status: "Active" },
  // --- Welding & abrasives ---
  { id: "mod-mig", name: "MIG", definition: "MIG / GMAW process.", status: "Active" },
  { id: "mod-tig", name: "TIG", definition: "TIG / GTAW process.", status: "Active" },
  { id: "mod-fluxcored", name: "FLUX CORED", definition: "Flux-cored (FCAW) process.", status: "Active" },
  { id: "mod-saw", name: "SUBMERGED ARC", definition: "Submerged arc (SAW) process.", status: "Active" },
  { id: "mod-depressedcentre", name: "DEPRESSED CENTRE", definition: "Depressed centre grinding wheel.", status: "Active" },
  { id: "mod-cutoff", name: "CUT OFF", definition: "Cut-off wheel.", status: "Active" },
  { id: "mod-flap", name: "FLAP", definition: "Flap disc.", status: "Active" },
  // --- Safety / PPE ---
  { id: "mod-ventilated", name: "VENTILATED", definition: "Ventilated shell.", status: "Active" },
  { id: "mod-nonventilated", name: "NON VENTILATED", definition: "Non-ventilated shell.", status: "Active" },
  { id: "mod-leather", name: "LEATHER", definition: "Leather construction.", status: "Active" },
  { id: "mod-heatresistant", name: "HEAT RESISTANT", definition: "Heat / flame resistant construction.", status: "Active" },
  { id: "mod-cotton", name: "COTTON", definition: "Cotton / knitted construction.", status: "Active" },
  { id: "mod-nitrile", name: "NITRILE", definition: "Nitrile coated construction.", status: "Active" },
  // --- Electrical: switchgear & panels ---
  { id: "mod-lt", name: "LT", definition: "Low tension (low voltage) switchgear.", status: "Active" },
  { id: "mod-ht2", name: "HT", definition: "High tension (high voltage) switchgear.", status: "Active" },
  { id: "mod-mcc", name: "MCC", definition: "Motor Control Centre panel.", status: "Active" },
  { id: "mod-pcc", name: "PCC", definition: "Power Control Centre panel.", status: "Active" },
  { id: "mod-pdb", name: "PDB", definition: "Power Distribution Board.", status: "Active" },
  { id: "mod-ldb", name: "LDB", definition: "Lighting Distribution Board.", status: "Active" },
  { id: "mod-controlpanel", name: "CONTROL", definition: "Control / relay panel.", status: "Active" },
  { id: "mod-plc", name: "PLC", definition: "PLC-based automation panel.", status: "Active" },
  { id: "mod-copper", name: "COPPER", definition: "Copper conductor construction.", status: "Active" },
  { id: "mod-aluminium", name: "ALUMINIUM", definition: "Aluminium conductor construction.", status: "Active" },
  { id: "mod-sandwich", name: "SANDWICH", definition: "Sandwich (compact) busduct construction.", status: "Active" },
  { id: "mod-loadbreak", name: "LOAD BREAK", definition: "Load-break isolator rating.", status: "Active" },
  { id: "mod-disconnect", name: "DISCONNECT", definition: "Off-load disconnect switch.", status: "Active" },
  { id: "mod-rotary", name: "ROTARY", definition: "Rotary actuated device.", status: "Active" },
  { id: "mod-fixed", name: "FIXED", definition: "Fixed (non-switched) bank.", status: "Active" },
  { id: "mod-automatic", name: "AUTOMATIC", definition: "Automatic power factor controlled bank.", status: "Active" },
  { id: "mod-shunt", name: "SHUNT", definition: "Shunt reactor connection.", status: "Active" },
  { id: "mod-seriesreactor", name: "SERIES", definition: "Series reactor connection.", status: "Active" },
  { id: "mod-currentlimiting", name: "CURRENT LIMITING", definition: "Current-limiting reactor duty.", status: "Active" },
  // --- Electrical: earthing & lightning protection ---
  { id: "mod-gi", name: "GI", definition: "Galvanised iron construction.", status: "Active" },
  { id: "mod-chemical", name: "CHEMICAL", definition: "Chemical (backfill compound) earthing.", status: "Active" },
  { id: "mod-gapless", name: "GAPLESS", definition: "Gapless metal-oxide surge arrester.", status: "Active" },
  { id: "mod-rodarrester", name: "ROD", definition: "Rod gap type arrester.", status: "Active" },
  // --- Electrical: power backup & conversion ---
  { id: "mod-online", name: "ONLINE", definition: "Online (double conversion) UPS topology.", status: "Active" },
  { id: "mod-offline", name: "OFFLINE", definition: "Offline (standby) UPS topology.", status: "Active" },
  { id: "mod-lineinteractive", name: "LINE INTERACTIVE", definition: "Line-interactive UPS topology.", status: "Active" },
  { id: "mod-floatcumboost", name: "FLOAT CUM BOOST", definition: "Float-cum-boost battery charger.", status: "Active" },
  { id: "mod-smps", name: "SMPS BASED", definition: "SMPS-based charger construction.", status: "Active" },
  { id: "mod-silicon", name: "SILICON", definition: "Silicon diode rectifier.", status: "Active" },
  { id: "mod-thyristor", name: "THYRISTOR", definition: "Thyristor controlled rectifier.", status: "Active" },
  { id: "mod-solar", name: "SOLAR", definition: "Solar (PV) inverter.", status: "Active" },
  { id: "mod-standalone", name: "STANDALONE", definition: "Standalone inverter, off-grid.", status: "Active" },
  { id: "mod-diesel", name: "DIESEL", definition: "Diesel engine driven.", status: "Active" },
  // --- Electrical: rotating machine accessories ---
  { id: "mod-electrographite", name: "ELECTROGRAPHITE", definition: "Electrographite carbon brush grade.", status: "Active" },
  { id: "mod-resinbonded", name: "RESIN BONDED", definition: "Resin bonded carbon brush grade.", status: "Active" },
  { id: "mod-metalgraphite", name: "METAL GRAPHITE", definition: "Metal graphite carbon brush grade.", status: "Active" },
  { id: "mod-slipstandard", name: "STANDARD", definition: "Standard uninsulated construction.", status: "Active" },
  { id: "mod-insulatedring", name: "INSULATED", definition: "Insulated slip ring construction.", status: "Active" },
  // --- Electrical: lighting ---
  { id: "mod-floodlight", name: "FLOOD LIGHT", definition: "Flood light luminaire.", status: "Active" },
  { id: "mod-streetlight", name: "STREET LIGHT", definition: "Street lighting luminaire.", status: "Active" },
  { id: "mod-wellglass", name: "WELL GLASS", definition: "Well glass industrial luminaire.", status: "Active" },
  { id: "mod-bulkhead", name: "BULKHEAD", definition: "Bulkhead luminaire.", status: "Active" },
  { id: "mod-emergencylight", name: "EMERGENCY", definition: "Emergency / self-contained luminaire.", status: "Active" },
  // --- Electrical: cable accessories ---
  { id: "mod-perforated", name: "PERFORATED", definition: "Perforated tray construction.", status: "Active" },
  { id: "mod-laddertray", name: "LADDER", definition: "Ladder type tray construction.", status: "Active" },
  { id: "mod-trunking", name: "TRUNKING", definition: "Enclosed trunking construction.", status: "Active" },
  { id: "mod-bimetallic", name: "BIMETALLIC", definition: "Bimetallic (Cu-Al) lug construction.", status: "Active" },
  { id: "mod-feedthrough", name: "FEED THROUGH", definition: "Feed-through terminal block.", status: "Active" },
  { id: "mod-earthterminal", name: "EARTH", definition: "Earth (PE) terminal block.", status: "Active" },
  { id: "mod-fusedterminal", name: "FUSED", definition: "Fused terminal block.", status: "Active" },
  { id: "mod-weatherproof", name: "WEATHERPROOF", definition: "Weatherproof enclosure.", status: "Active" },
  // --- Control switch types (added to the existing SWITCH noun) ---
  { id: "mod-limitswitch", name: "LIMIT", definition: "Limit switch for position sensing.", status: "Active" },
  { id: "mod-proximity", name: "PROXIMITY", definition: "Proximity switch, inductive or capacitive.", status: "Active" },
  { id: "mod-changeover", name: "CHANGEOVER", definition: "Changeover (source transfer) switch.", status: "Active" },
  { id: "mod-toggle", name: "TOGGLE", definition: "Toggle switch actuator.", status: "Active" },
  { id: "mod-microswitch", name: "MICRO", definition: "Micro switch, snap-action.", status: "Active" },
  { id: "mod-footswitch", name: "FOOT", definition: "Foot operated switch.", status: "Active" }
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
    modifierIds: [
      "mod-pressure",
      "mod-level",
      "mod-flow",
      "mod-limitswitch",
      "mod-proximity",
      "mod-selector",
      "mod-rotary",
      "mod-changeover",
      "mod-toggle",
      "mod-microswitch",
      "mod-footswitch"
    ],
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
  },
  // --- Nouns for the UNSPSC draft template families (templates in Draft status) ---
  {
    id: "noun-washer",
    name: "WASHER",
    definition: "Annular fastener component distributing load or locking a joint.",
    categoryId: "cat-fasteners",
    modifierIds: ["mod-plain", "mod-spring", "mod-ss", "mod-ms"],
    attributeTemplateId: "tmpl-washer",
    status: "Active"
  },
  {
    id: "noun-belt",
    name: "BELT",
    definition: "Flexible power transmission or conveying element.",
    categoryId: "cat-power",
    modifierIds: ["mod-v", "mod-timing", "mod-conveyor", "mod-rubber"],
    attributeTemplateId: "tmpl-belt",
    status: "Active"
  },
  {
    id: "noun-chain",
    name: "CHAIN",
    definition: "Articulated link element for power transmission or conveying.",
    categoryId: "cat-power",
    modifierIds: ["mod-roller", "mod-conveyor", "mod-leaf"],
    attributeTemplateId: "tmpl-chain",
    status: "Active"
  },
  {
    id: "noun-sprocket",
    name: "SPROCKET",
    definition: "Toothed wheel engaging a chain for power transmission.",
    categoryId: "cat-power",
    modifierIds: ["mod-simplex", "mod-duplex", "mod-triplex"],
    attributeTemplateId: "tmpl-sprocket",
    status: "Active"
  },
  {
    id: "noun-cylinder",
    name: "CYLINDER",
    definition: "Linear actuator producing force from hydraulic or pneumatic pressure.",
    categoryId: "cat-hyd",
    modifierIds: ["mod-hydraulic", "mod-pneumatic"],
    attributeTemplateId: "tmpl-cylinder",
    status: "Active"
  },
  {
    id: "noun-breaker",
    name: "BREAKER",
    definition: "Circuit protection device interrupting fault currents.",
    categoryId: "cat-elect",
    modifierIds: ["mod-mcb", "mod-mccb", "mod-acb", "mod-vcb"],
    attributeTemplateId: "tmpl-breaker",
    status: "Active"
  },
  {
    id: "noun-contactor",
    name: "CONTACTOR",
    definition: "Electrically controlled switching device for power circuits.",
    categoryId: "cat-elect",
    modifierIds: ["mod-ac", "mod-dc"],
    attributeTemplateId: "tmpl-contactor",
    status: "Active"
  },
  {
    id: "noun-fuse",
    name: "FUSE",
    definition: "Sacrificial overcurrent protection element.",
    categoryId: "cat-elect",
    modifierIds: ["mod-hrc", "mod-cartridge"],
    attributeTemplateId: "tmpl-fuse",
    status: "Active"
  },
  {
    id: "noun-lamp",
    name: "LAMP",
    definition: "Industrial luminaire or light source.",
    categoryId: "cat-elect",
    modifierIds: ["mod-led", "mod-flameproof"],
    attributeTemplateId: "tmpl-lamp",
    status: "Active"
  },
  {
    id: "noun-grease",
    name: "GREASE",
    definition: "Semi-solid lubricant for bearings and machine elements.",
    categoryId: "cat-cons",
    modifierIds: ["mod-lithium", "mod-calcium", "mod-ep"],
    attributeTemplateId: "tmpl-grease",
    status: "Active"
  },
  {
    id: "noun-electrode",
    name: "ELECTRODE",
    definition: "Welding consumable electrode.",
    categoryId: "cat-cons",
    modifierIds: ["mod-ms", "mod-ss"],
    attributeTemplateId: "tmpl-electrode",
    status: "Active"
  },
  {
    id: "noun-brick",
    name: "BRICK",
    definition: "Refractory brick for furnace and ladle linings.",
    categoryId: "cat-refractory",
    modifierIds: ["mod-fireclay", "mod-alumina", "mod-magnesia"],
    attributeTemplateId: "tmpl-brick",
    status: "Active"
  },
  {
    id: "noun-liner",
    name: "LINER",
    definition: "Replaceable wear protection element for chutes, mills and crushers.",
    categoryId: "cat-mining",
    modifierIds: ["mod-rubber", "mod-manganese", "mod-ceramic"],
    attributeTemplateId: "tmpl-liner",
    status: "Active"
  },
  {
    id: "noun-oring",
    name: "O-RING",
    definition: "Toroidal elastomeric static or dynamic seal.",
    categoryId: "cat-sealing",
    modifierIds: ["mod-nbr", "mod-viton", "mod-silicone"],
    attributeTemplateId: "tmpl-oring",
    status: "Active"
  },
  {
    id: "noun-spare",
    name: "SPARE",
    definition:
      "Catch-all noun for items that cannot be generically specified: proprietary OEM spares (identify by OEM + part number + parent equipment) and fabricated items made to a drawing. The template switches with the selected modifier.",
    categoryId: "cat-general",
    modifierIds: ["mod-oem", "mod-apd"],
    attributeTemplateId: "tmpl-oem",
    status: "Active"
  },
  // --- Steel-plant nouns: refractory & continuous casting ---
  {
    id: "noun-nozzle",
    name: "NOZZLE",
    definition: "Refractory nozzle / shroud directing molten steel flow between ladle, tundish and mould.",
    categoryId: "cat-casting",
    modifierIds: ["mod-sen", "mod-shroud", "mod-monoblock"],
    attributeTemplateId: "tmpl-nozzle",
    status: "Active"
  },
  {
    id: "noun-castable",
    name: "CASTABLE",
    definition: "Monolithic refractory castable for furnace, ladle and runner linings.",
    categoryId: "cat-refractory",
    modifierIds: ["mod-lowcement", "mod-densecast", "mod-insulating"],
    attributeTemplateId: "tmpl-castable",
    status: "Active"
  },
  {
    id: "noun-rammingmass",
    name: "RAMMING MASS",
    definition: "Granular refractory mass rammed to form induction furnace and trough linings.",
    categoryId: "cat-refractory",
    modifierIds: ["mod-acidref", "mod-basicref", "mod-neutralref"],
    attributeTemplateId: "tmpl-rammingmass",
    status: "Active"
  },
  {
    id: "noun-slidegate",
    name: "SLIDE GATE PLATE",
    definition: "Refractory slide gate plate controlling steel flow from ladle / tundish.",
    categoryId: "cat-refractory",
    modifierIds: ["mod-upper", "mod-lower"],
    attributeTemplateId: "tmpl-slidegate",
    status: "Active"
  },
  {
    id: "noun-purgingplug",
    name: "PURGING PLUG",
    definition: "Porous refractory plug for inert gas purging / stirring in ladles.",
    categoryId: "cat-refractory",
    modifierIds: ["mod-porous", "mod-slot"],
    attributeTemplateId: "tmpl-purgingplug",
    status: "Active"
  },
  {
    id: "noun-mould",
    name: "MOULD",
    definition: "Water-cooled copper mould / tube forming the strand in continuous casting.",
    categoryId: "cat-casting",
    modifierIds: ["mod-billet", "mod-bloom", "mod-slab"],
    attributeTemplateId: "tmpl-mould",
    status: "Active"
  },
  // --- Rolling mill ---
  {
    id: "noun-millroll",
    name: "MILL ROLL",
    definition: "Rolling mill roll (work / back-up) that reduces and shapes steel stock.",
    categoryId: "cat-rolling",
    modifierIds: ["mod-work", "mod-backup"],
    attributeTemplateId: "tmpl-millroll",
    status: "Active"
  },
  {
    id: "noun-guide",
    name: "GUIDE",
    definition: "Entry / delivery guide directing stock into and out of mill stands.",
    categoryId: "cat-rolling",
    modifierIds: ["mod-entry", "mod-delivery", "mod-roller"],
    attributeTemplateId: "tmpl-guide",
    status: "Active"
  },
  // --- Material handling ---
  {
    id: "noun-idler",
    name: "IDLER",
    definition: "Conveyor idler roller supporting the belt and load.",
    categoryId: "cat-matlhandling",
    modifierIds: ["mod-carrying", "mod-returnidler", "mod-impact"],
    attributeTemplateId: "tmpl-idler",
    status: "Active"
  },
  {
    id: "noun-pulley",
    name: "PULLEY",
    definition: "Conveyor pulley driving, tensioning or redirecting the belt.",
    categoryId: "cat-matlhandling",
    modifierIds: ["mod-drivepulley", "mod-tailpulley", "mod-snub"],
    attributeTemplateId: "tmpl-pulley",
    status: "Active"
  },
  {
    id: "noun-screenpanel",
    name: "SCREEN PANEL",
    definition: "Screening media panel for vibrating screens in sinter / pellet / ore handling.",
    categoryId: "cat-matlhandling",
    modifierIds: ["mod-pu", "mod-wiremesh", "mod-rubber"],
    attributeTemplateId: "tmpl-screenpanel",
    status: "Active"
  },
  // --- Pipe fittings ---
  {
    id: "noun-flange",
    name: "FLANGE",
    definition: "Pipe flange for bolted connection of piping and equipment.",
    categoryId: "cat-fittings",
    modifierIds: ["mod-weldneck", "mod-slipon", "mod-blind"],
    attributeTemplateId: "tmpl-flange",
    status: "Active"
  },
  {
    id: "noun-elbow",
    name: "ELBOW",
    definition: "Pipe elbow changing the direction of a piping run.",
    categoryId: "cat-fittings",
    modifierIds: ["mod-90deg", "mod-45deg"],
    attributeTemplateId: "tmpl-elbow",
    status: "Active"
  },
  {
    id: "noun-strainer",
    name: "STRAINER",
    definition: "Inline strainer protecting pumps and valves from debris.",
    categoryId: "cat-fittings",
    modifierIds: ["mod-ytype", "mod-baskettype"],
    attributeTemplateId: "tmpl-strainer",
    status: "Active"
  },
  {
    id: "noun-expjoint",
    name: "EXPANSION JOINT",
    definition: "Flexible joint absorbing thermal movement and vibration in piping / ducting.",
    categoryId: "cat-fluid",
    modifierIds: ["mod-rubber", "mod-metallic", "mod-fabric"],
    attributeTemplateId: "tmpl-expjoint",
    status: "Active"
  },
  {
    id: "noun-steamtrap",
    name: "STEAM TRAP",
    definition: "Automatic valve discharging condensate while retaining steam.",
    categoryId: "cat-fluid",
    modifierIds: ["mod-floattrap", "mod-thermodynamic", "mod-thermostatic"],
    attributeTemplateId: "tmpl-steamtrap",
    status: "Active"
  },
  // --- Electrical ---
  {
    id: "noun-transformer",
    name: "TRANSFORMER",
    definition: "Electrical transformer for power distribution and instrument measurement.",
    categoryId: "cat-transformers",
    modifierIds: ["mod-powertx", "mod-distribution", "mod-currenttx", "mod-potentialtx"],
    attributeTemplateId: "tmpl-transformer",
    status: "Active"
  },
  {
    id: "noun-relay",
    name: "RELAY",
    definition: "Electromechanical / static relay for control and protection circuits.",
    categoryId: "cat-elect",
    modifierIds: ["mod-controlrelay", "mod-protectionrelay", "mod-timerrelay"],
    attributeTemplateId: "tmpl-relay",
    status: "Active"
  },
  {
    id: "noun-pushbutton",
    name: "PUSH BUTTON",
    definition: "Panel push button / actuator for operator control.",
    categoryId: "cat-elect",
    modifierIds: ["mod-pushbtn", "mod-emergency", "mod-selector"],
    attributeTemplateId: "tmpl-pushbutton",
    status: "Active"
  },
  {
    id: "noun-cablegland",
    name: "CABLE GLAND",
    definition: "Cable gland securing and sealing cable entry into enclosures.",
    categoryId: "cat-elect",
    modifierIds: ["mod-singlecomp", "mod-doublecomp", "mod-flameproof"],
    attributeTemplateId: "tmpl-cablegland",
    status: "Active"
  },
  {
    id: "noun-drive",
    name: "DRIVE",
    definition: "Variable speed drive / starter controlling motor speed and torque.",
    categoryId: "cat-elect",
    modifierIds: ["mod-ac", "mod-dc"],
    attributeTemplateId: "tmpl-drive",
    status: "Active"
  },
  // --- Instrumentation ---
  {
    id: "noun-thermocouple",
    name: "THERMOCOUPLE",
    definition: "Thermocouple temperature sensor for furnaces and process lines.",
    categoryId: "cat-sensors",
    modifierIds: ["mod-typek", "mod-typej", "mod-typer", "mod-types"],
    attributeTemplateId: "tmpl-thermocouple",
    status: "Active"
  },
  {
    id: "noun-gauge",
    name: "GAUGE",
    definition: "Indicating gauge for pressure, temperature or differential measurement.",
    categoryId: "cat-instr",
    modifierIds: ["mod-pressure", "mod-temp", "mod-differential"],
    attributeTemplateId: "tmpl-gauge",
    status: "Active"
  },
  // --- Hydraulics / pneumatics ---
  {
    id: "noun-solenoidvalve",
    name: "SOLENOID VALVE",
    definition: "Electrically actuated valve for hydraulic / pneumatic circuits.",
    categoryId: "cat-hyd",
    modifierIds: ["mod-2way", "mod-3way", "mod-pneumatic"],
    attributeTemplateId: "tmpl-solenoidvalve",
    status: "Active"
  },
  // --- Consumables: welding & abrasives ---
  {
    id: "noun-weldingwire",
    name: "WELDING WIRE",
    definition: "Welding filler wire / electrode for fabrication and maintenance.",
    categoryId: "cat-cons",
    modifierIds: ["mod-mig", "mod-tig", "mod-fluxcored", "mod-saw"],
    attributeTemplateId: "tmpl-weldingwire",
    status: "Active"
  },
  {
    id: "noun-grindingwheel",
    name: "GRINDING WHEEL",
    definition: "Bonded abrasive wheel / disc for grinding and cutting.",
    categoryId: "cat-cons",
    modifierIds: ["mod-depressedcentre", "mod-cutoff", "mod-flap"],
    attributeTemplateId: "tmpl-grindingwheel",
    status: "Active"
  },
  // --- Safety / PPE ---
  {
    id: "noun-helmet",
    name: "HELMET",
    definition: "Industrial safety helmet / hard hat.",
    categoryId: "cat-safety",
    modifierIds: ["mod-ventilated", "mod-nonventilated"],
    attributeTemplateId: "tmpl-helmet",
    status: "Active"
  },
  {
    id: "noun-glove",
    name: "GLOVE",
    definition: "Industrial hand protection for handling, heat and cut hazards.",
    categoryId: "cat-safety",
    modifierIds: ["mod-leather", "mod-heatresistant", "mod-cotton", "mod-nitrile"],
    attributeTemplateId: "tmpl-glove",
    status: "Active"
  },
  // --- Electrical: switchgear & panels ---
  {
    id: "noun-switchgear",
    name: "SWITCHGEAR",
    definition: "Assembly of switching, protection and control devices for power distribution.",
    categoryId: "cat-switchgear",
    modifierIds: ["mod-lt", "mod-ht2"],
    attributeTemplateId: "tmpl-switchgear",
    status: "Active"
  },
  {
    id: "noun-panel",
    name: "PANEL",
    definition: "Enclosed electrical panel housing switching, protection, control or automation devices.",
    categoryId: "cat-switchgear",
    modifierIds: ["mod-mcc", "mod-pcc", "mod-pdb", "mod-ldb", "mod-controlpanel", "mod-plc"],
    attributeTemplateId: "tmpl-panel",
    status: "Active"
  },
  {
    id: "noun-busduct",
    name: "BUS DUCT",
    definition: "Enclosed conductor assembly for carrying large currents between switchboards.",
    categoryId: "cat-switchgear",
    modifierIds: ["mod-copper", "mod-aluminium", "mod-sandwich"],
    attributeTemplateId: "tmpl-busduct",
    status: "Active"
  },
  {
    id: "noun-isolator",
    name: "ISOLATOR",
    definition: "Manually operated switching device providing visible circuit isolation.",
    categoryId: "cat-switchgear",
    modifierIds: ["mod-loadbreak", "mod-disconnect", "mod-rotary"],
    attributeTemplateId: "tmpl-isolator",
    status: "Active"
  },
  {
    id: "noun-capacitorbank",
    name: "CAPACITOR BANK",
    definition: "Assembly of power capacitors for reactive power / power factor correction.",
    categoryId: "cat-switchgear",
    modifierIds: ["mod-fixed", "mod-automatic"],
    attributeTemplateId: "tmpl-capacitorbank",
    status: "Active"
  },
  {
    id: "noun-reactor",
    name: "REACTOR",
    definition: "Inductive device used for reactive power compensation or fault current limiting.",
    categoryId: "cat-switchgear",
    modifierIds: ["mod-shunt", "mod-seriesreactor", "mod-currentlimiting"],
    attributeTemplateId: "tmpl-reactor",
    status: "Active"
  },
  // --- Electrical: earthing & lightning protection ---
  {
    id: "noun-earthingelectrode",
    name: "EARTHING ELECTRODE",
    definition: "Electrode driven into the ground to provide a low-resistance earth connection.",
    categoryId: "cat-earthing",
    modifierIds: ["mod-gi", "mod-copper", "mod-chemical"],
    attributeTemplateId: "tmpl-earthingelectrode",
    status: "Active"
  },
  {
    id: "noun-surgearrester",
    name: "SURGE ARRESTER",
    definition: "Protective device that limits transient overvoltages on electrical equipment.",
    categoryId: "cat-earthing",
    modifierIds: ["mod-gapless", "mod-rodarrester"],
    attributeTemplateId: "tmpl-surgearrester",
    status: "Active"
  },
  // --- Electrical: power backup & conversion ---
  {
    id: "noun-ups",
    name: "UPS",
    definition: "Uninterruptible power supply providing backup power on mains failure.",
    categoryId: "cat-powerbackup",
    modifierIds: ["mod-online", "mod-offline", "mod-lineinteractive"],
    attributeTemplateId: "tmpl-ups",
    status: "Active"
  },
  {
    id: "noun-batterycharger",
    name: "BATTERY CHARGER",
    definition: "Equipment that charges and maintains a battery bank from AC mains.",
    categoryId: "cat-powerbackup",
    modifierIds: ["mod-floatcumboost", "mod-smps"],
    attributeTemplateId: "tmpl-batterycharger",
    status: "Active"
  },
  {
    id: "noun-rectifier",
    name: "RECTIFIER",
    definition: "Device converting AC supply to DC output.",
    categoryId: "cat-powerbackup",
    modifierIds: ["mod-silicon", "mod-thyristor"],
    attributeTemplateId: "tmpl-rectifier",
    status: "Active"
  },
  {
    id: "noun-inverter",
    name: "INVERTER",
    definition: "Device converting DC supply to AC output.",
    categoryId: "cat-powerbackup",
    modifierIds: ["mod-solar", "mod-standalone"],
    attributeTemplateId: "tmpl-inverter",
    status: "Active"
  },
  // --- Electrical: rotating machines & accessories ---
  {
    id: "noun-generator",
    name: "GENERATOR",
    definition: "Rotating machine that converts mechanical energy into electrical energy.",
    categoryId: "cat-rotatingmachines",
    modifierIds: ["mod-diesel", "mod-ac", "mod-dc"],
    attributeTemplateId: "tmpl-generator",
    status: "Active"
  },
  {
    id: "noun-carbonbrush",
    name: "CARBON BRUSH",
    definition: "Sliding electrical contact for motors, generators and slip rings.",
    categoryId: "cat-rotatingmachines",
    modifierIds: ["mod-electrographite", "mod-resinbonded", "mod-metalgraphite"],
    attributeTemplateId: "tmpl-carbonbrush",
    status: "Active"
  },
  {
    id: "noun-slipring",
    name: "SLIP RING",
    definition: "Rotary electrical contact assembly for transferring power to a rotating structure.",
    categoryId: "cat-rotatingmachines",
    modifierIds: ["mod-slipstandard", "mod-insulatedring"],
    attributeTemplateId: "tmpl-slipring",
    status: "Active"
  },
  // --- Electrical: lighting ---
  {
    id: "noun-luminaire",
    name: "LUMINAIRE",
    definition: "Complete lighting fixture housing a lamp and its control gear.",
    categoryId: "cat-lighting",
    modifierIds: ["mod-floodlight", "mod-streetlight", "mod-wellglass", "mod-bulkhead", "mod-emergencylight"],
    attributeTemplateId: "tmpl-luminaire",
    status: "Active"
  },
  // --- Electrical: cable accessories ---
  {
    id: "noun-cabletray",
    name: "CABLE TRAY",
    definition: "Structural support system for routing and containing cables.",
    categoryId: "cat-cableaccessories",
    modifierIds: ["mod-perforated", "mod-laddertray", "mod-trunking"],
    attributeTemplateId: "tmpl-cabletray",
    status: "Active"
  },
  {
    id: "noun-cablelug",
    name: "CABLE LUG",
    definition: "Terminal connector crimped onto a cable end for termination.",
    categoryId: "cat-cableaccessories",
    modifierIds: ["mod-copper", "mod-aluminium", "mod-bimetallic"],
    attributeTemplateId: "tmpl-cablelug",
    status: "Active"
  },
  {
    id: "noun-terminalblock",
    name: "TERMINAL BLOCK",
    definition: "Modular block for terminating and connecting field wiring.",
    categoryId: "cat-cableaccessories",
    modifierIds: ["mod-feedthrough", "mod-earthterminal", "mod-fusedterminal", "mod-disconnect"],
    attributeTemplateId: "tmpl-terminalblock",
    status: "Active"
  },
  {
    id: "noun-junctionbox",
    name: "JUNCTION BOX",
    definition: "Enclosure housing cable joints, terminations or branch connections.",
    categoryId: "cat-cableaccessories",
    modifierIds: ["mod-flameproof", "mod-weatherproof", "mod-gi"],
    attributeTemplateId: "tmpl-junctionbox",
    status: "Active"
  }
];

export const modifierById = (id: string) => modifiers.find((modifier) => modifier.id === id);
export const nounById = (id: string) => nouns.find((noun) => noun.id === id);
