const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

// FORCE dotenv to load .env from Backend folder
dotenv.config({ path: path.resolve(__dirname, ".env") });

const connectDB = require("./config/db");

// DEBUG (temporary – remove after success)
console.log("MONGO_URI =", process.env.MONGO_URI);

// Connect to database
connectDB();


//initialize express app
const app = express();

//Middleware
app.use(cors());
app.use(express.json());

//Routes
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/categories', require('./routes/categoryRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use("/api/cart", require("./routes/cartRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"), {
    setHeaders: (res) => {
      res.set("Access-Control-Allow-Origin", "*");
    }
  })
);



//Test route
app.get("/", (req,res) => {
    res.send("Retail Shop Management Backend System is Running");
});

app.get("/test", (req, res) => {
  res.json({ message: "Test route working" });
});


//server
const PORT = process.env.PORT ||5000;
app.listen(PORT, () =>{
    console.log(`🚀 Server is running on port ${PORT}`);

    
});