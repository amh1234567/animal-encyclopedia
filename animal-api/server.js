const express = require("express");
const cors = require("cors");
const fs = require("fs/promises");
const path = require("path");
const { z } = require("zod");

const PORT = 8000;
const DATA_PATH = path.join(__dirname, "data", "animals.json");

const createAnimalSchema = z.object({
  name: z
    .string({ required_error: "name は必須です" })
    .min(1, "name は1文字以上の文字列である必要があります"),
  category: z
    .string({ required_error: "category は必須です" })
    .min(1, "category は1文字以上の文字列である必要があります"),
  description: z
    .string({ required_error: "description は必須です" })
    .min(1, "description は1文字以上の文字列である必要があります"),
  imageUrl: z
    .string()
    .url("imageUrl は有効なURLである必要があります")
    .optional()
    .default("https://placehold.jp/300x200.png"),
});

async function readAnimals() {
  const raw = await fs.readFile(DATA_PATH, "utf8");
  return JSON.parse(raw);
}

async function writeAnimals(animals) {
  await fs.writeFile(DATA_PATH, JSON.stringify(animals, null, 2), "utf8");
}

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/animals", async (_req, res) => {
  try {
    const animals = await readAnimals();
    res.json(animals);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "データの読み込みに失敗しました" });
  }
});

app.post("/api/animals", async (req, res) => {
  const parsed = createAnimalSchema.safeParse(req.body);
  if (!parsed.success) {
    const issues = parsed.error.flatten();
    return res.status(400).json({
      error: "バリデーションエラー",
      details: issues.fieldErrors,
      formErrors: issues.formErrors,
    });
  }

  try {
    const animals = await readAnimals();
    const nextId =
      animals.length === 0
        ? 1
        : Math.max(...animals.map((a) => Number(a.id) || 0)) + 1;

    const newAnimal = {
      id: nextId,
      name: parsed.data.name,
      category: parsed.data.category,
      description: parsed.data.description,
      imageUrl: parsed.data.imageUrl,
    };

    animals.push(newAnimal);
    await writeAnimals(animals);

    res.status(201).json(newAnimal);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "データの保存に失敗しました" });
  }
});

app.listen(PORT, () => {
  console.log(`Animal API listening on http://localhost:${PORT}`);
});
