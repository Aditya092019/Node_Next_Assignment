const Feed = require("../models/Feed");
const { getRedisClient } = require("../config/redis");

const getFeeds = async (req, res) => {
  try {
    const redisClient = getRedisClient();

    const cachedFeeds = await redisClient.get("feeds");

    if (cachedFeeds) {
      return res.json({
        source: "redis-cache",
        data: JSON.parse(cachedFeeds),
      });
    }

    const feeds = await Feed.find().sort({ createdAt: -1 });

    await redisClient.set("feeds", JSON.stringify(feeds), {
      EX: 60,
    });

    res.json({
      source: "database",
      data: feeds,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const createFeed = async (req, res) => {
  try {
    const { message } = req.body;

    const feed = await Feed.create({ message });

    const redisClient = getRedisClient();

    await redisClient.del("feeds");

    req.io.emit("new-feed", feed);

    res.status(201).json(feed);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getFeeds,
  createFeed,
};