/**
 * Client-side CSV Exporter Utility
 * Formats structured tabular data and triggers a browser download.
 */
export function exportToCsv(filename, columns, data) {
  if (!data || !data.length) {
    alert("No data available to export.");
    return;
  }

  const headerRow = columns.map((col) => `"${col.label.replace(/"/g, '""')}"`).join(",");
  
  const bodyRows = data.map((item) => {
    return columns
      .map((col) => {
        let val = "";
        if (typeof col.key === "function") {
          val = col.key(item);
        } else if (item[col.key] !== undefined && item[col.key] !== null) {
          val = item[col.key];
        }
        val = String(val).replace(/"/g, '""');
        return `"${val}"`;
      })
      .join(",");
  });

  const csvContent = "\uFEFF" + [headerRow, ...bodyRows].join("\r\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `${filename}_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
