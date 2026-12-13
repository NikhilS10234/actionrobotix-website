import { Box, Container, Grid2, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import HandshakeIcon from "@mui/icons-material/Handshake";
import StarIcon from "@mui/icons-material/Star";
import Reveal from "./Reveal";
import { glassCardSx, sectionSx } from "./styles";
import { sponsors } from "../data/sponsors";

const featured = sponsors.filter((s) => s.featured);
const supporting = sponsors.filter((s) => !s.featured);

/**
 * The sponsorship section. `showCta` adds the "become a sponsor" button, which
 * we only want on the homepage since Support Us already has its own CTA.
 */
const SponsorsSection = ({ showCta = false }) => {
  const navigate = useNavigate();

  return (
    <Box sx={sectionSx}>
      <Container maxWidth="lg">
        <Reveal>
          <Box
            sx={{
              p: { xs: 3, md: 6 },
              borderRadius: 6,
              border: "1px solid rgba(255,255,255,0.1)",
              background:
                "linear-gradient(135deg, rgba(47,125,255,0.10) 0%, rgba(255,122,26,0.10) 100%)",
            }}
          >
            <Box sx={{ textAlign: "center", mb: 5 }}>
              <HandshakeIcon sx={{ fontSize: 42, color: "secondary.main", mb: 1 }} />
              <Typography
                variant="overline"
                sx={{ display: "block", color: "secondary.main", fontWeight: 700, letterSpacing: 2 }}
              >
                THANK YOU TO OUR SPONSORS
              </Typography>
              <Typography variant="h3" sx={{ mt: 1, mb: 1.5 }}>
                Powered by Our Partners
              </Typography>
              <Typography variant="body1" sx={{ color: "text.secondary", maxWidth: 640, mx: "auto" }}>
                These organizations make our season possible, from grants and travel to the materials
                and machining our robot is built from.
              </Typography>
            </Box>

            {/* Featured: the in-kind partners our build depends on */}
            <Grid2 container spacing={2.5} sx={{ mb: supporting.length ? 4 : 0 }}>
              {featured.map((s, i) => (
                <Grid2 key={s.name} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Reveal delay={i * 0.08}>
                    <Box sx={{ ...glassCardSx, p: 3, height: "100%", textAlign: "center" }}>
                      <StarIcon sx={{ fontSize: 20, color: "secondary.main", mb: 1 }} />
                      <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "primary.light" }}>
                        {s.name}
                      </Typography>
                      {s.note && (
                        <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.5 }}>
                          {s.note}
                        </Typography>
                      )}
                    </Box>
                  </Reveal>
                </Grid2>
              ))}
            </Grid2>

            {/* Everyone else, in a quieter row */}
            {supporting.length > 0 && (
              <Reveal>
                <Grid2 container spacing={2}>
                  {supporting.map((s) => (
                    <Grid2 key={s.name} size={{ xs: 12, sm: 6, md: 3 }}>
                      <Box
                        sx={{
                          p: 2,
                          height: "100%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          textAlign: "center",
                          borderRadius: 3,
                          border: "1px solid rgba(255,255,255,0.08)",
                          bgcolor: "rgba(255,255,255,0.03)",
                        }}
                      >
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {s.name}
                        </Typography>
                      </Box>
                    </Grid2>
                  ))}
                </Grid2>
              </Reveal>
            )}

            {showCta && (
              <Box sx={{ textAlign: "center", mt: 5 }}>
                <Button
                  variant="contained"
                  color="secondary"
                  size="large"
                  endIcon={<HandshakeIcon />}
                  onClick={() => navigate("/supportus")}
                >
                  Become a Sponsor
                </Button>
              </Box>
            )}
          </Box>
        </Reveal>
      </Container>
    </Box>
  );
};

export default SponsorsSection;
