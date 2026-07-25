function formatNumber(num) {
    return Number(num || 0).toLocaleString();
}

function formatCooldown(ms) {
    if (ms <= 0) return "Ready";

    const hours = Math.floor(ms / 3600000);
    const minutes = Math.floor((ms % 3600000) / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);

    return `${hours}h ${minutes}m ${seconds}s`;
}

function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

module.exports = {
    formatNumber,
    formatCooldown,
    random
};