import { useMutation, useQuery } from "@tanstack/react-query";
import PostCardLoader from "../../../../../shared/skeletons/post/Post-Card-Loader/PostCardLoader";
import PostsList from "../../../feed/components/Posts-list/PostsList";
import {
  bookmarkPost,
  deletePost,
  getUserPosts,
  likeUnlikePost,
} from "../../../feed/services/Posts.service";

export default function ProfilePosts({ id }) {
  const {
    data: posts = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["user-posts", id],
    queryFn: () => getUserPosts(id),
    select: (data) => data.data.data.posts,
  });

  const { mutate: deletePostMutation } = useMutation({
    mutationFn: deletePost_,
    onSuccess: refetch,
  });

  async function deletePost_(postId) {
    await deletePost(postId);
  }

  const { mutate: bookmarkPostMutation } = useMutation({
    mutationFn: bookmarkPost_,
    onSuccess: refetch,
  });

  async function bookmarkPost_(postId) {
    await bookmarkPost(postId);
  }
  const { mutate: likeUnlikePostMutation } = useMutation({
    mutationFn: likeUnlikePost_,
    onSuccess: refetch,
  });

  async function likeUnlikePost_(postId) {
    await likeUnlikePost(postId);
  }
  return (
    <>
      {/* Posts */}
      {isLoading ? (
        <PostCardLoader />
      ) : (
        <PostsList
          posts={posts}
          onDelete={deletePostMutation}
          onBookmark={bookmarkPostMutation}
          onLikeUnlike={likeUnlikePostMutation}
          onUpdate={refetch}
        />
      )}
    </>
  );
}
