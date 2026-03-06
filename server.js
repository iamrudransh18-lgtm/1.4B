
const express = require("express");
const cors = require("cors");
const Redis = require("ioredis");

const bookingRoutes = require("./routes/bookingRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Redis connection
const redis = new Redis();

app.set("redis", redis);

// Initial seats
const TOTAL_SEATS = 100;
app.set("TOTAL_SEATS", TOTAL_SEATS);

app.get("/", (req,res)=>{
    res.send("Concurrent Ticket Booking API Running");
});

app.use("/api/book", bookingRoutes);

const PORT = 3000;

app.listen(PORT, ()=>{
    console.log("Booking system running on port 3000");
});
