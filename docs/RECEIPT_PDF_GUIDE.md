# Basic instructions for generating a PDF receipt (client-side)

This example uses jspdf to render a simple receipt. Replace with a server-generated PDF if you need signed receipts or tamper-evident documents.

import jsPDF from 'jspdf'

export function downloadReceiptPDF(htmlElementId: string, filename = 'receipt.pdf') {
  const doc = new jsPDF({ unit: 'px', format: 'a4' })
  // For production you might convert the HTML node to canvas and add image or use server PDF generation
  doc.text('Receipt', 20, 20)
  doc.save(filename)
}
