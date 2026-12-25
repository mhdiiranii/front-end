import { cacheLife, cacheTag } from "next/cache";
import { createSupabaseServerClient } from "../lib/supabase/server";
import { mapImage } from "./media";
import { mapTopicRefs } from "./topics";
import type {
  PlaceCardData,
  PlaceDetailData,
  SelectedTopic,
} from "./types";

export async function getPlaces(): Promise<PlaceCardData[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("places");

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("places")
    .select(
      "id, slug, name, summary, region, province, location, is_featured, media!places_cover_media_fk(storage_path, alt_text, caption, credit), provinces!places_province_id_fkey(name, name_fa), topics(slug, name)",
    )
    .eq("status", "published")
    .order("name", { ascending: true });

  if (error) {
    throw new Error(`Failed to load places: ${error.message}`);
  }

  return (data ?? []).map((place) => {
    const provinceName = place.provinces?.name ?? place.province ?? null;

    return {
      id: place.id,
      slug: place.slug,
      name: place.name,
      location: place.region ?? provinceName ?? place.location ?? "",
      summary: place.summary ?? "",
      image: mapImage(place.media, `View of ${place.name}`),
      topics: mapTopicRefs(place.topics),
      isFeatured: place.is_featured,
    };
  });
}

export async function getPlaceBySlug(
  slug: string,
): Promise<PlaceDetailData | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("places");

  const supabase = createSupabaseServerClient();
  const { data: place, error } = await supabase
    .from("places")
    .select(
      "id, slug, name, subtitle, summary, region, province, location, place_type, best_season, overview_markdown, is_featured, media!places_cover_media_fk(storage_path, alt_text, caption, credit), provinces!places_province_id_fkey(name, name_fa), topics(slug, name), place_gallery(position, media!place_gallery_media_id_fkey(storage_path, alt_text, caption, credit))",
    )
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to load place "${slug}": ${error.message}`);
  }

  if (!place) {
    return null;
  }

  const provinceName = place.provinces?.name ?? place.province ?? null;
  const gallery = [...place.place_gallery]
    .sort((first, second) => first.position - second.position)
    .flatMap((item) =>
      item.media
        ? [mapImage(item.media, `${place.name} gallery image`)]
        : [],
    );

  return {
    id: place.id,
    slug: place.slug,
    name: place.name,
    subtitle: place.subtitle,
    summary: place.summary ?? "",
    location: place.location ?? place.region ?? provinceName ?? "",
    region: place.region,
    province: provinceName,
    provinceNameFa: place.provinces?.name_fa ?? null,
    placeType: place.place_type,
    bestSeason: place.best_season,
    overviewMarkdown: place.overview_markdown,
    image: mapImage(place.media, `View of ${place.name}`),
    topics: mapTopicRefs(place.topics),
    gallery,
    isFeatured: place.is_featured,
  };
}

export function filterPlacesByTopic(
  places: readonly PlaceCardData[],
  topic: SelectedTopic,
): PlaceCardData[] {
  if (topic === "all") {
    return [...places];
  }

  return places.filter((place) =>
    place.topics.some((item) => item.slug === topic),
  );
}

export async function getRelatedPlacesForArticle(
  articleId: string,
): Promise<PlaceCardData[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("places");
  cacheTag("articles");

  const supabase = createSupabaseServerClient();
  const { data: links, error } = await supabase
    .from("article_places")
    .select("place_id, is_primary")
    .eq("article_id", articleId)
    .order("is_primary", { ascending: false });

  if (error) {
    throw new Error(`Failed to load related places: ${error.message}`);
  }

  if (!links?.length) {
    return [];
  }

  const places = await getPlaces();
  const placesById = new Map(places.map((place) => [place.id, place]));

  return links.flatMap((link) => {
    const place = placesById.get(link.place_id);
    return place ? [place] : [];
  });
}
