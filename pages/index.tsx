import { GetStaticProps } from "next";
import { useRef } from "react";
import LoadingBar, { LoadingBarRef } from "react-top-loading-bar";
import Hero from "../components/home/hero";
import NavBarHome from "../components/home/navbar-home";
import { Box, Container, Typography, Paper } from "@mui/material";

interface HomePageProps { }

const HomePage: React.FC<HomePageProps> = ({ }) => {
  const loadingBarRef: React.Ref<LoadingBarRef> = useRef(null);

  return (
    <>
      <LoadingBar color="#6B8E23" ref={loadingBarRef} />
      <NavBarHome loadingBarRef={loadingBarRef} />

      <Container maxWidth="xl" sx={{ mt: 4 }}>
        <Box sx={{ display: 'flex', gap: 4 }}>
          {/* Left Sidebar */}
          <Box sx={{ width: '280px', flexShrink: 0 }}>
            <Paper elevation={2} sx={{ p: 3, position: 'sticky', top: 20 }}>
              {/* About Section */}
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: '#2c3e50' }}>
                About
              </Typography>
              <Typography variant="body2" sx={{ mb: 3, color: '#666', lineHeight: 1.6 }}>
                CheatDetector is an AI-powered online examination platform that ensures
                fair and honest assessments through advanced face detection and monitoring technology.
              </Typography>

              {/* Future Scope Section */}
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: '#2c3e50', mt: 3 }}>
                Future Scope
              </Typography>
              <Typography variant="body2" sx={{ color: '#666', lineHeight: 1.6 }}>
                • Advanced behavior analysis
                <br />
                • Multi-device detection
                <br />
                • Real-time alerts
                <br />
                • Detailed analytics dashboard
                <br />
                • Mobile app integration
              </Typography>

              {/* Features Section */}
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: '#2c3e50', mt: 3 }}>
                Key Features
              </Typography>
              <Typography variant="body2" sx={{ color: '#666', lineHeight: 1.6 }}>
                • AI-powered monitoring
                <br />
                • Face detection
                <br />
                • Instant results
                <br />
                • Secure platform
                <br />
                • Easy to use
              </Typography>
            </Paper>
          </Box>

          {/* Main Content */}
          <Box sx={{ flex: 1 }}>
            <Hero loadingBarRef={loadingBarRef} />
          </Box>
        </Box>
      </Container>
    </>
  );
};

const getStaticProps: GetStaticProps = (context) => {
  return {
    props: {},
  };
};

export default HomePage;
export { getStaticProps };
