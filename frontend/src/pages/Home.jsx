import React from "react";
import Dashboard from "../components/layout/Dashboard";

export default function Home({ pending, classified, onProcess }) {
  return (
    <Dashboard
      pending={pending}
      classified={classified}
      onProcess={onProcess}
    />
  );
}