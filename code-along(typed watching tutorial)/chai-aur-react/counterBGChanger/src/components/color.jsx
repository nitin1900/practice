function Color({ setcolor }) {
  return (
    <div className="fixed bottom-12 inset-x-0 flex flex-wrap justify-center px-2">
      <div className="flex flex-wrap justify-center gap-3 bg-white text-white px-5 py-4 rounded-full shadow-lg">
        <button
          className="bg-red-500 rounded-2xl p-3 shadow-lg"
          onClick={() => setcolor("red")}
        >
          Red
        </button>
        <button
          className="bg-green-500 rounded-2xl p-3 shadow-lg"
          onClick={() => setcolor("green")}
        >
          green
        </button>
        <button
          className="bg-blue-500 rounded-2xl p-3 shadow-lg"
          onClick={() => setcolor("blue")}
        >
          blue
        </button>
        <button
          className="bg-olive-500 rounded-2xl p-3 shadow-lg"
          onClick={() => setcolor("olive")}
        >
          olive
        </button>
        <button
          className="bg-gray-500 rounded-2xl p-3 shadow-lg"
          onClick={() => setcolor("gray")}
        >
          gray
        </button>
        <button
          className="bg-black rounded-2xl p-3 shadow-lg"
          onClick={() => setcolor("black")}
        >
          black
        </button>
        <button
          className="bg-pink-500 rounded-2xl p-3 shadow-lg"
          onClick={() => setcolor("pink")}
        >
          pink
        </button>
        <button
          className="bg-purple-500 rounded-2xl p-3 shadow-lg"
          onClick={() => setcolor("purple")}
        >
          purple
        </button>
        <button
          className="bg-[#a78bfa] rounded-2xl p-3 shadow-lg"
          onClick={() => setcolor("lavender")}
        >
          lavender
        </button>
        <button
          className="bg-white rounded-2xl p-3 text-black shadow-lg"
          onClick={() => setcolor("white")}
        >
          white
        </button>
        <button
          className="bg-yellow-500 rounded-2xl p-3 shadow-lg"
          onClick={() => setcolor("yellow")}
        >
          yellow
        </button>
      </div>
    </div>
  );
}

export default Color;
