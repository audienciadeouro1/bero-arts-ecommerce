import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { ArtworkItem } from "@/data/beroContent";

interface Gallery3DCanvasProps {
  artwork: ArtworkItem;
}

function createCanvasBumpTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, 256, 256);

    for (let y = 0; y < 256; y += 3) {
      ctx.fillStyle = y % 6 === 0 ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.07)";
      ctx.fillRect(0, y, 256, 1);
    }
    for (let x = 0; x < 256; x += 3) {
      ctx.fillStyle = x % 6 === 0 ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)";
      ctx.fillRect(x, 0, 1, 256);
    }

    for (let i = 0; i < 180; i++) {
      const rx = (i * 73) % 256;
      const ry = (i * 41) % 256;
      ctx.strokeStyle = i % 2 === 0 ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
      ctx.lineWidth = 2 + (i % 4);
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx + 18, ry + ((i % 3) - 1) * 9);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 3);
  return tex;
}

export default function Gallery3DCanvas({ artwork }: Gallery3DCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const artworkRef = useRef(artwork);
  const inViewRef = useRef(true);
  const swapTriggerRef = useRef<((art: ArtworkItem) => void) | null>(null);

  useEffect(() => {
    artworkRef.current = artwork;
    if (swapTriggerRef.current) {
      swapTriggerRef.current(artwork);
    }
  }, [artwork]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    // Sleep WebGL loop when scrolled off-screen (mobile battery + 60fps scroll)
    let obs: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      obs = new IntersectionObserver(
        (entries) => {
          inViewRef.current = entries[0]?.isIntersecting ?? true;
        },
        { rootMargin: "200px 0px" }
      );
      obs.observe(container);
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      obs?.disconnect();
      return;
    }

    const getSize = () => ({
      w: container.clientWidth || 360,
      h: container.clientHeight || 270,
    });

    const { w: initW, h: initH } = getSize();
    const isMobileInit = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobileInit ? 1.5 : 2));
    renderer.setSize(initW, initH);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, initW / initH, 0.1, 40);
    camera.position.set(0, 0.04, 5.1);

    // Museum Spotlight Rig
    scene.add(new THREE.AmbientLight("#FFF3E0", 1.15));

    const overheadSpot = new THREE.SpotLight("#FFF1DC", 5.5, 22, Math.PI / 4.2, 0.55, 1.2);
    overheadSpot.position.set(1.2, 4.2, 5.6);
    scene.add(overheadSpot);

    const rimLight = new THREE.DirectionalLight("#E8A838", 1.2);
    rimLight.position.set(-4.0, -1.5, 2.5);
    scene.add(rimLight);

    const accentPoint = new THREE.PointLight(artworkRef.current.accent, 2.6, 12);
    accentPoint.position.set(0, -1.2, -1.8);
    scene.add(accentPoint);

    const bumpTex = createCanvasBumpTexture();
    const loader = new THREE.TextureLoader();
    const textureCache = new Map<string, THREE.Texture>();

    const loadArtworkTexture = (url: string, onReady: (tex: THREE.Texture) => void) => {
      const cached = textureCache.get(url);
      if (cached) {
        onReady(cached);
        return;
      }
      loader.load(url, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        textureCache.set(url, tex);
        onReady(tex);
      });
    };

    const canvasPivot = new THREE.Group();
    scene.add(canvasPivot);

    const frontMat = new THREE.MeshStandardMaterial({
      color: "#FFFFFF",
      roughness: 0.44,
      metalness: 0.04,
      bumpMap: bumpTex,
      bumpScale: 0.012,
    });

    const sideMat = new THREE.MeshStandardMaterial({
      color: artworkRef.current.accent,
      roughness: 0.62,
      metalness: 0.1,
    });

    const backMat = new THREE.MeshStandardMaterial({
      color: "#1B1714",
      roughness: 0.88,
    });

    const paintingBox = new THREE.Mesh(
      new THREE.BoxGeometry(1, 1, 0.16),
      [sideMat, sideMat, sideMat, sideMat, frontMat, backMat]
    );
    canvasPivot.add(paintingBox);

    const frameMat = new THREE.MeshStandardMaterial({
      color: "#221E1A",
      roughness: 0.5,
      metalness: 0.3,
    });
    const frameRimMat = new THREE.MeshStandardMaterial({
      color: "#C8953B",
      roughness: 0.35,
      metalness: 0.65,
    });
    const outerFrame = new THREE.Mesh(
      new THREE.BoxGeometry(1, 1, 0.11),
      [frameRimMat, frameRimMat, frameRimMat, frameRimMat, frameMat, frameMat]
    );
    outerFrame.position.z = -0.045;
    canvasPivot.add(outerFrame);

    const shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sCtx = shadowCanvas.getContext("2d");
    if (sCtx) {
      const grad = sCtx.createRadialGradient(64, 64, 16, 64, 64, 62);
      grad.addColorStop(0, "rgba(0,0,0,0.72)");
      grad.addColorStop(0.65, "rgba(0,0,0,0.32)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 128, 128);
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
      })
    );
    shadowPlane.position.set(0.14, -0.22, -0.65);
    scene.add(shadowPlane);

    let targetW = 3.2;
    let targetH = 2.15;
    let curW = targetW;
    let curH = targetH;
    let swingImpulse = 0;

    const fitCanvasDimensions = (aspect: number) => {
      const cw = container.clientWidth || 360;
      const ch = container.clientHeight || 270;
      const vFovRad = (camera.fov * Math.PI) / 180;
      const frustumH = 2 * Math.tan(vFovRad / 2) * camera.position.z;
      const frustumW = frustumH * (cw / ch);

      const maxW = Math.min(frustumW * 0.84, cw < 520 ? 3.25 : 3.55);
      const maxH = Math.min(frustumH * 0.82, 2.38);
      let w = maxW;
      let h = w / aspect;
      if (h > maxH) {
        h = maxH;
        w = h * aspect;
      }
      targetW = w;
      targetH = h;
    };

    const applyArtwork = (art: ArtworkItem, withSwing: boolean) => {
      fitCanvasDimensions(art.aspect);
      sideMat.color.set(art.accent);
      accentPoint.color.set(art.accent);
      if (withSwing) {
        swingImpulse = 0.55;
      }
      loadArtworkTexture(art.image, (tex) => {
        frontMat.map = tex;
        frontMat.needsUpdate = true;
      });
    };

    applyArtwork(artworkRef.current, false);
    swapTriggerRef.current = (art) => applyArtwork(art, true);

    // Touch-friendly 3D rotation: horizontal drags inspect 3D, vertical drags pass straight to smooth page scroll!
    let isDragging = false;
    let dragMode: "undecided" | "horizontal" | "vertical" = "undecided";
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastY = 0;
    let dragRotY = -0.14;
    let dragRotX = 0.04;
    let hoverX = 0;
    let hoverY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragMode = e.pointerType === "touch" ? "undecided" : "horizontal";
      startX = e.clientX;
      startY = e.clientY;
      lastX = e.clientX;
      lastY = e.clientY;
      if (e.pointerType !== "touch") {
        container.style.cursor = "grabbing";
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "touch") {
        const rect = container.getBoundingClientRect();
        hoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        hoverY = -((e.clientY - rect.top) / rect.height - 0.5) * 2;
      }

      if (!isDragging) return;

      if (dragMode === "undecided") {
        const totalDx = Math.abs(e.clientX - startX);
        const totalDy = Math.abs(e.clientY - startY);
        if (totalDx > 6 || totalDy > 6) {
          dragMode = totalDx >= totalDy ? "horizontal" : "vertical";
        }
      }

      if (dragMode === "horizontal") {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        dragRotY = Math.max(-0.72, Math.min(0.72, dragRotY + dx * 0.009));
        dragRotX = Math.max(-0.32, Math.min(0.32, dragRotX + dy * 0.004));
      }
    };

    const onPointerUp = () => {
      isDragging = false;
      dragMode = "undecided";
      container.style.cursor = "grab";
    };

    const onPointerLeave = () => {
      isDragging = false;
      dragMode = "undecided";
      hoverX = 0;
      hoverY = 0;
      container.style.cursor = "grab";
    };

    container.style.cursor = "grab";
    container.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    container.addEventListener("pointerleave", onPointerLeave);

    const onResize = () => {
      const { w, h } = getSize();
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 768 ? 1.5 : 2));
      renderer.setSize(w, h);
      fitCanvasDimensions(artworkRef.current.aspect);
    };
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let animId = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!inViewRef.current) return;

      const t = clock.getElapsedTime();

      curW += (targetW - curW) * 0.1;
      curH += (targetH - curH) * 0.1;
      paintingBox.scale.set(curW, curH, 1);
      outerFrame.scale.set(curW + 0.09, curH + 0.09, 1);
      shadowPlane.scale.set(curW * 1.24, curH * 1.24, 1);

      if (!isDragging || dragMode !== "horizontal") {
        const idleY = Math.sin(t * 0.55) * 0.12;
        dragRotY += (idleY - dragRotY) * 0.025;
        dragRotX += (0.03 - dragRotX) * 0.03;
      }

      swingImpulse *= 0.88;

      const targetRotY = dragRotY + hoverX * 0.14 + swingImpulse;
      const targetRotX = dragRotX - hoverY * 0.09;

      canvasPivot.rotation.y += (targetRotY - canvasPivot.rotation.y) * 0.11;
      canvasPivot.rotation.x += (targetRotX - canvasPivot.rotation.x) * 0.11;
      canvasPivot.position.y = Math.sin(t * 1.05) * 0.04;

      overheadSpot.position.x = 1.2 + hoverX * 1.8;
      overheadSpot.position.y = 3.8 + hoverY * 1.1;

      shadowPlane.position.x = -canvasPivot.rotation.y * 0.45 + 0.1;
      shadowPlane.position.y = canvasPivot.rotation.x * 0.35 - 0.2;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      obs?.disconnect();
      swapTriggerRef.current = null;
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      container.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
      textureCache.forEach((tex) => tex.dispose());
      bumpTex.dispose();
      shadowTex.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative h-[270px] w-full sm:h-[430px] lg:h-[520px]">
      <div
        className="pointer-events-none absolute inset-0 rounded-full opacity-25 blur-[90px] transition-colors duration-700"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${artwork.accent}, transparent 68%)`,
        }}
      />
      <div ref={hostRef} className="relative z-10 h-full w-full touch-pan-y" />
    </div>
  );
}
