
function App() {
  return (
    <div className="min-h-screen bg-[#FFF8FA] flex flex-col">

      {/* Navbar */}
      <nav className="px-8 py-5 bg-white border-b border-pink-100">
        <h1 className="text-2xl font-bold text-[#D94F7D]">
          FlowSaathi
        </h1>
      </nav>

      {/* Main Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center">

        <h2 className="text-4xl md:text-6xl font-bold text-[#49313B]">
          Welcome to{" "}
          <span className="text-[#D94F7D]">
            FlowSaathi
          </span>
        </h2>

        <button className="mt-8 px-8 py-3 rounded-full bg-[#D94F7D] text-white font-semibold hover:bg-[#C43F6D] transition">
          Get Started
        </button>

      </main>

    </div>
  );
}

export default App;
