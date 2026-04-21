import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import { useNavigate } from "react-router-dom";
// import ModalContainer from "../ModalContainer/ModalContainer";
import MovieCard from "../MovieCard/MovieCard";

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [movie, setMovie] = useState(null);
  const navigate = useNavigate();

  // const [lgShow, setLgShow] = useState(false);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchInput, setSearchInput] = useState("");

  const [type, setType] = useState("popular");

  useEffect(() => {
    const options = {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization:
          "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5NjRjZGFlYWNlNTBlMmM0YjA2YWZlYTZlNmEwMTBmMiIsIm5iZiI6MTc3NDg3OTEzMC41NzUsInN1YiI6IjY5Y2E4MTlhZjQ4YzQyNGJiMzYzNzQxOCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.wQBA-fKkH-4C9QWMZCIib3LGKj3fZnY8aMB9MTDTRps",
      },
    };

    // const baseUrl = 'https://image.tmdb.org/t/p/w500/';

    //   fetch(`https://api.themoviedb.org/3/movie/${type}`, options)
    //     .then((res) => res.json())
    //     .then((res) => {
    //       setMovies(res.results);
    //       console.log(res);
    //     })
    //     .catch((err) => console.error(err));
    // }, [type]);

    let url;

    if (searchQuery) {
      url = `https://api.themoviedb.org/3/search/movie?query=${searchQuery}&page=${page}`;
    } else {
      url = `https://api.themoviedb.org/3/movie/${type}?page=${page}`;
    }

    fetch(url, options)
      .then((res) => res.json())
      .then((res) => {
        setMovies(res.results || []);
        setTotalPages(res.total_pages);
        console.log(res);
      })
      .catch((err) => console.error(err));


      
  }, [type, page, searchQuery]);

  const handleSearch = () => {
    if (!searchInput.trim()) return;
    setSearchQuery(searchInput.trim());
    setPage(1);
  };

  const handleClearSearch = () => {
    setSearchInput("");
    setSearchQuery("");
    setPage(1);
  };

  return (
    <div>
      {/* <ModalContainer lgShow={lgShow} setLgShow={setLgShow} m={movie} /> */}
      <div className="container">
        <div className="row d-flex justify-content-evenly ">
          {/* //================================================
          //              Search 
          //==================================================== */}
          <div className="d-flex g-2  my-5 col-5 order-2 ">
            <input
              type="text"
              className="form-control w-25 mx-2 "
              placeholder="Search movies..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <Button variant="primary" onClick={handleSearch} className="mx-2 ">
              Search
            </Button>

            <Button variant="outline-secondary" onClick={handleClearSearch}>
              ✕
            </Button>
          </div>

          {/* //================================================
          //             Btns Group
          //==================================================== */}
          <div className="col-7 my-5 ">
            <ButtonGroup aria-label="Basic example">
              <Button
                onClick={() => setType("popular")}
                variant={type === "popular" ? "primary" : "secondary"}
              >
                Popular
              </Button>
              <Button
                onClick={() => setType("top_rated")}
                variant={type === "top_rated" ? "primary" : "secondary"}
              >
                Top Rated
              </Button>
              <Button
                onClick={() => setType("now_playing")}
                variant={type === "upcoming" ? "primary" : "secondary"}
              >
                Playing Now
              </Button>
              {/* <Button onClick={() => setType("family")} variant="secondary">family</Button> */}
              {/* <Button onClick={() => setType("now_playing")} variant="secondary">Playing Now</Button> */}
              <Button
                onClick={() => setType("upcoming")}
                variant={type === "now_playing" ? "primary" : "secondary"}
              >
                Upcoming
              </Button>

              <Button
                variant="secondary"
                onClick={() => {
                  // setLgShow(true);
                  // setMovie(m);
                  navigate("/wishlist");
                }}
              >
                Wishlist
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  // setLgShow(true);
                  // setMovie(m);
                  navigate("/Contact");
                }}
              >
                Contact Us
              </Button>
            </ButtonGroup>
          </div>
        </div>
      </div>

      <div className="row justify-content-center ">
        {movies?.map((m) => (
          <MovieCard key={m.id} m={m} setMovie={setMovie} />
        ))}
      </div>

      {/* //================================================
          //             Pagination
          //==================================================== */}

      {movies.length > 0 && (
        <div className="d-flex justify-content-center align-items-center gap-3 my-4">
          <Button
            variant="outline-primary"
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
          >
            ← Previous
          </Button>

          <span className="fw-bold">
            Page {page} of {totalPages}
          </span>

          <Button
            variant="outline-primary"
            onClick={() => setPage(page + 1)}
            disabled={page === totalPages}
          >
            Next →
          </Button>
        </div>
      )}
    </div>
  );
};

export default Movies;
