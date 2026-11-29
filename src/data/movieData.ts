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
    poster:
      'https://lh3.googleusercontent.com/aida/ALJJyrBtO0PJtHw77eIL6tTheGxlKbNanYOMJ6gRanPHbxojcJDF4cPHK4FJVqDRNGVD2RWVeC_NmBArfTTEor8LTIxuOXQFidDz0IWM2FZVgHwFlVBLnlTSM3YVFji88VNoC2Nu3Ptlo5V5oI--6FN-WLYI_fMENz8DR30qD_gvoKWCFuGju0IUrKEBuHi1FZYlg4rPF7RIgWCx42vpV3FTUrLzQqvmtP2q9ZxyJin4g7I6pa74Nx5A2T7acEI',
  },
  {
    id: 'M2',
    title: 'Interstellar',
    year: '2014',
    genre: 'Sci-Fi',
    poster:
      'https://lh3.googleusercontent.com/aida/ALJJyrA4iL3M9jUy-oT2FWhCEQAU6Ncz-1DdLKBn7acKoVXMGSsqzVtD1E26lcEHuRc9m8EMvYWKSPqZqKahtaY0WtI72hEqAmF739TR7IxBj6JEubC7FFyLjYb0-sJtofgPJ2eKSNyPir-LEvZQMsB4oMN-Bl0XQ5HxdMNJt5tptfEf9RxWxJ0012ddQYIbMTofTMvgyrn7lE8_U9j0mSHJwUAD4z44AysLyLSvagB3aupPM-0KpK0OZGyyg1ggISY',
  },
  {
    id: 'M3',
    title: 'The Matrix',
    year: '1999',
    genre: 'Action',
    poster:
      'https://lh3.googleusercontent.com/aida/ALJJyrBL7PzolMQbfahOAe2pG8WYYqOg5zo9EcFEp0xKP4rQVrXKgvH_cLiKotgRUn0MK_JVW1TWxwMmc8P7gmMLuMXxzonSh_LHzHl8mW5np0abq1HsF5DhyOJxjp3Tb1pGlo9idHeQrWEqEJyAfVDrkq40ro7zt2v_5u-soqUOyK2UySwK7ea52Obhhll36CI2VvEd7OhGSMF4sjBiEw71rlc_o8JBNz26DoHzFP81wULp1TDnjGjJXg',
  },
  {
    id: 'M4',
    title: 'Parasite',
    year: '2019',
    genre: 'Thriller',
    poster:
      'https://lh3.googleusercontent.com/aida/ALJJyrDfXnd6MR2amh7QBJRoltP3OLvRE5M6Cm5maHnZnOorLJPgAYZYvUELjx1xYvwAiqM1Hd6xAT2vvISh4ZSs020snqeiffiFSxhtX0dViUEOVHkLS09VEnhuJAGZPm2aic36kxcNCVUW0yaV-m4qHLm1cPFWBTaA3_vqcO3HnXqHvgRnnvXyh960EO0hN2IuON6kkCn4tLLVu5yNzsnlmmR1Uc81FgforiBXS-1MmZxZ4mkYhuVDU5hwkQ',
  },
  {
    id: 'M5',
    title: 'The Dark Knight',
    year: '2008',
    genre: 'Crime',
    poster:
      'https://lh3.googleusercontent.com/aida/ALJJyrCiSZIWInVjxweBoBUeRCNeIMoQM7HOahVXDvpWwvQudKCkuRBBkRjs1493WmvokzyJBQQbTyceZ6llQ7N4_KvrrROq-bEZkNxnD4RDi36_WEAvw-LuIfEgm27VLi08G9rYIusT0dzWHHE4xd1wzExhlBnzhJXYhtcZfH7lI1ZLUCFt0i8u_j-pXcEWuxt5miQQLeinUG9vFu1Bp1FRx1Wy6l64OUioCD9LrcGhMeLvQ6rdW44jlVHsInAb',
  },
  {
    id: 'M6',
    title: 'Whiplash',
    year: '2014',
    genre: 'Drama',
    poster:
      'https://lh3.googleusercontent.com/aida/ALJJyrBl8uHfZuLpNyucqATF-7jSAfCZxos2hV5liK4mWMAtGsCTHEw5KWzhph9HcrjbPH8NaVGXD6Amqcwhg7-1VCuQvlITBRYKCUZmVFR_fGpBNQ2WCH5YGl3yGQGiMsH0myc6ibgH_nQ5pzdCFq5cGL-YnrBfH03_Bm6dkbddBFfJ66MxbAVdZyxvyNseJEBBNMj-wjAiLgLe5eQ3A7GEtUdIXH4Ubz179OULiaxJsZEInmRU6fXudxHjVQ',
  },
  {
    id: 'M7',
    title: 'Dune',
    year: '2021',
    genre: 'Sci-Fi',
    poster:
      'https://lh3.googleusercontent.com/aida/ALJJyrAlWHYYTNq3PbkazrmXeuAD8wjAz9zfOpN1sx-hQrU4ySOSqzq5BHZCxctDqbVl4YXtxoOYCDd31lVJ2t0iXw8K4JwctPLHUO8eA-cXF4UMP-i4J2auSC8Bs6QimU8rhptgd04Eped9Ci8I7aZBCuVFxJCeIkmppYn6ZaVSW0H0dTYRoBboZDt5ayWsfzKT5OEgAQhEvSI_Our6AhNyCjvFHspj1aBLr-qZ0TI5P_GXG2WX-jg',
  },
  {
    id: 'M8',
    title: 'The Social Network',
    year: '2010',
    genre: 'Drama',
    poster:
      'https://lh3.googleusercontent.com/aida/ALJJyrCoMOHDEEKUD_Surw9lYizsRXns5nHr7y5wENKekqSI2XYfHRGzfB9qMXKH4tRRqTSAKGp7adAgKIizgZtsjmibsDpyuBmpZWmxJOEGnwqI3DsSsxa6xFJMDluAsK79ht0HIYnO2apS3gTFYbdt6yU0Lthsg5p8h4CsH3FyWtVApU0a0WNQFfcLzVIi3TYts0FUyrjIDFrxbDF_GOoD4EAF_J0fVb9yyqBoWzkER4CvdiedF9tlONhurqOROuVi',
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

export function computeJaccardWeight(favsA: string[], favsB: string[]): {
  sharedIds: string[];
  weight: number;
} {
  const sharedIds = favsA.filter((mId) => favsB.includes(mId));
  const unionCount = new Set([...favsA, ...favsB]).size;
  const weight = unionCount > 0 ? sharedIds.length / unionCount : 0;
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
    const { sharedIds, weight } = computeJaccardWeight(activeUser.favs, peer.favs);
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
      const { sharedIds, weight } = computeJaccardWeight(u.favs, v.favs);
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
  const nodes = edges.map((e) => `[${e.peer.id}: ${e.weight.toFixed(2)}]`).join(' -> ');
  return `${userId} -> ${nodes} -> NULL`;
}
