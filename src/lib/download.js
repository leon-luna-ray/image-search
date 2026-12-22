import unsplash from '../api/unsplash';

export const SIZES = [
  { label: 'Small (640px)', value: 640 },
  { label: 'Medium (1280px)', value: 1280 },
  { label: 'Large (1920px)', value: 1920 },
  { label: 'Original', value: 'full' },
];

const imageUrl = (image, size) =>
  size === 'full' ? image.urls.full : `${image.urls.raw}&w=${size}&q=80&fm=jpg`;

export const downloadImage = async (image, size) => {
  // Unsplash API guidelines require pinging download_location on every download
  unsplash.get(image.links.download_location.replace('https://api.unsplash.com', '')).catch(() => {});

  // <a download> is ignored for cross-origin URLs, so go through a blob
  const blob = await fetch(imageUrl(image, size)).then((res) => res.blob());
  const href = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = href;
  a.download = `sample-${image.id}-${size}.jpg`;
  a.click();
  URL.revokeObjectURL(href);
};
