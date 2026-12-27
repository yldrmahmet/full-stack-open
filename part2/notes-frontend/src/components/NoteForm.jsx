import { useState } from "react";
import { useNavigate } from "react-router";
import { TextField, Button } from "@mui/material";

const NoteForm = ({ createNote }) => {
  const [newNote, setNewNote] = useState("");
  const navigate = useNavigate();

  const addNote = (event) => {
    event.preventDefault();

    createNote({
      content: newNote,
      important: true,
    });

    navigate("/notes");
    setNewNote("");
  };

  return (
    <form onSubmit={addNote}>
      <h2>Create a new note</h2>
      <TextField
        type="text"
        value={newNote}
        name="content"
        placeholder="write note content here"
        onChange={(event) => setNewNote(event.target.value)}
      />
      <div>
        <Button variant="contained" type="submit" style={{ marginTop: 10 }}>
          save
        </Button>
      </div>
    </form>
  );
};

export default NoteForm;
