import { useState } from "react";
import { Button, TextField, Stack } from "@mui/material";

const LoginForm = ({ login }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (event) => {
    event.preventDefault();
    login({ username: username, password: password });
  };

  return (
    <>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <Stack spacing={2} sx={{ alignItems: "start" }}>
          <TextField
            variant="standard"
            label="username"
            type="text"
            value={username}
            name="username"
            onChange={(event) => setUsername(event.target.value)}
          />
          <TextField
            variant="standard"
            label="password"
            type="password"
            value={password}
            name="password"
            onChange={(event) => setPassword(event.target.value)}
          />
          <Button variant="contained" type="submit">
            login
          </Button>
        </Stack>
      </form>
    </>
  );
};

export default LoginForm;
