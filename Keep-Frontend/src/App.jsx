import {useState, useEffect} from "react";
import axios from "axios"
import Header from "./Header";
import Footer from "./Footer";
import Note from "./Note";
import CreateArea from "./CreateArea";
 
function App() {
  const [boxs, setBoxs] = useState([]);

  // Fetch notes when app loads
  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const response = await axios.get("/api/notes");
      setBoxs(response.data);
    } catch (error) {
      console.error("Error fetching notes:", error);
    }
  };


  const AddNote = async (note) =>{
    console.log("SENDING NOTE:", note);

  // Trim whitespace just in case\
    if (!note.title.trim() || !note.content.trim()) {
      alert("Please enter both title and content");
      return;
    }

    try{
      console.log("SENDING NOTE:", note);  
      console.log("Title exists?", note.title);
      console.log("Content exists?", note.content);
      // 1. Add to database
      const response = await axios.post("/api/notes", note);
      console.log("SUCCESS:", response.data);  
      const newNote = response.data;
      // 2. Update local state with real DB note (includes real id)
      setBoxs((prev) => [newNote, ...prev]);
    }catch(error){
    console.error("SAVE FAILED:", error);

    // Better error details
    if (error.response) {
      // Server responded with error status
      console.error("Server error:", error.response.data);
      alert(`Server error: ${error.response.data.error || error.response.status}`);
    } else if (error.request) {
      // No response received
      console.error("No response:", error.request);
      alert("No response from server. Is backend running?");
    } else {
      console.error("Request error:", error.message);
      alert("Request failed: " + error.message);
    }
  }
  }


  const deleteNote = async (id) => {
    try {
      await axios.delete(`/api/notes/${id}`);
      setBoxs((prev) => prev.filter((note) => note.id !== id));
    } catch (error) {
      console.error("Error deleting note:", error);
      alert("Failed to delete note");
    }
  };
  

  return (
    <div>
      <Header />
      <CreateArea onAdd={AddNote} />

      {boxs.map((note) => (
        <Note
          key={note.id}
          id={note.id}
          title={note.title}
          content={note.content}
          onChecked={deleteNote}
        />
      ))}

      <Footer />
    </div>
  );
}

export default App
