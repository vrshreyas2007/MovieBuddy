import inceptionPoster from '../assets/posters/inception.jpg';
import interstellarPoster from '../assets/posters/interstellar.jpg';
import matrixPoster from '../assets/posters/the-matrix.jpg';
import parasitePoster from '../assets/posters/parasite.jpg';
import darkKnightPoster from '../assets/posters/the-dark-knight.jpg';
import whiplashPoster from '../assets/posters/whiplash.jpg';
import dunePoster from '../assets/posters/dune.jpg';
import socialNetworkPoster from '../assets/posters/the-social-network.jpg';

export type PageId =
  | 'dashboard'
  | 'explore-movies'
  | 'community'
  | 'recommendations'
  | 'graph-visualization'
  | 'how-it-works';

export interface Movie {
  id: string;
  title: string;
  year: string;
  genre: 'Sci-Fi' | 'Action' | 'Thriller' | 'Crime' | 'Drama';
  poster: string;
}

export interface UserNode {
  id: string;
  name: string;
  favs: string[];
  x: number;
  y: number;
}

export interface PeerEdge {
  peer: UserNode;
  sharedIds: string[];
  sharedTitles: string[];
  weight: number;
}

export interface GraphEdge {
  u: UserNode;
  v: UserNode;
  sharedIds: string[];
  sharedTitles: string[];
  weight: number;
}

export interface RecommendationContributor {
  id: string;
  name: string;
  weight: number;
}

export interface RecommendationItem {
  movie: Movie;
  totalScore: number;
  contributors: RecommendationContributor[];
}

export const MOVIES: Movie[] = [
  {
    id: 'M1',
    title: 'Inception',
    year: '2010',
    genre: 'Sci-Fi',
    poster: inceptionPoster,
  },
  {
    id: 'M2',
    title: 'Interstellar',
    year: '2014',
    genre: 'Sci-Fi',
    poster: interstellarPoster,
  },
  {
    id: 'M3',
    title: 'The Matrix',
    year: '1999',
    genre: 'Action',
    poster: matrixPoster,
  },
  {
    id: 'M4',
    title: 'Parasite',
    year: '2019',
    genre: 'Thriller',
    poster: parasitePoster,
  },
  {
    id: 'M5',
    title: 'The Dark Knight',
    year: '2008',
    genre: 'Crime',
    poster: darkKnightPoster,
  },
  {
    id: 'M6',
    title: 'Whiplash',
    year: '2014',
    genre: 'Drama',
    poster: whiplashPoster,
  },
  {
    id: 'M7',
    title: 'Dune',
    year: '2021',
    genre: 'Sci-Fi',
    poster: dunePoster,
  },
  {
    id: 'M8',
    title: 'The Social Network',
    year: '2010',
    genre: 'Drama',
    poster: socialNetworkPoster,
  },
];

export const INITIAL_USERS: UserNode[] = [
  { id: 'U01', name: 'Aarav Patel', favs: ['M1', 'M2', 'M3', 'M4'], x: 320, y: 70 },
  { id: 'U02', name: 'Priya Sharma', favs: ['M1', 'M2', 'M3', 'M5', 'M7'], x: 510, y: 145 },
  { id: 'U03', name: 'Rohan Verma', favs: ['M1', 'M4', 'M6', 'M8'], x: 510, y: 275 },
  { id: 'U04', name: 'Sneha Nair', favs: ['M2', 'M5', 'M6', 'M7'], x: 320, y: 340 },
  { id: 'U05', name: 'Kabir Mehta', favs: ['M3', 'M4', 'M5'], x: 130, y: 275 },
  { id: 'U06', name: 'Ananya Rao', favs: ['M5', 'M6', 'M8'], x: 130, y: 145 },
];

export const MOVIE_MAP: Record<string, Movie> = Object.fromEntries(
  MOVIES.map((movie) => [movie.id, movie])
);

export function getMovieById(id: string): Movie | undefined {
  return MOVIE_MAP[id];
}

export function computeSharedWeight(favsA: string[], favsB: string[]): {
  sharedIds: string[];
  weight: number;
} {
  const sharedIds = favsA.filter((mId) => favsB.includes(mId));
  const weight = sharedIds.length;
  return { sharedIds, weight };
}

export function computeUserEdges(
  users: UserNode[],
  activeUserId: string,
  includeZero = false
): PeerEdge[] {
  const activeUser = users.find((u) => u.id === activeUserId);
  if (!activeUser) return [];

  const peers = users.filter((u) => u.id !== activeUserId);
  const edges: PeerEdge[] = [];

  for (const peer of peers) {
    const { sharedIds, weight } = computeSharedWeight(activeUser.favs, peer.favs);
    if (includeZero || weight > 0) {
      edges.push({
        peer,
        sharedIds,
        sharedTitles: sharedIds
          .map((id) => MOVIE_MAP[id]?.title)
          .filter((title): title is string => Boolean(title)),
        weight,
      });
    }
  }

  edges.sort((a, b) => b.weight - a.weight || a.peer.id.localeCompare(b.peer.id));
  return edges;
}

export function computeAllGraphEdges(
  users: UserNode[],
  minThreshold = 0
): GraphEdge[] {
  const edges: GraphEdge[] = [];

  for (let i = 0; i < users.length; i++) {
    for (let j = i + 1; j < users.length; j++) {
      const u = users[i];
      const v = users[j];
      const { sharedIds, weight } = computeSharedWeight(u.favs, v.favs);
      if (weight > 0 && weight >= minThreshold) {
        edges.push({
          u,
          v,
          sharedIds,
          sharedTitles: sharedIds
            .map((id) => MOVIE_MAP[id]?.title)
            .filter((title): title is string => Boolean(title)),
          weight,
        });
      }
    }
  }

  edges.sort((a, b) => b.weight - a.weight || a.u.id.localeCompare(b.u.id));
  return edges;
}

export function computeRecommendations(
  users: UserNode[],
  activeUserId: string
): RecommendationItem[] {
  const activeUser = users.find((u) => u.id === activeUserId);
  if (!activeUser) return [];

  const edges = computeUserEdges(users, activeUserId, false);
  const scores: Record<string, RecommendationItem> = {};

  for (const edge of edges) {
    for (const mId of edge.peer.favs) {
      if (!activeUser.favs.includes(mId)) {
        const movie = MOVIE_MAP[mId];
        if (!movie) continue;
        if (!scores[mId]) {
          scores[mId] = {
            movie,
            totalScore: 0,
            contributors: [],
          };
        }
        scores[mId].totalScore += edge.weight;
        scores[mId].contributors.push({
          id: edge.peer.id,
          name: edge.peer.name,
          weight: edge.weight,
        });
      }
    }
  }

  const list = Object.values(scores);
  for (const item of list) {
    item.contributors.sort((a, b) => b.weight - a.weight);
  }
  list.sort((a, b) => b.totalScore - a.totalScore || a.movie.id.localeCompare(b.movie.id));
  return list;
}

export function countPeerLikes(
  users: UserNode[],
  activeUserId: string,
  movieId: string
): number {
  return users.filter((u) => u.id !== activeUserId && u.favs.includes(movieId)).length;
}

export function formatAdjacencyList(userId: string, edges: PeerEdge[]): string {
  if (edges.length === 0) {
    return `${userId} -> NULL`;
  }
  const nodes = edges.map((e) => `[${e.peer.id}: ${e.weight}]`).join(' -> ');
  return `${userId} -> ${nodes} -> NULL`;
}
