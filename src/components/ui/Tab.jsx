
import { useState, useRef, useEffect } from 'react';

export default function Tab({ tabs, defaultActive = 0 }) {
  const [activeTab, setActiveTab] = useState(defaultActive);
  const [pillStyle, setPillStyle] = useState({});
  const tabRefs = useRef([]);
  const containerRef = useRef(null);
  
  // Calculate pill position and size when active tab changes
  useEffect(() => {
    const updatePillPosition = () => {
      const activeButton = tabRefs.current[activeTab];
      const container = containerRef.current;
      
      if (activeButton && container) {
        const containerRect = container.getBoundingClientRect();
        const buttonRect = activeButton.getBoundingClientRect();
        
        // Calculate position relative to container's left edge
        const leftPosition = buttonRect.left - containerRect.left;
        
        setPillStyle({
          width: `${buttonRect.width}px`,
          height: `${buttonRect.height}px`,
          left: `${leftPosition}px`,
          top: `${activeButton.offsetTop}px`
        });
      }
    };
    
    updatePillPosition();
    
    // Recalculate on window resize
    window.addEventListener('resize', updatePillPosition);
    return () => window.removeEventListener('resize', updatePillPosition);
  }, [activeTab]);
  
  return (
    <div className="flex flex-col items-center gap-6 w-full">
      {/* Tab Buttons Container */}
      <div 
        ref={containerRef}
        className="relative inline-flex items-center gap-2 sm:gap-4 md:gap-6 px-3 py-2.5 sm:px-4 sm:py-2.5 md:px-5 md:py-2.5 rounded-full"
        style={{ backgroundColor: '#1C1C1E' }}
      >
        
        {/* Animated Background Pill */}
        <div 
          className="absolute rounded-full transition-all duration-300 ease-out pointer-events-none"
          style={{
            width: pillStyle.width,
            height: pillStyle.height,
            left: pillStyle.left,
            top: pillStyle.top,
            backgroundColor: '#1C1C1E',
            border: '1px solid #FFFFFF33',
            boxShadow: '0px 4px 12px #0000004D'
          }}
        />
        
        {/* Tab Buttons - py-2 on all screen sizes */}
        {tabs.map((tab, index) => (
          <button
            key={index}
            ref={(el) => (tabRefs.current[index] = el)}
            onClick={() => setActiveTab(index)}
            className="relative z-10 px-4 py-2 sm:px-5 md:px-6 rounded-full transition-colors duration-300 text-xs sm:text-sm md:text-base whitespace-nowrap font-medium"
            style={{
              color: activeTab === index ? '#FFFFFF' : '#99A1AF'
            }}
            onMouseEnter={(e) => {
              if (activeTab !== index) {
                e.target.style.color = '#FFFFFF';
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== index) {
                e.target.style.color = '#99A1AF';
              }
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      
      {/* Tab Content */}
      <div className="w-full">
        {tabs[activeTab].content}
      </div>
    </div>
  );
}