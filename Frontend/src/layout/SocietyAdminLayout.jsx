import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "../components/navbar/Navbar";
import SocietyAdminSidebar from "../components/sidebar/role_sidebars/SocietyAdminSidebar";
import { getSocietyAdminProfile } from "../features/SocietyAdminSlice";

const SocietyAdminLayout = ({ children }) => {
  const dispatch = useDispatch();
  const { profile } = useSelector((state) => state.societyAdmin);

  useEffect(() => {
    if (!profile) {
      dispatch(getSocietyAdminProfile());
    }
  }, [dispatch, profile]);

  return (
    <div className="flex h-screen bg-gray-100">
      <SocietyAdminSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar role={"sa"} profile={profile ? profile : null} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-200 p-1 ">
          {children}
        </main>
      </div>
    </div>
  );
};

export default SocietyAdminLayout;
