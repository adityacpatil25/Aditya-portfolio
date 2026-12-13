import { useEffect, useRef } from "react";
import profile from "../assets/profile.jpg";

// Box size (portrait shape)
const W = 400;
const H = 480;

// ===== Adjust these to position your photo =====
const ZOOM = 1.1;     // 1 = fit the full photo, 1.2 = zoom in a little
const FOCUS_Y = 0.35; // higher number = image moves UP in the box (0 to 1)
const FOCUS_X = 0.5;  // 0.5 = centered horizontally
// ===============================================

// Block sizes: big blocks first, then sharper until the photo is clear
const STEPS = [64, 48, 36, 28, 20, 14, 10, 7, 5, 3, 2, 1];

function PixelPortrait() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const img = new Image();
    let timer = null;
    let observer = null;
    let cancelled = false;
    let started = false;

    const render = (block) => {
      const target = W / H;
      const imgRatio = img.width / img.height;
      let cropW, cropH;
      if (imgRatio > target) {
        cropH = img.height;
        cropW = img.height * target;
      } else {
        cropW = img.width;
        cropH = img.width / target;
      }
      cropW /= ZOOM;
      cropH /= ZOOM;
      const sx = (img.width - cropW) * FOCUS_X;
      const sy = (img.height - cropH) * FOCUS_Y;

      ctx.clearRect(0, 0, W, H);

      if (block <= 1) {
        ctx.imageSmoothingEnabled = true;
        ctx.drawImage(img, sx, sy, cropW, cropH, 0, 0, W, H);
        return;
      }

      const smallW = Math.ceil(W / block);
      const smallH = Math.ceil(H / block);
      const off = document.createElement("canvas");
      off.width = smallW;
      off.height = smallH;
      off
        .getContext("2d")
        .drawImage(img, sx, sy, cropW, cropH, 0, 0, smallW, smallH);

      ctx.imageSmoothingEnabled = false; // this creates the pixel look
      ctx.drawImage(
        off, 0, 0, smallW, smallH,
        0, 0, smallW * block, smallH * block
      );
    };

    const play = () => {
      if (started) return;
      started = true;

      let i = 0;
      render(STEPS[0]);
      timer = setInterval(() => {
        i += 1;
        if (i >= STEPS.length) {
          clearInterval(timer);
          return;
        }
        render(STEPS[i]);
      }, 130);
    };

    img.onload = () => {
      if (cancelled) return;

      render(STEPS[0]); // show the blocky version first

      // start sharpening when the photo scrolls into view
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            play();
            observer.disconnect();
          }
        },
        { threshold: 0.4 }
      );
      observer.observe(canvas);
    };

    img.src = profile;

    return () => {
      cancelled = true;
      clearInterval(timer);
      if (observer) observer.disconnect();
    };
  }, []);

  return (
    <div className="pixel-frame">
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        role="img"
        aria-label="Portrait of Aditya Patil"
      />
    </div>
  );
}

export default PixelPortrait;