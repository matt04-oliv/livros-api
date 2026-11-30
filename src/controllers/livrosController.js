import mongoose from "mongoose";
import Livro from "../models/Livro.js";

function tratarErro(res, erro) {
  if (erro.name === "ValidationError") {
    const mensagens = Object.values(erro.errors).map((e) => e.message);
    return res.status(400).json({ erro: "Dados inválidos.", detalhes: mensagens });
  }
  console.error(erro);
  return res.status(500).json({ erro: "Erro interno do servidor." });
}

function idInvalido(id, res) {
  if (mongoose.isValidObjectId(id)) return false;
  res.status(400).json({ erro: "ID inválido." });
  return true;
}

export async function listar(req, res) {
  try {
    res.status(200).json(await Livro.find().sort({ createdAt: -1 }));
  } catch (erro) {
    tratarErro(res, erro);
  }
}

export async function buscarPorId(req, res) {
  try {
    if (idInvalido(req.params.id, res)) return;
    const livro = await Livro.findById(req.params.id);
    if (!livro) return res.status(404).json({ erro: "Livro não encontrado." });
    res.status(200).json(livro);
  } catch (erro) {
    tratarErro(res, erro);
  }
}

export async function criar(req, res) {
  try {
    res.status(201).json(await Livro.create(req.body));
  } catch (erro) {
    tratarErro(res, erro);
  }
}

export async function atualizar(req, res) {
  try {
    if (idInvalido(req.params.id, res)) return;
    const livro = await Livro.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!livro) return res.status(404).json({ erro: "Livro não encontrado." });
    res.status(200).json(livro);
  } catch (erro) {
    tratarErro(res, erro);
  }
}

export async function excluir(req, res) {
  try {
    if (idInvalido(req.params.id, res)) return;
    const livro = await Livro.findByIdAndDelete(req.params.id);
    if (!livro) return res.status(404).json({ erro: "Livro não encontrado." });
    res.status(200).json(livro);
  } catch (erro) {
    tratarErro(res, erro);
  }
}
