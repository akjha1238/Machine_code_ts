import type { Job } from "../models/type";

export const SearchQuery = (jobs: Job[], query: string) => {
  if (!query) return jobs;

  const lowerQuery = query.toLowerCase();

  return jobs.filter(
    (item) =>
      item.title.toLowerCase().includes(lowerQuery) ||
      item.description.toLowerCase().includes(lowerQuery)
  );
};