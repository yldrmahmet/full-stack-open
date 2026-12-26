import { useState } from "react";
import { useNavigate } from "react-router";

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
      <input
        type="text"
        value={newNote}
        name="content"
        placeholder="write note content here"
        onChange={(event) => setNewNote(event.target.value)}
      />
      <button type="submit">save</button>
    </form>
  );
};

export default NoteForm;
