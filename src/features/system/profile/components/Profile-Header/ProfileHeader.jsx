import { useContext } from "react";
import { authContext } from "../../../../../shared/contexts/AuthContext/AuthContext";
import { Button } from "flowbite-react";

export default function ProfileHeader({
  profile: {
    user: {
      _id: profileId,
      name,
      username,
      photo,
      followersCount,
      followingCount,
      bookmarksCount,
    },
    isFollowing,
  },
  followUnfollow,
}) {
  const {
    loggedUser: { _id },
  } = useContext(authContext);
  return (
    <>
      <section className="overflow-hidden mb-3 rounded-2xl border border-slate-200 bg-white shadow-[0_2px_10px_rgba(15,23,42,.06)] sm:rounded-[28px]">
        <div className="group/cover relative h-44 bg-[linear-gradient(112deg,#0f172a_0%,#1e3a5f_36%,#2b5178_72%,#5f8fb8_100%)] sm:h-52 lg:h-60">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_86%_12%,rgba(186,230,253,.22)_0%,rgba(186,230,253,0)_44%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_86%_12%,rgba(186,230,253,.22)_0%,rgba(186,230,253,0)_44%)]"></div>
          <div className="absolute -left-16 top-10 h-36 w-36 rounded-full bg-white/8 blur-3xl"></div>
          <div className="absolute right-8 top-6 h-48 w-48 rounded-full bg-[#c7e6ff]/10 blur-3xl"></div>
          <div className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-black/25 to-transparent"></div>

          <div className="pointer-events-none absolute right-2 top-2 z-10 flex max-w-[90%] flex-wrap items-center justify-end gap-1.5 opacity-100 transition duration-200 sm:right-3 sm:top-3 sm:max-w-none sm:gap-2 sm:opacity-0 sm:group-hover/cover:opacity-100 sm:group-focus-within/cover:opacity-100"></div>

          <img alt="" className="h-full w-full object-cover hidden" src="" />
        </div>

        <div className="relative -mt-12 px-3 pb-5 sm:-mt-16 sm:px-8 sm:pb-6">
          <div className="rounded-3xl border border-white/60 bg-white/92 p-5 backdrop-blur-xl sm:p-7">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="min-w-0">
                <div className="flex items-start gap-4">
                  <div className="group/avatar relative shrink-0">
                    <img
                      className="h-24 w-24 rounded-full border-4 border-white object-cover shadow-md ring-2 ring-[#dbeafe]"
                      alt={name}
                      src={photo}
                    />

                    {profileId === _id ? (
                      <label className="absolute bottom-1 right-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#1877f2] text-white opacity-100 shadow-sm transition duration-200 hover:bg-[#166fe5] sm:opacity-0 sm:group-hover/avatar:opacity-100 sm:group-focus-within/avatar:opacity-100">
                        <i className="fa-solid fa-upload"></i>
                        <input
                          accept="image/*"
                          type="file"
                          className="hidden"
                        />
                      </label>
                    ) : (
                      <></>
                    )}
                  </div>

                  <div className="min-w-0 pb-1">
                    <h2 className="truncate text-md sm:text-2xl font-black tracking-tight text-slate-900 md:text-4xl">
                      {name}
                    </h2>
                    <p className="mt-1 truncate text-sm sm:text-lg font-semibold text-slate-500 md:text-xl">
                      {username}
                    </p>
                  </div>
                </div>
              </div>

              {profileId === _id ? (
                <div className="grid w-full grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 lg:w-130">
                  <div className="rounded-2xl border border-slate-200 bg-white px-3 py-3 text-center sm:px-4 sm:py-4">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500 sm:text-xs">
                      Followers
                    </p>
                    <p className="mt-1 text-2xl font-black text-slate-900 sm:text-3xl">
                      {followersCount}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white px-3 py-3 text-center sm:px-4 sm:py-4">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500 sm:text-xs">
                      Following
                    </p>
                    <p className="mt-1 text-2xl font-black text-slate-900 sm:text-3xl">
                      {followingCount}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white px-3 py-3 text-center sm:px-4 sm:py-4">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500 sm:text-xs">
                      Bookmarks
                    </p>
                    <p className="mt-1 text-2xl font-black text-slate-900 sm:text-3xl">
                      {bookmarksCount}
                    </p>
                  </div>
                </div>
              ) : (
                <Button
                  type="button"
                  onClick={followUnfollow}
                  className="w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-extrabold transition sm:w-auto bg-[#1877f2] text-white hover:bg-[#166fe5] disabled:opacity-50 "
                >
                  {isFollowing ? (
                    <>
                      <i className="fa-solid fa-check"></i>
                      Following
                    </>
                  ) : (
                    <>
                      <i className="fa-solid fa-user-plus"></i>
                      Follow
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Change Profile Photo */}
      <div className="fixed inset-0 z-70  items-center justify-center bg-slate-900/65 p-4 hidden">
        <div className="w-full max-w-160 rounded-2xl border border-slate-200 bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
            <h4 className="text-base font-extrabold text-slate-900">
              Change profile photo
            </h4>

            <button
              type="button"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-60"
            >
              <svg
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
                className="w-5 h-5"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18 17.94 6M18 18 6.06 6"
                />
              </svg>
              <span className="sr-only">Close modal</span>
            </button>
          </div>

          <div className="flex justify-center items-center mt-4">
            <img
              alt="New Profile Photo"
              className="h-24 w-24 rounded-full border-4 border-white object-cover shadow-md ring-2 ring-[#dbeafe]"
              src=""
            />
          </div>

          <div className="p-4 md:p-5 text-center">
            <h3 className="mb-6 text-slate-600">
              Use this photo as your new profile picture?
            </h3>

            <div className="flex items-center justify-center space-x-4">
              <button
                type="button"
                className="text-white bg-green-600 box-border border border-transparent hover:bg-green-700 shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none disabled:opacity-50"
              >
                Yes
              </button>

              <button
                type="button"
                className="text-white bg-red-600 box-border border border-default-medium hover:bg-red-700 shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
              >
                No
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
