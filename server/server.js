require("dotenv").config();

const express = require("express");
const cors = require("cors");
const PORT = process.env.PORT || 5000;

const { connectDB, getDB } = require("./database");

const {
  get_order_details,
  cancel_order,
  transfer_to_human,
} = require("./tools");

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  })
);

app.use(express.json({ limit: "100kb" }));

// HEALTH CHECK
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Aria backend is running.",
  });
});

// DATABASE CHECK
app.get("/api/db-check", async (req, res, next) => {
  try {
    await getDB().command({ ping: 1 });

    res.json({
      success: true,
      database: "MongoDB",
      message: "Database connected successfully.",
    });
  } catch (error) {
    next(error);
  }
});

// ORDER LOOKUP
app.post("/api/orders/lookup", async (req, res, next) => {
  try {
    const result = await get_order_details(
      req.body.orderId,
      req.body.phoneLast4
    );

    res.status(result.success ? 200 : 400).json(result);
  } catch (error) {
    next(error);
  }
});

// ORDER CANCELLATION
app.post("/api/orders/cancel", async (req, res, next) => {
  try {
    const result = await cancel_order(
      req.body.orderId,
      req.body.phoneLast4,
      req.body.confirmed
    );

    res.status(result.success ? 200 : 400).json(result);
  } catch (error) {
    next(error);
  }
});

// HUMAN HANDOFF
app.post("/api/handoff", async (req, res, next) => {
  try {
    const result = await transfer_to_human(
      req.body.customer,
      req.body.orderId,
      req.body.reason,
      req.body.summary
    );

    res.status(result.success ? 201 : 400).json(result);
  } catch (error) {
    next(error);
  }
});

// VIEW ORDERS
app.get("/api/orders", async (req, res, next) => {
  try {
    const orders = await getDB()
      .collection("orders")
      .find(
        {},
        {
          projection: { phone_last4: 0 },
        }
      )
      .sort({ order_id: 1 })
      .toArray();

    res.json(orders);
  } catch (error) {
    next(error);
  }
});

// Save a completed call
app.post("/api/calls", async (req, res, next) => {
  try {
    const db = getDB();

    const {
      call_id,
      customer,
      intent,
      language,
      status,
    } = req.body;

    if (!call_id || !customer || !intent || !language || !status) {
      return res.status(400).json({
        success: false,
        message: "Missing required call details.",
      });
    }

    const call = {
      call_id,
      customer,
      intent,
      language,
      status,
      created_at: new Date(),
    };

    await db.collection("calls").insertOne(call);

    res.status(201).json({
      success: true,
      message: "Call saved successfully.",
      call,
    });
  } catch (error) {
    next(error);
  }
});

// Get call history
app.get("/api/calls", async (req, res, next) => {
    try {
      const db = getDB();
  
      const calls = await db
        .collection("calls")
        .find({})
        .sort({ _id: -1 })
        .toArray();
  
      res.json({
        success: true,
        calls,
      });
    } catch (error) {
      next(error);
    }
  });

// VIEW HANDOFFS
app.get("/api/handoffs", async (req, res, next) => {
  try {
    const handoffs = await getDB()
      .collection("handoffs")
      .find()
      .sort({ created_at: -1 })
      .toArray();

    res.json(handoffs);
  } catch (error) {
    next(error);
  }
});

// ERROR HANDLER
app.use((err, req, res, next) => {
  console.error("Server error:", err.message);

  res.status(500).json({
    success: false,
    message: "An internal server error occurred.",
  });
});

// START SERVER
async function startServer() {
  try {
    await connectDB();


    app.listen(PORT, () => {
      console.log(`Aria backend running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
}

startServer();
