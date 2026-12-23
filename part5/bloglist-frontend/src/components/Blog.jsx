import { useState } from "react";

const Blog = ({ blog, likeBlog, removeBlog, canRemove }) => {
  const [showDetails, setShowDetails] = useState(false);
  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: "solid",
    borderWidth: 1,
    marginBottom: 5,
  };

  const removeButtonStyle = {
    background: "#f44",
  };

  return (
    <div style={blogStyle} className="blog">
      <div>
        {blog.title} {blog.author}
        <button onClick={() => setShowDetails(!showDetails)}>
          {showDetails ? "hide" : "view"}
        </button>
      </div>
      {showDetails && (
        <>
          <div>{blog.url}</div>
          <div>
            likes: {blog.likes}
            <button onClick={likeBlog}>like</button>
          </div>
          <div>{blog.user?.name}</div>
          {canRemove && (
            <button style={removeButtonStyle} onClick={removeBlog}>
              remove
            </button>
          )}
        </>
      )}
    </div>
  );
};

export default Blog;
