const { EmbedBuilder } = require("discord.js");
const { getUser } = require("../../services/userService");

const DAILY_CD = 24 * 60 * 60 * 1000;

module.exports = {
    name: "daily",

    async execute(message) {
        const user = await getUser(message.author.id);

        const now = Date.now();

        if (now - user.lastDaily < DAILY_CD) {
            const remaining = DAILY_CD - (now - user.lastDaily);

            return message.reply(
                `⏳ Daily available in ${Math.ceil(remaining / 60000)} minutes`
            );
        }

        const reward = Math.floor(Math.random() * 5000) + 10000;

        user.balance += reward;
        user.lastDaily = now;

        await user.save();

        const embed = new EmbedBuilder()
            .setColor("#00FF88")
            .setTitle("🎁 Daily Reward")
            .setDescription(`You received **${reward.toLocaleString()}** coins`);

        return message.reply({ embeds: [embed] });
    }
};