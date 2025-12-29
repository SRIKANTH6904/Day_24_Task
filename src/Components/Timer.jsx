import { useEffect, useState } from "react";

const Timer = () => {

  // Timer 1
  const [time, setTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Timer 2 (10 → 50 → reset)
  const [tim, setTim] = useState(10);

  useEffect(() => {
    const interval = setInterval(() => {
      setTim(prev => {
        if (prev < 50) {
          return prev + 1;
        } else {
          return 10;
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Timer 3 (Odd check)
  const [newtime, setNewTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setNewTime(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-10">

      {/* Timer 1 */}
      <div className="bg-black mt-5 px-12 py-8 rounded-2xl shadow-xl">
        <h1 className="text-gray-400 text-lg text-center mb-2">
          Timer 1
        </h1>
        <p className="text-7xl text-white font-bold text-center">
          {time}
        </p>
      </div>

      {/* Timer 2 */}
      <div className="bg-white px-12 py-8 rounded-2xl shadow-xl">
        <h1 className="text-gray-600 text-lg text-center mb-2">
          Timer 2 (10 → 50)
        </h1>
        <p className="text-5xl font-extrabold text-blue-600 text-center">
          {tim}
        </p>
      </div>

      {/* Timer 3 */}
      <div className="bg-gray-800 px-12 py-8  rounded-2xl shadow-xl text-center">
        <h1 className="text-gray-300 text-lg mb-2">
          Timer 3 (Odd Check)
        </h1>

        <p className="text-5xl font-bold text-white">
          {newtime}
        </p>

        {newtime % 2 !== 0 && (
          <p className="mt-4 text-red-400 text-2xl font-semibold">
            It's Odd
          </p>
        )}
      </div>

    </div>
  );
};

export default Timer;
