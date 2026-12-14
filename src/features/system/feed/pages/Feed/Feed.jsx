import SuggestedFriends from "../../components/Suggested-Friends/SuggestedFriends";

import PostsList from "../../components/Posts-list/PostsList";
import PostCardLoader from "../../../../../shared/skeletons/post/Post-Card-Loader/PostCardLoader";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  bookmarkPost,
  deletePost,
  getAllPosts,
  likeUnlikePost,
} from "../../services/Posts.service";
import CreatePostForm from "../../components/Create-Post-Form/CreatePostForm";

export default function Feed() {
  const {
    data: posts = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["all-posts"],
    queryFn: getAllPosts,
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
    <section className="grid grid-cols-1 xl:grid-cols-4 gap-4">
      <div className="xl:col-span-1">
        <SuggestedFriends />
      </div>
      <div className="h-fit xl:col-span-3">
        {/* Create Post Form */}
        <CreatePostForm createNewPost={refetch} />

        {/* Posts */}
        {isLoading ? (
          <PostCardLoader />
        ) : (
          <PostsList
            posts={posts}
            onDelete={deletePostMutation}
            onBookmark={bookmarkPostMutation}
            onLikeUnlike={likeUnlikePostMutation}
            onShare={refetch}
            onUpdate={refetch}
          />
        )}
      </div>
    </section>
  );
}
