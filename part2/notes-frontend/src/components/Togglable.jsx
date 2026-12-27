import { useImperativeHandle, useState } from "react";
import { Button } from "@mui/material";

const Togglable = ({ children, buttonLabel, ref }) => {
  const [visible, setVisible] = useState(false);

  const hideWhenVisible = { display: visible ? "none" : "" };
  const showWhenVisible = { display: visible ? "" : "none" };

  useImperativeHandle(ref, () => {
    return { hide: () => setVisible(false) };
  });

  return (
    <>
      <div style={hideWhenVisible}>
        <Button
          variant="contained"
          onClick={() => setVisible(true)}
          style={{ marginTop: 5, marginBottom: 5 }}
        >
          {buttonLabel}
        </Button>
      </div>
      <div style={showWhenVisible}>
        {children}
        <Button
          variant="contained"
          onClick={() => setVisible(false)}
          style={{ marginTop: 5, marginBottom: 5 }}
        >
          cancel
        </Button>
      </div>
    </>
  );
};

export default Togglable;
