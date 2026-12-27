/**
 * Cloudinary media delivery helper for vanive1.
 * Automatically serves modern formats (AVIF/WebP) and smart compression
 * via `f_auto,q_auto` with `c_limit` resizing so assets are never upscaled.
 */

export const CLOUDINARY_CLOUD_NAME =
  import.meta.env.PUBLIC_CLOUDINARY_CLOUD_NAME || 'dhtysfkix';

const CLOUDINARY_FOLDER = 'vanive1';

export interface CloudinaryImageOptions {
  width?: number;
  height?: number;
  crop?: 'limit' | 'fill' | 'fit' | 'scale';
  gravity?: 'auto' | 'face' | 'center';
  quality?: 'auto' | 'auto:good' | 'auto:best' | 'auto:eco';
  dpr?: 'auto' | number;
}

export interface CloudinaryVideoOptions {
  width?: number;
  quality?: 'auto' | 'auto:good' | 'auto:eco';
}

function normalizePublicId(assetPath: string): string {
  const cleaned = assetPath
    .replace(/^\/+/, '')
    .replace(/^media\//, '')
    .replace(/^vanive1\//, '')
    .replace(/\.(jpe?g|png|webp|avif|gif|mp4|mov|webm)$/i, '');

  return `${CLOUDINARY_FOLDER}/${cleaned}`;
}

export function cloudinaryImage(
  assetPath: string,
  options: CloudinaryImageOptions = {}
): string {
  const {
    width,
    height,
    crop = 'limit',
    gravity,
    quality = 'auto',
    dpr,
  } = options;

  const transforms: string[] = ['f_auto', `q_${quality}`];
  if (width || height) {
    transforms.push(`c_${crop}`);
    if (width) transforms.push(`w_${width}`);
    if (height) transforms.push(`h_${height}`);
    if (gravity && crop === 'fill') transforms.push(`g_${gravity}`);
  }
  if (dpr) {
    transforms.push(`dpr_${dpr}`);
  }

  const publicId = normalizePublicId(assetPath);
  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${transforms.join(',')}/${publicId}`;
}

export function cloudinaryVideo(
  assetPath: string,
  options: CloudinaryVideoOptions = {}
): string {
  const { width = 960, quality = 'auto' } = options;
  const transforms: string[] = ['f_auto', `q_${quality}`];
  if (width) {
    transforms.push('c_limit', `w_${width}`);
  }

  const publicId = normalizePublicId(assetPath);
  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/video/upload/${transforms.join(',')}/${publicId}`;
}

/** Preset helpers for common visual slots */
export const cldPhoto = (path: string, width = 1200) =>
  cloudinaryImage(path.startsWith('photos/') ? path : `photos/${path}`, { width });

export const cldThumb = (path: string, width = 720) =>
  cloudinaryImage(path.startsWith('photos/') ? path : `photos/${path}`, { width });

export const cldCraft = (path: string, width = 1400) =>
  cloudinaryImage(path.startsWith('craft/') ? path : `craft/${path}`, { width });

export const cldAtmosphere = (path: string, width = 1600) =>
  cloudinaryImage(path.startsWith('atmosphere/') ? path : `atmosphere/${path}`, { width });

export const cldDinner = (path: string, width = 1200) =>
  cloudinaryImage(path.startsWith('dinner/') ? path : `dinner/${path}`, { width });

export const cldVideo = (path: string, width = 960) =>
  cloudinaryVideo(path.startsWith('videos/') ? path : `videos/${path}`, { width });

export const cldAudio = (path: string) => {
  const cleaned = path
    .replace(/^\/+/, '')
    .replace(/^media\//, '')
    .replace(/^vanive1\//, '')
    .replace(/^audio\//, '')
    .replace(/\.(mp3|m4a|wav|ogg)$/i, '');
  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/video/upload/${CLOUDINARY_FOLDER}/audio/${cleaned}.mp3`;
};
