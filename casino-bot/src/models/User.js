const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  userId: {
    type: String,
    unique: true,
    required: true
  },

  balance: {
    type: Number,
    default: 0
  },

  bank: {
    type: Number,
    default: 0
  },

  totalWon: {
    type: Number,
    default: 0
  },

  totalLost: {
    type: Number,
    default: 0
  },

  biggestWin: {
    type: Number,
    default: 0
  },

  gamesPlayed: {
    type: Number,
    default: 0
  },

  dailyCooldown: {
    type: Number,
    default: 0
  },

  hourlyCooldown: {
    type: Number,
    default: 0
  },

  workCooldown: {
    type: Number,
    default: 0
  },

  lastSuperSlots: {
    type: Number,
    default: 0
  }, 

  gamesWon: {
      type: Number,
      default: 0
  },

  gamesLost: {
      type: Number,
      default: 0
  },

  currentStreak: {
      type: Number,
      default: 0
  },

  bestStreak: {
      type: Number,
      default: 0
  },

  favoriteGame: {
      type: String,
      default: "None"
  }
});

module.exports = mongoose.model("User", UserSchema);