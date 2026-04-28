export const clearanceQuery = (filter) => {
  let conditions = [];
  let values = [];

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
      SELECT "Severity" as severity,"Clearance Status" as clearance_status, COUNT(*) total
      FROM 
      (
      SELECT distinct "cluster","Alarm Source","towerid","Name","Severity","Clearance Status",
    first_ts,
    last_ts,
    diff AS aging,
    CONCAT(
        EXTRACT(DAY FROM diff), ' day ',
        EXTRACT(HOUR FROM diff), ' hour ',
        EXTRACT(MINUTE FROM diff), ' minutes ',
        FLOOR(EXTRACT(SECOND FROM diff)), ' second'
    ) AS aging_text
FROM (
    SELECT "cluster","Alarm Source","towerid","Name","Severity","Clearance Status",
        first_ts,
        last_ts,
        last_ts - first_ts AS diff
    FROM (
        SELECT "cluster","Alarm Source","towerid","Name","Severity","Clearance Status",
            timestamp '1899-12-30' 
            + replace("First Occurred (NT)", ',', '.')::numeric * interval '1 day' AS first_ts,
            
            timestamp '1899-12-30' 
            + replace("Last Occurred (NT)", ',', '.')::numeric * interval '1 day' AS last_ts
        FROM "all".alarm a left join "sitelist".celllist_4g_master b
        on b."towerid" = a."TID" --where cluster = 'H_32.73_CL24_Kota Bandung'
    ) s
) t
ORDER BY diff desc
      )
      GROUP BY "Severity","Clearance Status"
    `,
    values
  };
};