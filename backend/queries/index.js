import { agingQuery } from "./aging.js";
import { summaryQuery } from "./summary.js";
import { alarmnameQuery } from "./naming.js";
import { criticalQuery } from "./critical.js";
import { availabilityQuery } from "./availability.js";
import { clearanceQuery } from "./clearance.js";

export const queryRegistry = {
  aging: agingQuery,
  summary: summaryQuery,
  alarmname: alarmnameQuery,
  critical: criticalQuery,
  availability: availabilityQuery,
  clearance: clearanceQuery,
  // 👉 Tambah query baru cukup di sini
  // newPanel: newPanelQuery
};