import { Button, Container, Paper, TextField, Typography } from "@mui/material";
import Header from "../Layout/Header";
export default function Contact() {
  return (
    <>
      <Header />
      <Container
        sx={{
          my: "auto",
        }}
      >
        <Paper
          elevation={4}
          sx={{
            p: 3,
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}
        >
          <Typography variant="h4">Connect with us</Typography>
          <TextField label="Name" />
          <TextField label="Email" />
          <TextField label="Message" multiline minRows={4} />
          <Button variant="contained" color="success">
            Send Message
          </Button>
        </Paper>
      </Container>
    </>
  );
}
