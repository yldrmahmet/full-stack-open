import { useState, useEffect, useRef } from "react";
import { Link, Route, Routes, useNavigate, useMatch } from "react-router";
import blogService from "./services/blogs";
import loginService from "./services/login";
import Notification from "./components/Notification";
import LoginForm from "./components/LoginForm";
import Togglable from "./components/Togglable";
import BlogForm from "./components/BlogForm";
import BlogList from "./components/BlogList";
import Blog from "./components/Blog";

const App = () => {
  const [blogs, setBlogs] = useState([]);
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState("error");
  const [user, setUser] = useState(() => {
    const loggedUserJSON = window.localStorage.getItem("loggedBlogappUser");
    if (loggedUserJSON) {
      return JSON.parse(loggedUserJSON);
    }
    return null;
  });

  const navigate = useNavigate();
  const blogFormRef = useRef();

  const login = async (credentials) => {
    try {
      const returnedUser = await loginService.login(credentials);
      window.localStorage.setItem(
        "loggedBlogappUser",
        JSON.stringify(returnedUser),
      );
      setUser(returnedUser);
      navigate("/");
    } catch (error) {
      // 401 here means a wrong password. handleError would log out and leave this page.
      sendNotification(getErrorMessage(error), "error");
    }
  };

  const logout = () => {
    setUser(null);
    window.localStorage.removeItem("loggedBlogappUser");
    navigate("/");
  };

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

  const handleError = (error) => {
    sendNotification(getErrorMessage(error), "error");
    if (error.response?.status === 401) logout();
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const initialBlogs = await blogService.getAll();
        setBlogs(initialBlogs);
      } catch (error) {
        handleError(error);
      }
    };
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- handleError only calls setters and reads no state. As a dependency it would run this effect again on every render.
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
      handleError(error);
    }
  };

  const likeBlog = async (id) => {
    if (!user) {
      sendNotification(`You must log in for like blogs`, "error");
      return;
    }
    const blogToChange = blogs.find((blog) => blog.id === id);
    const changedBlog = { ...blogToChange, likes: blogToChange.likes + 1 };

    try {
      const returnedBlog = await blogService.update(id, changedBlog);
      setBlogs(blogs.map((blog) => (blog.id === id ? returnedBlog : blog)));
      sendNotification(`You liked blog.`, "success");
    } catch (error) {
      handleError(error);
      if (error.response?.status === 404)
        setBlogs(blogs.filter((blog) => blog.id !== id));
    }
  };

  const removeBlog = async (id) => {
    const blogToRemove = blogs.find((blog) => blog.id === id);
    const confirmed = window.confirm(
      `Remove blog ${blogToRemove.title} by ${blogToRemove.author}?`,
    );
    if (!confirmed) return;

    try {
      await blogService.remove(id);
      setBlogs(blogs.filter((blog) => blog.id !== id));
      sendNotification(`Removed blog`, "success");
    } catch (error) {
      handleError(error);
      if (error.response?.status === 404)
        setBlogs(blogs.filter((blog) => blog.id !== id));
    }
  };

  const match = useMatch("/blogs/:id");
  const blog = match ? blogs.find((blog) => blog.id === match.params.id) : null;

  return (
    <>
      <div>
        <Link style={{ padding: 5 }} to="/">
          blogs
        </Link>
        {!user && (
          <Link style={{ padding: 5 }} to="/login">
            login
          </Link>
        )}
        {user && <button onClick={logout}>logout ({user.name})</button>}
      </div>

      <Notification message={message} messageType={messageType} />

      <Routes>
        <Route
          path="/blogs/:id"
          element={
            <Blog
              blog={blog}
              likeBlog={() => likeBlog(blog.id)}
              removeBlog={() => removeBlog(blog.id)}
              canRemove={user && user.username === blog?.user?.username}
            />
          }
        />
        <Route
          path="/login"
          element={
            !user ? (
              <LoginForm login={login} />
            ) : (
              <div>
                <Togglable buttonLabel="create new blog" ref={blogFormRef}>
                  <BlogForm createBlog={addBlog} />
                </Togglable>
              </div>
            )
          }
        />
        <Route path="/" element={<BlogList blogs={blogs} />} />
      </Routes>
    </>
  );
};

export default App;
