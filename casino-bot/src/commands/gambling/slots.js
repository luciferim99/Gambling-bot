const { EmbedBuilder } = require("discord.js");
const { getUser } = require("../../services/userService");

const symbols = [
    "🍒",
    "🍋",
    "🍊",
    "🍇",
    "🔔",
    "⭐",
    "💎",
    "7️⃣"
];

const payouts = {
    "🍒": 3,
    "🍋": 4,
    "🍊": 5,
    "🍇": 7,
    "🔔": 10,
    "⭐": 20,
    "💎": 40,
    "7️⃣": 100
};

module.exports = {
    name: "slots",

    async execute(message, args) {

        const bet = parseInt(args[0]);

        if (
            isNaN(bet) ||
            bet <= 0
        ) {
            return message.reply(
                "❌ Usage: `$slots <bet>`"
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

        user.balance -= bet;

        const reels = [
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ],
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ],
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ]
        ];

        const triple =
            reels[0] === reels[1] &&
            reels[1] === reels[2];

        let profit = -bet;
        let resultText;
        let color = "#E74C3C";

        if (triple) {

            const multiplier =
                payouts[reels[0]];

            const winnings =
                bet * multiplier;

            user.balance += winnings;

            profit =
                winnings - bet;

            user.gamesWon += 1;
            user.currentStreak += 1;

            if (
                user.currentStreak >
                user.bestStreak
            ) {
                user.bestStreak =
                    user.currentStreak;
            }

            user.totalWon +=
                winnings;

            if (
                winnings >
                user.biggestWin
            ) {
                user.biggestWin =
                    winnings;
            }

            resultText =
                `🏆 JACKPOT!\n+${profit.toLocaleString()} coins`;

            color = "#F1C40F";

        } else {

            user.gamesLost += 1;
            user.currentStreak = 0;
            user.totalLost += bet;

            resultText =
                `💀 Lost ${bet.toLocaleString()} coins`;

        }

        user.gamesPlayed += 1;
        user.favoriteGame =
            "Slots";

        await user.save();

        const winRate =
            user.gamesPlayed > 0
                ? (
                    (user.gamesWon /
                        user.gamesPlayed) *
                    100
                ).toFixed(1)
                : "0";

        const embed =
            new EmbedBuilder()
                .setColor(color)
                .setTitle(
                    triple
                        ? "🎰 Slots — JACKPOT!"
                        : "🎰 Slots — Better Luck Next Time"
                )
                .setDescription(
`╔════════════════════╗
      ${reels[0]} │ ${reels[1]} │ ${reels[2]}
╚════════════════════╝`
                )
                .addFields(
                    {
                        name: "💰 Bet",
                        value:
                            `${bet.toLocaleString()} coins`,
                        inline: true
                    },
                    {
                        name: "📈 Result",
                        value:
                            resultText,
                        inline: true
                    },
                    {
                        name: "🏦 Wallet",
                        value:
                            `${user.balance.toLocaleString()} coins`,
                        inline: true
                    },
                    {
                        name: "🔥 Current Streak",
                        value:
                            `${user.currentStreak}`,
                        inline: true
                    },
                    {
                        name: "🎮 Games Played",
                        value:
                            `${user.gamesPlayed}`,
                        inline: true
                    },
                    {
                        name: "🏆 Win Rate",
                        value:
                            `${winRate}%`,
                        inline: true
                    },
                    {
                        name: "💎 Biggest Win",
                        value:
                            `${user.biggestWin.toLocaleString()} coins`,
                        inline: true
                    },
                    {
                        name: "⭐ Favorite Game",
                        value:
                            `${user.favoriteGame}`,
                        inline: true
                    }
                )
                .setFooter({
                    text:
                        "🍒 3x • 🍋 4x • 🍊 5x • 🍇 7x • 🔔 10x • ⭐ 20x • 💎 40x • 7️⃣ 100x"
                });

        return message.reply({
            embeds: [embed]
        });

    }
};