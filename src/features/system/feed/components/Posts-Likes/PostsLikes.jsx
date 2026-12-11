import LikeCard from "../Like-Card/LikeCard";
import LikeCardLoader from "../../../../../shared/skeletons/likes/Like-Card-Loader/LikeCardLoader";
import { useQuery } from "@tanstack/react-query";
import { getPostLikes } from "../../services/Posts.service";

export default function PostsLikes({ id }) {
  const { data: likes = [], isLoading } = useQuery({
    queryKey: ["all-post-likes", id],
    queryFn: () => getPostLikes(id),
    select: (data) => data.data.data.likes,
  });

  return (
    <div className="mb-4 px-4 h-40 overflow-auto scrollbar-none">
      {isLoading ? (
        <LikeCardLoader />
      ) : (
        <>
          {likes.length === 0 ? (
            <div className="rounded-2xl bg-white px-4 py-8 text-center">
              <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#eef3ff] text-[#1877f2]">
                <i className="fa-regular fa-thumbs-up"></i>
              </div>
              <p className="text-lg font-extrabold text-slate-800">
                No Likes yet
              </p>
            </div>
          ) : (
            <>
              {likes.map((like) => (
                <LikeCard key={like._id} like={like} />
              ))}
            </>
          )}
        </>
      )}
    </div>
  );
}
