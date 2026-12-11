const Notification = ({ message, messageType }) => {
  if (!message) return null;
  return messageType === "error" ? (
    <div className="error">{message}</div>
  ) : (
    <div className="success">{message}</div>
  );
};

export default Notification;
