import express from "express";

const app = express();
app.use(express.json());

app.post("/plan", async (req, res) => {
  const { input } = req.body;

  const plan = [
    { step: 1, task: "analyze input" },
    { step: 2, task: "execute task" }
  ];

  console.log("[planner] input:", input);

  res.json({ plan });
});

app.listen(3000, () => {
  console.log("planner running on 3000");
});
