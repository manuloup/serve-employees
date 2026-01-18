import express from "express";
import cors from "cors";

const app = express();

// Autorise React (Vite) à appeler ton API
app.use(cors({ origin: ["http://localhost:5173"] }));

const port = 3310;

const sampleEmployee = {
  name: {
    first: "Charlie",
    last: "Thompson",
  },
  email: "charlie.thompson@example.com",
  picture: {
    medium: "https://randomuser.me/api/portraits/med/men/40.jpg",
  },
};

app.get("/", (req, res) => {
  res.send("API Express OK ✅");
});

app.get("/api/employees", (req, res) => {
  res.json({ results: [sampleEmployee] });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
