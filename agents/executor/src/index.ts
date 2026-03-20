import express from "express";

const app = express();
app.use(express.json());

app.post("/execute", async (req, res) => {
  const { plan } = req.body;

  console.log("[executor] plan:", plan);

  const result = plan.map(p => ({
    ...p,
    result: "done"
  }));

  res.json({ result });
});

app.listen(3000, () => {
  console.log("executor running on 3000");
});
