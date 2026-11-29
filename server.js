const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
connectDB();

let isConnected = false;

async function connectToMongoDB(){
  try{
    await mongoose.connect(process.env.MONGO_URI,{
      useNewUrlParser:true,
      useUnifiedTopology:true
    });
    isConnected =true;
    console.log('Connected to MongoDB');

  }catch(error){
    console.error('Error connectin to mongoDB:', error);
  }
} 
 // add middleware

app.use((req, res, next) => {
  if (!isConnected) {
      connectToMongoDB();
  }
  next();
});

// app.use('/api/events', eventRoutes);
// app.use('/api/notifications', notificationRoutes);

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });


// Student Routes
app.use("/api/students", require("./routes/studentRoutes"));
// User Auth
app.use("/api/auth", require("./routes/authRoutes"));

// Home Route
app.get("/", (req, res) => {
  res.send("Student Management API is Running");
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
// do not use app.listen() in vercel
module.exports = app
