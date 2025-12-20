import "@xyflow/react/dist/style.css";
import { Route, Routes } from "react-router-dom";
import CreateWorkflow from "./controllers/CreateWorkflow";
import ErrorPage from "./Pages/ErrorPage";

function App() {
  return (
    <>
      <Routes>
        <Route path="*" element={<ErrorPage />} />
        <Route path="/dashboard" element={<CreateWorkflow />} />
      </Routes>
    </>
  );
}

export default App;
