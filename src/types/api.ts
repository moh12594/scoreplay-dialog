export interface Profile {
  id: number;
  name: string;
  platforms: string[];
}

export interface ApiResponse {
  items: Profile[];
  limit: number;
  page: number;
  total: number;
}
