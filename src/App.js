import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import EmployeePage from "./pages/EmployeePage";

function App() {
  const [page, setPage] = useState("employee");

  return (
    <div className="layout">
      <Sidebar setPage={setPage} />

      <div className="content">
        {page === "employee" && <EmployeePage />}
        {page === "category" && <h2>Category Page</h2>}
        {page === "emptype" && <h2>EmpType Page</h2>}
      </div>
    </div>
  );
}

export default App;