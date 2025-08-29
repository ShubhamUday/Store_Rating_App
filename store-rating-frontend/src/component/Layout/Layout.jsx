import { AppProvider } from "@toolpad/core/AppProvider";
import { useState, useMemo } from "react";
import { DashboardLayout, ThemeSwitcher } from "@toolpad/core/DashboardLayout";
import { createTheme, CssBaseline, IconButton, Stack, TextField, Tooltip, Typography, } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import SearchIcon from "@mui/icons-material/Search";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import { useAuth } from "../../context/AuthContext";
import { Outlet, useNavigate } from "react-router-dom";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import StoreMallDirectoryIcon from "@mui/icons-material/StoreMallDirectory";
import AddchartIcon from "@mui/icons-material/Addchart";
import PolicyIcon from "@mui/icons-material/Policy";

function Layout({ children }) {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  // console.log('Layout user', user)
  
  const [session, setSession] = useState({
    user: {
      name: user.name,
      email: user.email,
      image: "https://avatars.githubusercontent.com/u/19550456",
    },
  });

  const authentication = useMemo(() => {
    return {
      signIn: () => {
        setSession({
          user: {
            name: "Bharat Kashyap",
            email: "bharatkashyap@outlook.com",
            image: "https://avatars.githubusercontent.com/u/19550456",
          },
        });
      },
      signOut: () => {
        logout();
        navigate("/");
        setSession(null);
      },
    };
  }, []);

  const NAVIGATION = [
    {
      kind: "header",
      title: "Main items",
    },
    {
      segment: "admin/dashboard",
      title: "Dashboard",
      icon: <DashboardIcon />,
    },
    {
      segment: "admin/users",
      title: "Users",
      icon: <PeopleAltIcon />,
    },
    {
      segment: "admin/stores",
      title: "Stores",
      icon: <StoreMallDirectoryIcon />,
    },
    // {
    //   segment: "add",
    //   title: "Add",
    //   icon: <AddchartIcon />,
    // },
    {
      kind: "divider",
    },
    {
      kind: "header",
      title: "Analytics",
    },
    // {
    //   segment: "search",
    //   title: "Search  & Filter",
    //   icon: <PolicyIcon />,
    // },
  ];

  function ToolbarActionsSearch() {
    return (
      <Stack direction="row">
        <Tooltip title="Search" enterDelay={1000}>
          <div>
            <IconButton
              type="button"
              aria-label="search"
              sx={{ display: { xs: "inline", md: "none" } }}
            >
              <SearchIcon />
            </IconButton>
          </div>
        </Tooltip>
        <TextField
          label="Search"
          variant="outlined"
          size="small"
          slotProps={{
            input: {
              endAdornment: (
                <IconButton type="button" aria-label="search" size="small">
                  <SearchIcon />
                </IconButton>
              ),
              sx: { pr: 0.5 },
            },
          }}
          sx={{ display: { xs: "none", md: "inline-block" }, mr: 1 }}
        />
        <ThemeSwitcher />
      </Stack>
    );
  }

  const customTheme = createTheme({
    cssVariables: {
      colorSchemeSelector: "data-toolpad-color-scheme",
    },
    colorSchemes: {
      light: {
        palette: {
          background: {
            default: "#F9F9FE",
            paper: "#EEEEF9",
          },
        },
      },
      dark: {
        palette: {
          background: {
            default: "#2A4364",
            paper: "#112E4D",
          },
        },
      },
    },
  });

  function ToolbarActionsSearch() {
    return (
      <Stack direction="row">
        <Tooltip title="Search" enterDelay={1000}>
          <div>
            <IconButton
              type="button"
              aria-label="search"
              sx={{
                display: { xs: "inline", md: "none" },
              }}
            >
              <SearchIcon />
            </IconButton>
          </div>
        </Tooltip>
        <TextField
          label="Search"
          variant="outlined"
          size="small"
          slotProps={{
            input: {
              endAdornment: (
                <IconButton type="button" aria-label="search" size="small">
                  <SearchIcon />
                </IconButton>
              ),
              sx: { pr: 0.5 },
            },
          }}
          sx={{ display: { xs: "none", md: "inline-block" }, mr: 1 }}
        />
        <ThemeSwitcher />
      </Stack>
    );
  }

  function SidebarFooter({ mini }) {
    return (
      <Typography
        variant="caption"
        sx={{ m: 1, whiteSpace: "nowrap", overflow: "hidden" }}
      >
        {mini
          ? "© MUI"
          : `© ${new Date().getFullYear()} Made with love by MUI`}
      </Typography>
    );
  }

  function CustomAppTitle() {
    return (
      <Stack direction="row" alignItems="center" spacing={2}>
        <AutoAwesomeIcon fontSize="large" color="primary" />
        <Typography variant="h6">Star Rating</Typography>
      </Stack>
    );
  }

  return (
    <>
      <AppProvider
        session={session}
        theme={customTheme}
        authentication={authentication}
        navigation={NAVIGATION}
        branding={{
          homeUrl: "/",
          logo: <img src="https://mui.com/static/logo.png" alt="MUI logo" />,
          title: "Toolpad",
        }}
      >
        <CssBaseline />
        <DashboardLayout
          defaultSidebarCollapsed
          sidebarExpandedWidth={200}
          slots={{
            appTitle: CustomAppTitle,
            toolbarActions: ToolbarActionsSearch,
            sidebarFooter: SidebarFooter,
          }}
          sx={{ borderRadius: 8 }}
        >
          <Outlet/>
        </DashboardLayout>
      </AppProvider>
    </>
  );
}

export default Layout;
