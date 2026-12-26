import {
  EditOutlined,
  DeleteOutlined,
  AttachFileOutlined,
  GifBoxOutlined,
  ImageOutlined,
  MicOutlined,
  MoreHorizOutlined,
} from "@mui/icons-material";
import {
  Box,
  Divider,
  Typography,
  InputBase,
  useTheme,
  Button,
  IconButton,
  useMediaQuery,
} from "@mui/material";
import FlexBetween from "components/FlexBetween";
import Dropzone from "react-dropzone";
import UserImage from "components/UserImage";
import WidgetWrapper from "components/WidgetWrapper";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setPosts } from "state";

const MEDIA_CONFIG = {
  image: {
    label: "Add Image Here (.jpg, .jpeg, .png)",
    accept: { "image/*": [".jpg", ".jpeg", ".png", ".gif", ".webp"] },
  },
  clip: {
    label: "Add Video Clip Here (.mp4, .mov, .webm)",
    accept: { "video/*": [".mp4", ".mov", ".webm"] },
  },
  attachment: {
    label: "Add Attachment Here (.pdf, .doc, .docx, .txt)",
    accept: {
      "application/pdf": [".pdf"],
      "application/msword": [".doc"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [
        ".docx",
      ],
      "text/plain": [".txt"],
    },
  },
  audio: {
    label: "Add Audio Here (.mp3, .wav, .ogg)",
    accept: { "audio/*": [".mp3", ".wav", ".ogg", ".m4a"] },
  },
};

const MyPostWidget = ({ picturePath }) => {
  const dispatch = useDispatch();
  const [mediaType, setMediaType] = useState(null); // "image" | "clip" | "attachment" | "audio" | null
  const [file, setFile] = useState(null);
  const [post, setPost] = useState("");
  const { palette } = useTheme();
  const { _id } = useSelector((state) => state.user);
  const token = useSelector((state) => state.token);
  const isNonMobileScreens = useMediaQuery("(min-width: 1000px)");
  const mediumMain = palette.neutral.mediumMain;
  const medium = palette.neutral.medium;
  const primary = palette.primary.main;

  const toggleMediaType = (type) => {
    if (mediaType === type) {
      setMediaType(null);
      setFile(null);
    } else {
      setMediaType(type);
      setFile(null);
    }
  };

  const handlePost = async () => {
    const formData = new FormData();
    formData.append("userId", _id);
    formData.append("description", post);
    if (file && mediaType) {
      formData.append("picture", file);
      formData.append("picturePath", file.name);
      formData.append("mediaType", mediaType);
    }

    const response = await fetch("http://localhost:6001/posts", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });
    if (!response.ok) return;

    const posts = await response.json();
    dispatch(setPosts({ posts }));
    setFile(null);
    setMediaType(null);
    setPost("");
  };

  return (
    <WidgetWrapper>
      <FlexBetween gap="1.5rem">
        <UserImage image={picturePath} />
        <InputBase
          placeholder="What's on your mind..."
          onChange={(e) => setPost(e.target.value)}
          value={post}
          sx={{
            width: "100%",
            backgroundColor: palette.neutral.light,
            borderRadius: "2rem",
            padding: "1rem 2rem",
          }}
        />
      </FlexBetween>

      {mediaType && (
        <Box
          border={`1px solid ${medium}`}
          borderRadius="5px"
          mt="1rem"
          p="1rem"
        >
          <Dropzone
            accept={MEDIA_CONFIG[mediaType].accept}
            multiple={false}
            onDrop={(acceptedFiles) => setFile(acceptedFiles[0])}
          >
            {({ getRootProps, getInputProps }) => (
              <FlexBetween>
                <Box
                  {...getRootProps()}
                  border={`2px dashed ${primary}`}
                  p="1rem"
                  width="100%"
                  sx={{ "&:hover": { cursor: "pointer" } }}
                >
                  <input {...getInputProps()} />
                  {!file ? (
                    <p>{MEDIA_CONFIG[mediaType].label}</p>
                  ) : (
                    <FlexBetween>
                      <Typography>{file.name}</Typography>
                      <EditOutlined />
                    </FlexBetween>
                  )}
                </Box>
                {file && (
                  <IconButton
                    onClick={() => setFile(null)}
                    sx={{ width: "15%" }}
                  >
                    <DeleteOutlined />
                  </IconButton>
                )}
              </FlexBetween>
            )}
          </Dropzone>
        </Box>
      )}

      <Divider sx={{ margin: "1.25rem 0" }} />

      <FlexBetween>
        <FlexBetween
          gap="0.25rem"
          onClick={() => toggleMediaType("image")}
          sx={{ "&:hover": { cursor: "pointer" } }}
        >
          <ImageOutlined
            sx={{ color: mediaType === "image" ? primary : mediumMain }}
          />
          <Typography
            color={mediaType === "image" ? primary : mediumMain}
            sx={{ "&:hover": { color: medium } }}
          >
            Image
          </Typography>
        </FlexBetween>

        {isNonMobileScreens ? (
          <>
            <FlexBetween
              gap="0.25rem"
              onClick={() => toggleMediaType("clip")}
              sx={{ "&:hover": { cursor: "pointer" } }}
            >
              <GifBoxOutlined
                sx={{ color: mediaType === "clip" ? primary : mediumMain }}
              />
              <Typography
                color={mediaType === "clip" ? primary : mediumMain}
                sx={{ "&:hover": { color: medium } }}
              >
                Clip
              </Typography>
            </FlexBetween>

            <FlexBetween
              gap="0.25rem"
              onClick={() => toggleMediaType("attachment")}
              sx={{ "&:hover": { cursor: "pointer" } }}
            >
              <AttachFileOutlined
                sx={{
                  color: mediaType === "attachment" ? primary : mediumMain,
                }}
              />
              <Typography
                color={mediaType === "attachment" ? primary : mediumMain}
                sx={{ "&:hover": { color: medium } }}
              >
                Attachment
              </Typography>
            </FlexBetween>

            <FlexBetween
              gap="0.25rem"
              onClick={() => toggleMediaType("audio")}
              sx={{ "&:hover": { cursor: "pointer" } }}
            >
              <MicOutlined
                sx={{ color: mediaType === "audio" ? primary : mediumMain }}
              />
              <Typography
                color={mediaType === "audio" ? primary : mediumMain}
                sx={{ "&:hover": { color: medium } }}
              >
                Audio
              </Typography>
            </FlexBetween>
          </>
        ) : (
          <FlexBetween gap="0.25rem">
            <MoreHorizOutlined sx={{ color: mediumMain }} />
          </FlexBetween>
        )}

        <Button
          disabled={!post && !file}
          onClick={handlePost}
          sx={{
            color: "#FFFFFF",
            backgroundColor: primary,
            borderRadius: "3rem",
          }}
        >
          POST
        </Button>
      </FlexBetween>
    </WidgetWrapper>
  );
};

export default MyPostWidget;
