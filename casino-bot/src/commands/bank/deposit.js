const { EmbedBuilder } = require("discord.js");
const { getUser } = require("../../services/userService");

module.exports = {
    name: "deposit",
    aliases: ["dep"],

    async execute(message, args) {

        const user =
            await getUser(
                message.author.id
            );

        if (!args[0]) {
            return message.reply(
                "❌ Usage: `$deposit <amount|all>`"
            );
        }

        let amount;

        if (
            args[0].toLowerCase() ===
            "all"
        ) {

            amount =
                user.balance;

        } else {

            amount =
                parseInt(args[0]);

        }

        if (
            isNaN(amount) ||
            amount <= 0
        ) {
            return message.reply(
                "❌ Invalid amount."
            );
        }

        if (
            amount >
            user.balance
        ) {
            return message.reply(
                "❌ Not enough coins."
            );
        }

        user.balance -= amount;
        user.bank += amount;

        await user.save();

        const embed =
            new EmbedBuilder()
                .setColor("#00FF88")
                .setAuthor({
                    name:
                        `${message.author.username}'s Bank`,
                    iconURL:
                        message.author.displayAvatarURL({
                            dynamic: true
                        })
                })
                .setThumbnail(
                    message.author.displayAvatarURL({
                        dynamic: true,
                        size: 512
                    })
                )
                .setTitle(
                    "🏦 Deposit Successful"
                )
                .setDescription(
                    "━━━━━━━━━━━━━━━━━━━━"
                )
                .addFields(
                    {
                        name: "📥 Deposited",
                        value:
                            `**${amount.toLocaleString()}** coins`,
                        inline: false
                    },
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
                    }
                )
                .setFooter({
                    text:
                        "Your coins are now safely stored in the bank."
                })
                .setTimestamp();

        return message.reply({
            embeds: [embed]
        });

    }
};