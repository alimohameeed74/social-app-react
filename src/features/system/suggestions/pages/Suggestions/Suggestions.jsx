import { Button, Spinner } from "flowbite-react";
import SuggestedFriendCard from "../../components/Suggested-Friend-Card/SuggestedFriendCard";
import { useState } from "react";
import { useNavigate } from "react-router";
import SuggestionCardLoader from "../../../../../shared/skeletons/suggestions/Suggestion-Card-Loader/SuggestionCardLoader";
import AlertMess from "../../../../../shared/components/Alert-Mess/AlertMess";

import { useMutation, useQuery } from "@tanstack/react-query";
import {
  followUnfollowUser,
  getSuggestions,
} from "../../services/Suggestions.service";

export default function Suggestions() {
  const [counter, setCounter] = useState(10);
  const [isFollowed, setIsFollowed] = useState(false);
  const navigate = useNavigate();

  const {
    data: suggestions = [],
    isLoading,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["all-suggestions", counter],
    queryFn: () => getSuggestions(counter),
    select: (data) => data.data.data.suggestions,
    placeholderData: (previousData) => previousData,
  });

  const { mutate, isPending, variables } = useMutation({
    mutationFn: (userId) => followUnfollowUser(userId),
    onSuccess: (result) => {
      setIsFollowed(result.data.data.following);
      refetch();
    },
  });

  function navigateToFeed() {
    navigate("/system/feed");
  }

  function increaseCounter() {
    setCounter(counter + 10);
  }

  return (
    <section className="mx-auto max-w-4xl space-y-4">
      <Button
        onClick={navigateToFeed}
        className="inline-flex items-center gap-2 rounded-md border border-slate-200! bg-white! px-3! py-2! text-sm! font-bold! text-slate-700! transition hover:bg-slate-50!"
      >
        <i className="fa-solid fa-arrow-left"></i>
        Back to feed
      </Button>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <i className="fa-solid fa-users"></i>
            <h1 className="text-md sm:text-lg md:text-xl font-extrabold text-slate-900">
              All Suggested Friends
            </h1>
          </div>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-600 flex">
            {suggestions.length}
          </span>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {isLoading ? (
            <>
              {[1, 2, 3, 4, 5, 6].map(() => (
                <SuggestionCardLoader />
              ))}
            </>
          ) : (
            <>
              {suggestions.length === 0 ? (
                <div className="col-span-2 font-bold">
                  <AlertMess mess={"No Suggestions Found"} status={"warning"} />
                </div>
              ) : (
                <>
                  {suggestions.map((suggestion) => (
                    <SuggestedFriendCard
                      key={suggestion._id}
                      suggestion={suggestion}
                      followUnfollow={() => mutate(suggestion._id)}
                      isPending={isPending && variables === suggestion._id}
                      isFollowed={isFollowed && variables === suggestion._id}
                    />
                  ))}
                </>
              )}
            </>
          )}
        </div>
        <Button
          disabled={isFetching}
          onClick={increaseCounter}
          className="mt-4 w-full items-center justify-center gap-2 rounded-xl border border-slate-200! bg-slate-50! px-3 py-2 text-sm font-bold text-slate-700! transition hover:bg-slate-100! disabled:opacity-50 inline-flex"
        >
          {isFetching ? (
            <Spinner
              size="sm"
              aria-label="Info spinner example"
              className="me-3"
              light
            />
          ) : (
            <></>
          )}
          Load more users
        </Button>
      </div>
    </section>
  );
}
