const express = require("express");
require("@dotenvx/dotenvx").config();

const connectDB = require("./config/db_connection");
const mainRoutes = require("./routes/index-routes");

const app = express();

app.use(express.json());

// Connect to MongoDB
connectDB(app);
mainRoutes(app);

// app.listen(process.env.PORT || 5000, () => {
//   console.log(`Server is running on port ${process.env.PORT}`);
// });
