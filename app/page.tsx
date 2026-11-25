"use client";

import React, { useState } from "react";
import { Student } from "@/data/campusData";
import LoginScreen from "@/components/LoginScreen";
import Dashboard from "@/components/Dashboard";

export default function Home() {
  const [currentStudent, setCurrentStudent] = useState<Student | null>(null);

  if (!currentStudent) {
    return <LoginScreen onLogin={(student) => setCurrentStudent(student)} />;
  }

  return (
    <Dashboard
      student={currentStudent}
      onLogout={() => setCurrentStudent(null)}
    />
  );
}
