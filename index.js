import express from "express";
import router from "./router.js";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello Word");
});
app.use("/user", router);
app.post("/users", express.json(), (req, res, next) => {
  const { name, email } = req.body;
  res.json({
    message: "User Add Succesfull",
  });
});
app.listen("8080", () => {
  console.log(`Server is running on http://localhost:8080`);
});
