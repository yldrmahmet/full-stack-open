import { useState, useEffect, useRef } from "react";
import blogService from "./services/blogs";
import loginService from "./services/login";
import Blog from "./components/Blog";
import Notification from "./components/Notification";
import LoginForm from "./components/LoginForm";
import Togglable from "./components/Togglable";
import BlogForm from "./components/BlogForm";

const App = () => {
  const [blogs, setBlogs] = useState([]);
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState("error");
  const [user, setUser] = useState(() => {
    const loggedUserJSON = window.localStorage.getItem("loggedBlogappUser");
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON);
      return user;
    }
    return null;
  });

  const blogFormRef = useRef();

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
        const initialBlogs = await blogService.getAll();
        setBlogs(initialBlogs);
      } catch (error) {
        sendNotification(getErrorMessage(error), "error");
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (user) blogService.setToken(user.token);
  }, [user]);

  const addBlog = async (blogObject) => {
    try {
      const returnedBlog = await blogService.create(blogObject);
      blogFormRef.current.hide();
      setBlogs([...blogs, returnedBlog]);
      sendNotification(
        `New blog added. Title: ${returnedBlog.title} and Author: ${returnedBlog.author}`,
        "success",
      );
    } catch (error) {
      sendNotification(getErrorMessage(error), "error");
    }
  };

  const login = async (credentials) => {
    try {
      const returnedUser = await loginService.login(credentials);
      window.localStorage.setItem(
        "loggedBlogappUser",
        JSON.stringify(returnedUser),
      );
      setUser(returnedUser);
    } catch (error) {
      sendNotification(getErrorMessage(error), "error");
    }
  };

  const logout = () => {
    setUser(null);
    window.localStorage.removeItem("loggedBlogappUser");
  };

  return (
    <>
      <h1>Blogs</h1>
      <Notification message={message} messageType={messageType} />

      {!user && (
        <>
          <LoginForm login={login} />
          <br />
        </>
      )}
      {user && (
        <div>
          <p>
            {user.name} logged in
            <button onClick={logout}>logout</button>
          </p>

          {blogs.map((blog) => (
            <Blog key={blog.id} blog={blog} />
          ))}
          <br />

          <Togglable buttonLabel="create new blog" ref={blogFormRef}>
            <BlogForm createBlog={addBlog} />
          </Togglable>
        </div>
      )}
    </>
  );
};

export default App;
