import { useDispatch, useSelector } from "react-redux";
import { OPTIONSOBJ, TMDB_API } from "../utils/constants";
import { addMovieTrailer } from "../utils/store/slice/movieSlice";
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

const useMovieTrailer = (movieId) => {
  const dispatch = useDispatch();

  const getMovieVideo = async function (movieId) {
    try {
      const response = await fetch(
        `${TMDB_API}/movie/${movieId}/videos`,
        OPTIONSOBJ
      );
      if (!response.ok) throw new Error(`TMDB request failed: ${response.status}`);
      const data = await response.json();
      const filter = data.results.filter((obj) => obj.type === "Trailer");
      const trailer = filter[0];
      dispatch(addMovieTrailer(trailer));
    } catch (err) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    getMovieVideo(movieId);
  }, []);
};

export default useMovieTrailer;
