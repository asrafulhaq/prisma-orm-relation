import express from "express";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";

// env vars
dotenv.config();
const PORT = process.env.PORT || 6060;

// init
const app = express();
const prisma = new PrismaClient();

// support
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// routing
app.get("/student", async (req, res) => {
  const data = await prisma.student.findMany({
    include: {
      result: true,
    },
  });
  res.status(200).json(data);
});

app.post("/student", async (req, res) => {
  const data = await prisma.student.create({
    data: req.body,
  });
  res.status(200).json(data);
});

app.get("/result", async (req, res) => {
  const data = await prisma.result.findMany({
    include: {
      student: true,
    },
  });
  res.status(200).json(data);
});

app.post("/result", async (req, res) => {
  const data = await prisma.result.create({
    data: req.body,
  });
  res.status(200).json(data);
});

app.get("/category", async (req, res) => {
  const data = await prisma.category.findMany({
    include: {
      products: true,
    },
  });
  res.status(200).json(data);
});

app.post("/category", async (req, res) => {
  const data = await prisma.category.create({
    data: req.body,
  });
  res.status(200).json(data);
});

app.get("/product", async (req, res) => {
  const data = await prisma.product.findMany({
    include: {
      category: true,
    },
  });
  res.status(200).json(data);
});

app.post("/product", async (req, res) => {
  const data = await prisma.product.create({
    data: req.body,
  });
  res.status(200).json(data);
});

// listen
app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
