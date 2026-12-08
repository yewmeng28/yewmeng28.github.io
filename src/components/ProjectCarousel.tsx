import { useEffect, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Box, Button, Chip, IconButton, Typography } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { projects } from "../data/projects.ts";

const INTERVAL_MS = 5000;

export default function ProjectCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = projects.length;

  useEffect(() => {
    if (paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused, count]);

  const go = (delta: number) => setIndex((i) => (i + delta + count) % count);

  return (
    <Box
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      sx={{ width: "100%", maxWidth: 900, mx: "auto" }}
      aria-roledescription="carousel"
      aria-label="Featured projects"
    >
      <Typography variant="h4" align="center" gutterBottom>
        Things I've built
      </Typography>

      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <IconButton aria-label="Previous project" onClick={() => go(-1)}>
          <ChevronLeftIcon />
        </IconButton>

        <Box sx={{ overflow: "hidden", flexGrow: 1, borderRadius: 3 }}>
          <Box
            sx={{
              display: "flex",
              transition: "transform 500ms ease",
              transform: `translateX(-${index * 100}%)`,
            }}
          >
            {projects.map((p, i) => (
              <Box
                key={p.title}
                aria-hidden={i !== index}
                sx={{
                  flex: "0 0 100%",
                  minHeight: 220,
                  p: { xs: 2.5, md: 4 },
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 3,
                  color: "#fff",
                  background: `linear-gradient(135deg, ${p.accent}, #16171d)`,
                }}
              >
                <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, minWidth: 0 }}>
                <Chip
                  label={p.kind}
                  size="small"
                  sx={{ alignSelf: "flex-start", color: "#fff", bgcolor: "rgba(255,255,255,0.2)" }}
                />
                <Typography variant="h4" sx={{ fontWeight: 700, fontSize: { xs: "1.5rem", md: "2rem" } }}>
                  {p.title}
                </Typography>
                <Typography>{p.summary}</Typography>
                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 1 }}>
                  <Button
                    variant="contained"
                    color="inherit"
                    size="small"
                    href={p.links[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={i === index ? 0 : -1}
                    sx={{ color: "#16171d" }}
                  >
                    {p.links[0].label}
                  </Button>
                  <Button
                    size="small"
                    component={RouterLink}
                    to="/projects"
                    tabIndex={i === index ? 0 : -1}
                    sx={{ color: "#fff" }}
                  >
                    Details
                  </Button>
                </Box>
                </Box>
                {p.screenshots?.[0] && (
                  <Box
                    component="img"
                    src={p.screenshots[0]}
                    alt=""
                    loading="lazy"
                    sx={{
                      display: { xs: "none", sm: "block" },
                      height: 200,
                      width: "auto",
                      maxWidth: "45%",
                      objectFit: "cover",
                      borderRadius: 2,
                      boxShadow: 6,
                      border: "2px solid rgba(255,255,255,0.3)",
                    }}
                  />
                )}
              </Box>
            ))}
          </Box>
        </Box>

        <IconButton aria-label="Next project" onClick={() => go(1)}>
          <ChevronRightIcon />
        </IconButton>
      </Box>

      <Box sx={{ display: "flex", justifyContent: "center", gap: 1, mt: 1.5 }}>
        {projects.map((p, i) => (
          <Box
            key={p.title}
            component="button"
            aria-label={`Show ${p.title}`}
            onClick={() => setIndex(i)}
            sx={{
              width: 10,
              height: 10,
              p: 0,
              border: 0,
              borderRadius: "50%",
              cursor: "pointer",
              bgcolor: i === index ? "primary.main" : "action.disabled",
            }}
          />
        ))}
      </Box>
    </Box>
  );
}
