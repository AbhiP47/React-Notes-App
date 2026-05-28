import React from "react";
import { useState } from "react";

const App = () => {
  const [heading, setHeading] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    if (!heading.trim() || !details.trim()) return;

    setTask([...task, { id: Date.now(), heading, details }]);
    setHeading("");
    setDetails("");
  };

  const deleteNode = (id) => {
    setTask(task.filter((item) => item.id !== id));
  };

  return (
    <div className="h-screen bg-black text-white lg:flex overflow-hidden">
      <div className="flex lg:w-1/3 p-10 items-start border-b lg:border-b-0 lg:border-r border-gray-800">
        <form onSubmit={submitHandler} className="flex gap-4 w-full flex-col">
          <h1 className="text-2xl font-bold text-orange-500">Add Your Notes</h1>
          <input
            type="text"
            placeholder="Enter Notes Heading"
            className="px-4 py-2 w-full font-medium text-white outline-none border border-gray-300 rounded focus:border-orange-500"
            value={heading}
            onChange={(e) => setHeading(e.target.value)}
          />
          <textarea
            placeholder="Write Details"
            className="px-4 py-2 h-32 w-full font-medium text-white outline-none border border-gray-300 rounded focus:border-orange-500 resize-none"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />
          <button
            type="submit"
            className="bg-orange-500 w-full outline-none font-bold text-white px-5 py-2.5 rounded hover:bg-orange-600 active:scale-95 transition-all duration-150"
          >
            Add Notes
          </button>
        </form>
      </div>

      <div className="lg:w-2/3 bg-gray-900 p-10 flex flex-col h-full overflow-hidden">
        <h1 className="text-2xl font-bold mb-6 text-yellow-400 shrink-0">
          Recent Notes
        </h1>
        <div className="flex flex-wrap gap-6 overflow-y-auto pb-20 content-start justify-start h-full custom-scrollbar">
          {task.map((elem) => (
            <div
              className="h-64 w-52 flex justify-between flex-col items-start rounded-2xl py-6 px-5 bg-cover bg-center relative group shadow-lg shrink-0"
              style={{
                backgroundImage: `url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')`,
              }}
              key={elem.id}
            >
              <div className="w-full overflow-hidden pt-4">
                <h3 className="leading-snug text-lg text-black font-extrabold break-words line-clamp-2">
                  {elem.heading}
                </h3>
                <p className="mt-2 leading-snug font-semibold text-gray-700 text-sm break-words line-clamp-4">
                  {elem.details}
                </p>
              </div>
              <button
                type="button"
                className="w-full bg-red-600 hover:bg-red-700 py-1.5 text-xs rounded-lg font-bold text-white active:scale-95 transition-all duration-150"
                onClick={() => deleteNode(elem.id)}
              >
                Delete
              </button>
            </div>
          ))}
          {task.length === 0 && (
            <p className="text-gray-500 font-medium italic mt-4">
              No notes added yet. Your collection is empty.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
