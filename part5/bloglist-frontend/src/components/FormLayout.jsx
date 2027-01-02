import { Typography, Stack, Button } from "@mui/material";

const FormLayout = ({ title, buttonText, onSubmit, children }) => {
  return (
    <>
      <Typography variant="h5" component="h2" sx={{ marginY: 2 }}>
        {title}
      </Typography>
      <form onSubmit={onSubmit}>
        <Stack spacing={2} sx={{ alignItems: "start", maxWidth: "400px" }}>
          {children}
          <Button variant="contained" type="submit">
            {buttonText}
          </Button>
        </Stack>
      </form>
    </>
  );
};

export default FormLayout;
