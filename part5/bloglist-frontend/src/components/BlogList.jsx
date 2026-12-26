import Blog from "./Blog";

const BlogList = ({ blogs, likeBlog, removeBlog, user }) => {
  return (
    <div>
      <h1>blogs</h1>
      {blogs
        .toSorted((a, b) => {
          if (a.likes > b.likes) return -1;
          else if (b.likes > a.likes) return 1;
          else return 0;
        })
        .map((blog) => (
          <Blog
            key={blog.id}
            blog={blog}
            likeBlog={() => likeBlog(blog.id)}
            removeBlog={() => removeBlog(blog.id)}
            canRemove={user && user.username === blog.user?.username}
          />
        ))}
    </div>
  );
};

export default BlogList;
