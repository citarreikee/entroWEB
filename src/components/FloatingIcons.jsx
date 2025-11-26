import { useState, useEffect } from 'react';
import { Code, Search, FolderOpen, Terminal, Grid3x3, CheckCircle, ArrowLeft, Copy, ChevronRight, RotateCw, Sparkles, Box, Command, MoreHorizontal, Play, Download, Settings, Save } from 'lucide-react';

const FloatingIcons = () => {
  const allIcons = [
    { Icon: Command },
    { Icon: Search },
    { Icon: FolderOpen },
    { Icon: Terminal },
    { Icon: Grid3x3 },
    { Icon: CheckCircle },
    { Icon: ArrowLeft },
    { Icon: Copy },
    { Icon: ChevronRight },
    { Icon: RotateCw },
    { Icon: Sparkles },
    { Icon: Box },
    { Icon: MoreHorizontal },
    { Icon: Code },
    { Icon: Play },
    { Icon: Download },
    { Icon: Settings },
    { Icon: Save },
  ];

  const [visibleIconCount, setVisibleIconCount] = useState(12);

  useEffect(() => {
    const calculateIconCount = () => {
      const screenWidth = window.innerWidth;
      const iconSize = 100; // 调大图标尺寸到100px
      const margin = 28; // 调整间距到28px
      const count = Math.floor(screenWidth / (iconSize + margin));
      // 至少显示8个，最多显示18个
      setVisibleIconCount(Math.min(Math.max(count, 8), 18));
    };

    calculateIconCount();
    window.addEventListener('resize', calculateIconCount);
    return () => window.removeEventListener('resize', calculateIconCount);
  }, []);

  const visibleIcons = allIcons.slice(0, visibleIconCount);

  return (
    <div className="relative w-full" style={{ height: '220px' }}>
      <div className="flex items-center justify-center h-full gap-0">
        {visibleIcons.map(({ Icon }, index) => (
          <div
            key={index}
            className="flex-1 flex items-center justify-center"
            style={{
              animation: `floatVertical ${3 + (index % 3)}s ease-in-out infinite`,
              animationDelay: `${index * 0.1}s`,
            }}
          >
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow">
              <Icon className="w-12 h-12 text-gray-800" strokeWidth={1.5} />
            </div>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes floatVertical {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
      `}</style>
    </div>
  );
};

export default FloatingIcons;
