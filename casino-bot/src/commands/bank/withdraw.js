const { EmbedBuilder } = require("discord.js");
const { getUser } = require("../../services/userService");

module.exports = {
    name: "withdraw",
    aliases: ["with"],

    async execute(message, args) {

        const user =
            await getUser(
                message.author.id
            );

        if (!args[0]) {
            return message.reply(
                "❌ Usage: `$withdraw <amount|all>`"
            );
        }

        let amount;

        if (
            args[0].toLowerCase() ===
            "all"
        ) {

            amount =
                user.bank;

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
            user.bank
        ) {
            return message.reply(
                "❌ Not enough coins in your bank."
            );
        }

        user.bank -= amount;
        user.balance += amount;

        await user.save();

        const embed =
            new EmbedBuilder()
                .setColor("#FFD700")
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
                    "💰 Withdrawal Successful"
                )
                .setDescription(
                    "━━━━━━━━━━━━━━━━━━━━"
                )
                .addFields(
                    {
                        name: "📤 Withdrawn",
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
                        "Your coins have been moved to your wallet."
                })
                .setTimestamp();

        return message.reply({
            embeds: [embed]
        });

    }
};