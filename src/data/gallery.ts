import type { ImageMetadata } from 'astro';
import { url } from '../lib/url';
import locating1 from '../assets/gallery/mining/locating-1.jpg';
import locating2 from '../assets/gallery/mining/locating-2.jpg';
import locating3 from '../assets/gallery/mining/locating-3.jpg';
import locating4 from '../assets/gallery/mining/locating-4.jpg';
import tools1 from '../assets/gallery/mining/tools-1.jpg';
import tools2 from '../assets/gallery/mining/tools-2.jpg';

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

/** Images matched by an import.meta.glob, sorted by file name. */
const folder = (files: Record<string, { default: ImageMetadata }>, caption: string): Photo[] =>
  Object.entries(files)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, file]) => ({ image: file.default, caption }));

/** Videos in public/videos, each with a still named <video>-poster.jpg next to the album's photos. */
const videos = (stills: Record<string, { default: ImageMetadata }>, caption: string): Photo[] =>
  Object.entries(stills)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, file]) => ({
      image: file.default,
      caption,
      video: url(`/videos/${path.split('/').pop()!.replace('-poster.jpg', '.mp4')}`),
    }));

const humanitarianCaption = 'Community and humanitarian work supported by GAMBA GROUP';

// Mining and humanitarian pictures come from the client's previous site.
// Food photos are still to come from the client; an album without photos is hidden.
export const albums: Album[] = [
  {
    slug: 'mining',
    title: 'Mining',
    summary: 'Our teams in the field, locating deposits and testing on site.',
    photos: [
      { image: locating1, caption: 'Locating mineral deposits in the field' },
      { image: locating2, caption: 'Survey team recording field readings' },
      { image: locating3, caption: 'Geologists at work on a prospect' },
      { image: locating4, caption: 'Field survey on site' },
      { image: tools2, caption: 'Testing equipment in use on site' },
      { image: tools1, caption: 'Field testing kit' },
    ],
  },
  {
    slug: 'food',
    title: 'Food',
    summary: 'Our food and household products.',
    photos: [],
  },
  {
    slug: 'humanitarian',
    title: 'Humanitarian Activities',
    summary: 'Schools, water and community support through our foundations.',
    photos: [
      ...folder(import.meta.glob('../assets/gallery/humanitarian/photo-*.jpg', { eager: true }), humanitarianCaption),
      ...videos(import.meta.glob('../assets/gallery/humanitarian/*-poster.jpg', { eager: true }), humanitarianCaption),
    ],
  },
];

export const groupAlbum: Album = {
  slug: 'group',
  title: 'Group Album',
  summary: 'Every picture from across GAMBA GROUP.',
  photos: albums.flatMap((album) => album.photos),
  // Its first photo is also the Mining cover, so show a different one.
  cover: albums.find((album) => album.slug === 'humanitarian')?.photos[1]?.image,
};

export const allAlbums = [groupAlbum, ...albums];

/** Albums with something in them; empty ones stay out of menus and links. */
export const visibleAlbums = allAlbums.filter((album) => album.photos.length > 0);

/** An album's page: the Group Album is the gallery's front page. */
export const albumPath = (album: Album) => url(album.slug === groupAlbum.slug ? '/gallery' : `/gallery/${album.slug}`);
