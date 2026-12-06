import type { ImageMetadata } from 'astro';
import { url } from '../lib/url';

export interface Photo {
  image: ImageMetadata;
  caption: string;
  /** Set for a video: its file in public/; `image` is then the video's still. */
  video?: string;
}

export interface Album {
  slug: string;
  title: string;
  summary: string;
  photos: Photo[];
  /** Cover on album cards; the first photo when unset. */
  cover?: ImageMetadata;
}

// Every album's files live in src/assets/gallery/<slug>/: photo-NN.jpg for photos and
// video-NN-poster.jpg for each video in public/videos/<slug>/video-NN.mp4. Name order is display order.
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/gallery/*/*.jpg', { eager: true });

const media = (slug: string, caption: string): Photo[] => {
  const inFolder = Object.entries(files)
    .filter(([path]) => path.split('/').at(-2) === slug)
    .sort(([a], [b]) => a.localeCompare(b));
  const photos = inFolder
    .filter(([path]) => !path.endsWith('-poster.jpg'))
    .map(([, file]) => ({ image: file.default, caption }));
  const videos = inFolder
    .filter(([path]) => path.endsWith('-poster.jpg'))
    .map(([path, file]) => ({
      image: file.default,
      caption,
      video: url(`/videos/${slug}/${path.split('/').at(-1)!.replace('-poster.jpg', '.mp4')}`),
    }));
  return [...photos, ...videos];
};

// Pictures and videos the client sent on 30 Nov and 1 Dec 2026 (originals in gamba-group-client-files).
// An album without anything in it is hidden.
export const albums: Album[] = [
  {
    slug: 'mining',
    title: 'Mining Activities',
    summary: 'Our mining sites, field teams and operations in DR Congo.',
    photos: media('mining', 'GAMBA GROUP mining activities'),
  },
  {
    slug: 'food',
    title: 'Food Commodities Activities',
    summary: 'Our food processing, products, people and partners.',
    photos: media('food', 'GAMBA GROUP food commodities activities'),
  },
  {
    slug: 'humanitarian',
    title: 'Humanitarian Activities',
    summary: 'Schools and community support through our foundation.',
    photos: media('humanitarian', 'Community and humanitarian work supported by GAMBA GROUP'),
  },
];

export const groupAlbum: Album = {
  slug: 'group',
  title: 'Group Album',
  summary: 'Every picture from across GAMBA GROUP.',
  photos: albums.flatMap((album) => album.photos),
  // Its first photo is also the Mining cover; the group's signboard (food/photo-25) stands for the whole group.
  cover: albums.find((album) => album.slug === 'food')?.photos[24]?.image,
};

export const allAlbums = [groupAlbum, ...albums];

/** Albums with something in them; empty ones stay out of menus and links. */
export const visibleAlbums = allAlbums.filter((album) => album.photos.length > 0);

/** An album's page: the Group Album is the gallery's front page. */
export const albumPath = (album: Album) => url(album.slug === groupAlbum.slug ? '/gallery' : `/gallery/${album.slug}`);
