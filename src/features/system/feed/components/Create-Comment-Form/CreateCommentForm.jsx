import { useContext, useId, useState } from "react";
import { authContext } from "../../../../../shared/contexts/AuthContext/AuthContext";
import { Button, Spinner, Textarea } from "flowbite-react";
import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { createComment } from "../../services/Comments.service";
import { toasterContext } from "../../../../../shared/contexts/ToastContext/ToastContext";

const createCommentSchema = z
  .object({
    content: z.string().optional(),
    image: z.any().optional(),
  })
  .refine((data) => !!data.content?.trim() || !!data.image?.length, {
    message: "Please write a comment or upload an image.",
    path: ["content"],
  });

export default function CreateCommentForm({ postId, createNewComment }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const { showToast } = useContext(toasterContext);
  const commentPhotoId = useId();
  const {
    handleSubmit,
    register,
    setValue,
    reset,
    formState: { isValid },
  } = useForm({
    defaultValues: {
      content: "",
    },
    mode: "all",
    resolver: zodResolver(createCommentSchema),
  });
  const {
    loggedUser: { username, photo },
  } = useContext(authContext);

  const { mutate, isPending } = useMutation({
    mutationFn: createComment_,
    onSuccess: () => {
      removeImage();
      reset();
      createNewComment();
    },
    onError: (error) => {
      showToast(false, error.response.data.message);
    },
  });

  function handleImageChange(e) {
    const file = e.target.files?.[0];

    if (!file) return;

    if (selectedImage) {
      URL.revokeObjectURL(selectedImage.preview);
    }

    setSelectedImage({
      file,
      preview: URL.createObjectURL(file),
    });
  }

  function removeImage() {
    if (selectedImage) {
      URL.revokeObjectURL(selectedImage.preview);
      setSelectedImage(null);
    }

    setValue("image", undefined, {
      shouldValidate: true,
      shouldDirty: true,
    });

    document.getElementById(commentPhotoId).value = "";
  }

  async function createComment_(data) {
    const formData = new FormData();

    if (data.content?.trim()) {
      formData.append("content", data.content);
    }

    if (data.image?.length > 0) {
      formData.append("image", data.image[0]);
    }

    await createComment(postId, formData);
  }

  return (
    <>
      {/* Create Comment Form */}
      <form onSubmit={handleSubmit(mutate)} className="my-3">
        <div className="flex items-start gap-2">
          <img
            className="h-9 w-9 rounded-full object-cover"
            alt="Profile"
            src={photo}
          />

          <Textarea
            id="body"
            name="body"
            rows={2}
            autoComplete="off"
            className="resize-none bg-white! text-sm shadow-xs border border-gray-300! placeholder:text-gray-400! placeholder:font-normal! text-black!"
            placeholder={`Comment as ${username}`}
            {...register("content")}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-3">
          <div className="flex items-center gap-2">
            <label
              htmlFor={commentPhotoId}
              className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600"
            >
              <i className="fa-regular fa-image text-green-500"></i>
              <span>Photo/video</span>
            </label>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              id={commentPhotoId}
              {...register("image", {
                onChange: handleImageChange,
              })}
            />
          </div>

          <Button
            type="submit"
            disabled={isPending || !isValid}
            className="text-white bg-brand box-border disabled:cursor-not-allowed! disabled:bg-gray-600! border border-transparent hover:bg-brand-strong shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5"
          >
            {isPending ? (
              <>
                <Spinner
                  size="sm"
                  aria-label="Info spinner example"
                  className="me-3"
                  light
                />
                Commenting
              </>
            ) : (
              "Comment"
            )}
          </Button>
        </div>
        {/* Show Uploaded Img */}
        {selectedImage && (
          <div className="relative mt-3">
            <button
              type="button"
              onClick={removeImage}
              className="bg-white absolute top-2 inset-e-2 p-0.5 text-xs rounded-md hover:bg-red-500 hover:text-white text-black"
            >
              <i className="fa-solid fa-x cursor-pointer"></i>
            </button>

            <img
              alt="Uploaded Image"
              className="max-h-60 w-full object-cover rounded-xl"
              src={selectedImage.preview}
            />
          </div>
        )}
      </form>
    </>
  );
}
