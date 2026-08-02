const { createClient } = require("redis");

const redisClient = createClient({
    socket: {
        host: process.env.REDIS_HOST,
        port: process.env.REDIS_PORT,
    },
});

redisClient.on("error", (err) => {
    console.log("Redis Error:", err);
});

const connectRedis = async () => {
    try {
        await redisClient.connect();
        console.log("Redis Connected Successfully");
    } catch (err) {
        console.log("Redis Connection Failed:", err.message);
    }
};

module.exports = {
    redisClient,
    connectRedis,
};