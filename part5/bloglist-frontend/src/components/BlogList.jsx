import { Link } from "react-router";
import {
  List,
  ListItemButton,
  ListItemText,
  Paper,
  Typography,
} from "@mui/material";

const BlogList = ({ blogs }) => {
  const sortedBlogs = blogs.toSorted((a, b) => b.likes - a.likes);

  return (
    <List component={Paper}>
      {sortedBlogs.map((blog) => (
        <ListItemButton key={blog.id} component={Link} to={`/blogs/${blog.id}`}>
          <ListItemText primary={blog.title} secondary={blog.author} />
          <Typography color="textSecondary">{blog.likes} likes</Typography>
        </ListItemButton>
      ))}
    </List>
  );
};

export default BlogList;
