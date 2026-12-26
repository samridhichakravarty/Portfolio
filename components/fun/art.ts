// The sticker drawings, with their pixel sizes so nothing jumps while they load.
export const ART = {
  bolt: { src: "/media/sticker-bolt.webp", width: 321, height: 560 },
  burst: { src: "/media/sticker-burst.webp", width: 560, height: 517 },
  daisy: { src: "/media/sticker-daisy.webp", width: 560, height: 406 },
  heart: { src: "/media/sticker-heart.webp", width: 110, height: 85 },
  smile: { src: "/media/sticker-smile.webp", width: 560, height: 366 },
  sparkle: { src: "/media/sticker-sparkle.webp", width: 210, height: 210 },
  wink: { src: "/media/sticker-wink.webp", width: 560, height: 538 },
} as const;

export type ArtName = keyof typeof ART;
