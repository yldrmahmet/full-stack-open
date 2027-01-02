import { Link } from "react-router";
import { AppBar, Toolbar, Button, Typography } from "@mui/material";

const Header = ({ user, logout }) => {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h5" component="h1" sx={{ flexGrow: 1 }}>
          Blog app
        </Typography>
        <Button color="inherit" component={Link} style={{ padding: 5 }} to="/">
          blogs
        </Button>
        {user && (
          <Button
            color="inherit"
            component={Link}
            style={{ padding: 5 }}
            to="/create"
          >
            new blog
          </Button>
        )}
        {!user && (
          <Button
            color="inherit"
            component={Link}
            style={{ padding: 5 }}
            to="/login"
          >
            login
          </Button>
        )}
        {user && (
          <Button color="inherit" onClick={logout}>
            logout ({user.name})
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;
