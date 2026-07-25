const RoleGrant = require("../../models/Role");
const { EmbedBuilder } = require("discord.js");

module.exports = {
    name: "roles",
    aliases: ["myroles"],

    async execute(message) {

        const target =
            message.mentions.users.first() ||
            message.author;

        const roles =
            await RoleGrant.find({
                userId: target.id
            }).sort({
                expiresAt: 1
            });

        if (!roles.length) {

            const noRolesEmbed =
                new EmbedBuilder()
                    .setColor("#FF4444")
                    .setAuthor({
                        name:
                            `${target.username}'s Roles`,
                        iconURL:
                            target.displayAvatarURL({
                                dynamic: true
                            })
                    })
                    .setThumbnail(
                        target.displayAvatarURL({
                            dynamic: true,
                            size: 512
                        })
                    )
                    .setTitle(
                        "🎭 Casino Roles"
                    )
                    .setDescription(
                        "━━━━━━━━━━━━━━━━━━━━\n\n" +
                        "❌ No active casino roles found."
                    )
                    .setTimestamp();

            return message.reply({
                embeds: [noRolesEmbed]
            });
        }

        const roleIcons = {
            vip: "💎",
            gambler: "🎲",
            fastcd: "⚡",
            lucky: "🍀"
        };

        const roleList =
            roles.map(role => {

                let expiry =
                    "♾️ Permanent";

                if (role.expiresAt) {

                    expiry =
                        `<t:${Math.floor(
                            role.expiresAt.getTime() / 1000
                        )}:R>`;
                }

                const icon =
                    roleIcons[
                        role.roleType.toLowerCase()
                    ] || "🎭";

                const roleName =
                    role.roleType.charAt(0).toUpperCase() +
                    role.roleType.slice(1);

                return (
                    `${icon} **${roleName}**\n` +
                    `Expires: ${expiry}`
                );

            }).join("\n\n");

        const embed =
            new EmbedBuilder()
                .setColor("#FFD700")
                .setAuthor({
                    name:
                        `${target.username}'s Roles`,
                    iconURL:
                        target.displayAvatarURL({
                            dynamic: true
                        })
                })
                .setThumbnail(
                    target.displayAvatarURL({
                        dynamic: true,
                        size: 512
                    })
                )
                .setTitle(
                    "🎭 Active Casino Roles"
                )
                .setDescription(
                    "━━━━━━━━━━━━━━━━━━━━\n\n" +
                    roleList
                )
                .addFields({
                    name: "📊 Total Roles",
                    value:
                        `**${roles.length}** active role(s)`,
                    inline: false
                })
                .setFooter({
                    text:
                        "Use $shop to purchase more roles."
                })
                .setTimestamp();

        return message.reply({
            embeds: [embed]
        });

    }
};