import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";
import { Link, useLocation } from "react-router-dom";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Movies", to: "/movies" },
  { label: "Add Movie", to: "/movies/new" },
];

function Navbar() {
  const location = useLocation();

  return (
    <AppBar position="sticky" color="default" elevation={1}>
      <Toolbar
        sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="h6" component="div">
            Movie Vault
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 1 }}>
          {navItems.map((item) => {
            const isActive =
              item.to === "/"
                ? location.pathname === item.to
                : location.pathname.startsWith(item.to);

            return (
              <Button
                key={item.to}
                component={Link}
                to={item.to}
                color={isActive ? "primary" : "inherit"}
                variant={isActive ? "contained" : "text"}
              >
                {item.label}
              </Button>
            );
          })}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
