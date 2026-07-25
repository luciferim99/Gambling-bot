const { EmbedBuilder } = require("discord.js");
const User = require("../../models/User");

module.exports = {
    name: "leaderboard",
    aliases: ["ldb", "lb"],

    async execute(message) {

        const users =
            await User.find()
                .sort({
                    balance: -1
                })
                .limit(10);

        if (!users.length) {
            return message.reply(
                "❌ No players found."
            );
        }

        let leaderboard = "";

        users.forEach(
            (user, index) => {

                let medal = "👤";

                if (index === 0)
                    medal = "🥇";

                if (index === 1)
                    medal = "🥈";

                if (index === 2)
                    medal = "🥉";

                leaderboard +=
                    `${medal} **#${index + 1}** <@${user.userId}>\n` +
                    `💰 ${user.balance.toLocaleString()} coins\n\n`;
            }
        );

        const richest =
            users[0];

        const embed =
            new EmbedBuilder()
                .setColor("#FFD700")
                .setTitle(
                    "🏆 Casino Leaderboard"
                )
                .setDescription(
                    leaderboard
                )
                .addFields(
                    {
                        name: "👑 Richest Player",
                        value:
                            `<@${richest.userId}>`,
                        inline: true
                    },
                    {
                        name: "💰 Balance",
                        value:
                            `${richest.balance.toLocaleString()} coins`,
                        inline: true
                    }
                )
                .setFooter({
                    text:
                        "Top 10 richest gamblers"
                })
                .setTimestamp();

        return message.reply({
            embeds: [embed]
        });

    }
};