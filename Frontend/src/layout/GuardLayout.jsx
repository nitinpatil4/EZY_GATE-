import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "../components/navbar/Navbar";
import GuardSidebar from "../components/sidebar/role_sidebars/GuardSidebar";
import { getGuardProfile } from "../features/GuardSlice";

const GuardLayout = ({ children }) => {
  const dispatch = useDispatch();
  const { profile } = useSelector((state) => state.guard);

  useEffect(() => {
    dispatch(getGuardProfile());
  }, [dispatch]);

  return (
    <div className="flex h-screen bg-gray-100">
      <GuardSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar role={"g"} profile={profile} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-200 p-1 ">
          {children}
        </main>
      </div>
    </div>
  );
};

export default GuardLayout;
