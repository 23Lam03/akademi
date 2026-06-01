import { formatCurrency } from './formatCurrency';

/**
 * Export finance data to Excel format (mock implementation)
 * @param {Object} finance - Finance data
 * @param {Array} payments - Payments data
 */
export const exportFinanceExcel = (finance, payments) => {
  console.log('Exporting finance to Excel...', { finance, payments });
  
  // In real implementation, this would use a library like xlsx
  const data = {
    finance,
    payments,
    exportDate: new Date().toISOString(),
    exportType: 'excel'
  };
  
  // Mock: Create downloadable blob
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `finance_export_${Date.now()}.xlsx`;
  link.click();
  URL.revokeObjectURL(url);
};

/**
 * Export finance data to PDF format (mock implementation)
 * @param {Object} finance - Finance data
 * @param {Array} payments - Payments data
 */
export const exportFinancePDF = (finance, payments) => {
  console.log('Exporting finance to PDF...', { finance, payments });
  
  // In real implementation, this would use a library like jsPDF
  const content = `
    BÁO CÁO TÀI CHÍNH
    ==================
    Ngày xuất: ${new Date().toLocaleDateString('vi-VN')}
    
    Tổng thu: ${formatCurrency(finance?.totalIncome || 0)}
    Tổng chi: ${formatCurrency(finance?.totalExpense || 0)}
    Số dư: ${formatCurrency((finance?.totalIncome || 0) - (finance?.totalExpense || 0))}
    
    Số lần thanh toán: ${payments?.length || 0}
  `;
  
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `finance_report_${Date.now()}.pdf`;
  link.click();
  URL.revokeObjectURL(url);
};

/**
 * Export finance data to CSV format
 * @param {Object} finance - Finance data
 * @param {Array} payments - Payments data
 */
export const exportFinanceCSV = (finance, payments) => {
  console.log('Exporting finance to CSV...', { finance, payments });
  
  const headers = ['Mã', 'Loại', 'Số tiền', 'Mô tả', 'Ngày'];
  const rows = payments?.map(p => [
    p.id,
    p.type || 'payment',
    p.amount,
    p.description || '',
    p.date || ''
  ]) || [];
  
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n');
  
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `finance_export_${Date.now()}.csv`;
  link.click();
  URL.revokeObjectURL(url);
};

/**
 * Export invoice to PDF
 * @param {Object} invoice - Invoice data
 * @param {Object} student - Student data
 */
export const exportInvoicePDF = (invoice, student) => {
  console.log('Exporting invoice to PDF...', { invoice, student });
  
  const content = `
    HÓA ĐƠN
    ========
    Mã hóa đơn: ${invoice?.invoiceNumber || 'N/A'}
    Ngày tạo: ${invoice?.createdDate || 'N/A'}
    Hạn thanh toán: ${invoice?.dueDate || 'N/A'}
    
    Học sinh: ${student?.fullName || invoice?.studentName || 'N/A'}
    Lớp: ${student?.className || 'N/A'}
    
    Tổng tiền: ${formatCurrency(invoice?.totalAmount || 0)}
    Đã thanh toán: ${formatCurrency(invoice?.paidAmount || 0)}
    Còn nợ: ${formatCurrency((invoice?.totalAmount || 0) - (invoice?.paidAmount || 0))}
    
    Trạng thái: ${invoice?.status || 'N/A'}
  `;
  
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `invoice_${invoice?.invoiceNumber || Date.now()}.pdf`;
  link.click();
  URL.revokeObjectURL(url);
};

/**
 * Export receipt to PDF
 * @param {Object} receipt - Receipt data
 * @param {Object} student - Student data
 */
export const exportReceiptPDF = (receipt, student) => {
  console.log('Exporting receipt to PDF...', { receipt, student });
  
  const content = `
    BIÊN LAI THU TIỀN
    =================
    Mã biên lai: ${receipt?.receiptNumber || 'N/A'}
    Ngày thu: ${receipt?.receiptDate || 'N/A'}
    
    Học sinh: ${student?.fullName || receipt?.studentName || 'N/A'}
    Lớp: ${receipt?.className || student?.className || 'N/A'}
    
    Số tiền: ${formatCurrency(receipt?.amount || 0)}
    Phương thức: ${receipt?.paymentMethod || 'N/A'}
    Mã giao dịch: ${receipt?.transactionCode || 'N/A'}
    
    Người thu: ${receipt?.collectedBy || 'N/A'}
    Nội dung: ${receipt?.description || 'N/A'}
  `;
  
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `receipt_${receipt?.receiptNumber || Date.now()}.pdf`;
  link.click();
  URL.revokeObjectURL(url);
};

/**
 * Export debt report to PDF
 * @param {Array} debts - List of debts
 */
export const exportDebtReportPDF = (debts) => {
  console.log('Exporting debt report to PDF...', debts);
  
  const totalDebt = debts?.reduce((sum, d) => sum + (d.remaining || 0), 0) || 0;
  
  const content = `
    BÁO CÁO CÔNG NỢ
    ================
    Ngày xuất: ${new Date().toLocaleDateString('vi-VN')}
    
    Tổng số nợ: ${formatCurrency(totalDebt)}
    Số học sinh nợ: ${debts?.length || 0}
    
    Chi tiết:
    ${debts?.map(d => `- ${d.studentName || d.studentId}: ${formatCurrency(d.remaining || 0)}`).join('\n') || 'Không có công nợ'}
  `;
  
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `debt_report_${Date.now()}.pdf`;
  link.click();
  URL.revokeObjectURL(url);
};

export default {
  exportFinanceExcel,
  exportFinancePDF,
  exportFinanceCSV,
  exportInvoicePDF,
  exportReceiptPDF,
  exportDebtReportPDF
};
