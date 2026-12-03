/** Builds a cropped, compressed Unsplash URL for the given photo id. */
export const unsplash = (photoId: string, width = 900) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=75`;
