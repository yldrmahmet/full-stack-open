import { useState, useEffect, useRef } from "react";
import noteService from "./services/notes";
import loginService from "./services/login";
import Note from "./components/Note";
import Notification from "./components/Notification";
import Footer from "./components/Footer";
import LoginForm from "./components/LoginForm";
import NoteForm from "./components/NoteForm";
import Togglable from "./components/Togglable";

const App = () => {
  const [notes, setNotes] = useState([]);
  const [showAll, setShowAll] = useState(true);
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState("error");
  const [user, setUser] = useState(() => {
    const loggedUserJSON = window.localStorage.getItem("loggedNoteappUser");
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON);
      return user;
    }
    return null;
  });

  const noteFormRef = useRef();

  const notesToShow = showAll ? notes : notes.filter((note) => note.important);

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
    if (user) noteService.setToken(user.token);
  }, [user]);

  const addNote = async (noteObject) => {
    try {
      const returnedNote = await noteService.create(noteObject);
      noteFormRef.current.hide();
      setNotes([...notes, returnedNote]);
      sendNotification(`Note "${returnedNote.content}" added.`, "success");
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

  return (
    <div>
      <h1>Notes</h1>
      <Notification message={message} messageType={messageType} />

      {!user && (
        <>
          <Togglable buttonLabel="log in">
            <LoginForm login={login} />
          </Togglable>
          <br />
        </>
      )}
      {user && (
        <>
          <p>
            {user.name} logged in
            <button onClick={logout}>logout</button>
          </p>

          <Togglable buttonLabel="new note" ref={noteFormRef}>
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
        <button onClick={() => setShowAll(!showAll)}>
          show {showAll ? "important" : "all"} notes
        </button>
      </div>

      <Footer />
    </div>
  );
};

export default App;
