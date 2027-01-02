import { useState, useEffect } from "react";
import { Route, Routes, useNavigate, useMatch, Navigate } from "react-router";
import { Alert, Container, Typography } from "@mui/material";
import blogService from "./services/blogs";
import loginService from "./services/login";
import getErrorMessage from "./utils/getErrorMessage";
import LoginForm from "./components/LoginForm";
import BlogForm from "./components/BlogForm";
import BlogList from "./components/BlogList";
import Blog from "./components/Blog";
import Header from "./components/Header";

const App = () => {
  const [blogs, setBlogs] = useState([]);
  const [notification, setNotification] = useState(null);
  const [user, setUser] = useState(() => {
    const loggedUserJSON = window.localStorage.getItem("loggedBlogappUser");
    if (loggedUserJSON) {
      return JSON.parse(loggedUserJSON);
    }
    return null;
  });

  const navigate = useNavigate();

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

  const sendNotification = (message, type) => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 5000);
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
    blogService.setToken(user?.token);
  }, [user]);

  const addBlog = async (blogObject) => {
    try {
      const returnedBlog = await blogService.create(blogObject);
      setBlogs((currentBlogs) => [...currentBlogs, returnedBlog]);
      sendNotification(
        `New blog added. Title: ${returnedBlog.title} and Author: ${returnedBlog.author}`,
        "success",
      );
      navigate("/");
    } catch (error) {
      handleError(error);
    }
  };

  const likeBlog = async (id) => {
    const blogToChange = blogs.find((blog) => blog.id === id);
    const changedBlog = { ...blogToChange, likes: blogToChange.likes + 1 };

    try {
      const returnedBlog = await blogService.update(id, changedBlog);
      setBlogs((currentBlogs) =>
        currentBlogs.map((blog) => (blog.id === id ? returnedBlog : blog)),
      );
      sendNotification(`You liked blog.`, "success");
    } catch (error) {
      handleError(error);
      if (error.response?.status === 404)
        setBlogs((currentBlogs) =>
          currentBlogs.filter((blog) => blog.id !== id),
        );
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
      setBlogs((currentBlogs) => currentBlogs.filter((blog) => blog.id !== id));
      sendNotification(`Removed blog.`, "success");
      navigate("/");
    } catch (error) {
      handleError(error);
      if (error.response?.status === 404)
        setBlogs((currentBlogs) =>
          currentBlogs.filter((blog) => blog.id !== id),
        );
    }
  };

  const match = useMatch("/blogs/:id");
  const blog = match ? blogs.find((blog) => blog.id === match.params.id) : null;

  return (
    <Container>
      <Header user={user} logout={logout} />

      {notification && (
        <Alert sx={{ marginY: 1 }} severity={notification.type}>
          {notification.message}
        </Alert>
      )}

      <Routes>
        <Route path="/" element={<BlogList blogs={blogs} />} />
        <Route
          path="/blogs/:id"
          element={
            <Blog
              blog={blog}
              user={user}
              likeBlog={() => likeBlog(blog.id)}
              removeBlog={() => removeBlog(blog.id)}
            />
          }
        />
        <Route
          path="/create"
          element={
            user ? <BlogForm createBlog={addBlog} /> : <Navigate to="/" />
          }
        />
        <Route
          path="/login"
          element={user ? <Navigate to="/" /> : <LoginForm login={login} />}
        />
        <Route
          path="*"
          element={
            <Typography variant="h5" component="h2">
              page not found
            </Typography>
          }
        />
      </Routes>
    </Container>
  );
};

export default App;
