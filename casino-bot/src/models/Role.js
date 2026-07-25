const mongoose = require("mongoose");

const RoleSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true
  },

  roleType: {
    type: String,
    enum: [
      "VIP",
      "GAMBLER",
      "FASTCD",
      "LUCKY"
    ],
    required: true
  },

  expiresAt: {
    type: Date,
    required: true
  }
});

module.exports = mongoose.model("Role", RoleSchema);