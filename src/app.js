import cors from "cors";
import express from "express";
import livrosRoutes from "./routes/livrosRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.json({ mensagem: "API Estante de Leitura no ar" }));
app.use("/livros", livrosRoutes);
app.use((req, res) => res.status(404).json({ erro: "Rota não encontrada." }));

export default app;
