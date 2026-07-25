const { EmbedBuilder } = require("discord.js");
const { getUser } = require("../../services/userService");

module.exports = {
    name: "profile",

    async execute(message) {

        const target =
            message.mentions.users.first() ||
            message.author;

        const user =
            await getUser(target.id);

        const winRate =
            user.gamesPlayed > 0
                ? (
                    (user.gamesWon / user.gamesPlayed) *
                    100
                ).toFixed(1)
                : "0.0";

        const embed =
            new EmbedBuilder()
                .setColor("#FFD700")
                .setTitle(
                    `🎰 ${target.username}'s Casino Profile`
                )
                .setThumbnail(
                    target.displayAvatarURL({
                        dynamic: true,
                        size: 512
                    })
                )
                .setDescription(
                    "━━━━━━━━━━━━━━━━━━━━"
                )
                .addFields(
                    {
                        name: "💰 Wallet",
                        value:
                            `${user.balance.toLocaleString()} coins`,
                        inline: true
                    },
                    {
                        name: "🏦 Bank",
                        value:
                            `${user.bank.toLocaleString()} coins`,
                        inline: true
                    },
                    {
                        name: "🏆 Biggest Win",
                        value:
                            `${(user.biggestWin || 0).toLocaleString()} coins`,
                        inline: true
                    },

                    {
                        name: "🎮 Games Played",
                        value:
                            `${user.gamesPlayed || 0}`,
                        inline: true
                    },
                    {
                        name: "✅ Games Won",
                        value:
                            `${user.gamesWon || 0}`,
                        inline: true
                    },
                    {
                        name: "❌ Games Lost",
                        value:
                            `${user.gamesLost || 0}`,
                        inline: true
                    },

                    {
                        name: "📈 Win Rate",
                        value:
                            `${winRate}%`,
                        inline: true
                    },
                    {
                        name: "🔥 Current Streak",
                        value:
                            `${user.currentStreak || 0}`,
                        inline: true
                    },
                    {
                        name: "🏅 Best Streak",
                        value:
                            `${user.bestStreak || 0}`,
                        inline: true
                    },

                    {
                        name: "💸 Total Won",
                        value:
                            `${(user.totalWon || 0).toLocaleString()} coins`,
                        inline: true
                    },
                    {
                        name: "📉 Total Lost",
                        value:
                            `${(user.totalLost || 0).toLocaleString()} coins`,
                        inline: true
                    },
                    {
                        name: "🎲 Favorite Game",
                        value:
                            user.favoriteGame || "None",
                        inline: true
                    }
                )
                .setFooter({
                    text:
                        `Member ID: ${target.id}`
                })
                .setTimestamp();

        return message.reply({
            embeds: [embed]
        });

    }
};