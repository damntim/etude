import express from "express";

const app = express();

app.get("/danny/", (req, res) => {
  res.send("My name is Ketia Mutoni");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
