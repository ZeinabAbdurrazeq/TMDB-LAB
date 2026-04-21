import Movies from "./Components/Movies/Movies";
import Layout from "./Components/Layout/Layout";
import { BrowserRouter, Routes, Route, Router } from "react-router-dom";
import Details from "./Components/Details/Details";
import store from "./Store/Store";
import Wishlist from "./Components/Wishlist/Wishlist";
import ContactForm from "./Components/ContactForm/ContactForm";
// import ContactForm from "./pages/ContactForm/ContactForm"
import { Provider } from "react-redux";
function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        {/* <Layout> */}
        {/* <Router> */}
        <Routes>
          <Route path="/" element={<Movies />} />
          <Route path="/details/:id" element={<Details />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/Contact" element={<ContactForm />} />
        </Routes>
        {/* </Router> */}
        {/* </Layout> */}
      </BrowserRouter>
    </Provider>
  );
}

export default App;
