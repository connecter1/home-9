import 'dotenv/config';
import express from 'express';
import { sequelize, } from './config/database.js';
import restaurantRoutes from './routes/restaurantRoutes.js';

const app = express();
app.use(express.json());

app.get("/", (req, res) => res.json({ success: true, message: "good" }));

app.use("/api", restaurantRoutes);
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ success: false, error: "server error", message: "unexpected error" });
});

const PORT = process.env.PORT;

(async () => {
  try {
    await sequelize.sync({ alter: false });
    console.log("Sequelize connected");

    app.listen(PORT, () => console.log(`Server running on port 3000`));
  } catch (e) {
    console.error("Failed", e);
  }
})();