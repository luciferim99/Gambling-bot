const { EmbedBuilder } = require("discord.js");
const User = require("../../models/User");

module.exports = {
    name: "resetuser",

    async execute(message, args) {

        const { ADMIN_IDS } =
            require("../../config/config");

        if (
            !ADMIN_IDS.includes(
                message.author.id
            )
        ) {
            return message.reply(
                "❌ Admin only."
            );
        }

        const target =
            message.mentions.users.first();

        if (!target) {
            return message.reply(
                "❌ Usage: `$resetuser @user`"
            );
        }

        await User.findOneAndUpdate(
            {
                userId: target.id
            },
            {
                balance: 0,
                bank: 0,

                totalWon: 0,
                totalLost: 0,

                gamesPlayed: 0,
                gamesWon: 0,
                gamesLost: 0,

                biggestWin: 0,

                currentStreak: 0,
                bestStreak: 0,

                favoriteGame: "None",

                lastDaily: 0,
                lastHourly: 0,
                lastWork: 0,
                lastSuperSlots: 0
            }
        );

        const embed =
            new EmbedBuilder()
                .setColor("#FF4444")
                .setAuthor({
                    name:
                        "Admin Action"
                })
                .setThumbnail(
                    target.displayAvatarURL({
                        dynamic: true,
                        size: 512
                    })
                )
                .setTitle(
                    "🔄 User Reset"
                )
                .setDescription(
                    "━━━━━━━━━━━━━━━━━━━━"
                )
                .addFields(
                    {
                        name: "👤 User",
                        value:
                            `${target}`,
                        inline: false
                    },
                    {
                        name: "🗑️ Action",
                        value:
                            "All casino data has been reset.",
                        inline: false
                    }
                )
                .setFooter({
                    text:
                        `Reset by ${message.author.username}`
                })
                .setTimestamp();

        return message.reply({
            embeds: [embed]
        });

    }
};