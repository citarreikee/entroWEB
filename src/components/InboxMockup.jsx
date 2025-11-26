const InboxMockup = () => {
  const tasks = [
    {
      title: 'Visualize Space Travel Path',
      time: '23 hrs ago',
      project: 'Space Flight Booking',
      status: 'Idle',
    },
    {
      title: 'Add Destination Gravity Profile',
      time: '23 hrs ago',
      project: 'Space Flight Booking',
      status: 'Idle',
    },
    {
      title: 'Add Risks to Planet Selector',
      time: '23 hrs ago',
      project: 'Space Flight Booking',
      status: 'Idle',
    },
    {
      title: 'Analyzing Fitness Activity Data',
      time: '1 day ago',
      project: 'Demo App',
      status: 'Idle',
    },
    {
      title: 'Researching Planets and RLHF',
      time: '1 day ago',
      project: 'Playground',
      status: 'Idle',
      expanded: true,
      subtasks: [
        'planet_comparisons.md - A data table comparing gravity, day length, and more.',
        'rlhf_implementation_guide.md - A pseudo-code guide for implementing RLHF (SFT -> RM -> PPO).',
        'planet_quiz.md - A fun trivia quiz to test your knowledge!',
      ],
    },
  ];

  return (
    <div className="relative w-full bg-[#1a1a1a] rounded-2xl overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-[#252525] border-b border-gray-700">
        <div className="flex items-center gap-3">
          <h3 className="text-white text-lg font-semibold">Inbox</h3>
          <span className="bg-yellow-600 text-white text-xs px-2 py-1 rounded">Pending</span>
          <div className="w-4 h-4 bg-yellow-600 rounded-full"></div>
        </div>
        <button className="text-blue-400 text-sm hover:underline">+ Start conversation</button>
      </div>

      {/* Search */}
      <div className="px-6 py-3 bg-[#1a1a1a] border-b border-gray-800">
        <div className="relative">
          <input
            type="text"
            placeholder="Search for Recent Missions (REs)"
            className="w-full bg-[#252525] text-gray-400 px-4 py-2 rounded-lg border border-gray-700 focus:outline-none focus:border-blue-500 text-sm"
          />
        </div>
      </div>

      {/* Task List */}
      <div className="overflow-y-auto max-h-[500px]">
        {tasks.map((task, index) => (
          <div key={index} className="border-b border-gray-800 hover:bg-[#252525] transition-colors">
            <div className="px-6 py-4">
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-white font-medium">{task.title}</h4>
                <span className="text-gray-500 text-sm">{task.status}</span>
              </div>
              <div className="text-gray-400 text-sm">
                <span>{task.project}</span>
              </div>
              {task.expanded && (
                <div className="mt-4 bg-[#252525] rounded-lg p-4">
                  <p className="text-gray-300 text-sm mb-3">
                    I've kept the momentum going and created a few more things for you:
                  </p>
                  <ol className="space-y-2 text-sm text-gray-300">
                    {task.subtasks.map((subtask, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span>{i + 1}.</span>
                        <span>{subtask}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="text-gray-400 text-sm mt-3">
                    Ready for more, or should we switch gears?
                  </p>
                  <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700">
                    Open
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        <div className="px-6 py-4 text-center">
          <button className="text-gray-500 text-sm hover:text-gray-300">
            Show All (80)
          </button>
        </div>
      </div>
    </div>
  );
};

export default InboxMockup;
