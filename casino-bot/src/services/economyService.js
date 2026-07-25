const User = require("../models/User");

async function getBalance(userId) {
    const user = await User.findOne({ userId });

    if (!user) return 0;

    return user.balance;
}

async function addBalance(userId, amount) {
    return User.findOneAndUpdate(
        { userId },
        {
            $inc: {
                balance: amount
            }
        },
        {
            new: true,
            upsert: true
        }
    );
}

async function removeBalance(userId, amount) {
    return User.findOneAndUpdate(
        { userId },
        {
            $inc: {
                balance: -amount
            }
        },
        {
            new: true
        }
    );
}

async function setBalance(userId, amount) {
    return User.findOneAndUpdate(
        { userId },
        {
            $set: {
                balance: amount
            }
        },
        {
            new: true,
            upsert: true
        }
    );
}

async function deposit(userId, amount) {
    return User.findOneAndUpdate(
        { userId },
        {
            $inc: {
                balance: -amount,
                bank: amount
            }
        },
        {
            new: true
        }
    );
}

async function withdraw(userId, amount) {
    return User.findOneAndUpdate(
        { userId },
        {
            $inc: {
                balance: amount,
                bank: -amount
            }
        },
        {
            new: true
        }
    );
}

async function transfer(fromUserId, toUserId, amount) {

    await User.findOneAndUpdate(
        { userId: fromUserId },
        {
            $inc: {
                balance: -amount
            }
        }
    );

    await User.findOneAndUpdate(
        { userId: toUserId },
        {
            $inc: {
                balance: amount
            }
        },
        {
            upsert: true
        }
    );

    return true;
}

module.exports = {
    getBalance,
    addBalance,
    removeBalance,
    setBalance,
    deposit,
    withdraw,
    transfer
};