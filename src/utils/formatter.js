export const formatPrice = (price) => {
  if (!price) return "$0.00";
  if (price < 0.01) return "$" + price.toExponential(2);
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
};

export const formatMarketCap = (marketCap) => {
  if (!marketCap) return "N/A";
  if (marketCap >= 1e12) return `$${(marketCap / 1e12).toFixed(2)}T`;
  if (marketCap >= 1e9) return `$${(marketCap / 1e9).toFixed(2)}B`;
  if (marketCap >= 1e6) return `$${(marketCap / 1e6).toFixed(2)}M`;
  if (marketCap >= 1e3) return `$${(marketCap / 1e3).toFixed(2)}K`;
  return `$${Math.round(marketCap).toLocaleString()}`;
};

export const formatPercentage = (percent) => {
  if (percent === null || percent === undefined) return "0.00%";
  return `${percent.toFixed(2)}%`;
};