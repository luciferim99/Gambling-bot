const mongoose = require("mongoose");
const { mongoUri } = require("./config");

module.exports = async () => {
  try {
    await mongoose.connect(mongoUri);

    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error("❌ MongoDB Error");
    console.error(err);

    process.exit(1);
  }
};