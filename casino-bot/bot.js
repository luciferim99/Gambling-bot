require("dotenv").config();

const path = require("path");

const {
    Client,
    GatewayIntentBits,
    Collection
} = require("discord.js");

const connectDatabase =
    require("./src/config/database");

const { loadCommands } =
    require("./src/handlers/commandHandler");

const loadEvents =
    require("./src/handlers/eventHandler");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.commands = new Collection();

loadCommands(
    client,
    path.join(__dirname, "src/commands")
);

loadEvents(client);

(async () => {

    await connectDatabase();

    await client.login(
        process.env.DISCORD_TOKEN
    );

})();