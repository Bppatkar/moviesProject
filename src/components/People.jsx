import React, { useEffect, useState } from 'react'
import { getPersonsDetails } from '../utils/moviesApi';
import TopNav from '../templates/TopNav';

const People = () => {
  document.title = "Movies_Hub | People";
  // const navigate = useNavigate();
  const [persons, setPersons] = useState([]);

  const fetchPersons = async () => {
    try {
      const data = await getPersonsDetails();
      setPersons(data);
    } catch (error) {
      console.error("Error fetching persons:", error);
    }
  }

  useEffect(() => {
    fetchPersons();
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#1f1e24] px-6 py-4 text-white md:px-10">
      {/* Top Header Bar */}
      <div className="mx-auto flex w-full max-w-[1800px] flex-col justify-between gap-4 lg:flex-row lg:items-center">
        {/* Back Arrow & Page Title */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="cursor-pointer text-2xl text-zinc-400 transition-colors hover:text-[#6556CD]"
            aria-label="Go back"
          >
            <i className="ri-arrow-left-line"></i>
          </button>

          <h1 className="text-2xl font-semibold text-zinc-300 md:text-3xl">
            People
            <small className="ml-2 text-xs font-normal tracking-wider text-zinc-500 uppercase">
              (Popular)
            </small>
          </h1>
        </div>

        {/* Search Bar Area */}
        <div className="w-full lg:max-w-xl lg:flex-1">
          <TopNav isFloating={false} />
        </div>
      </div>

      {/* Dummy People Grid */}
      <div className="mx-auto mt-6 w-full max-w-[1800px] py-4">
        <div className="grid grid-cols-2 justify-items-center gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">
          {persons && persons.map((person) => (
            <div
              key={person.id}
              className="group flex w-full cursor-pointer flex-col overflow-hidden rounded-lg bg-[#18181b]/70 p-2 transition-transform duration-300 hover:scale-105"
            >
              <div className="flex h-60 w-full items-center justify-center overflow-hidden rounded-lg bg-zinc-800 shadow-lg sm:h-72">
                <img src={`https://image.tmdb.org/t/p/w500${person.profile_path}`} alt={person.name} className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-110" />
              </div>

              <div className="mt-2.5 flex min-w-0 flex-col px-1 pb-1">
                <h2 className="truncate text-sm font-semibold text-zinc-200 transition-colors group-hover:text-[#6556CD] md:text-base">
                  {person.name}
                </h2>
                <span className="truncate text-xs text-zinc-400">
                  {person.knownFor}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default People