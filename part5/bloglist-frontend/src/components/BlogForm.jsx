import { useState } from "react";
import { TextField } from "@mui/material";
import FormLayout from "./FormLayout";

const BlogForm = ({ createBlog }) => {
  const [newBlog, setNewBlog] = useState({ title: "", author: "", url: "" });

  const addBlog = (event) => {
    event.preventDefault();
    createBlog(newBlog);
  };

  return (
    <FormLayout title="create new" buttonText="save" onSubmit={addBlog}>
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
    </FormLayout>
  );
};

export default BlogForm;
