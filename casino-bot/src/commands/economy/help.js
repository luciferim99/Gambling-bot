const { EmbedBuilder } = require("discord.js");

module.exports = {
    name: "help",
    aliases: ["commands"],

    async execute(message) {

        const prefix =
            process.env.PREFIX || "$";

        const embed =
            new EmbedBuilder()
                .setColor("#FFD700")
                .setTitle("🎰 Casino Bot Command Center")
                .setDescription(
                    "Welcome to the casino.\n\n" +
                    "Use the commands below to earn coins, gamble, buy roles, and climb the leaderboard.\n\n" +
                    "━━━━━━━━━━━━━━━━━━━━"
                )
                .addFields(
                    {
                        name: "💰 Economy",
                        value:
                            `\`${prefix}balance\`\n` +
                            `\`${prefix}bank\`\n` +
                            `\`${prefix}deposit\`\n` +
                            `\`${prefix}withdraw\`\n` +
                            `\`${prefix}give @user amount\`\n` +
                            `\`${prefix}profile\``,
                        inline: true
                    },
                    {
                        name: "🎁 Rewards",
                        value:
                            `\`${prefix}daily\`\n` +
                            `\`${prefix}hourly\`\n` +
                            `\`${prefix}work\``,
                        inline: true
                    },
                    {
                        name: "🏆 Rankings",
                        value:
                            `\`${prefix}leaderboard\``,
                        inline: true
                    },
                    {
                        name: "🎲 Gambling",
                        value:
                            `\`${prefix}blackjack <bet>\`\n` +
                            `\`${prefix}roulette <bet>\`\n` +
                            `\`${prefix}slots <bet>\`\n` +
                            `\`${prefix}superslots <bet>\``,
                        inline: false
                    },
                    {
                        name: "🛒 Shop & Roles",
                        value:
                            `\`${prefix}shop\`\n` +
                            `\`${prefix}roles\`\n\n` +
                            "💎 VIP\n" +
                            "🎩 Gambler\n" +
                            "🍀 Lucky\n" +
                            "⚡ FastCD",
                        inline: true
                    },
                    {
                        name: "😹 Fun",
                        value:
                            `\`${prefix}cat\`\n` +
                            `\`${prefix}durr\``,
                        inline: true
                    },
                    {
                        name: "⚙️ Admin",
                        value:
                            `\`${prefix}setcoins @user amount\`\n` +
                            `\`${prefix}resetuser @user\``,
                        inline: true
                    }
                )
                .setFooter({
                    text:
                        "💰 Earn • 🎲 Gamble • 🏆 Compete • 🛒 Upgrade"
                })
                .setTimestamp();

        return message.reply({
            embeds: [embed]
        });

    }
};