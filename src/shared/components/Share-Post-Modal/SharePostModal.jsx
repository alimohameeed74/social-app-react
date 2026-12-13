import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Button, Textarea } from "flowbite-react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { sharePost } from "../../../features/system/feed/services/Posts.service";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

const sharePostSchema = z.object({
  body: z.string().optional(),
});

export default function SharePostModal({
  post: {
    _id,
    body,
    user: { name, username, photo },
  },
  onCloseModal,
  onSharePost,
}) {
  const { handleSubmit, register, reset } = useForm({
    defaultValues: {
      body: "",
    },
    mode: "all",
    resolver: zodResolver(sharePostSchema),
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (data) => sharePost(_id, data.body ? data : {}),
    onSuccess: (result) => {
      toast.success(result.data.message);
      reset();
      onSharePost();
    },
    onError: (err) => {
      toast.error(err.response.data.message);
    },
  });

  const navigate = useNavigate();

  function goToDetails() {
    navigate(`/system/posts/${_id}`);
  }
  return (
    <div className="fixed inset-0 z-70 flex items-center justify-center bg-slate-900/65 p-4">
      <form
        onSubmit={handleSubmit(mutate)}
        className="w-full max-w-160 rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <h4 className="text-base font-extrabold text-slate-900">
            Share post
          </h4>

          <button
            onClick={onCloseModal}
            type="button"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <i className="fa fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* Caption */}
        <div className="space-y-3 p-4">
          <Textarea
            id="body"
            rows={4}
            autoComplete="off"
            className="resize-none bg-white! text-sm shadow-xs border border-gray-300! placeholder:text-gray-400! placeholder:font-normal! text-black!"
            placeholder="Say something about this..."
            {...register("body")}
          />
        </div>

        {/* Shared Post */}
        <div className="mx-4 my-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
          <div className="p-3">
            <div className="mb-2 flex items-center gap-2">
              <img
                className="h-9 w-9 rounded-full object-cover"
                alt={name}
                src={photo}
              />

              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-slate-900">
                  {name}
                </p>

                <p className="truncate text-xs text-slate-500">@{username}</p>
              </div>

              <button
                onClick={goToDetails}
                className="ml-auto inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold text-[#1877f2] hover:bg-[#e7f3ff]"
              >
                Original Post
              </button>
            </div>

            <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-800">
              {body}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 border-t border-slate-200 px-4 py-3">
          <button
            onClick={onCloseModal}
            type="button"
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
          >
            Cancel
          </button>

          <Button
            disabled={isPending}
            type="submit"
            className="inline-flex items-center rounded-lg bg-[#1877f2] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#166fe5]"
          >
            Share
          </Button>
        </div>
      </form>
    </div>
  );
}
