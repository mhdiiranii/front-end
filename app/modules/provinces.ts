import { cacheLife, cacheTag } from "next/cache";
import { createSupabaseServerClient } from "../lib/supabase/server";
import type { Province } from "./types";

export async function getProvinces(): Promise<Province[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("provinces");

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("provinces")
    .select("slug, name, name_fa, capital")
    .order("name", { ascending: true });

  if (error) {
    throw new Error(`Failed to load provinces: ${error.message}`);
  }

  return (data ?? []).map((province) => ({
    slug: province.slug,
    name: province.name,
    nameFa: province.name_fa,
    capital: province.capital,
  }));
}
