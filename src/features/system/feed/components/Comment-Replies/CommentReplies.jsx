import ReplyCard from "../Reply-Card/ReplyCard";
import { useContext } from "react";
import { authContext } from "../../../../../shared/contexts/AuthContext/AuthContext";

import ReplyCardLoader from "../../../../../shared/skeletons/reply/Reply-Card-Loader/ReplyCardLoader";
import { useMutation, useQuery } from "@tanstack/react-query";
import { getReplies } from "../../services/Replies.service";
import {
  deleteComment,
  likeUnlikeComment,
} from "../../services/Comments.service";
import CreateReplyForm from "../Create-Reply-Form/CreateReplyForm";

export default function CommentReplies({
  postId,
  commentId,
  commentCreator: { name, _id },
}) {
  const {
    loggedUser: { _id: userId },
  } = useContext(authContext);

  const {
    data: replies = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["all-replies", commentId],
    queryFn: () => getReplies(postId, commentId),
    select: (data) => data.data.data.replies,
  });

  const { mutate } = useMutation({
    mutationFn: (replyId) => likeUnlikeComment(postId, replyId),
    onSuccess: refetch,
  });
  const { mutate: onDeleteReplyMutation } = useMutation({
    mutationFn: (replyId) => deleteComment(postId, replyId),
    onSuccess: refetch,
  });

  return (
    <>
      <div className="relative bg-[#f7f8fa]  p-4 ml-5 rounded-b-xl">
        <div className="absolute bottom-10 left-0 top-1 w-px rounded-full bg-slate-300"></div>
        {isLoading ? (
          <ReplyCardLoader />
        ) : (
          <>
            <div className="space-y-2">
              {replies.length === 0 ? (
                <p className="text-xs text-slate-500">No replies yet.</p>
              ) : (
                replies.map((reply) => (
                  <ReplyCard
                    key={reply._id}
                    reply={reply}
                    onLikeUnlike={() => mutate(reply._id)}
                    onDelete={() => onDeleteReplyMutation(reply._id)}
                  />
                ))
              )}
            </div>
            <p className="mb-1 text-[11px] font-semibold text-slate-500">
              Reply to {_id === userId ? `${name} (You).` : `${name}.`}
            </p>

            {/* Create Reply Form */}
            <CreateReplyForm
              postId={postId}
              commentId={commentId}
              createNewReply={refetch}
            />
          </>
        )}
      </div>
    </>
  );
}
