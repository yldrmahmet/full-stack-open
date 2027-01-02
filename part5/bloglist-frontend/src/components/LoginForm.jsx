import { useState } from "react";
import { TextField } from "@mui/material";
import FormLayout from "./FormLayout";

const LoginForm = ({ login }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (event) => {
    event.preventDefault();
    login({ username: username, password: password });
  };

  return (
    <FormLayout title="login" buttonText="login" onSubmit={handleLogin}>
      <TextField
        fullWidth
        size="small"
        label="username"
        type="text"
        value={username}
        name="username"
        onChange={(event) => setUsername(event.target.value)}
      />
      <TextField
        fullWidth
        size="small"
        label="password"
        type="password"
        value={password}
        name="password"
        onChange={(event) => setPassword(event.target.value)}
      />
    </FormLayout>
  );
};

export default LoginForm;
