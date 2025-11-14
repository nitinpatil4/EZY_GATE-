import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "../components/navbar/Navbar";
import ResidentSidebar from "../components/sidebar/role_sidebars/ResidentSidebar";
import { getResidentProfile } from "../features/ResidentSlice";

const ResidentLayout = ({ children }) => {
  const dispatch = useDispatch();
  const { profile } = useSelector((state) => state.resident);

  useEffect(() => {
    dispatch(getResidentProfile());
  }, [dispatch]);

  return (
    <div className="flex h-screen bg-gray-100">
      <ResidentSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar role={"r"} profile={profile ? profile.resident : null} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-200 p-1 ">
          {children}
        </main>
      </div>
    </div>
  );
};

export default ResidentLayout;
