// Helper function to format dates for MySQL
export function formatDateForDB(date: Date | string): string {
  if (!date) return "";
  const d = new Date(date);
  // Use timezone-safe date formatting to avoid UTC conversion issues
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`; // Returns YYYY-MM-DD format
}
