export const productionOrders = [
  { id: "6600000881", material: "FG-PUMP-100", materialDesc: "Centrifugal Pump 100L", plant: "SM01", qty: 100, uom: "EA", status: "TECO", startDate: "2024-01-05", endDate: "2024-01-15", workcenter: "MACH-01", cost: 45200, actualCost: 44800 },
  { id: "6600000882", material: "FG-VALVE-200", materialDesc: "Control Valve DN200", plant: "SM01", qty: 250, uom: "EA", status: "Confirmed", startDate: "2024-01-10", endDate: "2024-01-22", workcenter: "ASSY-02", cost: 78500, actualCost: 79200 },
  { id: "6600000883", material: "FG-MOTOR-50", materialDesc: "Electric Motor 50kW", plant: "PU01", qty: 50, uom: "EA", status: "Released", startDate: "2024-01-12", endDate: "2024-01-25", workcenter: "WIND-01", cost: 125000, actualCost: null },
  { id: "6600000884", material: "SFG-SHAFT-A", materialDesc: "Drive Shaft Assembly A", plant: "SM01", qty: 500, uom: "EA", status: "Created", startDate: "2024-01-15", endDate: "2024-01-30", workcenter: "TURN-03", cost: 32000, actualCost: null },
  { id: "6600000885", material: "FG-GEAR-350", materialDesc: "Gearbox 350 Nm", plant: "PU01", qty: 75, uom: "EA", status: "Delayed", startDate: "2024-01-08", endDate: "2024-01-18", workcenter: "GEAR-02", cost: 95000, actualCost: null },
  { id: "6600000886", material: "FG-PIPE-KIT", materialDesc: "Pipe Fitting Kit SS316", plant: "SM01", qty: 1000, uom: "SET", status: "Confirmed", startDate: "2024-01-18", endDate: "2024-01-28", workcenter: "PACK-01", cost: 18500, actualCost: 18200 },
  { id: "6600000887", material: "FG-PUMP-200", materialDesc: "Centrifugal Pump 200L", plant: "PU01", qty: 9000, uom: "EA", status: "Released", startDate: "2024-01-20", endDate: "2024-02-05", workcenter: "MACH-02", cost: 560000, actualCost: null },
  { id: "6600000888", material: "FG-SENSOR-T", materialDesc: "Temperature Sensor PT100", plant: "SM01", qty: 2000, uom: "PC", status: "TECO", startDate: "2024-01-02", endDate: "2024-01-12", workcenter: "ELEC-01", cost: 62000, actualCost: 61500 },
  { id: "6600000889", material: "SFG-BEARING", materialDesc: "Roller Bearing 6205", plant: "PU01", qty: 5000, uom: "EA", status: "Created", startDate: "2024-01-22", endDate: "2024-02-10", workcenter: "PRESS-01", cost: 28000, actualCost: null },
  { id: "6600000890", material: "FG-FLANGE-B", materialDesc: "Blind Flange DN150", plant: "SM01", qty: 300, uom: "EA", status: "Delayed", startDate: "2024-01-06", endDate: "2024-01-16", workcenter: "WELD-02", cost: 41000, actualCost: null },
];

export const kpiData = {
  total: 248,
  inProgress: 87,
  completed: 134,
  delayed: 27,
};

export const ordersByStatus = [
  { name: "TECO", value: 134, color: "#f59e0b" },
  { name: "Confirmed", value: 61, color: "#22c55e" },
  { name: "Released", value: 26, color: "#0ea5e9" },
  { name: "Created", value: 20, color: "#6366f1" },
  { name: "Delayed", value: 27, color: "#ef4444" },
];

export const productionTrend = [
  { month: "Aug", created: 32, confirmed: 28, teco: 22 },
  { month: "Sep", created: 38, confirmed: 34, teco: 28 },
  { month: "Oct", created: 44, confirmed: 40, teco: 35 },
  { month: "Nov", created: 41, confirmed: 36, teco: 31 },
  { month: "Dec", created: 52, confirmed: 48, teco: 43 },
  { month: "Jan", created: 48, confirmed: 43, teco: 38 },
];

export const bomComponents = [
  { component: "RM-STEEL-316", description: "Stainless Steel 316L Sheet", qty: 12, uom: "KG", movType: "261", cost: 8400 },
  { component: "RM-SEAL-FKM", description: "FKM O-Ring Seal Set", qty: 4, uom: "SET", movType: "261", cost: 1200 },
  { component: "RM-BEARING-6", description: "Deep Groove Ball Bearing 6205", qty: 2, uom: "EA", movType: "261", cost: 340 },
  { component: "SFG-SHAFT-A", description: "Drive Shaft Assembly A", qty: 1, uom: "EA", movType: "261", cost: 2800 },
  { component: "RM-BOLT-M16", description: "Hex Bolt M16x60 Grade 8.8", qty: 24, uom: "EA", movType: "261", cost: 96 },
  { component: "RM-PAINT-EP", description: "Epoxy Primer Grey 2K", qty: 0.5, uom: "LT", movType: "261", cost: 180 },
];

export const routingSteps = [
  { opNo: "0010", description: "Raw Material Receiving & Inspection", workCenter: "QA-INSP", machine: 0.5, labor: 1.0, setup: 0.25 },
  { opNo: "0020", description: "Turning / CNC Machining", workCenter: "TURN-03", machine: 4.5, labor: 2.0, setup: 1.0 },
  { opNo: "0030", description: "Milling – Housing Bores", workCenter: "MILL-01", machine: 3.0, labor: 1.5, setup: 0.75 },
  { opNo: "0040", description: "Welding – Casing Assembly", workCenter: "WELD-02", machine: 2.0, labor: 3.0, setup: 0.5 },
  { opNo: "0050", description: "Surface Treatment / Painting", workCenter: "PAINT-1", machine: 1.5, labor: 1.0, setup: 0.25 },
  { opNo: "0060", description: "Final Assembly", workCenter: "ASSY-02", machine: 2.0, labor: 4.0, setup: 0.5 },
  { opNo: "0070", description: "Quality Control & Testing", workCenter: "QA-INSP", machine: 1.0, labor: 2.0, setup: 0.25 },
];

export const costSummary = {
  planned: { material: 13016, activity: 5680, overhead: 2300, total: 21000 },
  actual: { material: 12840, activity: 5720, overhead: 2240, total: 20800 },
};

export const troubleshootingData = [
  {
    id: 1, severity: "error", title: "BOM / Routing Not Copied",
    description: "Production Order created but BOM components and routing operations are missing.",
    resolution: "Ensure BOM and Routing master data exist for the material/plant combination before creating the order. Use CS03 to verify BOM and CA03 to verify routing.",
    tcode: "CS03 / CA03"
  },
  {
    id: 2, severity: "error", title: "Order Cannot Be Confirmed (CO15)",
    description: "System throws error when attempting to confirm the production order.",
    resolution: "Production Order must be in Released (REL) status before confirmation. Navigate to CO02 → Functions → Release, or use the release button in CO01 during creation.",
    tcode: "CO02"
  },
  {
    id: 3, severity: "warning", title: "Accounting Error During Goods Movement",
    description: "Error during GI/GR posting: 'Valuation class not found' or account determination error.",
    resolution: "Verify that the correct Valuation Class is maintained in the Material Master Accounting 1 view (MM03). Contact the FI team if the GL account assignment is missing.",
    tcode: "MM03"
  },
  {
    id: 4, severity: "warning", title: "Activity Price Missing – Costing Error",
    description: "Confirmation fails with costing error or zero activity costs.",
    resolution: "Ensure Standard Cost for the material is updated in the Costing view. Run a cost estimate (CK11N) and mark/release it before confirming the order.",
    tcode: "CK11N"
  },
  {
    id: 5, severity: "error", title: "Goods Movement Failed – Stock Deficit",
    description: "Goods Issue (261) fails for one or more components due to insufficient stock.",
    resolution: "Procure or transfer missing components to the production storage location. Reprocess failed goods movements manually via COGI after stock is available.",
    tcode: "COGI"
  },
  {
    id: 6, severity: "info", title: "Planned Order Not Visible After MD16",
    description: "After converting a planned order to production order, the planned order disappears from MRP.",
    resolution: "This is expected SAP behaviour. Planned Orders are permanently deleted upon conversion. Search for the resulting Production Order using CO03 (Display Production Order).",
    tcode: "CO03"
  },
];

export const plants = ["All Plants", "SM01", "PU01"];
export const statuses = ["All Status", "Created", "Released", "Confirmed", "TECO", "Delayed"];
