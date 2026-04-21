import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaStar, FaArrowLeft } from "react-icons/fa";
import Button from "react-bootstrap/Button";
import Loader from "../Loader/Loader"

const Details = () => {
  
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const options = {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5NjRjZGFlYWNlNTBlMmM0YjA2YWZlYTZlNmEwMTBmMiIsIm5iZiI6MTc3NDg3OTEzMC41NzUsInN1YiI6IjY5Y2E4MTlhZjQ4YzQyNGJiMzYzNzQxOCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.wQBA-fKkH-4C9QWMZCIib3LGKj3fZnY8aMB9MTDTRps",
      },
    };

    fetch(`https://api.themoviedb.org/3/movie/${id}`, options)
      .then((res) => res.json())
      .then((data) => setMovie(data))
      .catch((err) => console.error(err));
  }, [id]);

  const posterUrl = movie?.poster_path
    ? `https://image.tmdb.org/t/p/w500/${movie.poster_path}`
    : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxnr1gUnr3M9SwsyaspmxvivbykjK6lWxqYBsbEmrzutIyz_OOmqEddndwoPAFfGAHyArQqw&s=10";

  if(!movie){
     return(
       <Loader/>
     )}
  
    return (
      <div className="container my-5">
      <div className="card shadow-lg border-0 p-3">
        <div className="row g-4 align-items-center">
          {/* اimg*/}
          <div className="col-md-4 text-center">
            <img
              src={posterUrl}
              alt={movie?.title}
              className="img-fluid rounded"
              />
          </div>

          <div className="col-md-8">
            {/* title*/}
            <h2 className="fw-bold mb-3">{movie?.title}</h2>

            {/* Rating*/}
            <div className="mb-3 fs-5">
              <FaStar color="gold" />
              <span className="ms-2 fw-semibold">
                {movie?.vote_average?.toFixed(1)} / 10
              </span>
            </div>

            <hr />

            {/* overview */}
            <h5 className="mb-2">Overview</h5>
            <p className="text-muted">{movie?.overview}</p>

            <Button
              variant="outline-primary"
              onClick={() => navigate(-1)}
              className="mb-4 col-2 mt-5"
              >
              <FaArrowLeft className="me-2" />
              Back
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

};

export default Details;
