const blackjackGames =
    require("../data/blackjackGames");

const {
    EmbedBuilder
} = require("discord.js");

const {
    getUser,
    addBalance
} = require("../services/userService");

function handValue(hand) {

    let total =
        hand.reduce(
            (a, b) => a + b,
            0
        );

    let aces =
        hand.filter(
            x => x === 11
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

function drawCard() {

    const cards = [
        2,3,4,5,6,7,8,9,
        10,10,10,10,11
    ];

    return cards[
        Math.floor(
            Math.random() * cards.length
        )
    ];

}

module.exports = {
    name: "interactionCreate",

    async execute(interaction) {

        if (
            !interaction.isButton()
        ) return;

        const game =
            blackjackGames.get(
                interaction.message.id
            );

        if (!game) return;

        if (
            interaction.user.id !==
            game.userId
        ) {

            return interaction.reply({
                content:
                    "❌ This isn't your blackjack game.",
                ephemeral: true
            });

        }

        if (
            interaction.customId ===
            "blackjack_hit"
        ) {

            game.player.push(
                drawCard()
            );

            const total =
                handValue(
                    game.player
                );

            if (total > 21) {

                blackjackGames.delete(
                    interaction.message.id
                );

                const user =
                    await getUser(
                        game.userId
                    );

                const embed =
                    new EmbedBuilder()
                        .setColor("#E74C3C")
                        .setTitle(
                            "💀 Blackjack — Bust!"
                        )
                        .setDescription(
                            "━━━━━━━━━━━━━━━━━━━━━━"
                        )
                        .addFields(
                            {
                                name:
                                    "🃏 Your Hand",
                                value:
                                    `${game.player.join(" • ")}\n**Total: ${total}**`,
                                inline: true
                            },
                            {
                                name:
                                    "💰 Bet",
                                value:
                                    `${game.bet.toLocaleString()} coins`,
                                inline: true
                            },
                            {
                                name:
                                    "🏦 Wallet",
                                value:
                                    `${user.balance.toLocaleString()} coins`,
                                inline: true
                            }
                        );

                return interaction.update({
                    embeds: [embed],
                    components: []
                });

            }

            const user =
                await getUser(
                    game.userId
                );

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
                                `${game.player.join(" • ")}\n**Total: ${total}**`,
                            inline: true
                        },
                        {
                            name:
                                "🎴 Dealer Hand",
                            value:
                                `${game.dealer[0]} • ?`,
                            inline: true
                        },
                        {
                            name:
                                "💰 Bet",
                            value:
                                `${game.bet.toLocaleString()} coins`,
                            inline: true
                        },
                        {
                            name:
                                "🏦 Wallet",
                            value:
                                `${user.balance.toLocaleString()} coins`,
                            inline: true
                        }
                    );

            return interaction.update({
                embeds: [embed]
            });

        }

        if (
            interaction.customId ===
            "blackjack_stand"
        ) {

            while (
                handValue(
                    game.dealer
                ) < 17
            ) {

                game.dealer.push(
                    drawCard()
                );

            }

            const playerTotal =
                handValue(
                    game.player
                );

            const dealerTotal =
                handValue(
                    game.dealer
                );

            let result;
            let color;
            let payout = 0;

            if (
                dealerTotal > 21 ||
                playerTotal > dealerTotal
            ) {

                payout =
                    game.bet * 2;

                await addBalance(
                    game.userId,
                    payout
                );

                result =
                    `🏆 Won ${payout.toLocaleString()} coins`;

                color =
                    "#2ECC71";

            }

            else if (
                playerTotal ===
                dealerTotal
            ) {

                payout =
                    game.bet;

                await addBalance(
                    game.userId,
                    payout
                );

                result =
                    "🤝 Push (Tie)";

                color =
                    "#F1C40F";

            }

            else {

                result =
                    `💀 Lost ${game.bet.toLocaleString()} coins`;

                color =
                    "#E74C3C";

            }

            const user =
                await getUser(
                    game.userId
                );

            blackjackGames.delete(
                interaction.message.id
            );

            const embed =
                new EmbedBuilder()
                    .setColor(color)
                    .setTitle(
                        "🃏 Blackjack — Result"
                    )
                    .setDescription(
                        "━━━━━━━━━━━━━━━━━━━━━━"
                    )
                    .addFields(
                        {
                            name:
                                "🃏 Your Hand",
                            value:
                                `${game.player.join(" • ")}\n**${playerTotal}**`,
                            inline: true
                        },
                        {
                            name:
                                "🎴 Dealer Hand",
                            value:
                                `${game.dealer.join(" • ")}\n**${dealerTotal}**`,
                            inline: true
                        },
                        {
                            name:
                                "💰 Result",
                            value:
                                result,
                            inline: false
                        },
                        {
                            name:
                                "🏦 Wallet",
                            value:
                                `${user.balance.toLocaleString()} coins`,
                            inline: true
                        },
                        {
                            name:
                                "🔥 Streak",
                            value:
                                `${user.currentStreak || 0}`,
                            inline: true
                        }
                    );

            return interaction.update({
                embeds: [embed],
                components: []
            });

        }

    }
};