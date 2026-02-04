import type { NextFunction, Request, RequestHandler, Response } from "express";
import express from "express";

const app = express();
const port = 3000;

function handler(req: Request, res: Response, next: NextFunction) {
  res.send("hello world");
}
app.get("/", handler);

const handlerHello: RequestHandler = (req, res, next) => {
  res.send("hello world2");
};
app.get("/hello", handlerHello);

// const fileHandler: RequestHandler = (req, res, next) => {
//   req.file    // @types/multer 설치 후 접근 가능
//   next();
// };

// 인증정보를 중간에서 처리하는 middleware,
// 인증정보를 확인한 뒤 메인 controller로 넘긴다.
const authMiddleware: RequestHandler = (req, res, next) => {
  req.user = {
    id: "123",
    name: "john",
    email: "john@example.com",
  };
  next();
};

app.get("/me", authMiddleware, (req, res) => {
  res.json(req.user);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
