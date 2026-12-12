import { useContext, useId, useState } from "react";
import { authContext } from "../../../../../shared/contexts/AuthContext/AuthContext";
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
import { toasterContext } from "../../../../../shared/contexts/ToastContext/ToastContext";
import { createPost } from "../../services/Posts.service";

const createPostSchema = z
  .object({
    body: z.string().optional(),
    privacy: z.string(),
    image: z.any().optional(),
  })
  .refine((data) => !!data.body?.trim() || !!data.image?.length, {
    message: "Please write a post or upload an image.",
    path: ["body"],
  });

export default function CreatePostForm({ createNewPost }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const { showToast } = useContext(toasterContext);
  const postPhotoId = useId();

  const {
    handleSubmit,
    register,
    setValue,
    reset,
    watch,
    formState: { isValid },
  } = useForm({
    defaultValues: {
      body: "",
      privacy: "public",
    },
    mode: "all",
    resolver: zodResolver(createPostSchema),
  });
  // eslint-disable-next-line react-hooks/incompatible-library
  const privacy = watch("privacy");

  const {
    loggedUser: { username, name, photo },
  } = useContext(authContext);

  const { mutate, isPending } = useMutation({
    mutationFn: createPost_,
    onSuccess: () => {
      removeImage();
      reset();
      createNewPost();
    },
    onError: (error) => {
      showToast(false, error.response?.data?.message || "Something went wrong");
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

    document.getElementById(postPhotoId).value = "";
  }

  async function createPost_(data) {
    const formData = new FormData();

    if (data.body?.trim()) {
      formData.append("body", data.body);
    }

    formData.append("privacy", data.privacy);

    if (data.image?.length > 0) {
      formData.append("image", data.image[0]);
    }

    await createPost(formData);
  }

  return (
    <>
      {/* Create Post Form */}
      <div className="p-2 rounded-xl bg-white shadow mb-3">
        <form
          onSubmit={handleSubmit(mutate)}
          className="flex flex-col gap-3 mb-3"
        >
          <div className="flex justify-start items-start gap-2">
            <img
              alt="Account Logo"
              className="h-12 w-12 rounded-full object-cover"
              src={photo}
            />

            <div className="flex flex-col gap-1">
              <h2 className="font-bold text-[16px] text-black">{name}</h2>

              <Dropdown
                className="bg-white! text-black! border border-gray-300! font-medium!"
                label={
                  {
                    public: "Public",
                    following: "Following",
                    only_me: "Only me",
                  }[privacy]
                }
                dismissOnClick={true}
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
            </div>
          </div>

          <Textarea
            id="body"
            rows={4}
            autoComplete="off"
            className="resize-none bg-white! text-sm shadow-xs border border-gray-300! placeholder:text-gray-400! placeholder:font-normal! text-black!"
            placeholder={`What's on your mind, ${username}?`}
            {...register("body")}
          />

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-400 pt-3">
            <div className="flex items-center gap-2">
              <label
                htmlFor={postPhotoId}
                className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
              >
                <i className="fa-regular fa-image text-green-500"></i>
                <span>Photo/video</span>
              </label>

              <input
                type="file"
                accept="image/*"
                className="hidden"
                id={postPhotoId}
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
                    aria-label="Loading"
                    className="me-3"
                    light
                  />
                  Posting
                </>
              ) : (
                "Post"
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
      </div>
    </>
  );
}
