function App() {
  return (
    <div className="bg-gray-500 min-h-screen flex justify-center items-center">
      <div className=" bg-gray-200 p-8 rounded-3xl shadow-2xl w-80">
        <h2 className="text-blue-500 text-2xl mb-2.5 font-bold text-center w-full">
          Login
        </h2>

        <form>
          <div className="">
            <div className="mb-4">
              <label className="block text-xs p-2 text-gray-400 mb-0.5">
                Email
              </label>
              <input
                type="email"
                placeholder="Email"
                className="w-full p-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div className="mb-4">
              <label className="block text-xs p-2 text-gray-400 mb-0.5">
                Password
              </label>
              <input
                type="password"
                placeholder="Password"
                className="w-full p-2 border border-gray-300 rounded-lg mb-4"
              ></input>
            </div>
          </div>

          <button
            type="submit"
            className="p-1  w-full bg-blue-400 rounded-4xl hover:bg-blue-800 text-white font-semibold"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
