import React from "react";

const Sidebar = ({ setPage }) => {
  return (
    <div className="sidebar">
      <h2>ADMIN</h2>

      <button onClick={() => setPage("employee")}>Employees</button>
      <button onClick={() => setPage("category")}>Category</button>
      <button onClick={() => setPage("emptype")}>EmpType</button>
    </div>
  );
};

export default Sidebar;