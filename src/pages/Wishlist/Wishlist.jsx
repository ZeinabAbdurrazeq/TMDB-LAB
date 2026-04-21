import { useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromWishlist } from "../../Store/wishlistSlice";
import { FaStar, FaTrash, FaHeart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Badge from "react-bootstrap/Badge";

const Wishlist = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const wishlistItems = useSelector((state) => state.wishlist.items);

  const averageRating = useMemo(() => {

    if (wishlistItems.length === 0) return 0;
    
    let total = 0;
    wishlistItems.forEach((movie) => {
      total += movie.vote_average || 0;
    });
    return (total / wishlistItems.length).toFixed(1);

  }, [wishlistItems]);


  return (
    <div className="container my-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">
          <FaHeart color="red" className="me-2" />
          My Wishlist
          <Badge bg="secondary" className="ms-2">
            {wishlistItems.length}
          </Badge>
        </h2>

        <Button variant="outline-secondary" onClick={() => navigate(-1)}>
          ← Back
        </Button>
      </div>

      {wishlistItems.length > 0 && (
        <div
          className="alert alert-warning d-flex align-items-center gap-2 mb-4"
          style={{ fontSize: "1.1rem" }}
        >
          <FaStar color="gold" size={20} />
          <span>
            <strong>Total Average Rating:</strong> {averageRating} / 10
          </span>
        </div>
      )}

      {/* //=============================================
                          empty array
     //============================================= */}
      {wishlistItems.length === 0 && (
        <div className="text-center py-5 text-muted">
          <FaHeart size={60} color="#ccc" />
          <p className="mt-3 fs-5">Your wishlist is empty!</p>
          <Button variant="primary" onClick={() => navigate("/")}>
            Browse Movies
          </Button>
        </div>
      )}

      {/* //==================================================================================
                             Movies
       //==================================================================================== 
     
     */}
      <div className="row">
        {wishlistItems.map((movie) => {
          const posterUrl = movie?.poster_path
            ? `https://image.tmdb.org/t/p/w500/${movie.poster_path}`
            : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxnr1gUnr3M9SwsyaspmxvivbykjK6lWxqYBsbEmrzutIyz_OOmqEddndwoPAFfGAHyArQqw&s=10";

          return (
            <div key={movie.id} className="col-md-3 mb-4">
              <Card className="h-100 shadow-sm">
                <Card.Img
                  variant="top"
                  src={posterUrl}
                  style={{ maxHeight: "300px", objectFit: "cover" }}
                />

                <Card.Body className="d-flex flex-column">
                  <Card.Title style={{ fontSize: "0.95rem" }}>
                    {movie.title}
                  </Card.Title>
                  <div className="mb-2 text-muted">
                    <FaStar color="gold" /> {movie.vote_average?.toFixed(1)} /
                    10
                  </div>
                  <div className="mt-auto d-flex gap-2">
                    <Button
                      variant="outline-primary"
                      size="sm"
                      onClick={() => navigate(`/details/${movie.id}`)}
                    >
                      Details
                    </Button>

                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => dispatch(removeFromWishlist(movie.id))}
                    >
                      <FaTrash />
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Wishlist;
