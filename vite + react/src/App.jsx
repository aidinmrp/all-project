import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import store from "./redux/store";
import { Provider } from "react-redux";
import Posts from "./pages/posts";


function App() {
  return (
    <>
      <BrowserRouter>
        <Provider store={store}>
          <Header />
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/about-us" element={<AboutUs/>} />
            <Route path="/posts" element={<Posts/>} />
          </Routes>
        </Provider>
      </BrowserRouter>
    </>
  );
}

export default App;
