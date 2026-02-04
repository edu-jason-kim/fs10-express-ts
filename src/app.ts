import express from "express";
import { connect, model, Schema } from "mongoose";

const MONGO_URI =
  "mongodb://root:example@localhost:27017/myapp?authSource=admin";

interface IUser {
  name: string;
  email: string;
  avatar?: string;
}

const userSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  avatar: String,
});

const User = model<IUser>("User", userSchema);

const app = express();
const port = 3000;

app.use(express.json());

connect(MONGO_URI)
  .then(() => console.log("MongoDB에 연결됐습니다."))
  .catch((err) => console.error("MongoDB 연결 오류: ", err));

app.post("/api/user", async (req, res) => {
  const { name, email, avatar } = req.body;

  const newUser = new User({ name, email, avatar });
  const savedUser = await newUser.save();

  res.status(201).json(savedUser);
});

app.get("/api/user", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
