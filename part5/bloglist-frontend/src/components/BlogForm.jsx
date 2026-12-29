import { useState } from "react";
import { TextField, Button, Stack } from "@mui/material";

const BlogForm = ({ createBlog }) => {
  const [newBlog, setNewBlog] = useState({ title: "", author: "", url: "" });

  const addBlog = (event) => {
    event.preventDefault();
    createBlog(newBlog);
    setNewBlog({ title: "", author: "", url: "" });
  };

  return (
    <>
      <h1>create new</h1>
      <form onSubmit={addBlog}>
        <Stack spacing={2} sx={{ alignItems: "start", maxWidth: "400px" }}>
          <TextField
            fullWidth
            size="small"
            label="title"
            type="text"
            value={newBlog.title}
            name="title"
            onChange={(event) =>
              setNewBlog({ ...newBlog, title: event.target.value })
            }
          />
          <TextField
            fullWidth
            size="small"
            label="author"
            type="text"
            value={newBlog.author}
            name="author"
            onChange={(event) =>
              setNewBlog({ ...newBlog, author: event.target.value })
            }
          />
          <TextField
            fullWidth
            size="small"
            label="url"
            type="url"
            value={newBlog.url}
            name="url"
            onChange={(event) =>
              setNewBlog({ ...newBlog, url: event.target.value })
            }
          />
          <Button variant="contained" type="submit">
            save
          </Button>
        </Stack>
      </form>
    </>
  );
};

export default BlogForm;
