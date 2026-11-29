import React, { useEffect, useState } from "react";
import Cards from "../templates/Cards";
import Dropdown from "../templates/Dropdown";
import TopNav from "../templates/TopNav";
import { popularWithCategory } from "../utils/moviesApi";
import { useNavigate } from "react-router-dom";
import InfiniteScroll from "react-infinite-scroll-component";
import Loading from "../templates/Loading";
import loader from "../assets/loader.gif";

const Popular = () => {
  document.title = "Movies_Hub | Popular";
  const navigate = useNavigate();

  document.title = "Movies_Hub | Popular";
  const [category, setCategory] = useState("all");
  const [popularData, setPopularData] = useState([]);

  // infinite scroll functionality
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // next page fetch for infinite scroll

  const fetchMoreData = async () => {
    try {
      const nextPage = page + 1;
      const res = await popularWithCategory(category, nextPage);


      if (!res.results || res.results.length === 0) {
        setHasMore(false);
        return;
      }

      setPopularData((prevData) => [
        ...prevData,
        ...(res.results || []),
      ]);

      setPage(nextPage);
      setHasMore(
        (res.results?.length || 0) > 0 &&
        nextPage < (res.totalPages || 1)
      );
    } catch (error) {
      console.error("Error fetching more popular data:", error);
    }
  }

  async function filterDataByCategory() {
    try {
      const res = await popularWithCategory(category, 1);
      setPopularData(res.results || []);
      setHasMore(res.results.length > 0 && res.totalPages > 1);
    } catch (error) {
      console.error("Error fetching popular data:", error);
    }
  }


  useEffect(() => {
    setPopularData([]); // Reset popularData when category changes
    setPage(1); // Reset page to 1 when category changes
    setHasMore(true); // Reset hasMore when category changes
    filterDataByCategory();
  }, [category]);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#1f1e24] px-6 py-4 text-white md:px-10">
      <div className="mx-auto flex w-full max-w-[1800px] flex-col justify-between gap-4 md:flex-row md:items-center">

        <div className="flex items-center gap-3">
          <i onClick={() => navigate(-1)} className="ri-arrow-left-line cursor-pointer text-2xl text-zinc-400 transition-colors hover:text-[#6556CD]"></i>
          <h1 className="text-2xl font-semibold text-zinc-300 md:text-3xl">
            Popular
          </h1>
          <small className="ml-2 text-xs font-normal text-zinc-500 uppercase">
            ({category})
          </small>
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="w-full md:w-auto">
            <TopNav isFloating={false} />
          </div>
          <Dropdown
            title="Category"
            options={["all", "movie", "tv"]}
            func={(event) => setCategory(event.target.value)}
          />
        </div>
      </div>
      {popularData.length === 0 ? (
        <Loading />
      ) : (
        <InfiniteScroll
          dataLength={popularData.length}
          next={fetchMoreData}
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
          <Cards data={popularData} />
        </InfiniteScroll>

      )
      }
    </div >
  );
};

export default Popular;