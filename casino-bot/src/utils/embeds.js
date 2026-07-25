const { EmbedBuilder } = require("discord.js");

function createEmbed(title, color = "#5865F2") {
    return new EmbedBuilder()
        .setColor(color)
        .setTitle(title)
        .setTimestamp();
}

function successEmbed(title, description) {
    return new EmbedBuilder()
        .setColor("#00FF88")
        .setTitle(title)
        .setDescription(description)
        .setTimestamp();
}

function errorEmbed(description) {
    return new EmbedBuilder()
        .setColor("#FF4444")
        .setTitle("❌ Error")
        .setDescription(description)
        .setTimestamp();
}

module.exports = {
    createEmbed,
    successEmbed,
    errorEmbed
};