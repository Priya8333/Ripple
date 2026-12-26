import { useState } from "react";
import {
  Box,
  IconButton,
  InputBase,
  Typography,
  Select,
  MenuItem,
  FormControl,
  Popover,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import {
  Search,
  Message,
  DarkMode,
  LightMode,
  Notifications,
  Help,
  Menu,
  Close,
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { setMode, setLogout, setPosts } from "state";
import { useNavigate } from "react-router-dom";
import FlexBetween from "components/FlexBetween";

const Navbar = () => {
  const [isMobileMenuToggled, setIsMobileMenuToggled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [helpOpen, setHelpOpen] = useState(false);
  const [notifAnchor, setNotifAnchor] = useState(null);
  const [msgAnchor, setMsgAnchor] = useState(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.user);
  const token = useSelector((state) => state.token);
  const isNonMobileScreens = useMediaQuery("(min-width: 1000px)");

  const theme = useTheme();
  const neutralLight = theme.palette.neutral.light;
  const dark = theme.palette.neutral.dark;
  const background = theme.palette.background.default;
  const primaryLight = theme.palette.primary.light;
  const alt = theme.palette.background.alt;

  const fullName = `${user.firstName} ${user.lastName}`;

  const handleSearch = async (queryOverride) => {
    const query = (
      typeof queryOverride === "string" ? queryOverride : searchQuery
    )
      .trim()
      .toLowerCase();

    try {
      const response = await fetch("http://localhost:6001/posts", {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) return;

      const allPosts = await response.json();
      if (!Array.isArray(allPosts)) return;

      if (!query) {
        dispatch(setPosts({ posts: allPosts }));
        return;
      }

      const filtered = allPosts.filter((post) => {
        const text = `${post.firstName || ""} ${post.lastName || ""} ${
          post.description || ""
        } ${post.location || ""}`.toLowerCase();
        return text.includes(query);
      });

      dispatch(setPosts({ posts: filtered }));
      navigate("/home");
    } catch (error) {
      console.error("Search failed:", error);
    }
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    if (value.trim() === "") {
      handleSearch("");
    }
  };

  return (
    <FlexBetween padding="1rem 6%" backgroundColor={alt}>
      <FlexBetween gap="1.75rem">
        <Typography
          fontWeight="bold"
          fontSize="clamp(1rem, 2rem, 2.25rem)"
          color="primary"
          onClick={() => {
            setSearchQuery("");
            handleSearch("");
            navigate("/home");
          }}
          sx={{
            "&:hover": {
              color: primaryLight,
              cursor: "pointer",
            },
          }}
        >
          Ripple
        </Typography>
        {isNonMobileScreens && (
          <FlexBetween
            backgroundColor={neutralLight}
            borderRadius="9px"
            gap="1rem"
            padding="0.1rem 1.5rem"
          >
            <InputBase
              placeholder="Search posts or people..."
              value={searchQuery}
              onChange={handleSearchChange}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearch();
              }}
            />
            <IconButton onClick={() => handleSearch()}>
              <Search />
            </IconButton>
          </FlexBetween>
        )}
      </FlexBetween>

      {/* DESKTOP NAV */}
      {isNonMobileScreens ? (
        <FlexBetween gap="2rem">
          <IconButton onClick={() => dispatch(setMode())}>
            {theme.palette.mode === "dark" ? (
              <DarkMode sx={{ fontSize: "25px" }} />
            ) : (
              <LightMode sx={{ color: dark, fontSize: "25px" }} />
            )}
          </IconButton>

          <IconButton onClick={(e) => setMsgAnchor(e.currentTarget)}>
            <Message sx={{ fontSize: "25px", color: dark }} />
          </IconButton>

          <IconButton onClick={(e) => setNotifAnchor(e.currentTarget)}>
            <Notifications sx={{ fontSize: "25px", color: dark }} />
          </IconButton>

          <IconButton onClick={() => setHelpOpen(true)}>
            <Help sx={{ fontSize: "25px", color: dark }} />
          </IconButton>

          <FormControl variant="standard" value={fullName}>
            <Select
              value={fullName}
              sx={{
                backgroundColor: neutralLight,
                width: "150px",
                borderRadius: "0.25rem",
                p: "0.25rem 1rem",
                "& .MuiSvgIcon-root": {
                  pr: "0.25rem",
                  width: "3rem",
                },
                "& .MuiSelect-select:focus": {
                  backgroundColor: neutralLight,
                },
              }}
              input={<InputBase />}
            >
              <MenuItem value={fullName}>
                <Typography>{fullName}</Typography>
              </MenuItem>
              <MenuItem onClick={() => dispatch(setLogout())}>Log Out</MenuItem>
            </Select>
          </FormControl>
        </FlexBetween>
      ) : (
        <IconButton
          onClick={() => setIsMobileMenuToggled(!isMobileMenuToggled)}
        >
          <Menu />
        </IconButton>
      )}

      {/* MOBILE NAV */}
      {!isNonMobileScreens && isMobileMenuToggled && (
        <Box
          position="fixed"
          right="0"
          bottom="0"
          height="100%"
          zIndex="10"
          maxWidth="500px"
          minWidth="300px"
          backgroundColor={background}
        >
          {/* CLOSE ICON */}
          <Box display="flex" justifyContent="flex-end" p="1rem">
            <IconButton
              onClick={() => setIsMobileMenuToggled(!isMobileMenuToggled)}
            >
              <Close />
            </IconButton>
          </Box>

          {/* MENU ITEMS */}
          <FlexBetween
            display="flex"
            flexDirection="column"
            justifyContent="center"
            alignItems="center"
            gap="3rem"
          >
            <IconButton
              onClick={() => dispatch(setMode())}
              sx={{ fontSize: "25px" }}
            >
              {theme.palette.mode === "dark" ? (
                <DarkMode sx={{ fontSize: "25px" }} />
              ) : (
                <LightMode sx={{ color: dark, fontSize: "25px" }} />
              )}
            </IconButton>
            <IconButton onClick={(e) => setMsgAnchor(e.currentTarget)}>
              <Message sx={{ fontSize: "25px", color: dark }} />
            </IconButton>
            <IconButton onClick={(e) => setNotifAnchor(e.currentTarget)}>
              <Notifications sx={{ fontSize: "25px", color: dark }} />
            </IconButton>
            <IconButton onClick={() => setHelpOpen(true)}>
              <Help sx={{ fontSize: "25px", color: dark }} />
            </IconButton>
            <FormControl variant="standard" value={fullName}>
              <Select
                value={fullName}
                sx={{
                  backgroundColor: neutralLight,
                  width: "150px",
                  borderRadius: "0.25rem",
                  p: "0.25rem 1rem",
                  "& .MuiSvgIcon-root": {
                    pr: "0.25rem",
                    width: "3rem",
                  },
                  "& .MuiSelect-select:focus": {
                    backgroundColor: neutralLight,
                  },
                }}
                input={<InputBase />}
              >
                <MenuItem value={fullName}>
                  <Typography>{fullName}</Typography>
                </MenuItem>
                <MenuItem onClick={() => dispatch(setLogout())}>
                  Log Out
                </MenuItem>
              </Select>
            </FormControl>
          </FlexBetween>
        </Box>
      )}

      {/* MESSAGES POPOVER */}
      <Popover
        open={Boolean(msgAnchor)}
        anchorEl={msgAnchor}
        onClose={() => setMsgAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Box p="1rem" width="240px">
          <Typography fontWeight="bold" mb="0.5rem">
            Messages
          </Typography>
          <Typography variant="body2" color="text.secondary">
            No new messages yet.
          </Typography>
        </Box>
      </Popover>

      {/* NOTIFICATIONS POPOVER */}
      <Popover
        open={Boolean(notifAnchor)}
        anchorEl={notifAnchor}
        onClose={() => setNotifAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Box p="1rem" width="240px">
          <Typography fontWeight="bold" mb="0.5rem">
            Notifications
          </Typography>
          <Typography variant="body2" color="text.secondary">
            No new notifications yet.
          </Typography>
        </Box>
      </Popover>

      {/* HELP DIALOG */}
      <Dialog open={helpOpen} onClose={() => setHelpOpen(false)}>
        <DialogTitle>About Ripple</DialogTitle>
        <DialogContent>
          <Typography variant="body2" mb="0.75rem">
            Use the search bar to filter posts by name, caption, or location.
            Clear the search bar to restore the full feed.
          </Typography>
          <Typography variant="body2">
            Click the Ripple logo anytime to return home and reload all posts.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setHelpOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </FlexBetween>
  );
};

export default Navbar;
