"use client";

import { use } from "react";

export default function PlacesSlug ({ params }: { params: Promise<{ slug: string }> }) {
  const {slug} = use(params)
  return <div>{slug}</div>;
};

