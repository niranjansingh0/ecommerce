const nodemailer = require("nodemailer");

const createTransport = () => {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return nodemailer.createTransport({ jsonTransport: true });
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

const sendOrderConfirmation = async ({ to, order }) => {
  const transport = createTransport();
  const items = order.orderItems
    .map((item) => `${item.name} x ${item.quantity} - INR ${item.price}`)
    .join("\n");

  await transport.sendMail({
    from: process.env.SMTP_FROM || "store@example.com",
    to,
    subject: `Order confirmed #${order._id}`,
    text: `Thanks for your order.\n\nItems:\n${items}\n\nTotal: INR ${order.totalPrice}\nStatus: ${order.status}`,
  });
};

module.exports = { sendOrderConfirmation };
