import { useState, useEffect } from "react";

export function useSavedJobs() {
  const [savedJobs, setSavedJobs] = useState(() => {
    const stored = localStorage.getItem("savedJobs");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
  }, [savedJobs]);

  function toggleSave(jobId) {
    setSavedJobs((prev) =>
      prev.includes(jobId)
        ? prev.filter((id) => id !== jobId)
        : [...prev, jobId]
    );
  }

  function isSaved(jobId) {
    return savedJobs.includes(jobId);
  }

  return { savedJobs, toggleSave, isSaved };
}