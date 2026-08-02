const Show = require("../models/Show");

exports.getShows = async (req, res) => {
  try {
    const shows = await Show.find().populate("movie");
    res.status(200).json(shows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addShow = async (req, res) => {
  try {
    const show = await Show.create(req.body);
    res.status(201).json(show);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};