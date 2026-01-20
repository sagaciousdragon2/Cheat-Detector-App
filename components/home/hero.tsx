import React from "react";
import classes from "./home.module.scss";
import { Button, Container, Box, Typography } from "@mui/material";
import LoginIcon from "@mui/icons-material/Login";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { LoadingBarRef } from "react-top-loading-bar";

interface HeroProps {
  loadingBarRef: React.RefObject<LoadingBarRef>;
}

import ThemeSwitcher from "../common/ThemeSwitcher";
import { useTheme } from "../../contexts/ThemeContext";

// ... (other imports)

const Hero: React.FC<HeroProps> = ({ loadingBarRef }) => {
  const session = useSession();
  const { currentTheme } = useTheme();

  const showLoadingWidget = () => {
    loadingBarRef.current.continuousStart(50);
  };

  return (
    <React.Fragment>
      <section
        className={currentTheme === 'anime' ? '' : classes.heroSection}
        style={{
          paddingTop: currentTheme === 'anime' ? '6rem' : undefined,
          minHeight: '100vh', // Ensure it covers screen
        }}
      >
        <Container maxWidth="md">
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 700,
                mb: 2,
                fontSize: { xs: '2rem', md: '3rem' },
                color: '#2c3e50',
              }}
            >
              Secure Online Exams
            </Typography>

            <Typography
              variant="h6"
              sx={{
                mb: 4,
                color: '#666',
                fontWeight: 400,
                lineHeight: 1.6,
              }}
            >
              AI-powered exam monitoring to ensure fair and honest assessments
            </Typography>

            {/* CTA Button */}
            <Box sx={{ mb: 8 }}>
              {session.status === "authenticated" ? (
                <Link href="/dashboard">
                  <Button
                    startIcon={<ArrowOutwardIcon />}
                    variant="contained"
                    size="large"
                    sx={{
                      background: '#6B8E23',
                      color: 'white',
                      fontWeight: 600,
                      px: 4,
                      py: 1.5,
                      fontSize: '1.1rem',
                      textTransform: 'none',
                      borderRadius: '8px',
                      '&:hover': {
                        background: '#5a7a1e',
                      }
                    }}
                    onClick={showLoadingWidget}
                  >
                    Go to Dashboard
                  </Button>
                </Link>
              ) : (
                <Link href="/auth/login">
                  <Button
                    startIcon={<LoginIcon />}
                    variant="contained"
                    size="large"
                    sx={{
                      background: '#6B8E23',
                      color: 'white',
                      fontWeight: 600,
                      px: 4,
                      py: 1.5,
                      fontSize: '1.1rem',
                      textTransform: 'none',
                      borderRadius: '8px',
                      '&:hover': {
                        background: '#5a7a1e',
                      }
                    }}
                    disabled={session.status === "loading"}
                    onClick={showLoadingWidget}
                  >
                    Get Started
                  </Button>
                </Link>
              )}
            </Box>

            {/* How It Works */}
            <Box sx={{ mb: 5, textAlign: 'left', maxWidth: '600px', mx: 'auto' }}>
              <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, color: '#2c3e50', textAlign: 'center' }}>
                How It Works
              </Typography>

              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <CheckCircleIcon sx={{ color: '#6B8E23', mr: 2 }} />
                <Typography variant="body1" sx={{ color: '#555' }}>
                  <strong>Login</strong> - Access your assigned exams securely
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <CheckCircleIcon sx={{ color: '#6B8E23', mr: 2 }} />
                <Typography variant="body1" sx={{ color: '#555' }}>
                  <strong>Take Exam</strong> - Answer questions within the time limit
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <CheckCircleIcon sx={{ color: '#6B8E23', mr: 2 }} />
                <Typography variant="body1" sx={{ color: '#555' }}>
                  <strong>AI Monitoring</strong> - Face detection ensures exam integrity
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <CheckCircleIcon sx={{ color: '#6B8E23', mr: 2 }} />
                <Typography variant="body1" sx={{ color: '#555' }}>
                  <strong>Get Results</strong> - View your score and correct answers
                </Typography>
              </Box>
            </Box>
          </Box>
        </Container>
      </section>
    </React.Fragment>
  );
};

export default Hero;
