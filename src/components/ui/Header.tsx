'use client'
import { AppBar, Box, Button, Container, Divider, IconButton, ListItemIcon, Menu, MenuItem, Toolbar, Typography } from "@mui/material";
import { useState } from "react";

export default function Header() {

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    }

    const handleClose = () => {
        setAnchorEl(null);
    }
  return (
    <AppBar position="static" color="default" elevation={2}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
          <Box display="flex" alignItems="center" gap={1}>
            <img
              src="/logo.png"
              alt="Logo"
              style={{ width: 120, borderRadius: "50%" }}
            />
            <Typography
              variant="h6"
              noWrap
              sx={{
                fontWeight: 600,
                color: "primary.main",
                textDecoration: "none",
              }}
            >
              e-Commerce Gapsi
            </Typography>
          </Box>

    
         
        </Toolbar>
      </Container>
    </AppBar>
  );
}
