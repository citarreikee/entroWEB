const CodeEditorMockup = () => {
  return (
    <div className="relative w-full bg-[#1e1e1e] rounded-2xl overflow-hidden shadow-2xl">
      {/* Window Controls */}
      <div className="flex items-center gap-2 px-4 py-3 bg-[#2d2d2d] border-b border-gray-700">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
          <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
          <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
        </div>
        <div className="ml-4 flex items-center gap-2 text-sm text-gray-400">
          <span>page.tsx</span>
          <span className="text-gray-600">|</span>
          <span>App.tsx</span>
        </div>
        <div className="ml-auto text-xs text-gray-500">Space Flight Booking</div>
      </div>

      {/* Code Content */}
      <div className="p-6 font-mono text-sm">
        <div className="space-y-1">
          <div className="text-gray-500">
            <span className="text-blue-400">1</span>  <span className="text-pink-400">"use client"</span>;
          </div>
          <div className="text-gray-500">
            <span className="text-blue-400">2</span>
          </div>
          <div className="text-gray-500">
            <span className="text-blue-400">3</span>  <span className="text-purple-400">export</span> <span className="text-purple-400">default</span> <span className="text-purple-400">function</span> <span className="text-yellow-300">Form</span>() {'{'}
          </div>
          <div className="text-gray-500">
            <span className="text-blue-400">4</span>    <span className="text-purple-400">const</span> <span className="text-blue-300">onSubmit</span> = () {'=>'} {'{'}
          </div>
          <div className="text-gray-500">
            <span className="text-blue-400">5</span>      console.<span className="text-yellow-300">log</span>(<span className="text-green-400">"Submitted"</span>);
          </div>
          <div className="text-gray-500">
            <span className="text-blue-400">6</span>    {'}'}
          </div>
          <div className="text-gray-500">
            <span className="text-blue-400">7</span>
          </div>
          <div className="text-gray-500">
            <span className="text-blue-400">8</span>    <span className="text-purple-400">return</span> {'{'}
          </div>
          <div className="text-gray-500 relative">
            <span className="text-blue-400">9</span>      {'<'}<span className="text-blue-300">form</span> <span className="text-blue-300">onSubmit</span>={'{'}onSubmit{'}>'}
            <div className="absolute left-12 top-6 bg-[#2d2d2d] border border-gray-600 rounded-lg p-3 shadow-2xl z-10 min-w-[300px]">
              <div className="text-xs text-gray-400 mb-2">Suggestions</div>
              <div className="space-y-1">
                <div className="text-white bg-blue-600 px-2 py-1 rounded">
                  {'<label htmlFor="origin">Origin</label>'}
                </div>
                <div className="text-gray-300 px-2 py-1 hover:bg-gray-700 rounded cursor-pointer">
                  {'<input type="text" id="origin" name="origin" />'}
                </div>
              </div>
            </div>
          </div>
          <div className="text-gray-500">
            <span className="text-blue-400">10</span>        {'<'}<span className="text-blue-300">label</span> <span className="text-blue-300">htmlFor</span>=<span className="text-green-400">"origin"</span>{'>'}Origin{'</'}<span className="text-blue-300">label</span>{'>'}
          </div>
          <div className="text-gray-500">
            <span className="text-blue-400">11</span>        {'<'}<span className="text-blue-300">input</span> <span className="text-blue-300">type</span>=<span className="text-green-400">"text"</span> <span className="text-blue-300">id</span>=<span className="text-green-400">"origin"</span> {'/>'}
          </div>
          <div className="text-gray-500">
            <span className="text-blue-400">12</span>      {'</'}<span className="text-blue-300">form</span>{'>'}
          </div>
          <div className="text-gray-500">
            <span className="text-blue-400">13</span>    {'}'}
          </div>
          <div className="text-gray-500">
            <span className="text-blue-400">14</span>  {'}'}
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#2d2d2d] border-t border-gray-700 text-xs text-gray-400">
        <div className="flex items-center gap-4">
          <span>⚡ main</span>
          <span>◯ 0 △ 0</span>
        </div>
        <div>Tab - Showing supercomplete</div>
      </div>
    </div>
  );
};

export default CodeEditorMockup;
