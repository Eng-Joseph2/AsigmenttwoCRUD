import { useState } from "react";
import img1 from "../assets/653.jpg";

function Updatedashbor() {
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [com, setcom] = useState("");

  return (
    <div
      className="flex justify-center items-center h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${img1})` }}
    >
      <div className="flex justify-center items-center h-screen">
        <form className="w-[480px] h-96 bg-transparent shadow-lg">
          {" "}
          <input
            value={name}
            onChange={(e) => setname(e.target.value)}
            className="w-96 h-10 ml-5 mt-4 rounded-lg pl-3 text-2xl"
            type="text"
            placeholder="Enter name"
          />{" "}
          <br /> <br />
          <input
            value={email}
            onChange={(e) => setemail(e.target.value)}
            className="w-96 h-10 ml-5 mt-4 rounded-lg pl-3 text-2xl"
            type="text"
            placeholder="Enter Email"
          />
          <br /> <br />
          <input
            value={com}
            onChange={(e) => setcom(e.target.value)}
            className="w-96 h-32 ml-5 mt-4 rounded-lg pl-3 text-2xl"
            type="text"
            placeholder="Enter your Complient"
          />{" "}
          <br /> <br />
          <button className="ml-4 bg-blue-500 px-10 py-1 rounded-xl text-3xl">
            send
          </button>
        </form>
      </div>
    </div>
  );
}
export default Updatedashbor;
