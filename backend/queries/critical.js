export const criticalQuery = (filter) => {
  let conditions = [];
  let values = [];

  // FILTER CLUSTER (WAJIB PAKAI b.cluster)
  if (filter.cluster) {
    values.push(filter.cluster);
    conditions.push(`"cluster" = $${values.length}`);
  }

  // FILTER DATE RANGE
  if (filter.startDate && filter.endDate) {
    values.push(filter.startDate);
    values.push(filter.endDate);

    conditions.push(`
      DATE(
        timestamp '1899-12-30'
        + replace("First Occurred (NT)", ',', '.')::numeric * interval '1 day'
      ) <= $${values.length}
      AND
      DATE(
        timestamp '1899-12-30'
        + replace("Last Occurred (NT)", ',', '.')::numeric * interval '1 day'
      ) >= $${values.length - 1}
    `);
  }

  const whereClause = conditions.length
    ? `WHERE ${conditions.join(" AND ")}`
    : "";

  return {
    text: `
        select * from (select distinct "cluster","Alarm Source" as sitename,"towerid","Name","Severity","Clearance Status" as status,
            timestamp '1899-12-30' 
            + replace("First Occurred (NT)", ',', '.')::numeric * interval '1 day' AS first_ts,
            
            timestamp '1899-12-30' 
            + replace("Last Occurred (NT)", ',', '.')::numeric * interval '1 day' AS last_ts
        FROM "all".alarm a left join "sitelist".celllist_4g_master b
        on b."towerid" = a."TID" where "Severity" = 'Critical')
        ${whereClause}
      ORDER BY status desc
    `,
    values
  };
};