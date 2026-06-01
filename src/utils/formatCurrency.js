/**
 * Format currency to Vietnamese format
 * @param {number} amount - The amount to format
 * @returns {string} Formatted currency string (e.g., "1,500,000 đ")
 */
export const formatCurrency = (amount) => {
  if (amount === null || amount === undefined) {
    return '0 đ';
  }
  return new Intl.NumberFormat('vi-VN').format(amount) + ' đ';
};

/**
 * Format currency with custom suffix
 * @param {number} amount - The amount to format
 * @param {string} suffix - Custom suffix (default: ' đ')
 * @returns {string} Formatted currency string
 */
export const formatCurrencyCustom = (amount, suffix = ' đ') => {
  if (amount === null || amount === undefined) {
    return '0' + suffix;
  }
  return new Intl.NumberFormat('vi-VN').format(amount) + suffix;
};

/**
 * Parse formatted currency string back to number
 * @param {string} formattedAmount - The formatted currency string
 * @returns {number} Parsed number
 */
export const parseCurrency = (formattedAmount) => {
  if (!formattedAmount) return 0;
  const cleaned = formattedAmount.replace(/[^\d]/g, '');
  return parseInt(cleaned, 10) || 0;
};

export default formatCurrency;
