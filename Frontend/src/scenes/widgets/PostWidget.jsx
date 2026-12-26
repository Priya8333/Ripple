import {
  ChatBubbleOutlineOutlined,
  FavoriteBorderOutlined,
  FavoriteOutlined,
  ShareOutlined,
  DeleteOutlined,
} from "@mui/icons-material";
import {
  Box,
  Button,
  Divider,
  IconButton,
  InputBase,
  Typography,
  useTheme,
} from "@mui/material";
import FlexBetween from "components/FlexBetween";
import Friend from "components/Friend";
import WidgetWrapper from "components/WidgetWrapper";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setPost, setPosts } from "state";

const PostWidget = ({
  postId,
  postUserId,
  name,
  description,
  location,
  picturePath,
  mediaType,
  userPicturePath,
  likes,
  comments,
}) => {
  const [isComments, setIsComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const dispatch = useDispatch();
  const token = useSelector((state) => state.token);
  const loggedInUserId = useSelector((state) => state.user._id);
  const isLiked = Boolean(likes[loggedInUserId]);
  const likeCount = Object.keys(likes).length;

  const { palette } = useTheme();
  const main = palette.neutral.main;
  const primary = palette.primary.main;

  const patchLike = async () => {
    const response = await fetch(`http://localhost:6001/posts/${postId}/like`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ userId: loggedInUserId }),
    });
    if (!response.ok) return;

    const updatedPost = await response.json();
    dispatch(setPost({ post: updatedPost }));
  };

  const handleAddComment = async () => {
    if (!commentText.trim()) return;

    const response = await fetch(
      `http://localhost:6001/posts/${postId}/comment`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ comment: commentText.trim() }),
      }
    );
    if (!response.ok) return;

    const updatedPost = await response.json();
    dispatch(setPost({ post: updatedPost }));
    setCommentText("");
  };

  const handleDeletePost = async () => {
    const response = await fetch(`http://localhost:6001/posts/${postId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (!response.ok) return;

    const updatedPosts = await response.json();
    dispatch(setPosts({ posts: updatedPosts }));
  };

  return (
    <WidgetWrapper m="2rem 0">
      <Friend
        friendId={postUserId}
        name={name}
        subtitle={location}
        userPicturePath={userPicturePath}
      />
      <Typography color={main} sx={{ mt: "1rem" }}>
        {description}
      </Typography>
      {picturePath &&
        (() => {
          const fileUrl = `http://localhost:6001/assets/${picturePath}`;
          const ext = picturePath.split(".").pop().toLowerCase();
          const type =
            mediaType ||
            (["mp4", "mov", "webm"].includes(ext)
              ? "clip"
              : ["mp3", "wav", "ogg", "m4a"].includes(ext)
              ? "audio"
              : ["pdf", "doc", "docx", "txt"].includes(ext)
              ? "attachment"
              : "image");

          if (type === "clip") {
            return (
              <video
                controls
                width="100%"
                style={{ borderRadius: "0.75rem", marginTop: "0.75rem" }}
                src={fileUrl}
              />
            );
          }

          if (type === "audio") {
            return (
              <audio
                controls
                style={{ width: "100%", marginTop: "0.75rem" }}
                src={fileUrl}
              />
            );
          }

          if (type === "attachment") {
            return (
              <Box
                mt="0.75rem"
                p="0.75rem 1rem"
                borderRadius="0.5rem"
                backgroundColor={palette.neutral.light}
              >
                <a
                  href={fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: primary,
                    textDecoration: "none",
                    fontWeight: 500,
                  }}
                >
                  📎 {picturePath}
                </a>
              </Box>
            );
          }

          return (
            <img
              width="100%"
              height="auto"
              alt="post"
              style={{ borderRadius: "0.75rem", marginTop: "0.75rem" }}
              src={fileUrl}
            />
          );
        })()}
      <FlexBetween mt="0.25rem">
        <FlexBetween gap="1rem">
          <FlexBetween gap="0.3rem">
            <IconButton onClick={patchLike}>
              {isLiked ? (
                <FavoriteOutlined sx={{ color: primary }} />
              ) : (
                <FavoriteBorderOutlined />
              )}
            </IconButton>
            <Typography>{likeCount}</Typography>
          </FlexBetween>

          <FlexBetween gap="0.3rem">
            <IconButton onClick={() => setIsComments(!isComments)}>
              <ChatBubbleOutlineOutlined />
            </IconButton>
            <Typography>{comments.length}</Typography>
          </FlexBetween>
        </FlexBetween>

        <FlexBetween gap="0.3rem">
          {loggedInUserId === postUserId && (
            <IconButton onClick={handleDeletePost}>
              <DeleteOutlined />
            </IconButton>
          )}
          <IconButton>
            <ShareOutlined />
          </IconButton>
        </FlexBetween>
      </FlexBetween>
      {isComments && (
        <Box mt="0.5rem">
          <FlexBetween gap="0.75rem" mb="0.75rem">
            <InputBase
              placeholder="Write a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleAddComment();
              }}
              sx={{
                width: "100%",
                backgroundColor: palette.neutral.light,
                borderRadius: "2rem",
                padding: "0.4rem 1rem",
              }}
            />
            <Button
              disabled={!commentText.trim()}
              onClick={handleAddComment}
              sx={{
                color: "#FFFFFF",
                backgroundColor: primary,
                borderRadius: "2rem",
                px: "1rem",
                "&:hover": {
                  backgroundColor: palette.primary.dark,
                },
              }}
            >
              Post
            </Button>
          </FlexBetween>

          {comments.map((comment, i) => (
            <Box key={`${name}-${i}`}>
              <Divider />
              <Typography sx={{ color: main, m: "0.5rem 0", pl: "1rem" }}>
                {comment}
              </Typography>
            </Box>
          ))}
          <Divider />
        </Box>
      )}
    </WidgetWrapper>
  );
};

export default PostWidget;
