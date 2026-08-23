import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database, Tables } from "./supabase/types";

export type Post = Tables<"posts">;
export type PostCategory = Post["category"];

export const CATEGORIES: PostCategory[] = ["once", "we", "were"];

export const LISTING_PAGE_SIZE = 3;

// Escapes ILIKE's own wildcard syntax (%, _, \) in user-typed search input
// so e.g. a literal "_" in a query can't accidentally match any character.
function escapeIlike(value: string): string {
  return value.replace(/[\\%_]/g, (char) => `\\${char}`);
}

export async function getPublishedPostsPage(
  supabase: SupabaseClient<Database>,
  category: PostCategory,
  page: number,
  query?: string
): Promise<{ posts: Post[]; totalPages: number }> {
  const trimmedQuery = query?.trim();

  let countQuery = supabase
    .from("posts")
    .select("*", { count: "exact", head: true })
    .eq("category", category)
    .eq("published", true);
  if (trimmedQuery) {
    countQuery = countQuery.ilike("body", `%${escapeIlike(trimmedQuery)}%`);
  }

  // Count first: .range() on an out-of-bounds offset makes PostgREST error
  // (PGRST103, "Requested range not satisfiable") instead of returning an
  // empty page, so an out-of-range ?page= would otherwise crash the route.
  const { count, error: countError } = await countQuery;

  if (countError) throw countError;

  const totalPages = Math.max(1, Math.ceil((count ?? 0) / LISTING_PAGE_SIZE));
  if (!count || page > totalPages) {
    return { posts: [], totalPages };
  }

  const from = (page - 1) * LISTING_PAGE_SIZE;
  const to = from + LISTING_PAGE_SIZE - 1;

  let dataQuery = supabase
    .from("posts")
    .select("*")
    .eq("category", category)
    .eq("published", true);
  if (trimmedQuery) {
    dataQuery = dataQuery.ilike("body", `%${escapeIlike(trimmedQuery)}%`);
  }

  const { data, error } = await dataQuery
    .order("date", { ascending: false })
    .range(from, to);

  if (error) throw error;

  return { posts: data, totalPages };
}

export async function getPublishedPostsByCategory(
  supabase: SupabaseClient<Database>,
  category: PostCategory
): Promise<Post[]> {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("category", category)
    .eq("published", true)
    .order("date", { ascending: false });

  if (error) throw error;
  return data;
}

export async function getPublishedPostBySlug(
  supabase: SupabaseClient<Database>,
  category: PostCategory,
  slug: string
): Promise<Post | null> {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("category", category)
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function getAllPosts(
  supabase: SupabaseClient<Database>
): Promise<Post[]> {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function getPostById(
  supabase: SupabaseClient<Database>,
  id: string
): Promise<Post | null> {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  return data;
}
