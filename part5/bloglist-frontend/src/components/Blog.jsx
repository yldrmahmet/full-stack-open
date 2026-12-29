import {
  Card,
  Typography,
  Button,
  CardContent,
  Stack,
  Link,
} from "@mui/material";

const Blog = ({ blog, user, likeBlog, removeBlog }) => {
  if (!blog) return null;

  const canRemove = user && user.username === blog.user?.username;

  return (
    <Card sx={{ marginTop: 2, maxWidth: "500px" }}>
      <CardContent>
        <Stack spacing={1}>
          <Typography variant="h5" component="h2">
            {blog.title}
          </Typography>
          <Typography color="textSecondary">by {blog.author}</Typography>
          <Typography>
            <Link href={blog.url}>{blog.url}</Link>
          </Typography>
          <Typography color="textSecondary">
            Added by {blog.user?.name}
          </Typography>

          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Typography>{blog.likes} likes</Typography>
            {user && (
              <Button variant="outlined" onClick={likeBlog}>
                like
              </Button>
            )}
            {canRemove && (
              <Button variant="outlined" color="error" onClick={removeBlog}>
                remove
              </Button>
            )}
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default Blog;
