export const contact = {
  phone: '[TELÉFONO]',
  whatsapp: '[WHATSAPP]',
  address: '[DIRECCIÓN]',
  email: '[CORREO]',
  hours: '[HORARIO]',
  whatsappMessage: (fields: {
    product: string;
    type: string;
    color: string;
    size: string;
    quantity: string;
    printing: string;
  }) =>
    `Hola Recordplast, quiero pedir una cotización de bolsas de plástico:%0A` +
    `- Producto: ${fields.product}%0A` +
    `- Tipo: ${fields.type}%0A` +
    `- Color: ${fields.color}%0A` +
    `- Medida: ${fields.size}%0A` +
    `- Cantidad: ${fields.quantity}%0A` +
    `- Impresión: ${fields.printing}%0A` +
    `¿Podrían enviarme precio y tiempos de entrega?`,
};
