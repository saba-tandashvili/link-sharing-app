import { useState } from "react";
import { Outlet } from "react-router-dom";

export default function AppLayout() {
  const [linkList, setLinkList] = useState([]);
  const [userProfile, setUserProfile] = useState({
    firstName: "",
    lastName: "",
    email: "",
    image: null,
  });

  const contextValue = {
    links: linkList,
    setLinks: setLinkList,
    profileData: userProfile,
    setProfileData: setUserProfile,
  };

  return <Outlet context={contextValue} />;
}
