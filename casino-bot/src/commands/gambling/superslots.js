const { EmbedBuilder } = require("discord.js");
const {
    getUser,
    addBalance,
    removeBalance
} = require("../../services/userService");

module.exports = {
    name: "superslots",
    aliases: ["ss"],

    async execute(message, args) {

        const bet =
            parseInt(args[0]);

        if (
            !bet ||
            bet <= 0
        ) {
            return message.reply(
                "❌ Usage: `$superslots <bet>`"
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
                `❌ You need ${bet.toLocaleString()} coins.`
            );
        }

        await removeBalance(
            message.author.id,
            bet
        );

        const symbols = [
            "🍒",
            "🍋",
            "🍊",
            "🍇",
            "⭐",
            "🔔",
            "💎",
            "7️⃣"
        ];

        const grid = [];

        for (
            let r = 0;
            r < 7;
            r++
        ) {

            const row = [];

            for (
                let c = 0;
                c < 3;
                c++
            ) {

                row.push(
                    symbols[
                        Math.floor(
                            Math.random() *
                            symbols.length
                        )
                    ]
                );

            }

            grid.push(row);

        }

        let winningRows = 0;

        for (
            const row of grid
        ) {

            if (
                row[0] === row[1] &&
                row[1] === row[2]
            ) {

                winningRows++;

            }

        }

        const multipliers = {
            0: 0,
            1: 2,
            2: 5,
            3: 10,
            4: 25,
            5: 75,
            6: 250,
            7: 1000
        };

        const multiplier =
            multipliers[
                winningRows
            ] || 0;

        let winnings = 0;
        let profit = -bet;

        let color =
            "#E74C3C";

        let resultText =
            "💀 No winning rows";

        if (
            multiplier > 0
        ) {

            winnings =
                bet * multiplier;

            await addBalance(
                message.author.id,
                winnings
            );

            profit =
                winnings - bet;

            color =
                "#F1C40F";

            resultText =
                `🏆 ${winningRows} Winning Row(s)\n🎯 ${multiplier}x Multiplier`;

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

        } else {

            user.gamesLost += 1;
            user.currentStreak = 0;
            user.totalLost += bet;

        }

        user.gamesPlayed += 1;
        user.favoriteGame =
            "Super Slots";

        await user.save();

        const updatedUser =
            await getUser(
                message.author.id
            );

        const winRate =
            updatedUser.gamesPlayed > 0
                ? (
                    (
                        updatedUser.gamesWon /
                        updatedUser.gamesPlayed
                    ) * 100
                ).toFixed(1)
                : "0";

        const displayGrid =
            grid
                .map(
                    row =>
                        row.join(" │ ")
                )
                .join("\n");

        const embed =
            new EmbedBuilder()
                .setColor(color)
                .setTitle(
                    multiplier > 0
                        ? "💎 SUPER SLOTS — JACKPOT!"
                        : "💎 SUPER SLOTS — Better Luck Next Time"
                )
                .setDescription(
`╔════════════════════╗
${displayGrid}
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
                        name: "🎰 Result",
                        value:
                            resultText,
                        inline: true
                    },
                    {
                        name: "📈 Profit",
                        value:
                            profit >= 0
                                ? `+${profit.toLocaleString()}`
                                : `${profit.toLocaleString()}`,
                        inline: true
                    },
                    {
                        name: "🏦 Wallet",
                        value:
                            `${updatedUser.balance.toLocaleString()} coins`,
                        inline: true
                    },
                    {
                        name: "🔥 Streak",
                        value:
                            `${updatedUser.currentStreak}`,
                        inline: true
                    },
                    {
                        name: "🎮 Games",
                        value:
                            `${updatedUser.gamesPlayed}`,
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
                            `${updatedUser.biggestWin.toLocaleString()} coins`,
                        inline: true
                    },
                    {
                        name: "⭐ Favorite Game",
                        value:
                            `${updatedUser.favoriteGame}`,
                        inline: true
                    }
                )
                .setFooter({
                    text:
                        "1 Row=2x • 2=5x • 3=10x • 4=25x • 5=75x • 6=250x • 7=1000x"
                });

        return message.reply({
            embeds: [embed]
        });

    }
};