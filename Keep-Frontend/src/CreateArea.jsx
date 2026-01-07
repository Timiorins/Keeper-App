import {useState} from "react";
import AddIcon from "@mui/icons-material/Add";
import Fab from "@mui/material/Fab";
import Zoom from "@mui/material/Zoom";


function CreateArea(props) {
  const [notes, setNotes] = useState({
    title: "",
    content: "",
  });
 
  const [isExpanded, setExpanded] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setNotes((prevNotes) => {
      return {
        ...prevNotes,
        [name]: value,
      };
    });
  }

  function submitChange(event) {
    props.onAdd(notes);
    setNotes({
      title: "",
      content: "",
    });
    setExpanded(false);
    event.preventDefault();
  }

  function ClickExtend() {
    setExpanded(true);
  }

  return (
    <div>
      <form className="create-note">
        {isExpanded ? (
          <input
            onChange={handleChange}
            name="title"
            placeholder="Title"
            value={notes.title}
          />
        ) : null}
        <textarea
          onClick={ClickExtend}
          onChange={handleChange}
          name="content"
          placeholder="Take a note..."
          rows={isExpanded ? "3" : "1"}
          value={notes.content}
        />
        <Zoom in={isExpanded ? true : false}>
          <Fab onClick={submitChange}>
            <AddIcon />
          </Fab>
        </Zoom>
      </form>
    </div>
  );
}

export default CreateArea;
