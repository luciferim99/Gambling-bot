const { EmbedBuilder } = require("discord.js");
const { getUser } = require("../../services/userService");

const CD = 60 * 60 * 1000;

module.exports = {
    name: "hourly",

    async execute(message) {

        const user =
            await getUser(
                message.author.id
            );

        const now =
            Date.now();

        if (
            now - user.hourlyCooldown <
            CD
        ) {

            const remaining =
                CD -
                (
                    now -
                    user.hourlyCooldown
                );

            const minutes =
                Math.ceil(
                    remaining / 60000
                );

            const embed =
                new EmbedBuilder()
                    .setColor("#FFAA00")
                    .setTitle(
                        "⏳ Hourly Cooldown"
                    )
                    .setDescription(
                        `Come back in **${minutes} minute(s)**`
                    );

            return message.reply({
                embeds: [embed]
            });
        }

        const reward =
            Math.floor(
                Math.random() * 1000
            ) + 1000;

        user.balance += reward;
        user.hourlyCooldown = now;

        await user.save();

        const embed =
            new EmbedBuilder()
                .setColor("#00FF88")
                .setTitle(
                    "💰 Hourly Reward"
                )
                .setDescription(
                    "━━━━━━━━━━━━━━━━━━━━"
                )
                .addFields(
                    {
                        name: "🎁 Reward",
                        value:
                            `${reward.toLocaleString()} coins`,
                        inline: true
                    },
                    {
                        name: "🏦 Wallet",
                        value:
                            `${user.balance.toLocaleString()} coins`,
                        inline: true
                    }
                )
                .setFooter({
                    text:
                        "Come back every hour for more rewards."
                });

        return message.reply({
            embeds: [embed]
        });

    }
};