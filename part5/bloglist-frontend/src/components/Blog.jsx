const Blog = ({ blog, user, likeBlog, removeBlog }) => {
  if (!blog) return null;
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

  const canRemove = user && user.username === blog.user?.username;

  return (
    <div style={blogStyle} className="blog">
      <div>
        {blog.title} {blog.author}
      </div>
      <div>{blog.url}</div>
      <div>
        likes: {blog.likes}
        {user && <button onClick={likeBlog}>like</button>}
      </div>
      <div>{blog.user?.name}</div>
      {canRemove && (
        <button style={removeButtonStyle} onClick={removeBlog}>
          remove
        </button>
      )}
    </div>
  );
};

export default Blog;
