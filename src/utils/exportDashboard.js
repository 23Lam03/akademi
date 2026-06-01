/**
 * Dashboard Export Utilities
 * Mock functions for exporting dashboard data
 */

export const exportDashboardPDF = async (data = {}) => {
  console.log('Starting PDF export with data:', data);
  
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('PDF export completed');
      resolve({ success: true, message: 'Xuất file PDF thành công!' });
    }, 1500);
  });
};

export const exportDashboardExcel = async (data = {}) => {
  console.log('Starting Excel export with data:', data);
  
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Excel export completed');
      resolve({ success: true, message: 'Xuất file Excel thành công!' });
    }, 1500);
  });
};

export const generateDashboardReport = (data = {}) => {
  const report = {
    generatedAt: new Date().toISOString(),
    ...data,
  };
  
  return report;
};
