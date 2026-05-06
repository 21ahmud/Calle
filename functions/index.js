const functions = require("firebase-functions");
const admin = require("firebase-admin");
const twilio = require("twilio");

admin.initializeApp();

exports.notifyNewOrder = functions.firestore
  .document("orders/{orderId}")
  .onCreate(async (snap, context) => {
    const order = snap.data();
    const orderId = context.params.orderId;

const accountSid = functions.config().twilio.sid;
    const authToken = functions.config().twilio.token;
    const client = twilio(accountSid, authToken);

    await client.messages.create({
      from: "whatsapp:+14155238886",
      to: "whatsapp:+201118634437",
      contentSid: "HXcea1012fd4a1fe86aabac3c7eb89367e",
      contentVariables: JSON.stringify({
        "1": orderId.slice(0, 8),
        "2": order.customerName || "Customer",
        "3": `$${order.total?.toFixed(2)}`,
        "4": order.customerEmail || "N/A",
      }),
    });

    console.log(`WhatsApp sent for order ${orderId}`);
  });