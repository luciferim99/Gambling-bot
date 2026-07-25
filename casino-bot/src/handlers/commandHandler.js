const fs = require("fs");
const path = require("path");

function loadCommands(client, commandsPath) {

    const folders = fs.readdirSync(commandsPath);

    for (const folder of folders) {

        const folderPath = path.join(commandsPath, folder);

        if (!fs.statSync(folderPath).isDirectory()) continue;

        const files = fs.readdirSync(folderPath)
            .filter(file => file.endsWith(".js"));

        for (const file of files) {

            const command = require(path.join(folderPath, file));

            client.commands.set(command.name, command);

            console.log(`Loaded command: ${command.name}`);
        }
    }
}

module.exports = {
    loadCommands
};