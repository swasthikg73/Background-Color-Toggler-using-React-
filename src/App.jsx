import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [color, setColor] = useState("white");

  const changeColor = async (colo) => {
    await setColor(colo);
  };
  return (
    <>
      <div
        className="h-screen w-screen duration-200"
        style={{ backgroundColor: color }}>
        <div className="fixed flex flex-wrap justify-center bottom-16 inset-x-0 px-2">
          <div className="bg-gray-300 rounded-2xl flex items-center justify-between p-2 gap-10">
            <button
              className="outline-none px-5 py-1 rounded-2xl bg-red-500 cursor-pointer"
              onClick={() => changeColor("red")}>
              Red
            </button>
            <button
              className="px-5 py-1 rounded-2xl bg-green-500 cursor-pointer"
              onClick={() => changeColor("green")}>
              Green
            </button>
            <button
              className="px-5 py-1 rounded-2xl bg-blue-500 cursor-pointer"
              onClick={() => changeColor("Blue")}>
              Blue
            </button>
            <button
              className="px-5 py-1 rounded-2xl bg-orange-400 cursor-pointer"
              onClick={() => changeColor("orange")}>
              Orange
            </button>
            <button
              className="px-5 py-1 rounded-2xl bg-yellow-500 cursor-pointer"
              onClick={() => changeColor("yellow")}>
              Yellow
            </button>
            <button
              className="px-5 py-1 rounded-2xl bg-pink-500 cursor-pointer"
              onClick={() => changeColor("pink")}>
              Pink
            </button>
            <button
              className="px-5 py-1 rounded-2xl bg-purple-500 cursor-pointer"
              onClick={() => changeColor("purple")}>
              Purple
            </button>
            <button
              className="px-5 py-1 rounded-2xl bg-gray-500 cursor-pointer"
              onClick={() => changeColor("gray")}>
              Lavender
            </button>
            <button
              className="px-5 py-1 rounded-2xl bg-white cursor-pointer"
              onClick={() => changeColor("white")}>
              White
            </button>
            <button
              className="px-5 py-1 rounded-2xl bg-black text-white cursor-pointer"
              onClick={() => changeColor("black")}>
              Black
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
