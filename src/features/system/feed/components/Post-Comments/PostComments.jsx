import CommentCard from "../Comment-Card/CommentCard";
import CommentCardLoader from "../../../../../shared/skeletons/comment/Comment-Card-Loader/CommentCardLoader";

import { useMutation, useQuery } from "@tanstack/react-query";
import {
  deleteComment,
  getComments,
  likeUnlikeComment,
} from "../../services/Comments.service";
import CreateCommentForm from "../Create-Comment-Form/CreateCommentForm";

export default function PostComments({ postId }) {
  const {
    data: comments = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["all-comments", postId],
    queryFn: () => getComments(postId),
    select: (data) => data.data.data.comments,
  });

  const { mutate } = useMutation({
    mutationFn: deleteComment_,
    onSuccess: refetch,
  });

  async function deleteComment_(commentId) {
    await deleteComment(postId, commentId);
  }

  const { mutate: likeUnlikeCommentMutation } = useMutation({
    mutationFn: likeUnlikeComment_,
    onSuccess: refetch,
  });

  async function likeUnlikeComment_(commentId) {
    await likeUnlikeComment(postId, commentId);
  }

  return (
    <div className="border-t border-slate-200 bg-[#f7f8fa] p-4 rounded-b-xl">
      {isLoading ? (
        <CommentCardLoader />
      ) : (
        <>
          {comments.length === 0 ? (
            <div className="rounded-2xl bg-white px-4 py-8 text-center">
              <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#eef3ff] text-[#1877f2]">
                <i className="fa-regular fa-comment"></i>
              </div>
              <p className="text-lg font-extrabold text-slate-800">
                No Comments yet
              </p>
            </div>
          ) : (
            comments.map((comment) => (
              <CommentCard
                comment={comment}
                key={comment._id}
                onDelete={() => mutate(comment._id)}
                onLikeUnlike={() => likeUnlikeCommentMutation(comment._id)}
                onUpdate={refetch}
              />
            ))
          )}
          <CreateCommentForm createNewComment={refetch} postId={postId} />
        </>
      )}
    </div>
  );
}
