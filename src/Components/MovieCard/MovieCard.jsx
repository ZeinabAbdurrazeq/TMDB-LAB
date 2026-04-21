import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToWishlist } from "../../Store/wishlistSlice";
import { FaHeart, FaHeartBroken } from "react-icons/fa";

const MovieCard = ({ m }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const isInWishlist = useSelector((state) =>
    state.wishlist.items.some((item) => item.id === m.id)
  );

  // const posterUrl = `https://image.tmdb.org/t/p/w500/${m.poster_path}`;
  const posterUrl = m?.poster_path
    ? `https://image.tmdb.org/t/p/w500/${m.poster_path}`
    : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxnr1gUnr3M9SwsyaspmxvivbykjK6lWxqYBsbEmrzutIyz_OOmqEddndwoPAFfGAHyArQqw&s=10";

  return (
    <Card
      className="col-3  d-flex justify-content-center m-3"
      style={{ minHeight: "550px" }}
    >
      <Card.Img
        variant="top"
        src={posterUrl}
        style={{ maxHeight: "550px", objectFit: "cover" }}
      />
      <Card.Body>
        <Card.Title style={{ fontSize: "1rem" }}>{m?.title}</Card.Title>

        <Button  className="me-3"
          variant="primary"
          onClick={() => {
            // setLgShow(true);
            // setMovie(m);
            navigate(`./details/${m.id}`);
          }}
          style={{ fontSize: "0.9rem" }}
        >
          Details
        </Button>

        <Button
          variant={isInWishlist ? "danger" : "outline-danger"}
          onClick={() => dispatch(addToWishlist(m))}
          style={{ fontSize: "0.9rem" }}
        >
          <FaHeart />
        </Button>

      </Card.Body>
    </Card>

    // <Card className='col-3 g-4'>
    //     <Card.Img variant="top" src={posterUrl} />
    //     <Card.Body>
    //         <Card.Title>{m?.title || "b bb"}</Card.Title>
    //         <Button variant="primary" onClick={() => {
    //             setLgShow(true)
    //             setMovie(m)
    //         }}>Details</Button>
    //     </Card.Body>
    // </Card>
  );
};

export default MovieCard;
