import { Box, Button, Card, CardActions, CardContent, Chip, Typography } from "@mui/material";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import type { Project } from "../data/projects.ts";

export default function ProjectCard({ project }: { project: Project }) {
  const [primary, ...rest] = project.links;
  return (
    <Card
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        borderTop: 4,
        borderColor: project.accent,
        boxShadow: 4,
      }}
    >
      {project.screenshots && (
        <Box
          sx={{
            display: "flex",
            gap: 1,
            overflowX: "auto",
            p: 1.5,
            pb: 0,
            scrollSnapType: "x proximity",
          }}
        >
          {project.screenshots.map((src, i) => (
            <Box
              key={src}
              component="a"
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              sx={{ flex: "0 0 auto", scrollSnapAlign: "start", lineHeight: 0 }}
            >
              <Box
                component="img"
                src={src}
                alt={`${project.title} screenshot ${i + 1}`}
                loading="lazy"
                sx={{
                  height: 200,
                  width: "auto",
                  borderRadius: 1.5,
                  border: 1,
                  borderColor: "divider",
                }}
              />
            </Box>
          ))}
        </Box>
      )}
      <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column", gap: 1.5 }}>
        <Box>
          <Typography variant="overline" color="text.secondary">
            {project.kind}
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            {project.title}
          </Typography>
        </Box>
        <Typography variant="body2">{project.description}</Typography>
        {project.ai && (
          <Box
            sx={{
              display: "flex",
              gap: 1,
              p: 1.25,
              borderRadius: 2,
              bgcolor: "action.hover",
            }}
          >
            <AutoAwesomeIcon fontSize="small" sx={{ color: project.accent, mt: 0.25 }} />
            <Typography variant="body2" color="text.secondary">
              <strong>AI use:</strong> {project.ai}
            </Typography>
          </Box>
        )}
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mt: "auto" }}>
          {project.tags.map((t) => (
            <Chip key={t} label={t} size="small" variant="outlined" />
          ))}
        </Box>
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2 }}>
        <Button
          variant="contained"
          href={primary.href}
          target="_blank"
          rel="noopener noreferrer"
          sx={(theme) =>
            theme.palette.mode === "dark"
              ? {
                  bgcolor: "primary.dark",
                  color: "#fff",
                  "&:hover": { bgcolor: "primary.dark", filter: "brightness(1.25)" },
                }
              : {}
          }
        >
          {primary.label}
        </Button>
        {rest.map((l) => (
          <Button key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
            {l.label}
          </Button>
        ))}
      </CardActions>
    </Card>
  );
}
