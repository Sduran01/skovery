import React from 'react';
import { createPortal } from 'react-dom';

interface DropdownPortalProps {
  children: React.ReactNode;
  triggerRef: React.RefObject<HTMLElement>;
  isOpen: boolean;
  align?: 'left' | 'center' | 'right';
  offsetY?: number;
  width?: string | number;
}

export function DropdownPortal({
  children,
  triggerRef,
  isOpen,
  align = 'center',
  offsetY = 8,
  width
}: DropdownPortalProps) {
  const [position, setPosition] = React.useState({ top: 0, left: 0 });
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!isOpen || !triggerRef.current) return;

    const updatePosition = () => {
      const triggerRect = triggerRef.current!.getBoundingClientRect();
      const dropdownWidth = dropdownRef.current?.offsetWidth || 0;

      let left = 0;
      if (align === 'center') {
        left = triggerRect.left + triggerRect.width / 2 - dropdownWidth / 2;
      } else if (align === 'left') {
        left = triggerRect.left;
      } else if (align === 'right') {
        left = triggerRect.right - dropdownWidth;
      }

      // Ensure dropdown stays within viewport
      const viewportWidth = window.innerWidth;
      if (left + dropdownWidth > viewportWidth - 16) {
        left = viewportWidth - dropdownWidth - 16;
      }
      if (left < 16) {
        left = 16;
      }

      setPosition({
        top: triggerRect.bottom + offsetY,
        left
      });
    };

    updatePosition();
    window.addEventListener('scroll', updatePosition, true);
    window.addEventListener('resize', updatePosition);

    return () => {
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [isOpen, triggerRef, align, offsetY]);

  if (!isOpen) return null;

  return createPortal(
    <div
      ref={dropdownRef}
      style={{
        position: 'fixed',
        top: `${position.top}px`,
        left: `${position.left}px`,
        zIndex: 10200,
        width: width || 'auto'
      }}
    >
      {children}
    </div>,
    document.body
  );
}
