exports.getRecommendations = async (req, res) => {
  try {
    res.json({
      message: "AI Movie Recommendation",
      recommendations: [
        "Avengers",
        "KGF",
        "Pushpa",
        "Leo"
      ]
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};