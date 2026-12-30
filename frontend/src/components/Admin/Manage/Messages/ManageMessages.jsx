import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Divider,
  Grid,
  Rating,
  Typography,
} from "@mui/material";
import { useMessages } from "../../../../Hooks/useMessages";
export default function ManageMessages() {
  const { messages, updateMessageStatus } = useMessages();
  return (
    <>
      <Box
        sx={{
          my: 3,
        }}
      >
        <Typography variant="h1">Manage Messages</Typography>
        <Divider>clients feedbacks</Divider>
        <Grid container spacing={5}>
          {messages.map((msg, idx) => {
            return (
              <Grid key={msg.id}>
                <Card>
                  <CardHeader title={msg.status} />
                  <CardContent>
                    <Typography variant="body1">{msg.name}</Typography>
                    <Typography variant="body2">
                      {msg.email || "No Email Provided"}
                    </Typography>
                    <Typography variant="h6">{msg.feedback}</Typography>
                    <Rating value={msg.rating} readOnly />
                  </CardContent>
                  <CardActions>
                    <Button
                      variant="contained"
                      color="success"
                      onClick={() => updateMessageStatus(msg.id, "approved")}
                    >
                      Approve
                    </Button>
                    <Button
                      variant="contained"
                      color="warning"
                      onClick={() => updateMessageStatus(msg.id, "pending")}
                    >
                      Pending
                    </Button>
                    <Button
                      variant="contained"
                      color="error"
                      onClick={() => updateMessageStatus(msg.id, "rejected")}
                    >
                      Rejected
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Box>
    </>
  );
}
