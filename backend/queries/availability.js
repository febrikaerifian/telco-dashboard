export const availabilityQuery = (filter) => {
  let conditions = [];
  let values = [];

  // FILTER CLUSTER (WAJIB PAKAI b.cluster)
  if (filter.cluster) {
    values.push(filter.cluster);
    conditions.push(`b."cluster" = $${values.length}`);
  }

  // FILTER DATE RANGE
  if (filter.startDate && filter.endDate) {
    values.push(filter.startDate);
    values.push(filter.endDate);

    conditions.push(`
      DATE(
        timestamp '1899-12-30'
        + replace(a."First Occurred (NT)", ',', '.')::numeric * interval '1 day'
      ) <= $${values.length}
      AND
      DATE(
        timestamp '1899-12-30'
        + replace(a."Last Occurred (NT)", ',', '.')::numeric * interval '1 day'
      ) >= $${values.length - 1}
    `);
  }

  const whereClause = conditions.length
    ? `WHERE ${conditions.join(" AND ")}`
    : "";

  return {
    text: `
 select distinct "cluster","Alarm Source" as sitename,"Tower_ID" as towerid,"Name","Severity","MOEntity" as cellname,round("4G_NAV_KPI(%)",2) as avail,datetime,
       timestamp '1899-12-30' 
            + replace("First Occurred (NT)", ',', '.')::numeric * interval '1 day' AS first_ts,
            
            timestamp '1899-12-30' 
            + replace("Last Occurred (NT)", ',', '.')::numeric * interval '1 day' AS last_ts,"Clearance Status" as clearance
 FROM "all".alarm a join "all".dm_cell_hour_4g b
 on "MOEntity" = "CELL Name"
 and
 (timestamp '1899-12-30' 
            + replace("First Occurred (NT)", ',', '.')::numeric * interval '1 day')::date = "date"
            and "date" = '2026-04-21' --and "Tower_ID" = 'JAW-JB-IDM-1138'
and  "4G_NAV_KPI(%)" < 95 and  "4G_NAV_KPI(%)" > 0 
order by avail
    `,
    values
  };
};