import type { MetadataRoute } from "next";
import { siteUrl } from "@/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/work/voice-agent`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/work/arabic-voice-agent`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
