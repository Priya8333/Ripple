import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setPosts } from "state";
import PostWidget from "./PostWidget";

const PostsWidget = ({ userId, isProfile = false }) => {
  const dispatch = useDispatch();
  const posts = useSelector((state) => state.posts);
  const token = useSelector((state) => state.token);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = isProfile
          ? await fetch(`http://localhost:6001/posts/${userId}/posts`, {
              method: "GET",
              headers: { Authorization: `Bearer ${token}` },
            })
          : await fetch("http://localhost:6001/posts", {
              method: "GET",
              headers: { Authorization: `Bearer ${token}` },
            });
        const data = await response.json();
        console.log("Posts API Response:", data);
        dispatch(setPosts({ posts: data }));
      } catch (error) {
        console.error("Error fetching posts:", error);
      }
    };

    fetchPosts();
  }, [isProfile, userId, token, dispatch]);

  return (
    <>
      {Array.isArray(posts) && posts.length > 0 ? (
        posts.map(
          ({
            _id,
            userId,
            firstName,
            lastName,
            description,
            location,
            picturePath,
            mediaType,
            userPicturePath,
            likes,
            comments,
          }) => (
            <PostWidget
              key={_id}
              postId={_id}
              postUserId={userId}
              name={`${firstName} ${lastName}`}
              description={description}
              location={location}
              picturePath={picturePath}
              mediaType={mediaType}
              userPicturePath={userPicturePath}
              likes={likes}
              comments={comments}
            />
          )
        )
      ) : (
        <p>No posts available.</p>
      )}
    </>
  );
};

export default PostsWidget;
