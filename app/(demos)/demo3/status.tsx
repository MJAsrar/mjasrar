"use client";
import { useEffect, useState } from "react";
import { clinic, openStatus } from "./clinic";
export default function Status() {
  const [status, update] = useState("");
  useEffect(() => {
    const refresh = () => update(openStatus());
    refresh();
    const timer = setInterval(refresh, 30000);
    return () => clearInterval(timer);
  }, []);
  return <>{status || clinic.hours}</>;
}
