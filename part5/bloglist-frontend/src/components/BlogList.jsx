import { Link } from "react-router";

const BlogList = ({ blogs }) => {
  return (
    <div>
      <h2>blog app</h2>
      {blogs
        .toSorted((a, b) => {
          if (a.likes > b.likes) return -1;
          else if (b.likes > a.likes) return 1;
          else return 0;
        })
        .map((blog) => (
          <Link key={blog.id} to={`/blogs/${blog.id}`}>
            {blog.title}
            <br />
          </Link>
        ))}
    </div>
  );
};

export default BlogList;
