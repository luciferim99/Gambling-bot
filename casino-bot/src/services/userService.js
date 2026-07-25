const User = require("../models/User");

async function getUser(userId) {
    let user = await User.findOne({ userId });

    if (!user) {
        user = await User.create({
            userId
        });
    }

    return user;
}

async function addBalance(userId, amount) {
    return User.findOneAndUpdate(
        { userId },
        { $inc: { balance: amount } },
        { new: true, upsert: true }
    );
}

async function removeBalance(userId, amount) {
    return User.findOneAndUpdate(
        { userId },
        { $inc: { balance: -amount } },
        { new: true }
    );
}

module.exports = {
    getUser,
    addBalance,
    removeBalance
};