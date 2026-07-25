const { EmbedBuilder } = require("discord.js");
const { getUser } = require("../../services/userService");

const CD = 30 * 60 * 1000;

const jobs = [
    "💻 Developer",
    "🏪 Cashier",
    "🔧 Mechanic",
    "👨‍🍳 Chef",
    "🏗️ Builder",
    "🚕 Taxi Driver",
    "🎮 Game Tester",
    "🛡️ Security Guard",
    "📦 Delivery Driver",
    "☕ Barista"
];

module.exports = {
    name: "work",

    async execute(message) {

        const user =
            await getUser(
                message.author.id
            );

        const now =
            Date.now();

        if (
            now - user.lastWork < CD
        ) {

            const remaining =
                CD -
                (
                    now -
                    user.lastWork
                );

            const minutes =
                Math.ceil(
                    remaining / 60000
                );

            const embed =
                new EmbedBuilder()
                    .setColor("#FFAA00")
                    .setTitle(
                        "⏳ Work Cooldown"
                    )
                    .setDescription(
                        `You are tired from your last shift.\n\nCome back in **${minutes} minute(s)**.`
                    );

            return message.reply({
                embeds: [embed]
            });
        }

        const job =
            jobs[
                Math.floor(
                    Math.random() *
                    jobs.length
                )
            ];

        const reward =
            Math.floor(
                Math.random() * 2500
            ) + 500;

        user.balance += reward;
        user.lastWork = now;

        await user.save();

        const embed =
            new EmbedBuilder()
                .setColor("#00FF88")
                .setTitle(
                    "🛠️ Work Complete"
                )
                .setDescription(
                    "━━━━━━━━━━━━━━━━━━━━"
                )
                .addFields(
                    {
                        name: "💼 Job",
                        value: job,
                        inline: true
                    },
                    {
                        name: "💰 Earned",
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
                        "Work again in 30 minutes"
                })
                .setTimestamp();

        return message.reply({
            embeds: [embed]
        });

    }
};