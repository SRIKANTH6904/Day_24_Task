import { useState } from "react";

const FormHandling = () => {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState("");

  const handleChange = (e) => {
    setNumber(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const num = Number(number);

    if (num % 2 === 0) {
      setResult(`Even Number: ${num}`);
    } else {
      setResult(`Odd Number: ${num}`);
    }
  };

  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
        
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow-md flex gap-4"
        >
          <input
            type="number"
            onChange={handleChange}
            placeholder="Enter the Number"
            className="border border-gray-300 rounded-lg px-4 py-2 w-80
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg
                       hover:bg-blue-700 transition"
          >
            Check
          </button>
        </form>

        {result && (
          <h1 className="mt-6 text-2xl font-bold text-gray-800">
            {result}
          </h1>
        )}
      </div>
    </>
  );
};

export default FormHandling;
