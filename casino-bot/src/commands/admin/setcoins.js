const { EmbedBuilder } = require("discord.js");
const User = require("../../models/User");

module.exports = {
    name: "setcoins",
    aliases: ["setcredit"],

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
                "❌ Usage: `$setcoins @user amount`"
            );
        }

        const amount =
            parseInt(args[1]);

        if (
            isNaN(amount) ||
            amount < 0
        ) {
            return message.reply(
                "❌ Amount must be 0 or higher."
            );
        }

        await User.findOneAndUpdate(
            {
                userId: target.id
            },
            {
                $set: {
                    balance: amount
                }
            },
            {
                upsert: true
            }
        );

        const embed =
            new EmbedBuilder()
                .setColor("#FFD700")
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
                    "💰 Balance Updated"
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
                        name: "💰 New Balance",
                        value:
                            `**${amount.toLocaleString()}** coins`,
                        inline: false
                    },
                    {
                        name: "🛠️ Updated By",
                        value:
                            `${message.author}`,
                        inline: false
                    }
                )
                .setFooter({
                    text:
                        "Casino Administration System"
                })
                .setTimestamp();

        return message.reply({
            embeds: [embed]
        });

    }
};