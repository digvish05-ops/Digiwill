//after starting server this is the first where env file loads and port listenng
require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    console.error("JWT_SECRET must contain at least 32 characters.");
    process.exit(1);
  }

  await connectDB();

  app.listen(PORT, () => {
    console.log(`DigiWill server running on port ${PORT}`);
  });
};

startServer();
