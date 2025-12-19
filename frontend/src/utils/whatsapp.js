export const sendWhatsAppInquiry = (data) => {
  const message = `
🏫 *New Product Inquiry - Bansal Industries*

*Customer:* ${data.customerName}
*Institution:* ${data.institutionName}
*Phone:* ${data.phone}
*Email:* ${data.email || 'Not provided'}
*Product:* ${data.productName}
*Quantity:* ${data.quantity}
*Delivery Timeline:* ${data.deliveryTimeline || 'Not specified'}

*Inquiry ID:* ${data.inquiryId}
*Date:* ${new Date().toLocaleDateString()}

${data.customization ? `*Additional Requirements:* ${data.customization}` : ''}
  `.trim();

  const whatsappNumber = '919876543210'; // Replace with actual number
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank');
};

export const sendWhatsAppMessage = (phone, message) => {
  const whatsappUrl = `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank');
};

export const getWhatsAppLink = (message = 'Hello! I would like to inquire about your products.') => {
  const whatsappNumber = '919876543210';
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
};
