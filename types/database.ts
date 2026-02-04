export interface Partnership {
  id: string;
  partner_name: string;
  avatar: string;
  contact_url: string;
}
export interface Portfolio {
  id: string;
  project_name: string;
  client_name: string;
  categories: string[];
  thumbnail: string;
  project_url: string;
  partner_id: string | null;
  partnerships: Partnership | null;
}
