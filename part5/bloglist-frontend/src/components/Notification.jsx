import { Alert } from "@mui/material";

const Notification = ({ message, messageType }) => {
  if (!message) return null;
  return (
    <Alert style={{ marginTop: 10, marginBottom: 10 }} severity={messageType}>
      {message}
    </Alert>
  );
};

export default Notification;
