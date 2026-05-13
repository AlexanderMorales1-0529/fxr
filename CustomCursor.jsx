import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const crossRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const cross = crossRef.current;
    if (!dot || !cross) return;

    let mouseX = -100, mouseY = -100;
    let crossX = -100, crossY = -100;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    document.addEventListener('mousemove', onMove);

    const animate = () => {
      crossX += (mouseX - crossX) * 0.12;
      crossY += (mouseY - crossY) * 0.12;

      dot.style.left = mouseX + 'px';
      dot.style.top = mouseY + 'px';
      cross.style.left = crossX + 'px';
      cross.style.top = crossY + 'px';

      requestAnimationFrame(animate);
    };
    animate();

    return () => document.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={crossRef} className="cursor-crosshair" />
    </>
  );
}
