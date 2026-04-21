import axios from "axios";
import ProductCard from "../components/ProductCard/ProductCard";

const axiosInstance = axios.create({
  baseURL: "https://api.themoviedb.org/3/movie",
});

axiosInstance.interceptors.request.use(function (req) {
  req.headers["Content-Type"] = "application/json";
  req.headers["Authorization"] = "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5NjRjZGFlYWNlNTBlMmM0YjA2YWZlYTZlNmEwMTBmMiIsIm5iZiI6MTc3NDg3OTEzMC41NzUsInN1YiI6IjY5Y2E4MTlhZjQ4YzQyNGJiMzYzNzQxOCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.wQBA-fKkH-4C9QWMZCIib3LGKj3fZnY8aMB9MTDTRps";
  console.log(`[HTTP Request Method] ${req.method} -> ${req.url}`);
  return req;
  // req.method = 'GET'
});

axiosInstance.interceptors.response.use(function (res){
  res = {
    items: res.data,
    success: res.status === 200 ? true : false,
  };
  return res;
});


  // useEffect(() => {
  //   axios
  //     .get(`https://api.themoviedb.org/3/movie/${id}`, {
  //       headers: {
  //         Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
  //         accept: "application/json",
  //       },
  //     })
  //     .then((res) => setMovie(res.data))
  //     .catch((err) => console.log(err));
  // }, [id]);


export default axiosInstance;
