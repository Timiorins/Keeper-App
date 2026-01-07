 import express from "express";
 import cors from "cors"
 import pg from "pg";
 import env from "dotenv";

 const app = express();
 const port = 8080;
 env.config(); 

 
 app.use(cors({origin:"*"}));

 app.use(express.json());

 const db = new pg.Client({
   user: process.env.PG_USER,
   host: process.env.PG_HOST,
   database: process.env.PG_DATABASE,
   password: process.env.PG_PASSWORD,
   port: process.env.PG_PORT,
 });
 db.connect(); 


app.get("/", (req,res)=>{
    res.send("keeper Backend is running")
    console.log("backend is running")
})

// GET all notes
app.get("/api/notes", async(req, res)=>{
    try {
    const result = await db.query("SELECT * FROM notes ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }}
)

// POST a new note
app.post("/api/notes", async (req, res) => {
    console.log("POST RECEIVED! Body:", req.body);  // ← Add this
    console.log("Title:", req.body.title);
    console.log("Content:", req.body.content);

// console.log("Received POST:", req.body);
  const { title, content } = req.body;

  if (!title || !content) {
    console.log("Missing fields");
    return res.status(400).json({ error: "Title and content are required" });
  }

  try {
    const result = await db.query(
      "INSERT INTO notes (title, content) VALUES ($1, $2) RETURNING *",
      [title, content]
    );
    console.log("Saved note:", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save note" });
  }
});

// DELETE a note
app.delete("/api/notes/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const result = await db.query("DELETE FROM notes WHERE id = $1 RETURNING *", [id]);
    
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Note not found" });
    }

    res.json({ message: "Note deleted", deletedNote: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete note" });
  }
});







 app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
  