import { Route, Routes } from "react-router-dom";
import Dashbord1 from "./Components/Dashbord1";
import Adddashbor from "./Components/AddDasbord";
import Updatedashbor from "./Components/Updatdashbord";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashbord1 />} />
      <Route path="/Adddashbord" element={<Adddashbor />} />
      <Route path="/Adddashbord" element={<Adddashbor />} />
      <Route path="/updatedashbor/:id" element={<Updatedashbor />} />
    </Routes>
  );
}
export default App;
