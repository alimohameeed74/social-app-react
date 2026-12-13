import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import "./App.css";

import AuthGuard from "./shared/protected-routes/AuthGuard";
import GuestGuard from "./shared/protected-routes/GuestGuard";

import { lazy, Suspense } from "react";
import { ToastContainer } from "react-toastify";

const MainLayout = lazy(() => import("./layouts/Main/MainLayout"));
const SystemLayout = lazy(() => import("./layouts/System/SystemLayout"));
const Notfound = lazy(() => import("./layouts/Notfound/Notfound"));
const AuthLayout = lazy(() => import("./layouts/Auth/AuthLayout"));
const Signup = lazy(() => import("./features/auth/pages/Signup/Signup"));
const Signin = lazy(() => import("./features/auth/pages/Signin/Signin"));
const ChangePassword = lazy(
  () => import("./features/auth/pages/Change-Password/ChangePassword"),
);
const Feed = lazy(() => import("./features/system/feed/pages/Feed/Feed"));
const PostDetails = lazy(
  () => import("./features/system/feed/pages/Post-Details/PostDetails"),
);
const Profile = lazy(
  () => import("./features/system/profile/pages/Profile/Profile"),
);
const Notifications = lazy(
  () =>
    import("./features/system/notification/pages/Notifications/Notifications"),
);
const Suggestions = lazy(
  () => import("./features/system/suggestions/pages/Suggestions/Suggestions"),
);

const routes = createBrowserRouter([
  {
    path: "",
    element: (
      <Suspense>
        <MainLayout />
      </Suspense>
    ),
    children: [
      // Default
      {
        path: "",
        element: <Navigate to={"auth"} replace />,
      },

      // Auth
      {
        path: "auth",
        element: (
          <Suspense>
            <GuestGuard>
              <AuthLayout />
            </GuestGuard>
          </Suspense>
        ),
        children: [
          {
            path: "",
            element: <Navigate to={"signin"} replace />,
          },
          {
            path: "signin",
            element: <Signin />,
          },
          {
            path: "signup",
            element: <Signup />,
          },
        ],
      },

      // =============================

      // System
      {
        path: "system",
        element: (
          <Suspense>
            <AuthGuard>
              <SystemLayout />
            </AuthGuard>
          </Suspense>
        ),
        children: [
          {
            path: "",
            element: <Navigate to={"feed"} replace />,
          },
          {
            path: "feed",
            element: <Feed />,
          },
          {
            path: "profile",
            element: <Profile />,
          },
          {
            path: "profile/:id",
            element: <Profile />,
          },
          {
            path: "change-password",
            element: <ChangePassword />,
          },
          {
            path: "notifications",
            element: <Notifications />,
          },
          {
            path: "suggestions",
            element: <Suggestions />,
          },
          {
            path: "posts/:id",
            element: <PostDetails />,
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: (
      <Suspense>
        <Notfound />
      </Suspense>
    ),
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={routes} />
      <ToastContainer />
    </>
  );
}

export default App;
