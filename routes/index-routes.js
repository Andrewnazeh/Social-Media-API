const userRoutes = require("./user-routes");
const postRoutes = require("./post-routes");

const mainRoutes = (app) => {
  app.use("/api/v1/users", userRoutes);
  app.use("/api/v1/posts", postRoutes);

  app.get("/api/v1/health", (req, res) => {
    res.status(200).json({ status: "ok" });
  });
};

module.exports = mainRoutes;
