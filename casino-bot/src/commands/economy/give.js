const { EmbedBuilder } = require("discord.js");
const User = require("../../models/User");

module.exports = {
    name: "give",

    async execute(message, args) {

        const target =
            message.mentions.users.first();

        if (!target) {
            return message.reply(
                "❌ Usage: `$give @user amount`"
            );
        }

        if (
            target.id ===
            message.author.id
        ) {
            return message.reply(
                "❌ You can't give coins to yourself."
            );
        }

        const amount =
            parseInt(args[1]);

        if (
            isNaN(amount) ||
            amount <= 0
        ) {
            return message.reply(
                "❌ Invalid amount."
            );
        }

        const sender =
            await User.findOne({
                userId:
                    message.author.id
            });

        if (
            !sender ||
            sender.balance < amount
        ) {
            return message.reply(
                "❌ You don't have enough coins."
            );
        }

        sender.balance -= amount;
        await sender.save();

        const receiver =
            await User.findOneAndUpdate(
                {
                    userId: target.id
                },
                {
                    $inc: {
                        balance: amount
                    }
                },
                {
                    upsert: true,
                    new: true
                }
            );

        const embed =
            new EmbedBuilder()
                .setColor("#57F287")
                .setTitle(
                    "🤝 Coins Transferred"
                )
                .setDescription(
                    "━━━━━━━━━━━━━━━━━━━━"
                )
                .addFields(
                    {
                        name: "📤 From",
                        value: `${message.author}`,
                        inline: true
                    },
                    {
                        name: "📥 To",
                        value: `${target}`,
                        inline: true
                    },
                    {
                        name: "💵 Amount",
                        value: `${amount.toLocaleString()} coins`,
                        inline: true
                    },
                    {
                        name: "🏦 Your Wallet",
                        value: `${sender.balance.toLocaleString()} coins`,
                        inline: false
                    }
                )
                .setFooter({
                    text:
                        "Only wallet balance can be transferred — bank funds are protected"
                });

        return message.reply({
            embeds: [embed]
        });

    }
};