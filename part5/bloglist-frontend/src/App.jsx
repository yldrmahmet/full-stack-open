import { useState, useEffect } from "react";
import Blog from "./components/Blog";
import Notification from "./components/Notification";
import blogService from "./services/blogs";
import loginService from "./services/login";

const App = () => {
  const [blogs, setBlogs] = useState([]);
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState("error");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(() => {
    const loggedUserJSON = window.localStorage.getItem("loggedBlogappUser");
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON);
      return user;
    }
    return null;
  });
  const [newBlog, setNewBlog] = useState({ title: "", author: "", url: "" });

  useEffect(() => {
    async function fetchBlogs() {
      const blogs = await blogService.getAll();
      setBlogs(blogs);
    }
    fetchBlogs();
  }, []);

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

  const addBlog = async (event) => {
    event.preventDefault();

    try {
      const returnedBlog = await blogService.create(newBlog);
      setBlogs([...blogs, returnedBlog]);
      setNewBlog({ title: "", author: "", url: "" });
      sendNotification(
        `New blog added. Title: ${returnedBlog.title} and Author: ${returnedBlog.author}`,
        "success",
      );
    } catch (error) {
      sendNotification(getErrorMessage(error), "error");
    }
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    try {
      const user = await loginService.login({ username, password });
      window.localStorage.setItem("loggedBlogappUser", JSON.stringify(user));
      setUser(user);
      setUsername("");
      setPassword("");
    } catch (error) {
      sendNotification(getErrorMessage(error), "error");
    }
  };

  const handleLogout = () => {
    setUser(null);
    window.localStorage.removeItem("loggedBlogappUser");
  };

  useEffect(() => {
    if (user) blogService.setToken(user.token);
  }, [user]);

  const loginForm = () => (
    <>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <div>
          <label>
            username
            <input
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </label>
        </div>
        <div>
          <label>
            password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
        </div>
        <button type="submit">login</button>
      </form>
    </>
  );

  const blogForm = () => (
    <form onSubmit={addBlog}>
      <div>
        <label>
          title
          <input
            type="text"
            value={newBlog.title}
            onChange={(event) =>
              setNewBlog({ ...newBlog, title: event.target.value })
            }
          />
        </label>
      </div>
      <div>
        <label>
          author
          <input
            type="text"
            value={newBlog.author}
            onChange={(event) =>
              setNewBlog({ ...newBlog, author: event.target.value })
            }
          />
        </label>
      </div>
      <div>
        <label>
          url
          <input
            type="url"
            value={newBlog.url}
            onChange={(event) =>
              setNewBlog({ ...newBlog, url: event.target.value })
            }
          />
        </label>
      </div>
      <button type="submit">save</button>
    </form>
  );

  const userBlogs = () =>
    blogs.map((blog) => <Blog key={blog.id} blog={blog} />);

  return (
    <div>
      <h1>blogs</h1>
      <Notification message={message} messageType={messageType} />
      {!user && loginForm()}
      {user && (
        <div>
          <p>
            {user.name} logged in
            <button onClick={handleLogout}>logout</button>
          </p>
          {userBlogs()}
          <br />
          {blogForm()}
        </div>
      )}
    </div>
  );
};

export default App;
