import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DeptList from "./components/DeptList";
import DeptWrite from "./components/DeptWrite";
import DeptDetail from "./components/DeptDetail";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<DeptList />} />
        <Route path="/dept/write" element={<DeptWrite />} />
        <Route path="/dept/:deptno" element={<DeptDetail />} />
      </Routes>
    </Router>
  );
}

export default App;
