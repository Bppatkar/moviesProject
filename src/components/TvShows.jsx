import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Cards from "../templates/Cards";
import Dropdown from "../templates/Dropdown";
import TopNav from "../templates/TopNav";
import Loading from "../templates/Loading";
import loader from "../assets/loader.gif";
import InfiniteScroll from "react-infinite-scroll-component";
import { getTvShowsWithCategoryandPage } from "../utils/moviesApi";

const TvShows = () => {
  document.title = "Movies_Hub | TV Shows";
  const navigate = useNavigate();
  const [category, setCategory] = useState("popular");
  const [tvData, setTvData] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const nextPageFetch = async () => {
    const nextPage = page + 1;
    const res = await getTvShowsWithCategoryandPage(category, nextPage);

    if (!res.results || res.results.length === 0) {
      setHasMore(false);
      return;
    }

    setTvData((previous) => [...previous, ...res.results]);
    setPage(nextPage);
    setHasMore(nextPage < res.totalPages);
  };

  useEffect(() => {
    const fetchInitialTvShows = async () => {
      setTvData([]);
      setPage(1);
      setHasMore(true);

      const res = await getTvShowsWithCategoryandPage(category, 1);

      setTvData(res.results || []);
      setHasMore(res.results.length > 0 && res.totalPages > 1);
    };

    fetchInitialTvShows();
  }, [category]);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#1f1e24] px-6 py-4 text-white md:px-10">
      <div className="mx-auto flex w-full max-w-[1800px] flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="flex items-center gap-3">
          <i
            onClick={() => navigate(-1)}
            className="ri-arrow-left-line cursor-pointer text-2xl text-zinc-400 transition-colors hover:text-[#6556CD]"
          ></i>
          <h1 className="text-2xl font-semibold text-zinc-300 md:text-3xl">
            TV Shows
          </h1>
          <small className="ml-2 text-xs font-normal uppercase text-zinc-500">
            ({category})
          </small>
        </div>

        <div className="flex flex-1 flex-col items-stretch justify-end gap-4 md:flex-row md:items-center">
          <div className="w-full md:flex-1">
            <TopNav isFloating={false} />
          </div>

          <Dropdown
            title="Category"
            options={["popular", "top_rated", "airing_today"]}
            func={(event) => setCategory(event.target.value)}
          />
        </div>
      </div>

      <div className="mt-2">
        {tvData.length === 0 ? (
          <Loading />
        ) : (
          <InfiniteScroll
            dataLength={tvData.length}
            next={nextPageFetch}
            hasMore={hasMore}
            loader={
              <div className="flex justify-center py-6">
                <img
                  src={loader}
                  alt="Loading..."
                  className="h-16 w-16 object-contain"
                />
              </div>
            }
          >
            <Cards data={tvData} />
          </InfiniteScroll>
        )}
      </div>
    </div>
  );
};

export default TvShows;