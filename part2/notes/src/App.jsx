import { useState, useEffect } from "react";
import noteService from "./services/notes";
import loginService from "./services/login";
import Note from "./components/Note";
import Notification from "./components/Notification";
import Footer from "./components/Footer";
import LoginForm from "./components/LoginForm";
import NoteForm from "./components/NoteForm";
import Togglable from "./components/Togglable";

const App = () => {
  const [notes, setNotes] = useState(null);
  const [showAll, setShowAll] = useState(true);
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState("error");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(() => {
    const loggedUserJSON = window.localStorage.getItem("loggedNoteappUser");
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON);
      return user;
    }
    return null;
  });

  useEffect(() => {
    noteService.getAll().then((initialNotes) => {
      setNotes(initialNotes);
    });
  }, []);

  useEffect(() => {
    if (user) noteService.setToken(user.token);
  }, [user]);

  const addNote = (noteObject) => {
    noteService.create(noteObject).then((returnedNote) => {
      setNotes([...notes, returnedNote]);
      setMessageType("success");
      setMessage(`Note ${returnedNote.content} added.`);
    });
  };

  const handleShowImportantClick = () => {
    setShowAll(!showAll);
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    try {
      const user = await loginService.login({ username, password });
      window.localStorage.setItem("loggedNoteappUser", JSON.stringify(user));
      setUser(user);
      setUsername("");
      setPassword("");
    } catch {
      setMessageType("error");
      setMessage("wrong username or password");
      setTimeout(() => {
        setMessage(null);
      }, 5000);
    }
  };

  const notesToShow = showAll ? notes : notes.filter((note) => note.important);

  const toggleImportanceOf = (id) => {
    const note = notes.find((n) => n.id === id);
    const changedNote = { ...note, important: !note.important };

    noteService
      .update(id, changedNote)
      .then((returnedNote) => {
        setNotes(notes.map((note) => (note.id === id ? returnedNote : note)));
        setMessageType("success");
        setMessage(`Note "${note.content}" importance is changed.`);
      })
      .catch(() => {
        setMessageType("error");
        setMessage(`Note ${note.content} was already removed from server`);
        setTimeout(() => setMessage(null), 5000);
        setNotes(notes.filter((n) => n.id !== id));
      });
  };

  if (!notes) return null;

  return (
    <div>
      <h1>Notes</h1>
      <Notification message={message} messageType={messageType} />

      {!user && (
        <>
          <Togglable buttonLabel="log in">
            <LoginForm
              username={username}
              password={password}
              setUsername={setUsername}
              setPassword={setPassword}
              handleLogin={handleLogin}
            />
          </Togglable>
          <br />
        </>
      )}
      {user && (
        <>
          <p>{user.name} logged in</p>
          <Togglable buttonLabel="new note">
            <NoteForm createNote={addNote} />
          </Togglable>
        </>
      )}

      <ul>
        {notesToShow.map((note) => (
          <Note
            key={note.id}
            note={note}
            toggleImportance={() => toggleImportanceOf(note.id)}
          />
        ))}
      </ul>

      <div>
        <button onClick={handleShowImportantClick}>
          show {showAll ? "important" : "all"} notes
        </button>
      </div>

      <Footer />
    </div>
  );
};

export default App;
