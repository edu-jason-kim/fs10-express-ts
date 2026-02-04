import express from "express";
import { File, PrismaClient } from "@prisma/client";
import dotenv from "dotenv";

dotenv.config();

const prisma = new PrismaClient();

const app = express();
const port = 3000;

app.use(express.json());

app.post("/api/files", async (req, res) => {
  const { name, path, size } = req.body;

  const newFile: File = await prisma.file.create({
    data: { name, path, size },
  });

  res.status(201).json(newFile);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
