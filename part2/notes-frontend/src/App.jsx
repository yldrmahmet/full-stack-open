import { useState, useEffect } from "react";
import { Routes, Route, Link, useMatch } from "react-router";
import noteService from "./services/notes";
import loginService from "./services/login";
import Notification from "./components/Notification";
import Footer from "./components/Footer";
import LoginForm from "./components/LoginForm";
import Note from "./components/Note";
import NoteForm from "./components/NoteForm";
import Togglable from "./components/Togglable";
import NoteList from "./components/NoteList";
import Home from "./components/Home";

const App = () => {
  const [notes, setNotes] = useState([]);
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState("error");
  const [user, setUser] = useState(() => {
    const loggedUserJSON = window.localStorage.getItem("loggedNoteappUser");
    if (loggedUserJSON) {
      return JSON.parse(loggedUserJSON);
    }
    return null;
  });

  const sendNotification = (message, messageType) => {
    setMessageType(messageType);
    setMessage(message);
    setTimeout(() => {
      setMessage(null);
    }, 5000);
  };

  const getErrorMessage = (error) => {
    let errorMsg = "please check your internet connection";
    if (error.response && error.response.data.error)
      errorMsg = error.response.data.error;
    else if (error.response) errorMsg = "server error, please try again later";
    return errorMsg;
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const initialNotes = await noteService.getAll();
        setNotes(initialNotes);
      } catch (error) {
        sendNotification(getErrorMessage(error), "error");
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    noteService.setToken(user?.token);
  }, [user]);

  const addNote = async (noteObject) => {
    try {
      const returnedNote = await noteService.create(noteObject);
      setNotes([...notes, returnedNote]);
      sendNotification(`Note "${returnedNote.content}" added.`, "success");
    } catch (error) {
      sendNotification(getErrorMessage(error), "error");
    }
  };

  const deleteNote = async (id) => {
    try {
      await noteService.remove(id);
      setNotes(notes.filter((n) => n.id !== id));
      sendNotification("Note deleted.", "success");
    } catch (error) {
      sendNotification(getErrorMessage(error), "error");
    }
  };

  const login = async (credentials) => {
    try {
      const returnedUser = await loginService.login(credentials);
      window.localStorage.setItem(
        "loggedNoteappUser",
        JSON.stringify(returnedUser),
      );
      setUser(returnedUser);
    } catch (error) {
      sendNotification(getErrorMessage(error), "error");
    }
  };

  const logout = () => {
    setUser(null);
    window.localStorage.removeItem("loggedNoteappUser");
  };

  const toggleImportanceOf = async (id) => {
    const noteToChange = notes.find((note) => note.id === id);
    const changedNote = { ...noteToChange, important: !noteToChange.important };

    try {
      const returnedNote = await noteService.update(id, changedNote);
      setNotes(notes.map((note) => (note.id === id ? returnedNote : note)));
      sendNotification(
        `Note "${returnedNote.content}" importance is changed.`,
        "success",
      );
    } catch (error) {
      sendNotification(getErrorMessage(error), "error");
      if (error.response && error.response.status === 404)
        setNotes(notes.filter((note) => note.id !== id));
    }
  };

  const padding = {
    padding: 5,
  };

  const match = useMatch("/notes/:id");
  const note = match ? notes.find((note) => note.id === match.params.id) : null;

  return (
    <div>
      <Notification message={message} messageType={messageType} />

      {/* navigation bar */}
      <div>
        <Link style={padding} to="/">
          home
        </Link>
        <Link style={padding} to="/notes">
          notes
        </Link>
        <Link style={padding} to="/create">
          new note
        </Link>
      </div>

      {/* login / logout */}
      {!user && (
        <Togglable buttonLabel="log in">
          <LoginForm login={login} />
        </Togglable>
      )}
      {user && (
        <p>
          {user.name} logged in
          <button onClick={logout}>logout</button>
        </p>
      )}

      {/* main content */}
      <Routes>
        <Route
          path="/notes/:id"
          element={
            <Note
              note={note}
              toggleImportance={toggleImportanceOf}
              deleteNote={deleteNote}
            />
          }
        />
        <Route path="/notes" element={<NoteList notes={notes} />} />
        <Route
          path="/create"
          element={
            user ? (
              <NoteForm createNote={addNote} />
            ) : (
              <p>You must log in to create a note.</p>
            )
          }
        />
        <Route path="/" element={<Home />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
