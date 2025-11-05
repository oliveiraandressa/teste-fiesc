import React from "react";
import Sidebar from "../components/layout/Sidebar";

export default function MainLayout({ children, onAddTicket }) {
  // layout principal
  return (
    <div className="d-flex">
      <Sidebar onAddTicket={onAddTicket} />
      <main className="main">
        {children}
      </main>
    </div>
  );
}