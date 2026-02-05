import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

let issues = [
    {
        id: 1,
        title: "Exemple: bouton cassé",
        description: "Le bouton 'Valider' ne répond pas.",
        status: "IN_PROGRESS",
        priority: "MEDIUM"
    }
];

let nextId = 2;

app.get("/issues", (req, res) => {
    res.json(issues);
});

app.post("/issues", (req, res) => {
    const { title, description, priority } = req.body;

    if (!title || !description || !priority) {
        return res.status(400).json({ error: "Title, description et priority sont requis" });
    }

    const validPriorities = ["LOW", "MEDIUM", "HIGH"];
    if (!validPriorities.includes(priority)) {
        return res.status(400).json({ error: "Priority doit être LOW, MEDIUM ou HIGH" });
    }

    const newIssue = {
        id: nextId++,
        title,
        description,
        status: "OPEN",
        priority
    };

    issues.push(newIssue);
    res.status(201).json(newIssue);
});

app.patch("/issues/:id", (req, res) => {
    const id = Number(req.params.id);
    const { status } = req.body;

    if (!status) {
        return res.status(400).json({ error: "Status est requis" });
    }

    const validStatuses = ["OPEN", "IN_PROGRESS", "DONE"];
    if (!validStatuses.includes(status)) {
        return res.status(400).json({ error: "Status doit être OPEN, IN_PROGRESS ou DONE" });
    }

    const issue = issues.find(i => i.id === id);
    if (!issue) {
        return res.status(404).json({ error: "Issue non trouvée" });
    }

    issue.status = status;
    res.json(issue);
});

app.delete("/issues/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = issues.findIndex(i => i.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "Issue non trouvée" });
    }

    issues = issues.filter(i => i.id !== id);
    res.status(204).send();
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`API running on http://localhost:${PORT}`);
});
