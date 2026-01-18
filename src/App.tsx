import { BrowserRouter, Routes, Route } from "react-router-dom";
import UploadPage from "./pages/UploadPage";
import TreeViewPage from "./pages/TreeViewPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UploadPage />} />
        <Route path="/tree" element={<TreeViewPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
