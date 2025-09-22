import express from "express";
import blockchainRoutes from "./routes/blockchainRoutes";

const app = express();
app.use(express.json());

app.use("/api", blockchainRoutes);

export default app;