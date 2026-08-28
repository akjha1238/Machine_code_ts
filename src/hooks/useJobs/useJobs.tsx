import { useEffect, useState } from "react";
import { getJobs } from "../../service/getJobs";

interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  skills: string[];
  postedDate: string;
  description: string;
}

export const useJobs = () => {
  const [jobs, setJobs] = useState<Job[]>([]);

  useEffect(() => {
    getJobs().then((data)=> setJobs(data));
  }, []);

  return jobs;
};