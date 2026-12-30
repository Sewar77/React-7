import {
  Box,
  Card,
  CardContent,
  CardHeader,
  Container,
  Divider,
  Grid,
  Rating,
  Typography,
} from "@mui/material";
import { useMessages } from "../../Hooks/useMessages";
import { useEffect } from "react";

export default function Feedbacks() {
  const { approvedMessages, getApprovedMessage } = useMessages();
  console.log(approvedMessages);
  //   getApprovedMessage();
  // use effect
  useEffect(() => {
    getApprovedMessage(); // call the function
  }, []); // condition
  //   api
  return (
    <>
      <Container
        sx={{
          my: 3,
          p: 3,
        }}
      >
        <Divider>clients feedbacks</Divider>
        <Grid container spacing={5}>
          {approvedMessages.map((msg, idx) => {
            return (
              <Grid key={msg.id}>
                <Card>
                  <CardContent>
                    <Typography variant="body1">{msg.name}</Typography>
                    <Typography variant="h6">{msg.feedback}</Typography>
                    <Rating value={msg.rating} readOnly />
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </>
  );
}
