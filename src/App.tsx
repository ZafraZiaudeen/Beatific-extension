function App() {
  return (
    <div className="w-96 h-96 p-8 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
      <div className="text-center text-white">
        <h1 className="text-4xl font-bold mb-4">My Extension</h1>
        <p className="text-lg">Built with React + TS + Tailwind</p>
        <button className="mt-8 px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100">
          Click Me
        </button>
      </div>
    </div>
  )
}

export default App