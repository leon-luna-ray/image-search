export const VIDEO_SIZES = [
  { label: 'SD (640px)', value: 'tiny' },
  { label: 'Small (960px)', value: 'small' },
  { label: 'HD (1280px)', value: 'medium' },
  { label: 'Largest', value: 'large' },
];

const ORDER = ['tiny', 'small', 'medium', 'large'];

// Pixabay leaves a size's url empty when it doesn't exist, so step down to the next one
export const pickFile = (video, size) => {
  const sizes = ORDER.slice(0, ORDER.indexOf(size) + 1).reverse();
  const key = sizes.find((s) => video.videos[s]?.url) || 'tiny';
  return video.videos[key];
};

export const previewFile = (video) => pickFile(video, 'small');

export const posterUrl = (video) => video.videos.small?.thumbnail || video.videos.tiny?.thumbnail;

export const userUrl = (video) => `https://pixabay.com/users/${video.user}-${video.user_id}/`;

export const formatDuration = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

export const downloadVideo = async (video, size) => {
  const file = pickFile(video, size);
  try {
    const res = await fetch(file.url);
    if (!res.ok) throw new Error(res.statusText);
    const href = URL.createObjectURL(await res.blob());
    const a = document.createElement('a');
    a.href = href;
    a.download = `sample-${video.id}-${file.width}.mp4`;
    a.click();
    URL.revokeObjectURL(href);
  } catch {
    // Fall back to a new tab if the CDN blocks the cross-origin fetch
    window.open(file.url, '_blank', 'noopener');
  }
};
