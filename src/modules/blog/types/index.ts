export interface BlogPostCard {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly excerpt: string;
  readonly publishedAt: string;
  readonly readingMinutes: number;
  readonly category: string;
  readonly coverImage: string | null;
}

export interface BlogPost extends BlogPostCard {
  readonly content: string; // Markdown / HTML — until Statamic Bard renderer is wired
  readonly authorName: string;
  readonly authorBio: string;
}
