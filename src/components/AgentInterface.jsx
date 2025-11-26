const AgentInterface = () => {
  return (
    <div className="relative w-full bg-[#1a1a1a] rounded-2xl overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-[#252525] border-b border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="text-white text-sm">Proceeded with</span>
          <span className="bg-gray-700 px-2 py-1 rounded text-xs text-white">Implementation Plan</span>
          <span className="text-gray-400 text-sm">Task</span>
        </div>
        <button className="text-white text-sm bg-blue-600 px-4 py-1.5 rounded hover:bg-blue-700">
          Request Review
        </button>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Thought Process */}
        <div className="text-gray-400 text-sm flex items-center gap-2">
          <span>▶</span>
          <span>Thought for 4s</span>
        </div>

        {/* Project Initialization */}
        <div className="space-y-3">
          <h3 className="text-white font-semibold">Project Initialization</h3>
          <p className="text-gray-300 text-sm">
            I have confirmed that the project is using Tailwind CSS v4. Now I am configuring the global
            styles for the space theme and creating the necessary utility files.
          </p>

          <div className="bg-[#252525] rounded-lg p-4">
            <div className="text-xs text-gray-500 mb-2">Files Edited</div>
            <div className="flex flex-wrap gap-2">
              <span className="bg-blue-600 text-white px-3 py-1 rounded text-xs">page.tsx</span>
              <span className="bg-blue-600 text-white px-3 py-1 rounded text-xs">globals.css</span>
              <span className="bg-blue-600 text-white px-3 py-1 rounded text-xs">utils.ts</span>
              <span className="bg-gray-700 text-white px-3 py-1 rounded text-xs">Task</span>
            </div>
          </div>

          <div className="space-y-2">
            <button className="text-blue-400 text-sm flex items-center gap-2 hover:underline">
              <span>▼</span>
              <span>Progress Updates</span>
              <span className="ml-auto text-gray-500">Expand all</span>
            </button>

            <div className="space-y-2 pl-6 text-sm text-gray-300">
              <div className="flex items-start gap-2">
                <span className="text-gray-500">1.</span>
                <span>Initializing Next.js application and installing dependencies</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-gray-500">2.</span>
                <span>Scaffolding Next.js app and installing dependencies</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-gray-500">3.</span>
                <span>Scaffolding Next.js app in temporary directory and moving to root</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-gray-500">4.</span>
                <span>Moving files to root and installing additional dependencies</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-gray-500">5.</span>
                <span>Checking Tailwind version and setting up project structure</span>
              </div>
            </div>
          </div>
        </div>

        {/* Design & Implementation */}
        <div className="space-y-3 border-t border-gray-700 pt-6">
          <h3 className="text-white font-semibold">Design & Implementation</h3>
          <p className="text-gray-300 text-sm">
            I have created all the necessary components (Button, StarBackground, PlanetSelector,
            SearchForm). Now I am assembling them into the home page and verifying the build to
            ensure everything works as expected.
          </p>

          <div className="bg-[#252525] rounded-lg p-4">
            <div className="text-xs text-gray-500 mb-2">Files Edited</div>
            <div className="flex flex-wrap gap-2">
              <span className="bg-blue-600 text-white px-3 py-1 rounded text-xs">page.tsx</span>
              <span className="bg-gray-700 text-white px-3 py-1 rounded text-xs">Task</span>
              <span className="bg-gray-700 text-white px-3 py-1 rounded text-xs">SearchForm.tsx</span>
              <span className="bg-gray-700 text-white px-3 py-1 rounded text-xs">PlanetSelector.tsx</span>
              <span className="bg-gray-700 text-white px-3 py-1 rounded text-xs">StarBackground.tsx</span>
              <span className="bg-gray-700 text-white px-3 py-1 rounded text-xs">Button.tsx</span>
            </div>
          </div>
        </div>

        {/* Input */}
        <div className="border-t border-gray-700 pt-4">
          <input
            type="text"
            placeholder="Ask anything, @ for context"
            className="w-full bg-[#252525] text-white px-4 py-3 rounded-lg border border-gray-700 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-3 bg-[#252525] border-t border-gray-700 flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center gap-2">
          <span>✓</span>
          <span>Planning</span>
        </div>
        <span>Gemini 3 Pro Preview</span>
      </div>
    </div>
  );
};

export default AgentInterface;
