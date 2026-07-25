const { EmbedBuilder } = require("discord.js");
const { getUser } = require("../../services/userService");

const redNumbers = [
    1,3,5,7,9,
    12,14,16,18,
    19,21,23,25,27,
    30,32,34,36
];

function getColor(number) {
    if (number === 0) return "green";
    return redNumbers.includes(number)
        ? "red"
        : "black";
}

module.exports = {
    name: "roulette",
    aliases: ["rou"],

    async execute(message, args) {

        const type =
            args[0]?.toLowerCase();

        if (!type) {

            return message.reply(
                "❌ Usage:\n" +
                "`$roulette red 1000`\n" +
                "`$roulette black 1000`\n" +
                "`$roulette odd 1000`\n" +
                "`$roulette even 1000`\n" +
                "`$roulette green 1000`\n" +
                "`$roulette number 17 1000`"
            );

        }

        let bet;
        let chosenNumber = null;

        if (type === "number") {

            chosenNumber =
                parseInt(args[1]);

            bet =
                parseInt(args[2]);

            if (
                isNaN(chosenNumber) ||
                chosenNumber < 0 ||
                chosenNumber > 36
            ) {

                return message.reply(
                    "❌ Choose a number between 0 and 36."
                );

            }

        } else {

            bet =
                parseInt(args[1]);

        }

        if (
            isNaN(bet) ||
            bet <= 0
        ) {

            return message.reply(
                "❌ Invalid bet."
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

        const landed =
            Math.floor(
                Math.random() * 37
            );

        const landedColor =
            getColor(landed);

        let won = false;
        let payout = 2;

        switch (type) {

            case "red":
                won =
                    landedColor === "red";
                break;

            case "black":
                won =
                    landedColor === "black";
                break;

            case "odd":
                won =
                    landed !== 0 &&
                    landed % 2 === 1;
                break;

            case "even":
                won =
                    landed !== 0 &&
                    landed % 2 === 0;
                break;

            case "green":
                won =
                    landed === 0;
                payout = 35;
                break;

            case "number":
                won =
                    landed === chosenNumber;
                payout = 35;
                break;

            default:
                return message.reply(
                    "❌ Invalid bet type."
                );

        }

        let profit = -bet;

        if (won) {

            const winnings =
                bet * payout;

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

        } else {

            user.gamesLost += 1;
            user.currentStreak = 0;
            user.totalLost += bet;

        }

        user.gamesPlayed += 1;
        user.favoriteGame =
            "Roulette";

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
                .setColor(
                    won
                        ? "#2ECC71"
                        : "#E74C3C"
                )
                .setTitle(
                    won
                        ? "🎡 Roulette — Winner!"
                        : "🎡 Roulette — Better Luck Next Time"
                )
                .setDescription(
                    "━━━━━━━━━━━━━━━━━━━━━━"
                )
                .addFields(
                    {
                        name: "🎯 Bet",
                        value:
                            type === "number"
                                ? `Number ${chosenNumber}`
                                : type.toUpperCase(),
                        inline: true
                    },
                    {
                        name: "🎡 Ball Landed",
                        value:
                            `${landed} (${landedColor})`,
                        inline: true
                    },
                    {
                        name: "💰 Wager",
                        value:
                            `${bet.toLocaleString()} coins`,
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
                            `${user.balance.toLocaleString()} coins`,
                        inline: true
                    },
                    {
                        name: "🔥 Streak",
                        value:
                            `${user.currentStreak}`,
                        inline: true
                    },
                    {
                        name: "🎮 Games",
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
                    }
                )
                .setFooter({
                    text:
                        "European Roulette • Number pays 35x"
                });

        return message.reply({
            embeds: [embed]
        });

    }
};