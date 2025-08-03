import { ApiResponse } from "@/types/api";

export const fetchProfiles = async () => {
  const response = await fetch('https://media.scoreplay.io/sp-fe-task');
  const data: ApiResponse = await response.json();
  return data;
};