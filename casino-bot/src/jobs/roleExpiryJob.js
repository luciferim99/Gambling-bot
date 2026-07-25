const RoleGrant = require("../models/Role");

module.exports = async function roleExpiryJob(client) {

    setInterval(async () => {

        try {

            const expiredRoles = await RoleGrant.find({
                expiresAt: { $lte: new Date() }
            });

            if (!expiredRoles.length) return;

            for (const grant of expiredRoles) {

                try {

                    const guild = client.guilds.cache.get(
                        grant.guildId
                    );

                    if (!guild) continue;

                    const member = await guild.members
                        .fetch(grant.userId)
                        .catch(() => null);

                    if (member && member.roles.cache.has(grant.roleId)) {
                        await member.roles.remove(
                            grant.roleId,
                            "Casino role expired"
                        );
                    }

                    await RoleGrant.deleteOne({
                        _id: grant._id
                    });

                    console.log(
                        `⏰ Removed expired ${grant.roleType} role from ${grant.userId}`
                    );

                } catch (err) {

                    console.error(
                        "Role expiry error:",
                        err
                    );

                }

            }

        } catch (err) {

            console.error(
                "RoleExpiryJob failed:",
                err
            );

        }

    }, 60000); // every 60 seconds

};