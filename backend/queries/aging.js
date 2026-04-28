export const agingQuery = (filter) => {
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
      SELECT DISTINCT "cluster", "Alarm Source" as sitename, "towerid", "Name", "Severity",
    first_ts,
    last_ts,
    aging,
    -- Menggunakan justify_interval agar hitungan hari normal (tidak ribuan)
    TO_CHAR(justify_interval(aging), 'DD "day" HH24 "hour" MI "minutes" SS "second"') AS aging_text
FROM (
    SELECT "cluster", "Alarm Source", "towerid", "Name", "Severity",
        first_ts,
        last_ts,
        (last_ts - first_ts) AS aging
    FROM (
        SELECT b."cluster", a."Alarm Source", a."TID" as "towerid", a."Name", a."Severity",
            timestamp '1899-12-30' + replace(a."First Occurred (NT)", ',', '.')::numeric * interval '1 day' AS first_ts,
            timestamp '1899-12-30' + replace(a."Last Occurred (NT)", ',', '.')::numeric * interval '1 day' AS last_ts
        FROM "all".alarm a 
        LEFT JOIN "sitelist".celllist_4g_master b ON b."towerid" = a."TID"
        ${whereClause}
    ) s
) t

      

      ORDER BY aging desc limit 10
    `,
    values
  };
};