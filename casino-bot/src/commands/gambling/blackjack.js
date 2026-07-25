const {
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle
} = require("discord.js");

const blackjackGames =
    require("../../data/blackjackGames");

const {
    getUser,
    removeBalance
} = require("../../services/userService");

function drawCard() {

    const cards = [
        2, 3, 4, 5, 6, 7, 8, 9,
        10, 10, 10, 10, 11
    ];

    return cards[
        Math.floor(
            Math.random() * cards.length
        )
    ];

}

function handValue(hand) {

    let total =
        hand.reduce(
            (a, b) => a + b,
            0
        );

    let aces =
        hand.filter(
            card => card === 11
        ).length;

    while (
        total > 21 &&
        aces > 0
    ) {

        total -= 10;
        aces--;

    }

    return total;

}

module.exports = {
    name: "blackjack",
    aliases: ["bj"],

    async execute(message, args) {

        const bet =
            parseInt(args[0]);

        if (
            isNaN(bet) ||
            bet <= 0
        ) {

            return message.reply(
                "❌ Usage: `$blackjack <bet>`"
            );

        }

        const user =
            await getUser(
                message.author.id
            );

        if (
            user.balance < bet
        ) {

            return message.reply(
                "❌ Not enough coins."
            );

        }

        await removeBalance(
            message.author.id,
            bet
        );

        const updatedUser =
            await getUser(
                message.author.id
            );

        const player = [
            drawCard(),
            drawCard()
        ];

        const dealer = [
            drawCard(),
            drawCard()
        ];

        const embed =
            new EmbedBuilder()
                .setColor("#F1C40F")
                .setTitle(
                    "🃏 Blackjack Table"
                )
                .setDescription(
                    "━━━━━━━━━━━━━━━━━━━━━━"
                )
                .addFields(
                    {
                        name:
                            "🃏 Your Hand",
                        value:
                            `${player.join(" • ")}\n**Total: ${handValue(player)}**`,
                        inline: true
                    },
                    {
                        name:
                            "🎴 Dealer Hand",
                        value:
                            `${dealer[0]} • ?`,
                        inline: true
                    },
                    {
                        name:
                            "💰 Bet",
                        value:
                            `${bet.toLocaleString()} coins`,
                        inline: true
                    },
                    {
                        name:
                            "🏦 Wallet",
                        value:
                            `${updatedUser.balance.toLocaleString()} coins`,
                        inline: true
                    },
                    {
                        name:
                            "🔥 Current Streak",
                        value:
                            `${updatedUser.currentStreak || 0}`,
                        inline: true
                    },
                    {
                        name:
                            "🎮 Games Played",
                        value:
                            `${updatedUser.gamesPlayed || 0}`,
                        inline: true
                    },
                    {
                        name:
                            "⚡ Actions",
                        value:
                            "Press **Hit** to draw a card or **Stand** to finish your turn.",
                        inline: false
                    }
                )
                .setFooter({
                    text:
                        "Dealer stands on 17 • Blackjack pays 2x"
                });

        const row =
            new ActionRowBuilder()
                .addComponents(
                    new ButtonBuilder()
                        .setCustomId(
                            "blackjack_hit"
                        )
                        .setLabel(
                            "Hit"
                        )
                        .setEmoji(
                            "➕"
                        )
                        .setStyle(
                            ButtonStyle.Primary
                        ),

                    new ButtonBuilder()
                        .setCustomId(
                            "blackjack_stand"
                        )
                        .setLabel(
                            "Stand"
                        )
                        .setEmoji(
                            "🛑"
                        )
                        .setStyle(
                            ButtonStyle.Success
                        )
                );

        const msg =
            await message.reply({
                embeds: [embed],
                components: [row]
            });

        blackjackGames.set(
            msg.id,
            {
                userId:
                    message.author.id,
                bet,
                player,
                dealer
            }
        );

    }
};