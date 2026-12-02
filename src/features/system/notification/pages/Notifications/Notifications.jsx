import { Button, Spinner } from "flowbite-react";
import NotificationCard from "../../components/Notification-Card/NotificationCard";
import NotificationCardLoader from "../../../../../shared/skeletons/notification/Notification-Card-Loader/NotificationCardLoader";

import { useMutation, useQuery } from "@tanstack/react-query";
import {
  getNotifications,
  markAllAsRead,
  markNotificationAsRead,
} from "../../services/Notifications.service";

export default function Notifications() {
  const {
    data: notifications = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["all-notifications"],
    queryFn: getNotifications,
    select: (data) => data.data.data.notifications,
  });

  const { mutate: markAll, isPending } = useMutation({
    mutationFn: markAllAsRead,
    onSuccess: refetch,
  });
  const { mutate: markOne } = useMutation({
    mutationFn: (id) => markNotificationAsRead(id),
    onSuccess: refetch,
  });

  return (
    <section className="rounded-xl border border-slate-200 bg-white shadow-sm sm:rounded-2xl">
      <div className="border-b border-slate-200 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-black text-slate-900 sm:text-2xl">
              Notifications
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Realtime updates for likes, comments, shares, and follows.
            </p>
          </div>
          {notifications.length !== 0 ? (
            <Button
              onClick={markAll}
              disabled={isPending}
              className="w-full items-center justify-center gap-2 rounded-lg border border-slate-200! bg-slate-50! px-3 py-2 text-sm font-bold text-slate-700! transition hover:bg-slate-100! disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto inline-flex"
            >
              {isPending ? (
                <Spinner
                  size="sm"
                  aria-label="Info spinner example"
                  className="me-3"
                  light
                />
              ) : (
                <i className="fa-check fa-solid"></i>
              )}
              Mark all as read
            </Button>
          ) : (
            <></>
          )}
        </div>
      </div>
      <div className="space-y-2 p-3 sm:p-4">
        {isLoading ? (
          <>
            {[1, 2, 3].map(() => (
              <NotificationCardLoader />
            ))}
          </>
        ) : (
          <>
            {notifications.length === 0 ? (
              <>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-500 shadow-sm">
                  No notifications yet.
                </div>
              </>
            ) : (
              <>
                {notifications.map((notification) => (
                  <NotificationCard
                    key={notification._id}
                    notification={notification}
                    update={() => markOne(notification._id)}
                  />
                ))}
              </>
            )}
          </>
        )}
      </div>
    </section>
  );
}
