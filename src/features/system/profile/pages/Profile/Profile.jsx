import { useContext } from "react";
import { useNavigate, useParams } from "react-router";
import { authContext } from "../../../../../shared/contexts/AuthContext/AuthContext";
import ProfileHeader from "../../components/Profile-Header/ProfileHeader";
import { useMutation, useQuery } from "@tanstack/react-query";
import { getProfile } from "../../services/Profile.Service";
import { followUnfollowUser } from "../../../suggestions/services/Suggestions.service";
import AlertMess from "../../../../../shared/components/Alert-Mess/AlertMess";
import ProfileHeaderLoader from "../../../../../shared/skeletons/profile/ProfileHeaderLoader";
import ProfilePosts from "../../components/Profile-Posts/ProfilePosts";
export default function Profile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    loggedUser: { _id },
  } = useContext(authContext);


  const {
    data: profile = null,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["profile-data", id],
    queryFn: () => {
      if (id === _id) {
        navigate("/system/profile");
      } else {
        return getProfile(id);
      }
    },
    select: (data) => data.data.data,
  });

  const { mutate } = useMutation({
    mutationFn: (id) => followUnfollowUser(id),
    onSuccess: refetch,
  });

  return (
    <>
      {isLoading ? (
        <ProfileHeaderLoader />
      ) : (
        <>
          {profile ? (
            <>
              <ProfileHeader
                profile={profile}
                followUnfollow={() => mutate(profile.user._id)}
              />
              {/* <PostsList /> */}
              <ProfilePosts id={id ? id : _id} />
            </>
          ) : (
            <AlertMess mess={"User Not Found"} status={"warning"} />
          )}
        </>
      )}
    </>
  );
}
