import {
  Button,
  Spinner,
  Textarea,
  Dropdown,
  DropdownItem,
} from "flowbite-react";
import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useContext, useEffect, useId, useRef, useState } from "react";
import { authContext } from "../../contexts/AuthContext/AuthContext";
import { editPost } from "../../../features/system/feed/services/Posts.service";
import { editComment } from "../../../features/system/feed/services/Comments.service";

export default function EditPostComment({
  type,
  itemId,
  initialData,
  initialImage,
  onClose,
  onUpdate,
}) {
  const isPost = type === "post";

  const [selectedImage, setSelectedImage] = useState(null);

  const photoId = useId();
  const fileInputRef = useRef(null);

  const {
    loggedUser: { username, name, photo },
  } = useContext(authContext);

  // Validation
  const editSchema = isPost
    ? z
        .object({
          body: z.string().optional(),
          privacy: z.enum(["public", "following", "only_me"]),
          image: z.any().optional(),
        })
        .refine(
          (data) =>
            !!data.body?.trim() || !!data.image?.length || !!initialImage,
          {
            message: "Please write a post or upload an image.",
            path: ["body"],
          },
        )
    : z
        .object({
          content: z.string().optional(),
          image: z.any().optional(),
        })
        .refine(
          (data) =>
            !!data.content?.trim() || !!data.image?.length || !!initialImage,
          {
            message: "Please write a comment or upload an image.",
            path: ["content"],
          },
        );

  const {
    handleSubmit,
    register,
    setValue,
    reset,
    watch,
    formState: { isValid },
  } = useForm({
    defaultValues: isPost
      ? {
          body: initialData?.body || "",
          privacy: initialData?.privacy || "public",
        }
      : {
          content: initialData?.content || "",
        },
    mode: "all",
    resolver: zodResolver(editSchema),
  });

  // Update form values when opening another item
  useEffect(() => {
    reset(
      isPost
        ? {
            body: initialData?.body || "",
            privacy: initialData?.privacy || "public",
          }
        : {
            content: initialData?.content || "",
          },
    );

    setSelectedImage(null);
  }, [initialData, isPost, reset]);

  // eslint-disable-next-line react-hooks/incompatible-library
  const privacy = watch("privacy");

  // Update mutation
  const { mutate, isPending } = useMutation({
    mutationFn: (formData) =>
      isPost
        ? editPost(itemId, formData)
        : editComment(itemId.post, itemId.commentId, formData),

    onSuccess: (result) => {
      removeSelectedImage();
      onUpdate();

      toast.success(result.data.message);
    },

    onError: (error) => {
      toast.error(error.response?.data?.message || "Something went wrong");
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

  function removeSelectedImage() {
    if (selectedImage) {
      URL.revokeObjectURL(selectedImage.preview);
      setSelectedImage(null);
    }

    setValue("image", undefined, {
      shouldValidate: true,
      shouldDirty: true,
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function handleUpdate(data) {
    const formData = new FormData();

    if (isPost) {
      if (data.body?.trim()) {
        formData.append("body", data.body || "");
      }

      formData.append("privacy", data.privacy);
    } else {
      if (data.content?.trim()) {
        formData.append("content", data.content);
      }
    }

    if (data.image?.length > 0) {
      formData.append("image", data.image[0]);
    }

    mutate(formData);
  }

  const imagePreview = selectedImage?.preview || initialImage;

  return (
    <div className="fixed inset-0 z-70 flex items-center justify-center bg-slate-900/65 p-4">
      <div className="w-full max-w-160 rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <h4 className="text-base font-extrabold text-slate-900">
            Edit {isPost ? "post" : "comment"}
          </h4>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(handleUpdate)}
          className="flex flex-col gap-3 p-4"
        >
          {/* User Info */}
          <div className="flex items-start justify-start gap-2">
            <img
              alt="Account Logo"
              className="h-12 w-12 rounded-full object-cover"
              src={photo}
            />

            <div className="flex flex-col gap-1">
              <h2 className="text-[16px] font-bold text-black">{name}</h2>

              {/* Privacy - Posts only */}
              {isPost && (
                <Dropdown
                  className="bg-white! text-black! border border-gray-300! font-medium!"
                  label={
                    {
                      public: "Public",
                      following: "Following",
                      only_me: "Only me",
                    }[privacy]
                  }
                  dismissOnClick
                >
                  <DropdownItem
                    onClick={() =>
                      setValue("privacy", "public", {
                        shouldValidate: true,
                        shouldDirty: true,
                      })
                    }
                    className="text-black! font-medium! hover:bg-gray-500! hover:text-white!"
                  >
                    Public
                  </DropdownItem>

                  <DropdownItem
                    onClick={() =>
                      setValue("privacy", "following", {
                        shouldValidate: true,
                        shouldDirty: true,
                      })
                    }
                    className="text-black! font-medium! hover:bg-gray-500! hover:text-white!"
                  >
                    Following
                  </DropdownItem>

                  <DropdownItem
                    onClick={() =>
                      setValue("privacy", "only_me", {
                        shouldValidate: true,
                        shouldDirty: true,
                      })
                    }
                    className="text-black! font-medium! hover:bg-gray-500! hover:text-white!"
                  >
                    Only me
                  </DropdownItem>
                </Dropdown>
              )}
            </div>
          </div>

          {/* Content */}
          <Textarea
            id={isPost ? "body" : "content"}
            rows={isPost ? 4 : 3}
            autoComplete="off"
            className="resize-none border border-gray-300! bg-white! text-sm text-black! shadow-xs placeholder:font-normal! placeholder:text-gray-400!"
            placeholder={
              isPost
                ? `What's on your mind, ${username}?`
                : `Edit your comment, ${username}`
            }
            {...register(isPost ? "body" : "content")}
          />

          {/* Image and Submit */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-400 pt-3">
            <div className="flex items-center gap-2">
              <label
                htmlFor={photoId}
                className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
              >
                <i className="fa-regular fa-image text-green-500"></i>
                <span>Photo/video</span>
              </label>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                id={photoId}
                {...register("image", {
                  onChange: handleImageChange,
                })}
              />
            </div>

            <Button
              type="submit"
              disabled={isPending || !isValid}
              className="border border-transparent bg-brand px-4 py-2.5 text-sm font-medium leading-5 text-white shadow-xs hover:bg-brand-strong disabled:cursor-not-allowed! disabled:bg-gray-600!"
            >
              {isPending ? (
                <>
                  <Spinner
                    size="sm"
                    aria-label="Loading"
                    className="me-3"
                    light
                  />
                  Saving
                </>
              ) : (
                <p>
                  Save<span className="hidden sm:inline"> Changes</span>
                </p>
              )}
            </Button>
          </div>

          {/* Image Preview */}
          {imagePreview && (
            <div className="relative mt-3">
              {selectedImage && (
                <button
                  type="button"
                  onClick={removeSelectedImage}
                  className="absolute inset-e-2 top-2 rounded-md bg-white p-1 text-xs text-black  hover:text-white hover:bg-red-500"
                >
                  <i className="fa-solid fa-x cursor-pointer"></i>
                </button>
              )}

              <img
                alt="Uploaded Image"
                className="max-h-60 w-full rounded-xl object-cover"
                src={imagePreview}
              />
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
