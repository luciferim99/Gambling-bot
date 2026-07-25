const { EmbedBuilder } = require("discord.js");
const { getUser } = require("../../services/userService");

module.exports = {
    name: "balance",
    aliases: ["bal"],

    async execute(message) {

        const target =
            message.mentions.users.first() ||
            message.author;

        const user =
            await getUser(target.id);

        const netWorth =
            (user.balance || 0) +
            (user.bank || 0);

        const embed =
            new EmbedBuilder()
                .setColor("#FFD700")
                .setAuthor({
                    name: `${target.username}'s Balance`,
                    iconURL:
                        target.displayAvatarURL({
                            dynamic: true
                        })
                })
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
                        name: "💎 Net Worth",
                        value:
                            `${netWorth.toLocaleString()} coins`,
                        inline: true
                    }
                )
                .setFooter({
                    text:
                        "Use $profile to view detailed statistics"
                })
                .setTimestamp();

        return message.reply({
            embeds: [embed]
        });

    }
};