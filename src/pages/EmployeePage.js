import React, { useEffect, useState } from "react";
import {
  getEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee,
} from "../services/api";
import "./EmployeePage.css";

function EmployeePage() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({
    id: 0,
    name: "",
    email: "",
    department: "",
  });

  const [isEdit, setIsEdit] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const res = await getEmployees();
    setList(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const save = async () => {
    if (isEdit) {
      await updateEmployee(form.id, form);
      setMessage("Employee Updated Successfully!");
    } else {
      await addEmployee(form);
      setMessage("Employee Saved Successfully!");
    }

    setForm({ id: 0, name: "", email: "", department: "" });
    setIsEdit(false);
    load();

    setTimeout(() => setMessage(""), 3000);
  };

  const edit = (item) => {
    setForm(item);
    setIsEdit(true);
  };

  const remove = async (id) => {
    await deleteEmployee(id);
    setMessage("Employee Deleted Successfully!");
    load();

    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div className="page-container">
<h1  className="header entry-header">Employee Management System</h1>
      {/* TOP MESSAGE ONLY */}
      {message && <div className="msg-box">{message}</div>}

      <div className="content">

        {/* FORM */}
        <div className="form-box">
          <div className="header entry-header">Employee Entry</div>

          <label>Name</label>
          <input name="name" value={form.name} onChange={handleChange} />

          <label>Email</label>
          <input name="email" value={form.email} onChange={handleChange} />

          <label>Department</label>
          <input name="department" value={form.department} onChange={handleChange} />

          <div className="btn-group">
            <button className="save-btn" onClick={save}>
              {isEdit ? "Update" : "Save"}
            </button>

            <button
              className="reset-btn"
              onClick={() => {
                setForm({ id: 0, name: "", email: "", department: "" });
                setIsEdit(false);
              }}
            >
              Reset
            </button>
          </div>
        </div>

        {/* TABLE */}
        <div className="table-box">
          <div className="header list-header">Employee List</div>

          <table>
            <thead>
              <tr>
                <th>Sl</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {list.map((x, i) => (
                <tr key={x.id}>
                  <td>{i + 1}</td>
                  <td>{x.name}</td>
                  <td>{x.email}</td>
                  <td>{x.department}</td>
                  <td>
                    <button className="edit-btn" onClick={() => edit(x)}>
                      ✏️
                    </button>
                    <button className="delete-btn" onClick={() => remove(x.id)}>
                      🗑
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>
    </div>
  );
}

export default EmployeePage;