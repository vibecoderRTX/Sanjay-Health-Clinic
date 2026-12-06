import { useEffect, useRef } from "react";

const SEGMENTS = 96;
const LINE_COUNT = 7;

export function HeroMotion() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let cancelled = false;
    let disposeScene = () => {};

    const initialise = async () => {
      const THREE = await import("three");
      if (cancelled) return;

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.domElement.setAttribute("aria-hidden", "true");
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
      camera.position.set(0, 0, 7);

      const group = new THREE.Group();
      group.rotation.x = -0.18;
      group.rotation.z = -0.08;
      scene.add(group);

      const lines = Array.from({ length: LINE_COUNT }, (_, row) => {
        const positions = new Float32Array(SEGMENTS * 3);
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        const material = new THREE.LineBasicMaterial({
          color: 0x167d78,
          transparent: true,
          opacity: 0.075 + row * 0.006,
        });
        const line = new THREE.Line(geometry, material);
        group.add(line);
        return { positions, geometry, material, row };
      });

      const updateLines = (time: number) => {
        lines.forEach(({ positions, geometry, row }) => {
          for (let index = 0; index < SEGMENTS; index += 1) {
            const x = (index / (SEGMENTS - 1) - 0.5) * 8.5;
            const offset = index * 3;
            positions[offset] = x;
            positions[offset + 1] =
              (row - 3) * 0.34 +
              Math.sin(x * 0.82 + row * 0.45 + time * 0.2) * 0.12 +
              Math.sin(x * 1.7 - time * 0.14) * 0.025;
            positions[offset + 2] = Math.cos(x * 0.7 + row * 0.4 + time * 0.12) * 0.2;
          }
          geometry.getAttribute("position").needsUpdate = true;
        });
      };

      const resize = () => {
        const width = host.clientWidth;
        const height = host.clientHeight;
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };

      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(host);
      resize();

      let animationFrame = 0;
      let inView = true;
      let lastFrame = 0;
      let ready = false;

      const render = (time: number) => {
        updateLines(reducedMotion ? 0 : time);
        renderer.render(scene, camera);
        if (!ready) {
          host.dataset["sceneReady"] = "true";
          ready = true;
        }
      };

      const animate = (timestamp: number) => {
        animationFrame = 0;
        if (!inView || document.hidden) return;
        if (timestamp - lastFrame >= 1000 / 30) {
          lastFrame = timestamp;
          render(timestamp / 1000);
        }
        animationFrame = window.requestAnimationFrame(animate);
      };

      const start = () => {
        if (!reducedMotion && !animationFrame && inView && !document.hidden) {
          animationFrame = window.requestAnimationFrame(animate);
        }
      };

      const stop = () => {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      };

      const intersectionObserver = new IntersectionObserver(([entry]) => {
        inView = entry?.isIntersecting ?? true;
        if (inView) start();
        else stop();
      });
      intersectionObserver.observe(host);

      const onVisibilityChange = () => {
        if (document.hidden) stop();
        else start();
      };
      document.addEventListener("visibilitychange", onVisibilityChange);

      render(0);
      start();

      disposeScene = () => {
        stop();
        intersectionObserver.disconnect();
        resizeObserver.disconnect();
        document.removeEventListener("visibilitychange", onVisibilityChange);
        lines.forEach(({ geometry, material }) => {
          geometry.dispose();
          material.dispose();
        });
        renderer.dispose();
        renderer.domElement.remove();
        delete host.dataset["sceneReady"];
      };
    };

    void initialise().catch(() => {
      host.hidden = true;
    });

    return () => {
      cancelled = true;
      disposeScene();
    };
  }, []);

  return <div ref={hostRef} className="hero-motion" aria-hidden="true" />;
}
