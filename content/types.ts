/** Image reference with intrinsic size, for next/image. */
export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/** Silent screen recording for DemoVideo: sources in order of preference (any phone-sized ones first, then webm, then mp4), intrinsic size for the frame. */
export type VideoAsset = {
  sources: readonly { src: string; type: string; media?: string }[];
  /** First frame as an image: shown before playback and under reduced motion. */
  poster: string;
  /** What the video shows, for screen readers. */
  label: string;
  width: number;
  height: number;
};
