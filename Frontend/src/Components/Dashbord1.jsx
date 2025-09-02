import axios from "axios";
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const Dashbord1 = () => {
  const [data, setData] = useState([]);

  // Fetch dashboard data
  const HandalRead = () => {
    axios
      .get("http://localhost:8000/read/dashbord")
      .then((res) => setData(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    HandalRead();
  }, []);

  // Delete item
  const HandalDelete = (id) => {
    axios
      .delete(`http://localhost:8000delete/dashbord/${id}`)
      .then(() => {
        alert("Deleted successfully");
        setData((prevData) => prevData.filter((item) => item._id !== id));
      })
      .catch((err) => console.error(err.response || err));
  };

  return (
    <div className="flex">
      <div className="w-72 h-[1000px] bg-yellow-500 p-6">
        <i className="fa-solid fa-x text-3xl font-bold ml-auto"></i>
        <div className="space-y-6 mt-40">
          <div className="flex text-2xl items-center space-x-2">
            <NavLink to="/Adddashbord">
              <i className="fa-solid fa-dashboard"></i>
            </NavLink>
            <NavLink to="/Adddashbord">
              <h1>Dashboard</h1>
            </NavLink>
          </div>
          <div className="flex text-2xl items-center space-x-2">
            <i className="fa-solid fa-tachometer-alt"></i>
            <h1>Complaints</h1>
          </div>
        </div>
      </div>

      <div className="mt-4 h-[300px] ml-1 grid grid-cols-3 space-x-2 gap-0 space-y-3">
        {data.map((item) => (
          <div
            key={item._id}
            className="w-[400px] bg-yellow-400 rounded-lg px-4 py-3 shadow"
          >
            <div className="flex space-x-4">
              <h1 className="font-bold text-xl">Name:</h1>
              <p className="mt-1">{item.name}</p>
            </div>
            <div className="flex space-x-4 mt-4">
              <h1 className="font-bold text-xl">Email:</h1>
              <p className="mt-1">{item.email}</p>
            </div>
            <div className="mt-4">
              <h1 className="font-bold text-xl text-center">Comment:</h1>
              <p className="mt-1 ml-5">{item.com}</p>
            </div>
            <hr className="text-gray-700 mt-4" />
            <i
              onClick={() => HandalDelete(item._id)}
              className="fa-solid fa-trash text-2xl text-green-500 cursor-pointer"
            ></i>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashbord1;
