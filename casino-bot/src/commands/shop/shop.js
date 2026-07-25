const {
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle
} = require("discord.js");

module.exports = {
    name: "shop",
    aliases: ["store"],

    async execute(message) {

        const embed = new EmbedBuilder()
            .setColor("#FFD700")
            .setAuthor({
                name: `${message.author.username}'s Casino Shop`,
                iconURL: message.author.displayAvatarURL({
                    dynamic: true
                })
            })
            .setThumbnail(
                message.guild.iconURL({
                    dynamic: true
                })
            )
            .setTitle("🛒 Premium Role Shop")
            .setDescription(
                "━━━━━━━━━━━━━━━━━━━━\n\n" +
                "**Purchase special casino roles with coins.**\n\n" +
                "💎 **VIP**\n" +
                "• Price: **5,000,000** coins\n" +
                "• Duration: **30 Days**\n" +
                "• Daily reward boost\n" +
                "• VIP badge\n\n" +

                "🎲 **Gambler**\n" +
                "• Price: **2,500,000** coins\n" +
                "• Duration: **30 Days**\n" +
                "• Increased gambling profits\n\n" +

                "⚡ **FastCD**\n" +
                "• Price: **1,500,000** coins\n" +
                "• Duration: **30 Days**\n" +
                "• Reduced command cooldowns\n\n" +

                "🍀 **Lucky**\n" +
                "• Price: **3,000,000** coins\n" +
                "• Duration: **30 Days**\n" +
                "• Better slot machine luck"
            )
            .addFields({
                name: "📌 Important",
                value:
                    "Roles expire automatically after their duration.\n" +
                    "Use `$roles` to view your active roles."
            })
            .setFooter({
                text: "Casino Role Shop"
            })
            .setTimestamp();

        const row1 = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder()
                    .setCustomId("buy_vip")
                    .setLabel("Buy VIP")
                    .setEmoji("💎")
                    .setStyle(ButtonStyle.Primary),

                new ButtonBuilder()
                    .setCustomId("buy_gambler")
                    .setLabel("Buy Gambler")
                    .setEmoji("🎲")
                    .setStyle(ButtonStyle.Success)
            );

        const row2 = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder()
                    .setCustomId("buy_fastcd")
                    .setLabel("Buy FastCD")
                    .setEmoji("⚡")
                    .setStyle(ButtonStyle.Secondary),

                new ButtonBuilder()
                    .setCustomId("buy_lucky")
                    .setLabel("Buy Lucky")
                    .setEmoji("🍀")
                    .setStyle(ButtonStyle.Danger)
            );

        return message.reply({
            embeds: [embed],
            components: [row1, row2]
        });
    }
};