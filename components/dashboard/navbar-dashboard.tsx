import React, { useEffect, useRef, useState } from "react";
import {
  AppBar,
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

import classes from "./navbar-dashboard.module.scss";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import LoadingBar, { LoadingBarRef } from "react-top-loading-bar";

interface NavBarDashboardProps {
  window?: () => Window;
  loadingBarRef: React.RefObject<LoadingBarRef>;
}

const drawerWidth = 240;

const NavBarDashboard: React.FC<NavBarDashboardProps> = (props) => {
  const { window, loadingBarRef } = props;
  const [mobileOpen, setMobileOpen] = useState(false);

  const router = useRouter();
  const session = useSession();

  const showLoading = () => {
    loadingBarRef.current.continuousStart(50);
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogout = async () => {
    loadingBarRef.current.continuousStart(50);
    await signOut({ redirect: false });
    await router.replace("/auth/login");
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
      <AppBar
        position="static"
        sx={{
          background: "#ffffff",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
          py: 1,
        }}
      >
        <Toolbar sx={{ minHeight: '64px !important' }}>
          <Link href="/">
            <Image
              src="/images/logo.png"
              height="56px"
              width="56px"
              alt="Logo"
              className={classes.navLogo}
              onClick={showLoading}
            />
          </Link>

          <Typography variant="h5" component="div" sx={{ flexGrow: 1, ml: 2, fontFamily: 'Poppins, sans-serif', fontWeight: 700, letterSpacing: '0.5px', fontSize: '1.5rem', color: '#2c3e50' }}>
            CheatDetector
          </Typography>

          <Link href="/">
            <Button
              sx={{
                color: "#2c3e50",
                fontWeight: 600,
                textTransform: 'none',
                mr: 2,
                '&:hover': {
                  background: 'rgba(107, 142, 35, 0.1)',
                }
              }}
            >
              Home
            </Button>
          </Link>

          {session.status === "authenticated" && (
            <Button
              onClick={handleLogout}
              sx={{
                color: "#fff",
                background: "#6B8E23",
                fontWeight: 600,
                textTransform: 'none',
                px: 2,
                '&:hover': {
                  background: '#5a7a1e',
                }
              }}
            >
              Logout
            </Button>
          )}
        </Toolbar>
      </AppBar>
    </React.Fragment>
  );
};

export default NavBarDashboard;
