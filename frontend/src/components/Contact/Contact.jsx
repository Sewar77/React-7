import {
  Button,
  Container,
  Paper,
  Rating,
  TextField,
  Typography,
} from "@mui/material";
import Header from "../Layout/Header";
import { useState } from "react";
import { useMessages } from "../../Hooks/useMessages";
export default function Contact() {
  const { createMessage } = useMessages();
  const [message, setMessage] = useState({
    name: "",
    email: "",
    feedback: "",
    rating: 0,
  });
  const handleSubmit = () => {
    createMessage(message);
  };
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
          <TextField
            label="Name"
            required
            value={message.name}
            onChange={(e) => setMessage({ ...message, name: e.target.value })}
          />
          <TextField
            label="Email"
            value={message.email}
            onChange={(e) => setMessage({ ...message, email: e.target.value })}
          />
          <TextField
            label="Message"
            required
            multiline
            minRows={4}
            value={message.feedback}
            onChange={(e) =>
              setMessage({ ...message, feedback: e.target.value })
            }
          />
          Rate us
          <Rating
            name="no-value"
            value={message.rating}
            onChange={(e) => setMessage({ ...message, rating: e.target.value })}
          />
          <Button variant="contained" color="success" onClick={handleSubmit}>
            Send Message
          </Button>
        </Paper>
      </Container>
    </>
  );
}
