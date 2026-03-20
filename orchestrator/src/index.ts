import express from "express";

const app = express();
app.use(express.json());

app.post("/run", async (req, res) => {
  const { input } = req.body;

  const planRes = await fetch("http://planner:3000/plan", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ input })
  });

  const { plan } = await planRes.json();

  const execRes = await fetch("http://executor:3000/execute", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ plan })
  });

  const result = await execRes.json();

  res.json({
    input,
    plan,
    result
  });
});

app.listen(3000, () => {
  console.log("orchestrator running on 3000");
});
