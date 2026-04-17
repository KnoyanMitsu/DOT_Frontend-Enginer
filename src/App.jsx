import { Route, Routes } from "react-router-dom";
import BlankNav from "./component/BlankNav";
import "./index.css";
import Home from "./view/home";
import Test from "./view/Test";
import Result from "./view/Result";

function App() {
  return (
    <>
      <BlankNav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/test" element={<Test />} />
          <Route path="/result" element={<Result />} />
        </Routes>
      </BlankNav>
    </>
  );
}

export default App;
