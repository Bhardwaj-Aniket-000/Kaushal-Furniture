import { format } from 'date-fns';

export const exportToCSV = (data, filename = 'export') => {
  if (!data || data.length === 0) {
    alert('No data to export');
    return;
  }

  // Get headers from first object
  const headers = Object.keys(data[0]);
  
  // Create CSV content
  let csvContent = headers.join(',') + '\n';
  
  data.forEach(row => {
    const values = headers.map(header => {
      const value = row[header];
      // Handle values with commas or quotes
      if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
        return `"${value.replace(/"/g, '""')}"`;
      }
      return value || '';
    });
    csvContent += values.join(',') + '\n';
  });

  // Create blob and download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}_${format(new Date(), 'yyyy-MM-dd')}.csv`);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToPDF = (data, title = 'Report') => {
  // For PDF export, we'll create a printable HTML page
  const printWindow = window.open('', '', 'height=600,width=800');
  
  let tableRows = '';
  if (data && data.length > 0) {
    const headers = Object.keys(data[0]);
    
    tableRows = `
      <thead>
        <tr style="background: linear-gradient(to right, #1E3A8A, #2563EB); color: white;">
          ${headers.map(h => `<th style="padding: 12px; text-align: left; border: 1px solid #ddd;">${h}</th>`).join('')}
        </tr>
      </thead>
      <tbody>
        ${data.map(row => `
          <tr style="border-bottom: 1px solid #ddd;">
            ${headers.map(h => `<td style="padding: 10px; border: 1px solid #ddd;">${row[h] || ''}</td>`).join('')}
          </tr>
        `).join('')}
      </tbody>
    `;
  }

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>${title}</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          margin: 20px;
        }
        .header {
          text-align: center;
          margin-bottom: 30px;
          border-bottom: 3px solid #1E3A8A;
          padding-bottom: 20px;
        }
        .header h1 {
          color: #1E3A8A;
          margin: 0;
        }
        .header p {
          color: #666;
          margin: 5px 0;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 20px;
        }
        .footer {
          margin-top: 40px;
          text-align: center;
          font-size: 12px;
          color: #666;
          border-top: 2px solid #1E3A8A;
          padding-top: 20px;
        }
        @media print {
          button { display: none; }
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Bansal Industries</h1>
        <p>Quality School Furniture Manufacturer</p>
        <p><strong>${title}</strong></p>
        <p>Generated on: ${format(new Date(), 'dd MMMM yyyy, hh:mm a')}</p>
      </div>
      
      <table>
        ${tableRows}
      </table>
      
      <div class="footer">
        <p><strong>Bansal Industries</strong></p>
        <p>Shergarh Rd, Gali Number # 01/02, Kaithal, Haryana -136027</p>
        <p>Phone: +91-9541346001 | Email: info@bansalindustries.com</p>
        <p>© 2025 Bansal Industries. Designed by Larawans Digital Agency, All rights reserved.</p>
      </div>
      
      <div style="text-align: center; margin-top: 20px;">
        <button onclick="window.print()" style="background: #1E3A8A; color: white; padding: 10px 30px; border: none; border-radius: 5px; cursor: pointer; font-size: 16px;">
          Print / Save as PDF
        </button>
      </div>
    </body>
    </html>
  `;

  printWindow.document.write(htmlContent);
  printWindow.document.close();
};
