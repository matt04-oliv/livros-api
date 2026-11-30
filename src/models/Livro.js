import mongoose from "mongoose";

const livroSchema = new mongoose.Schema(
  {
    titulo: { type: String, required: [true, "O título é obrigatório."], trim: true, minlength: 2 },
    autor: { type: String, required: [true, "O autor é obrigatório."], trim: true, minlength: 3 },
    genero: { type: String, required: [true, "O gênero é obrigatório."], trim: true },
    descricao: { type: String, required: [true, "A descrição é obrigatória."], trim: true, minlength: 10 },
    imagem: { type: String, required: [true, "A imagem é obrigatória."], trim: true },
    lido: { type: Boolean, default: false },
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: {
      virtuals: true,
      transform: (_doc, ret) => {
        delete ret._id;
        return ret;
      },
    },
  }
);

export default mongoose.model("Livro", livroSchema);
