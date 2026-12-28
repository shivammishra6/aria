
const { MongoClient } = require("mongodb");

const client = new MongoClient(process.env.MONGODB_URI);

let db;

const orders = [
  {
    order_id: "ORD-101",
    customer: "Priya Sharma",
    phone_last4: "4321",
    item: "Vitamin C Serum (30ml)",
    value: "₹699 Prepaid",
    status: "Out for Delivery",
    notes: "BlueDart BD-982103. Expected by 6 PM today."
  },
  {
    order_id: "ORD-102",
    customer: "Rahul Verma",
    phone_last4: "8890",
    item: "Hydrating Sunscreen SPF 50",
    value: "₹499 Prepaid",
    status: "Delivered",
    notes: "Delhivery DL-441029. Delivered 14 days ago."
  },
  {
    order_id: "ORD-103",
    customer: "Ananya Patel",
    phone_last4: "1177",
    item: "Green Tea Face Wash + Toner",
    value: "₹850 COD",
    status: "Processing",
    notes: "Ordered 3 hours ago."
  },
  {
    order_id: "ORD-104",
    customer: "Karan Mehta",
    phone_last4: "5602",
    item: "Night Repair Cream",
    value: "₹1,250 Prepaid",
    status: "Delivered",
    notes: "BlueDart BD-982377. Delivered 3 days ago."
  },
  {
    order_id: "ORD-105",
    customer: "Sneha Iyer",
    phone_last4: "7345",
    item: "Skincare Gift Box",
    value: "₹2,799 Prepaid",
    status: "Shipped",
    notes: "Delhivery DL-441506. Expected in 2 days."
  },
  {
    order_id: "ORD-106",
    customer: "Imran Khan",
    phone_last4: "2468",
    item: "Rose Toner (glass bottle)",
    value: "₹450 COD",
    status: "Delivered",
    notes: "BlueDart BD-982410. Delivered yesterday."
  }
];

async function connectDB() {
  await client.connect();

  db = client.db(process.env.DB_NAME || "aria_voice_agent");

  await db.collection("orders").createIndex(
    { order_id: 1 },
    { unique: true }
  );

  await db.collection("handoffs").createIndex(
    { created_at: -1 }
  );

  await db.collection("calls").createIndex(
    { call_id: 1 },
    { unique: true }
  );

  for (const order of orders) {
    await db.collection("orders").updateOne(
      { order_id: order.order_id },
      { $setOnInsert: order },
      { upsert: true }
    );
  }

  console.log("MongoDB connected successfully!");
  console.log("Aria database initialized.");
}

function getDB() {
  if (!db) {
    throw new Error("Database is not connected.");
  }

  return db;
}

module.exports = {
  connectDB,
  getDB
};
