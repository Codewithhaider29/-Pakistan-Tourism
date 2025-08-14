export const formatDate = (dateString, locale = "en-PK") => {
    const date = new Date(dateString);
    return date.toLocaleDateString(locale, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };
  
  // Example usage:
  // formatDate("2025-03-21") -> "March 21, 2025"
  