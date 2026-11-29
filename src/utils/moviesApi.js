import tmdbApi from "./axios"

export const getTrendingMovies = async () => {
  try {
    const { data } = await tmdbApi.get('/trending/movie/day');
    return data.results || [];
  } catch (error) {
    console.error("TMDB Error:", error.response?.data || error.message);
    return [];
  }
};

export const getMovies = async (query) => {
  try {
    const { data } = await tmdbApi.get('/search/multi', {
      params: { query }
    });
    return data.results || [];
  } catch (error) {
    console.error("Search Error:", error);
    return [];
  }
};

export const headerWallpaper = async () => {
  try {
    const { data } = await tmdbApi.get(`/trending/all/day`);
    return data.results;
  } catch (error) {
    console.error("Search Error:", error);
    return;
  }
}


export const trendingOne = async (category) => {
  try {
    const { data } = await tmdbApi.get(`/trending/${category}/day`);
    return data.results;
  } catch (error) {
    console.error("Search Error:", error);
    return;
  }
}

export const trendingWithCategoryandDuration = async (category =
  "all", duration = "day") => {
  try {
    const { data } = await tmdbApi.get(`/trending/${category}/${duration}`);
    return data.results || [];
  } catch (error) {
    console.error("Search Error:", error);
    return;
  }
}

export const popularWithCategory = async (category = "all", page = 1) => {
  try {
    if (category === "all") {
      const [movies, tvShows] = await Promise.all([
        tmdbApi.get("/movie/popular", { params: { page } }),
        tmdbApi.get("/tv/popular", { params: { page } }),
      ]);
      return {
        results: [
          ...movies.data.results.map((item) => ({ ...item, media_type: "movie" })),
          ...tvShows.data.results.map((item) => ({ ...item, media_type: "tv" })),
        ],
        totalPages: Math.max(
          movies.data.total_pages || 1,
          tvShows.data.total_pages || 1
        ),
      };
    }

    const { data } = await tmdbApi.get(`/${category}/popular`, {
      params: { page },
    });
    return {
      results: (data.results || []).map((item) => ({
        ...item,
        media_type: category,
      })),
      totalPages: data.total_pages || 1,
    };
  } catch (error) {
    console.error("TMDB Popular Error:", error.response?.data || error.message);
    return { results: [], totalPages: 1 };
  }
};

export const getMoviesWithCategoryandPage = async (category = "now_playing", page = 1) => {
  try {
    const { data } = await tmdbApi.get(`/movie/${category}`, {
      params: { page },
    });

    return {
      results: data.results || [],
      totalPages: data.total_pages || 1,
    };
  } catch (error) {
    console.error("TMDB Error:", error.response?.data || error.message);
    return { results: [], totalPages: 1 };
  }
};

export const getTvShowsWithCategoryandPage = async (category = "popular", page = 1) => {
  try {
    const { data } = await tmdbApi.get(`/tv/${category}`, {
      params: { page },
    });

    return {
      results: (data.results || []).map((item) => ({
        ...item,
        media_type: "tv",
      })),
      totalPages: data.total_pages || 1,
    };
  } catch (error) {
    console.error("TMDB TV Error:", error.response?.data || error.message);
    return { results: [], totalPages: 1 };
  }
};

export const getPersonsDetails = async () => {
  try {
    const { data } = await tmdbApi.get(`/person/popular`);
    return data.results || [];
  } catch (error) {
    console.error("TMDB Person Error:", error.response?.data || error.message);
    return [];
  }
}