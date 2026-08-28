import { useEffect, useState,useRef } from "react";
import { useJobs } from "../../../hooks/useJobs/useJobs";
import { JobCard } from "../jobCard/Jobcard";
import { SearchBar } from "../searchbar/Searchbar";
import { SearchQuery } from "../../../utils/Search";
import type { Job } from "../../../models/type";

export const JobList = () => {
  const jobs = useJobs();
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  let interval=  useRef<ReturnType<typeof setTimeout> | null>(null);

  const debounced = (jobs: Job[], query: string, delay: number) => {
    if(interval.current){
        clearTimeout(interval.current);
    }
    interval.current = setTimeout(() => {
      const result = SearchQuery(jobs, searchQuery);
      setFilteredJobs(result);

    }, delay);
  };
  useEffect(() => {
    debounced(jobs,searchQuery,1000)
    return ()=>{
        if(interval.current)
        {
            clearTimeout(interval.current)
        }
    }
  }, [jobs, searchQuery]);

  return (
    <div>
      {filteredJobs &&
        filteredJobs.map((item) => <JobCard cardDetails={item} />)}
      <div>
        <SearchBar
          value={searchQuery}
          placeholder="Please enter search query"
          onChange={setSearchQuery}
        />
        <h1>Search Query : {searchQuery}</h1>
      </div>
    </div>
  );
};
