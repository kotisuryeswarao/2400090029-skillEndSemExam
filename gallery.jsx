import React, { useState } from "react";
import {
  Box,
  ImageList,
  ImageListItem,
  Dialog,
  useMediaQuery,
  useTheme
} from "@mui/material";

const projects = [
  { id: 1, title: "Project 1", img: "/images/project1.jpg" },
  { id: 2, title: "Project 2", img: "/images/project2.jpg" },
  { id: 3, title: "Project 3", img: "/images/project3.jpg" },
  { id: 4, title: "Project 4", img: "/images/project4.jpg" }
  // add more
];

export default function ProjectGallery() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(null);

  const theme = useTheme();
  const isXs = useMediaQuery(theme.breakpoints.down("sm"));  // phones
  const isSm = useMediaQuery(theme.breakpoints.between("sm", "md")); // tablets

  const cols = isXs ? 1 : isSm ? 2 : 3; // 1 column on mobile, 2 on tablet, 3 on desktop

  const handleOpen = (item) => {
    setCurrent(item);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setCurrent(null);
  };

  return (
    <Box sx={{ width: "100%", p: 2 }}>
      <ImageList cols={cols} gap={8}>
        {projects.map((item) => (
          <ImageListItem
            key={item.id}
            sx={{ cursor: "pointer" }}
            onClick={() => handleOpen(item)}
          >
            <img
              src={item.img}
              alt={item.title}
              loading="lazy"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </ImageListItem>
        ))}
      </ImageList>

      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
      >
        {current && (
          <Box
            sx={{
              width: "100%",
              bgcolor: "black",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              p: { xs: 1, sm: 2 }
            }}
          >
            <img
              src={current.img}
              alt={current.title}
              style={{
                maxWidth: "100%",
                maxHeight: "80vh",
                objectFit: "contain"
              }}
            />
          </Box>
        )}
      </Dialog>
    </Box>
  );
}
