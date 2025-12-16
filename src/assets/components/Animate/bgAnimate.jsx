import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./bgAnimate.css";
import TextFade from "./text-fade.jsx";

const AnimatedHeader = () => {
  const canvasRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    let width, height, ctx, points, bubbles;
    const mouse = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };

    const canvas = canvasRef.current;
    const header = headerRef.current;
    ctx = canvas.getContext("2d");

    const init = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width;
      canvas.height = height;
      header.style.height = "100vh";

      mouse.x = width / 2;
      mouse.y = height / 2;
      target.x = mouse.x;
      target.y = mouse.y;

      // Mesh Points
      points = [];
      const spacing = width / 20; // fewer points → bigger polygons
        for (let x = 0; x < width; x += spacing) {
          for (let y = 0; y < height; y += spacing) {
          const px = x + Math.random() * 30; // smaller variation
          const py = y + Math.random() * 30;
          points.push({ x: px, y: py, originX: px, originY: py });
        }
      }

      points.forEach((p1) => {
        p1.closest = points
          .filter((p2) => p1 !== p2)
          .sort((a, b) => distance(p1, a) - distance(p1, b))
          .slice(0, 4);
        p1.circle = new Circle(p1, 1.2); // smaller circles
      });

      // Bubbles
      bubbles = [];
      for (let i = 0; i < 30; i++) {
        bubbles.push(createBubble());
      }
    };

    const createBubble = () => ({
      x: Math.random() * width,
      y: height + Math.random() * height,
      radius: 2 + Math.random() * 4,
      speed: 0.5 + Math.random() * 1, // faster bubbles
      drift: -0.3 + Math.random() * 0.6,
      opacity: 0.03 + Math.random() * 0.05,
    });

    const drawBubbles = () => {
      bubbles.forEach((b) => {
        b.y -= b.speed;
        b.x += b.drift;

        if (b.y < -20) {
          Object.assign(b, createBubble());
          b.y = height + 20;
        }

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${b.opacity})`;
        ctx.fill();
      });
    };

    const animate = () => {
      target.x += (mouse.x - target.x) * 0.05; // faster smoothing
      target.y += (mouse.y - target.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      drawBubbles(); // background bubbles

      points.forEach((p) => {
        const dx = p.x - target.x;
        const dy = p.y - target.y;
        const dist = dx * dx + dy * dy;

        if (dist < 10000) { // smaller interaction radius
          p.x += dx * 0.03;  // faster repulsion
          p.y += dy * 0.03;
          p.active = 0.05;
          p.circle.active = 0.1;
        } else {
          p.x += (p.originX - p.x) * 0.03; // faster return
          p.y += (p.originY - p.y) * 0.03;
          p.active = 0.02;
          p.circle.active = 0.04;
        }

        drawLines(p);
        p.circle.draw();
      });

      requestAnimationFrame(animate);
    };

    const shiftPoint = (p) => {
      gsap.to(p, {
        duration: 5 + Math.random() * 2, // faster, tighter motion
        x: p.originX - 15 + Math.random() * 30,
        y: p.originY - 15 + Math.random() * 30,
        ease: "sine.inOut",
        onComplete: () => shiftPoint(p),
      });
    };

    const mouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    function drawLines(p) {
      if (!p.active) return;
      p.closest.forEach((c) => {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(c.x, c.y);
        ctx.strokeStyle = `rgba(156,217,249,${p.active})`;
        ctx.stroke();
      });
    }

    function Circle(pos, radius) {
      this.pos = pos;
      this.radius = radius;
      this.active = 0;

      this.draw = () => {
        if (!this.active) return;
        ctx.beginPath();
        ctx.arc(this.pos.x, this.pos.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(156,217,249,${this.active})`;
        ctx.fill();
      };
    }

    const distance = (p1, p2) =>
      (p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2;

    init();
    points.forEach(shiftPoint);
    animate();

    window.addEventListener("mousemove", mouseMove);
    window.addEventListener("resize", init);

    return () => {
      window.removeEventListener("mousemove", mouseMove);
      window.removeEventListener("resize", init);
    };
  }, []);

  return (
    <>
      <div
        ref={headerRef}
        className="relative w-screen h-screen sm:bg-contain overflow-hidden"
        style={{
          backgroundImage: "url('/bg.png')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "35%",
          backgroundPosition: "center bottom",
          opacity: 0.3,
        }}
      >
        <canvas ref={canvasRef} className="absolute inset-0" />
      </div>
      <TextFade />
    </>
  );
};

export default AnimatedHeader;
