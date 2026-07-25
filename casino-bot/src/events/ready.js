const roleExpiryJob = require("../jobs/roleExpiryJob");

module.exports = {
    name: "clientReady",
    once: true,

    async execute(client) {

        console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
        console.log(`🤖 Logged in as ${client.user.tag}`);
        console.log(`🌍 Serving ${client.guilds.cache.size} servers`);
        console.log("✅ Casino Bot Online");
        console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

        client.user.setActivity("🎰 Casino", {
            type: 3
        });

        roleExpiryJob(client);

        console.log("⏰ Role expiry job started");

    }
};