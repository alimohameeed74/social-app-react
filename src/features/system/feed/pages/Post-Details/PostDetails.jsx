import { useMutation, useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router";
import {
  bookmarkPost,
  deletePost,
  getSinglePost,
  likeUnlikePost,
} from "../../services/Posts.service";
import PostCard from "../../components/Post-Card/PostCard";
import AlertMess from "../../../../../shared/components/Alert-Mess/AlertMess";
import PostCardLoader from "../../../../../shared/skeletons/post/Post-Card-Loader/PostCardLoader";

export default function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    data: post = null,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["postDetails", id],
    queryFn: () => getSinglePost(id),
    select: (data) => data.data.data.post,
  });

  const { mutate: deletePostMutation } = useMutation({
    mutationFn: deletePost_,
    onSuccess: () => navigate("/system/feed"),
  });

  async function deletePost_() {
    await deletePost(id);
  }

  const { mutate: bookmarkPostMutation } = useMutation({
    mutationFn: bookmarkPost_,
    onSuccess: refetch,
  });

  async function bookmarkPost_() {
    await bookmarkPost(id);
  }

  const { mutate: likeUnlikePostMutation } = useMutation({
    mutationFn: likeUnlikePost_,
    onSuccess: refetch,
  });
  async function likeUnlikePost_() {
    await likeUnlikePost(id);
  }

  function back() {
    navigate("/system/feed");
  }
  return (
    <div className="mx-auto max-w-7xl py-3.5">
      <div className="mx-auto w-full md:max-w-3xl space-y-4">
        {isLoading ? (
          <PostCardLoader />
        ) : (
          <>
            <button
              onClick={back}
              className="items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50 inline-flex"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                className="lucide lucide-arrow-left"
              >
                <path d="m12 19-7-7 7-7"></path>
                <path d="M19 12H5"></path>
              </svg>
              Back{" "}
            </button>
            {post ? (
              <PostCard
                details={false}
                post={post}
                onBookmark={bookmarkPostMutation}
                onDelete={deletePostMutation}
                onLikeUnlike={likeUnlikePostMutation}
                onUpdate={refetch}
              />
            ) : (
              <AlertMess mess={"Post not found"} status={"warning"} />
            )}
          </>
        )}
      </div>
    </div>
  );
}
