import React from "react";
import { useState } from "react";

const App = () => {
  const [heading, setHeading] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...task];
    copyTask.push({ heading, details });
    setTask(copyTask);

    console.log("form submitted");
    console.log(heading);
    console.log(details);
    setHeading("");
    setDetails("");
  };

  return (
    <div className="h-screen bg-black text-white lg:flex">
      <form className="flex lg:w-1/2 items-start items-start p-10 ">
        <div className="flex gap-4 w-full items-start flex-col">
          <h1 className="text-xl font-bold text-orange-500">Add Your Notes</h1>
          <input
            type="text"
            placeholder="Enter Notes Heading"
            className="px-5 w-full font-medium outline-none py-2 border-2 rounded"
            value={heading}
            onChange={(e) => {
              setHeading(e.target.value);
            }}
          />
          <textarea
            type="text"
            placeholder="Write Details"
            className="px-5 h-32 py-2 w-full font-medium outline-none border-2 rounded"
            value={details}
            onChange={(e) => {
              setDetails(e.target.value);
            }}
          />
          <button
            className="bg-white  w-full outline-none font-medium text-black px-5 py-2 rounded active:bg-black active:scale-95"
            onClick={submitHandler}
          >
            Add Notes
          </button>
        </div>
      </form>
      <div className=" lg:w-1/2 gap-5 bg-gray-900 lg:border-l-2 p-10">
        <h1 className="text-xl font-bold mb-5 text-yellow-400">Recent Notes</h1>
        <div className="flex flex-wrap gap-5 overflow-auto h-full">
          {task.map(function (elem, idx) {
            return (
              <div
                className="h-52 w-40 flex justify-between flex-col items-start rounded-2xl  py-8 px-5  bg-cover bg-[url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')]"
                key={idx}
              >
                <div>
                  <h3 className="leading-tight text-xl text-black font-bold">
                    {elem.heading}
                  </h3>
                  <p className="mt-4 leading-tight font-medium text-gray-600">
                    {elem.details}
                  </p>
                </div>
                <button className="w-full bg-red-500 py-1 mt-10 text-xs rounded font-bold text-gray-600 active:scale-95">
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
