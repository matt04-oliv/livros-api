import "dotenv/config";
import mongoose from "mongoose";
import app from "./app.js";

const PORT = process.env.PORT || 3000;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Conectado ao MongoDB");
    app.listen(PORT, () => console.log(`Servidor na porta ${PORT}`));
  })
  .catch((erro) => {
    console.error("Falha ao conectar no MongoDB:", erro.message);
    process.exit(1);
  });
