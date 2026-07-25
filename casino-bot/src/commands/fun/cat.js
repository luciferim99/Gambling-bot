// src/commands/fun/cat.js

module.exports = {
    name: "cat",
    aliases: [],

    async execute(message) {

        const cats = [
            "🐱 Meow!",
            "😺 Cat approved.",
            "🐈 A wild cat appears!",
            "😸 Purr purr.",
            "🐾 Cat was here.",
            "😼 Suspicious cat noises.",
            "🐱 Feed me coins.",
            "😹 Cat laughs at your gambling losses.",
            "🐈‍⬛ Black cat = good luck today.",
            "😻 Cat loves you."
        ];

        const randomCat = cats[Math.floor(Math.random() * cats.length)];

        return message.reply(randomCat);
    }
};