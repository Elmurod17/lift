import React, { useState } from "react";

function App() {
  const [currentFloor, setCurrentFloor] = useState(1);
  const [targetFloor, setTargetFloor] = useState(1);
  const [moving, setMoving] = useState(false);
  const [doorOpen, setDoorOpen] = useState(true);

  const floors = {
    1: "translateY(0px)",
    2: "translateY(-100px)",
    3: "translateY(-200px)",
    4: "translateY(-300px)",
  };

  const moveLift = (floor) => {
    if (moving || floor === currentFloor) return;

    setTargetFloor(floor);
    setMoving(true);
    setDoorOpen(false);

    const travelTime = Math.abs(floor - currentFloor) * 2000;

    setTimeout(() => {
      setCurrentFloor(floor);
      setMoving(false);
      setDoorOpen(true);
    }, travelTime);
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
      <div className="flex gap-10">
        <section className="flex flex-col">
          {[4, 3, 2, 1].map((f) => (
            <div
              key={f}
              className="w-[260px] h-[100px] border border-slate-600 flex items-center px-4 bg-slate-800"
            >
              {f}-qavat
            </div>
          ))}
        </section>
        <section className="relative w-[150px] h-[400px] border-2 border-slate-600 bg-slate-800 overflow-hidden">
          <div
            className="absolute bottom-0 w-full h-[100px] transition-transform ease-in-out"
            style={{
              transform: floors[currentFloor],
              transitionDuration: "5s",
            }}
          >
            <div className="relative h-full bg-amber-400 flex items-center justify-center font-bold text-black">
              {currentFloor}

              <div
                className={`absolute left-0 top-0 h-full bg-slate-900 transition-all duration-1000 ${
                  doorOpen ? "w-0" : "w-1/2"
                }`}
              />
              <div
                className={`absolute right-0 top-0 h-full bg-slate-900 transition-all duration-1000 ${
                  doorOpen ? "w-0" : "w-1/2"
                }`}
              />
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-3">
          {[1, 2, 3, 4].map((f) => (
            <button
              key={f}
              onClick={() => moveLift(f)}
              className={`px-6 py-2 rounded border transition
                ${
                  targetFloor === f
                    ? "bg-amber-400 text-black border-amber-400"
                    : "bg-slate-800 border-slate-600"
                }
              `}
            >
              {f}-qavat
            </button>
          ))}
        </section>
      </div>
    </section>
  );
}

export default App;
