// src/commands/fun/durr.js

module.exports = {
    name: "durr",
    aliases: [],

    async execute(message) {

        const durrs = [
            "durr",
            "DURRRRR",
            "🤪 durr moment",
            "🧠 brain.exe stopped working",
            "⚠️ durr detected",
            "🙃 maximum durr",
            "💀 certified durr",
            "🤡 durr level 100",
            "🚨 emergency durr",
            "🎯 mission failed successfully"
        ];

        const randomDurr = durrs[Math.floor(Math.random() * durrs.length)];

        return message.reply(randomDurr);
    }
};