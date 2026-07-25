module.exports = {
    name: "messageCreate",

    async execute(message, client) {

        if (message.author.bot) return;
        if (!message.guild) return;

        const prefix = process.env.PREFIX || "!";

        if (!message.content.startsWith(prefix))
            return;

        const args = message.content
            .slice(prefix.length)
            .trim()
            .split(/ +/);

        const commandName = args
            .shift()
            .toLowerCase();

        const command =
            client.commands.get(commandName) ||
            client.commands.find(
                cmd =>
                    cmd.aliases &&
                    cmd.aliases.includes(commandName)
            );

        if (!command) return;

        try {

            await command.execute(
                message,
                args,
                client
            );

        } catch (err) {

            console.error(err);

            return message.reply(
                "❌ An error occurred while executing that command."
            );

        }

    }
};