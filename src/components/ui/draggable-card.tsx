import React, { useState, useRef, useEffect } from 'react';
import { GripHorizontal } from 'lucide-react';

export interface DraggableCardProps {
  children: React.ReactNode;
  className?: string;
}

export const DraggableCard: React.FC<DraggableCardProps> = ({ children, className = '' }) => {
  const [position, setPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const posStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    posStartRef.current = { ...position };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;

      setPosition({
        x: posStartRef.current.x + dx,
        y: posStartRef.current.y + dy,
      });
    };

    const handleMouseUp = () => {
      if (isDragging) setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div
      style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
      className={`relative z-30 transition-shadow ${className} ${isDragging ? 'shadow-2xl opacity-95 select-none' : ''}`}
    >
      <div
        onMouseDown={handleMouseDown}
        className="flex items-center justify-between cursor-grab active:cursor-grabbing pb-1 mb-1 border-b border-slate-800/60 text-slate-500 hover:text-slate-300 transition-colors"
        title="Click & Drag to move card anywhere"
      >
        <div className="flex items-center gap-1 text-[10px] uppercase font-mono tracking-wider font-bold">
          <GripHorizontal className="w-3.5 h-3.5" />
          <span>Drag Card</span>
        </div>
      </div>

      {children}
    </div>
  );
};
