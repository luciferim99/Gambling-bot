const RoleGrant = require("../models/Role");

async function hasVip(member) {
    return member.roles.cache.has(config.roles.vip);
}

async function hasGambler(member) {
    return member.roles.cache.has(config.roles.gambler);
}

async function hasLucky(member) {
    return member.roles.cache.has(config.roles.lucky);
}

async function hasFastCD(member) {
    return member.roles.cache.has(config.roles.fastcd);
}

function applyGamblerBonus(amount, member) {
    if (member.roles.cache.has(config.roles.gambler)) {
        return Math.floor(amount * 1.15);
    }

    return amount;
}

module.exports = {
    hasVip,
    hasGambler,
    hasLucky,
    hasFastCD,
    applyGamblerBonus
};