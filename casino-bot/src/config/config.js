require("dotenv").config();

module.exports = {
  token: process.env.DISCORD_TOKEN,
  mongoUri: process.env.MONGO_URI,

  prefix: process.env.PREFIX || "!",

  ownerId: process.env.OWNER_ID,
  guildId: process.env.GUILD_ID,

  ADMIN_IDS: [
        "1069940476880359514",
        "1109145571043836024"
  ],

  roles: {
    vip: "1516839839616467006",
    gambler: "1516839865378148505",
    fastcd: "1516839938920812554",
    lucky: "1516839899716653136"
  },

  economy: {
    startingBalance: 0,

    dailyMin: 10000,
    dailyMax: 15000,

    hourlyMin: 1000,
    hourlyMax: 2000,

    workMin: 500,
    workMax: 3000
  },

  cooldowns: {
    daily: 86400000,
    hourly: 3600000,
    work: 1800000,
    superslots: 20000,
    superslotsFast: 5000
  }
};