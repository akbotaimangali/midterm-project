export interface BookDoc {
  key: string;               // e.g. "/works/OL45883W"
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  subject?: string[];
}

export interface SearchResponse {
  numFound: number;
  docs: BookDoc[];
  error?: boolean;
}
