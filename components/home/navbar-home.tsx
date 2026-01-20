import React, { JSXElementConstructor, ReactElement, useState } from "react";
import {
  AppBar,
  Box,
  Button,
  Container,
  CssBaseline,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
  useScrollTrigger,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

import classes from "./navbar-home.module.scss";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import LoadingBar, { LoadingBarRef } from "react-top-loading-bar";

interface NavBarHomeProps {
  window?: () => Window;
  loadingBarRef: React.RefObject<LoadingBarRef>;
}

interface NavButtonProps {
  text: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

interface ElevationScrollProps {
  children: ReactElement<any, string | JSXElementConstructor<any>>;
  window?: () => Window;
}

const ElevationScroll: React.FC<ElevationScrollProps> = ({
  children,
  window,
}) => {
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 0,
    target: window ? window() : undefined,
  });

  return React.cloneElement(children, {
    elevation: trigger ? 4 : 0,
    color: trigger ? "default" : "transparent",
    // sx: {
    //   paddingTop: trigger ? "1rem" : "1rem",
    //   paddingBottom: trigger ? "1rem" : "1rem",
    // },
  });
};

const NavButton: React.FC<NavButtonProps> = ({ text, onClick }) => {
  return (
    <Button
      onClick={onClick}
      variant="outlined"
      sx={{
        borderRadius: "2rem",
        marginLeft: "1rem",
        borderColor: "#6B8E23",
        color: "#6B8E23",
        '&:hover': {
          borderColor: "#5a7a1e",
          background: 'rgba(107, 142, 35, 0.1)',
        }
      }}
    >
      {text}
    </Button>
  );
};

const drawerWidth = 240;

import ThemeSwitcher from "../common/ThemeSwitcher";
import { useTheme } from "../../contexts/ThemeContext";

// ... (other imports)

const NavBarHome: React.FC<NavBarHomeProps> = (props) => {
  const { window, loadingBarRef } = props;
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const session = useSession();
  const { currentTheme } = useTheme();

  const showLoadingWidget = () => {
    loadingBarRef.current.continuousStart(50);
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogout = async () => {
    loadingBarRef.current.continuousStart(50);
    await signOut({ redirect: false });
    loadingBarRef.current.complete();
  };

  const gotoPage = async (url: string) => {
    loadingBarRef.current.continuousStart(50);
    router.push(url);
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: "center" }}>
      <Typography variant="h6" sx={{ my: 2, fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}>
        CheatDetector
      </Typography>
      <Divider />
      <List>
        {["Home"].map((item) => (
          <ListItem key={item} disablePadding>
            <ListItemButton sx={{ textAlign: "center" }}>
              <ListItemText primary={item} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  const container =
    window !== undefined ? () => window().document.body : undefined;

  return (
    <React.Fragment>
      <CssBaseline />

      <ElevationScroll>
        <AppBar
          sx={{
            paddingTop: "1rem",
            paddingBottom: "1rem",
            background:
              currentTheme === 'anime' ? 'rgba(255, 255, 255, 0.2)' :
                currentTheme === 'dark' ? '#1e1e1e' : "#ffffff",
            backdropFilter: currentTheme === 'anime' ? 'blur(10px)' : 'none',
            color: currentTheme === 'dark' ? '#ffffff' : "#2c3e50",
            boxShadow: currentTheme === 'anime' ? 'none' : undefined,
            borderBottom: currentTheme === 'anime' ? '1px solid rgba(255,255,255,0.3)' : undefined,
          }}
        >
          <Container>
            <Toolbar>
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ mr: 2, display: { sm: "none" } }}
              >
                <MenuIcon />
              </IconButton>

              <Link href="/">
                <Image
                  src="/images/logo.png"
                  height="56px"
                  width="56px"
                  alt="Logo"
                  className={classes.navLogo}
                />
              </Link>

              <Typography
                variant="h5"
                component="div"
                sx={{
                  flexGrow: 1,
                  ml: 2,
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 700,
                  letterSpacing: '0.5px',
                  fontSize: '1.5rem',
                  color: currentTheme === 'dark' ? '#ffffff' : "#2c3e50"
                }}
              >
                CheatDetector
              </Typography>

              <Box sx={{ display: { xs: "none", sm: "flex" }, alignItems: 'center' }}>
                <ThemeSwitcher />

                <Link href="/">
                  <NavButton text="Home" />
                </Link>

                {session.status === "authenticated" && (
                  <NavButton
                    text="Dashboard"
                    onClick={() => gotoPage("/dashboard")}
                  />
                )}

                {session.status === "unauthenticated" && (
                  <NavButton
                    text="Login"
                    onClick={() => gotoPage("/auth/login")}
                  />
                )}

                {session.status === "authenticated" && (
                  <NavButton text="Logout" onClick={handleLogout} />
                )}
              </Box>
            </Toolbar>
          </Container>
        </AppBar>
      </ElevationScroll>

      {/* <Toolbar /> */}

      <Box component="nav">
        <Drawer
          container={container}
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
        >
          {drawer}
        </Drawer>
      </Box>
    </React.Fragment>
  );
};

export default NavBarHome;
