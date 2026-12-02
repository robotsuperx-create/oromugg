/**
 * Real videos made with the agency's creators. Names, niches and cities live in the dictionaries
 * (creators.people, same order); this file holds only the media.
 *
 * To add a video: put the files in public/creators/<id>/ and list them here, e.g.
 *   { src: "/creators/mariam/restaurant.mp4", poster: "/creators/mariam/restaurant.jpg" }
 * Vertical 9:16 MP4 (H.264), ideally under 10 MB each; the poster is a JPG frame of the same size.
 */
export type CreatorVideo = { src: string; poster?: string };
export type CreatorMedia = { id: string; featured?: boolean; videos: CreatorVideo[] };

export const CREATORS: CreatorMedia[] = [
  {
    id: "mariam",
    featured: true,
    videos: [1, 2, 3, 4].map((n) => ({ src: `/creators/mariam/mariam-${n}.mp4`, poster: `/creators/mariam/mariam-${n}.jpg` })),
  },
  { id: "creator-2", videos: [] },
  { id: "creator-3", videos: [] },
  { id: "creator-4", videos: [] },
];
