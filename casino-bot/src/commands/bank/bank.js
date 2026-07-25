const { EmbedBuilder } = require("discord.js");
const { getUser } = require("../../services/userService");

module.exports = {
    name: "bank",

    async execute(message) {

        const target =
            message.mentions.users.first() ||
            message.author;

        const user =
            await getUser(target.id);

        const BANK_MAX =
            5000000;

        const remaining =
            Math.max(
                0,
                BANK_MAX - user.bank
            );

        const embed =
            new EmbedBuilder()
                .setColor("#00BFFF")
                .setAuthor({
                    name:
                        `${target.username}'s Bank`,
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
                            `**${user.balance.toLocaleString()}** coins`,
                        inline: false
                    },
                    {
                        name: "🏦 Bank Balance",
                        value:
                            `**${user.bank.toLocaleString()}** coins`,
                        inline: false
                    },
                    {
                        name: "📦 Bank Max",
                        value:
                            `**${BANK_MAX.toLocaleString()}** coins`,
                        inline: false
                    },
                    {
                        name: "📊 Capacity Used",
                        value:
                            `${user.bank.toLocaleString()} / ${BANK_MAX.toLocaleString()}`,
                        inline: false
                    },
                    {
                        name: "📈 Remaining Space",
                        value:
                            `**${remaining.toLocaleString()}** coins`,
                        inline: false
                    },
                    {
                        name: "ℹ️ Bank Info",
                        value:
                            "Bank funds **cannot be gambled** — only wallet coins can.\nUse `$deposit` and `$withdraw` to move funds.",
                        inline: false
                    }
                )
                .setFooter({
                    text:
                        "Secure Banking System"
                })
                .setTimestamp();

        return message.reply({
            embeds: [embed]
        });

    }
};