export const MAIN_BG_IMG = "https://assets.nflxext.com/ffe/siteui/vlv3/7968847f-3da9-44b3-8bbb-13a46579881f/web/IN-en-20250609-TRIFECTA-perspective_32b70b51-20d4-46db-8a1a-3d5428be5f0e_medium.jpg"
export const NETFLIX_IMG = "https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production/consent/87b6a5c0-0104-4e96-a291-092c11350111/01938dc4-59b3-7bbc-b635-c4131030e85f/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png";
export const ProfilePhoto = "https://pin.it/2HFkT7ppU";
// api.tmdb.org is TMDB's other hostname for the same API. Some Indian ISPs (Jio) block
// api.themoviedb.org at DNS level, so requests to it time out for users on those networks.
export const TMDB_API = "https://api.tmdb.org/3";
export const NOW_PLAYING_MOVIES_API = TMDB_API + "/movie/now_playing";
export const POPULAR_MOVIES_API = TMDB_API + "/movie/popular";
export const TOP_RATED_MOVIES_API = TMDB_API + "/movie/top_rated";
export const UPCOMING_MOVIES_API = TMDB_API + "/movie/upcoming";
export const OPTIONSOBJ = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: "Bearer " + import.meta.env.VITE_TMDB_API_KEY,
  },
};

export const TMDB_IMAGE_CDN = "https://image.tmdb.org/t/p/w500/";
export const TMDB_MOVIE_SEARCH_API = TMDB_API + "/search/movie"
// Free OpenRouter models get retired often. OpenRouter tries each list in order within a single
// request, and "openrouter/free" picks whichever free model is available at the moment.
// Current list: https://openrouter.ai/models?q=free
export const AI_MODEL_GROUPS = [
  [
    "baidu/ernie-5.5-flash-preview:free",
    "nvidia/nemotron-3-ultra-550b-a55b:free",
    "google/gemma-4-31b-it:free",
  ],
  ["openrouter/free"],
];
export const AI_TIMEOUT_MS = 45000;

export const SUPPORTED_LANGUAGES = [
  { identifier: "eng", name: "English" },
  { identifier: "hindi", name: "हिन्दी" },
];