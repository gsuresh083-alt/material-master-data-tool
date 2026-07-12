import type { Category } from "../types";

export const categories: Category[] = [
  { id: "cat-mech", name: "Mechanical", path: ["Mechanical"] },
  { id: "cat-bearing", name: "Bearings", parentId: "cat-mech", path: ["Mechanical", "Bearings"] },
  {
    id: "cat-ball-bearing",
    name: "Ball Bearings",
    parentId: "cat-bearing",
    path: ["Mechanical", "Bearings", "Ball Bearings"]
  },
  {
    id: "cat-deep-groove",
    name: "Deep Groove Ball Bearings",
    parentId: "cat-ball-bearing",
    path: ["Mechanical", "Bearings", "Ball Bearings", "Deep Groove Ball Bearings"]
  },
  { id: "cat-power", name: "Power Transmission", parentId: "cat-mech", path: ["Mechanical", "Power Transmission"] },
  { id: "cat-fasteners", name: "Fasteners", parentId: "cat-mech", path: ["Mechanical", "Fasteners"] },
  { id: "cat-elect", name: "Electrical", path: ["Electrical"] },
  { id: "cat-motors", name: "Motors", parentId: "cat-elect", path: ["Electrical", "Motors"] },
  { id: "cat-cables", name: "Cables", parentId: "cat-elect", path: ["Electrical", "Cables"] },
  { id: "cat-instr", name: "Instrumentation", path: ["Instrumentation"] },
  { id: "cat-sensors", name: "Sensors", parentId: "cat-instr", path: ["Instrumentation", "Sensors"] },
  { id: "cat-transmitters", name: "Transmitters", parentId: "cat-instr", path: ["Instrumentation", "Transmitters"] },
  { id: "cat-auto", name: "Automation", path: ["Automation"] },
  { id: "cat-hyd", name: "Hydraulics", path: ["Hydraulics"] },
  { id: "cat-pneu", name: "Pneumatics", path: ["Pneumatics"] },
  { id: "cat-cons", name: "Consumables", path: ["Consumables"] },
  { id: "cat-tools", name: "Tools", path: ["Tools"] },
  { id: "cat-safety", name: "Safety", path: ["Safety"] },
  { id: "cat-refractory", name: "Refractory", path: ["Refractory"] },
  { id: "cat-mining", name: "Mining Equipment", path: ["Mining Equipment"] },
  { id: "cat-heavy", name: "Heavy Equipment", path: ["Heavy Equipment"] },
  { id: "cat-general", name: "General Items", path: ["General Items"] },
  { id: "cat-fluid", name: "Fluid Handling", path: ["Fluid Handling"] },
  { id: "cat-pumps", name: "Pumps", parentId: "cat-fluid", path: ["Fluid Handling", "Pumps"] },
  { id: "cat-valves", name: "Valves", parentId: "cat-fluid", path: ["Fluid Handling", "Valves"] },
  { id: "cat-pipes", name: "Pipes", parentId: "cat-fluid", path: ["Fluid Handling", "Pipes"] },
  { id: "cat-hoses", name: "Hoses", parentId: "cat-fluid", path: ["Fluid Handling", "Hoses"] },
  { id: "cat-filtration", name: "Filtration", path: ["Filtration"] },
  { id: "cat-sealing", name: "Sealing", path: ["Sealing"] },
  // --- Steel-plant process & area categories ---
  { id: "cat-casting", name: "Continuous Casting", path: ["Continuous Casting"] },
  { id: "cat-rolling", name: "Rolling Mill", path: ["Rolling Mill"] },
  { id: "cat-matlhandling", name: "Material Handling", path: ["Material Handling"] },
  { id: "cat-fittings", name: "Pipe Fittings", parentId: "cat-fluid", path: ["Fluid Handling", "Pipe Fittings"] },
  { id: "cat-transformers", name: "Transformers", parentId: "cat-elect", path: ["Electrical", "Transformers"] },
  // --- Electrical subcategories ---
  { id: "cat-switchgear", name: "Switchgear & Panels", parentId: "cat-elect", path: ["Electrical", "Switchgear & Panels"] },
  { id: "cat-earthing", name: "Earthing & Lightning Protection", parentId: "cat-elect", path: ["Electrical", "Earthing & Lightning Protection"] },
  { id: "cat-powerbackup", name: "Power Backup & Conversion", parentId: "cat-elect", path: ["Electrical", "Power Backup & Conversion"] },
  { id: "cat-rotatingmachines", name: "Rotating Machines", parentId: "cat-elect", path: ["Electrical", "Rotating Machines"] },
  { id: "cat-lighting", name: "Lighting", parentId: "cat-elect", path: ["Electrical", "Lighting"] },
  { id: "cat-cableaccessories", name: "Cable Accessories", parentId: "cat-elect", path: ["Electrical", "Cable Accessories"] }
];

export const categoryById = (id: string) => categories.find((category) => category.id === id);
