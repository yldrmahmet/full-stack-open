import { useState } from "react";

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
        <div>
          <label>
            title
            <input
              type="text"
              value={newBlog.title}
              name="title"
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
              name="author"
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
              name="url"
              onChange={(event) =>
                setNewBlog({ ...newBlog, url: event.target.value })
              }
            />
          </label>
        </div>
        <button type="submit">save</button>
      </form>
    </>
  );
};

export default BlogForm;
