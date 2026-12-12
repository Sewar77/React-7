import { Box, Container, Typography } from "@mui/material";

export default function Hero() {
  return (
    <>
      <Container
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          p: 2,
          gap: 3,
          alignContent: "center",
          alignItems: "center",
          my: 3,
        }}
      >
        <Box
          sx={{
            width: "50%",
          }}
        >
          <Typography variant="h6">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Animi a in
            nostrum eveniet deleniti, molestiae esse laudantium corporis minima
            velit! Exercitationem nulla vero nisi, porro non voluptate illum
            corrupti quod?
          </Typography>
        </Box>
        <Box component={"img"} src="../../../public/download.png" />
      </Container>
    </>
  );
}
