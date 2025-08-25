// Helper function to format dates for MySQL
export function formatDateForDB(date: Date | string): string {
  if (!date) return "";
  const d = new Date(date);
  return d.toISOString().split("T")[0]; // Returns YYYY-MM-DD format
}
