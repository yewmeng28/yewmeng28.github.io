import { Box, Typography } from "@mui/material";
import ProjectCard from "../components/ProjectCard.tsx";
import { projects } from "../data/projects.ts";

export default function Projects() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        px: 2,
        py: 5,
        bgcolor: "transparent",
        color: "text.primary",
      }}
    >
      <Typography variant="h3" align="center" gutterBottom>
        Personal and Group Projects
      </Typography>
      <Typography align="center" color="text.secondary" sx={{ maxWidth: 700 }}>
        Most of my recent projects are built together with AI coding tools. Each card says how AI
        was used.
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" },
          gap: 3,
          mt: 4,
          width: "100%",
          maxWidth: 1200,
        }}
      >
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </Box>
    </Box>
  );
}
