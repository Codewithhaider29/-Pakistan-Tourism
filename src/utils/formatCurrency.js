export const formatCurrency = (amount, currency = "PKR") => {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency,
      minimumFractionDigits: 0,
    }).format(amount);
  };
  
  // Example usage:
  // formatCurrency(5000) -> "₨5,000"
  