
const { getDB } = require("./database");

// TOOL 1: GET ORDER DETAILS
async function get_order_details(orderId, phoneLast4) {
  if (!orderId || !/^\d{4}$/.test(String(phoneLast4 || ""))) {
    return {
      success: false,
      message: "Valid order ID and four phone digits are required."
    };
  }

  const db = getDB();

  const order = await db.collection("orders").findOne({
    order_id: String(orderId).trim().toUpperCase(),
    phone_last4: String(phoneLast4)
  });

  if (!order) {
    return {
      success: false,
      message: "Order not found or phone verification failed."
    };
  }

  const { phone_last4, _id, ...safeOrder } = order;

  return {
    success: true,
    verified: true,
    order: safeOrder
  };
}


// TOOL 2: CANCEL ORDER
async function cancel_order(orderId, phoneLast4, confirmed) {
  if (!confirmed) {
    return {
      success: false,
      message: "Customer confirmation is required."
    };
  }

  if (!orderId || !/^\d{4}$/.test(String(phoneLast4 || ""))) {
    return {
      success: false,
      message: "Valid order ID and phone digits are required."
    };
  }

  const db = getDB();

  const result = await db.collection("orders").updateOne(
    {
      order_id: String(orderId).trim().toUpperCase(),
      phone_last4: String(phoneLast4),
      status: "Processing"
    },
    {
      $set: { status: "Cancelled" }
    }
  );

  if (result.modifiedCount !== 1) {
    return {
      success: false,
      message: "Cancellation unavailable. Verify the order and check its status."
    };
  }

  return {
    success: true,
    order_id: String(orderId).trim().toUpperCase(),
    status: "Cancelled",
    message: "Order successfully cancelled."
  };
}


// TOOL 3: TRANSFER TO HUMAN
async function transfer_to_human(customer, orderId, reason, summary) {
  if (!reason || !summary) {
    return {
      success: false,
      message: "Handoff reason and summary are required."
    };
  }

  const db = getDB();

  const result = await db.collection("handoffs").insertOne({
    customer: customer || "Unknown customer",
    order_id: orderId || null,
    reason,
    summary,
    created_at: new Date()
  });

  return {
    success: true,
    handoff_id: result.insertedId.toString(),
    message: "Customer successfully transferred to human support."
  };
}

module.exports = {
  get_order_details,
  cancel_order,
  transfer_to_human
};
