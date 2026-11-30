import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useTranslation } from "react-i18next";
import { ArrowDownRight, Sparkles } from "lucide-react";

interface Hero3DStageProps {
  onExploreClick: () => void;
  onVisitClick: () => void;
}

const VERTEX_SHADER = `
  uniform float uTime;
  uniform float uStudioFactor;
  uniform vec2 uMouse;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float wave = sin(uv.x * 3.14159 + uTime * 0.85) * cos(uv.y * 3.14159 + uTime * 0.65);
    pos.z += (wave * 0.012 + 0.015) * uStudioFactor;
    pos.z += (uMouse.x * (uv.x - 0.5) + uMouse.y * (uv.y - 0.5)) * 0.04 * uStudioFactor;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform sampler2D uTexture;
  uniform float uImageAspect;
  uniform float uPlaneAspect;
  uniform float uStudioFactor;
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    float ratio = uPlaneAspect / uImageAspect;
    if (ratio > 1.0) {
      float scale = 1.0 / ratio;
      uv.y = (uv.y - 0.5) * scale + 0.49;
    } else {
      float scale = ratio;
      // Portrait mobile framing: keeps ALL of Béro's face, red shirt AND his colorful canvas centered!
      float focalX = mix(0.455, 0.50, uStudioFactor);
      uv.x = (uv.x - 0.5) * scale + focalX;
    }

    vec4 tex = texture2D(uTexture, clamp(uv, 0.001, 0.999));

    // Warm sunlit daylight lift with true sRGB output via Three.js colorspace chunk
    float sheen = smoothstep(0.1, 0.9, 1.0 - distance(vUv, vec2(0.58 + sin(uTime * 0.35) * 0.06, 0.52)));
    vec3 color = tex.rgb * mix(vec3(1.06, 1.05, 1.03), vec3(1.14, 1.10, 1.05), sheen * 0.35);

    float edgeX = smoothstep(0.0, 0.025, vUv.x) * smoothstep(0.0, 0.025, 1.0 - vUv.x);
    float edgeY = smoothstep(0.0, 0.025, vUv.y) * smoothstep(0.0, 0.025, 1.0 - vUv.y);
    float edgeFrame = mix(1.0, 0.90 + 0.10 * (edgeX * edgeY), uStudioFactor);
    color *= edgeFrame;

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export default function Hero3DStage({ onExploreClick, onVisitClick }: Hero3DStageProps) {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const inViewRef = useRef(true);
  const [scrollUi, setScrollUi] = useState(0);
  const [webglReady, setWebglReady] = useState(false);

  // Track visibility so WebGL sleeps at 0% GPU once scrolled past Hero (major mobile battery win)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        inViewRef.current = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "200px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastReported = -1;

    const updateScroll = () => {
      const el = sectionRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
        const raw = clamp01(-rect.top / scrollable);
        progressRef.current = raw;
        if (Math.abs(raw - lastReported) > 0.004) {
          lastReported = raw;
          setScrollUi(raw);
        }
      }
      rafId = requestAnimationFrame(updateScroll);
    };

    rafId = requestAnimationFrame(updateScroll);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    const container = canvasHostRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const getSize = () => ({
      w: container.clientWidth || window.innerWidth,
      h: container.clientHeight || window.innerHeight,
    });

    const { w: initW, h: initH } = getSize();
    const isMobileInit = initW < 768;
    // Cap DPR to 1.5 on phones for buttery 60fps without overheating 3x screens
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobileInit ? 1.5 : 2));
    renderer.setSize(initW, initH);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#11100E");
    scene.fog = new THREE.FogExp2("#11100E", 0.042);

    const camera = new THREE.PerspectiveCamera(42, initW / initH, 0.1, 80);
    const BASE_CAM_Z = 5.0;
    camera.position.set(0, 0, BASE_CAM_Z);

    // Warm Gallery Studio Lighting
    scene.add(new THREE.AmbientLight("#FFF5E6", 1.25));

    const warmKey = new THREE.DirectionalLight("#FFE4BD", 2.2);
    warmKey.position.set(4.5, 5.5, 7.0);
    scene.add(warmKey);

    const oceanRim = new THREE.DirectionalLight("#4C8BF5", 1.0);
    oceanRim.position.set(-5.0, 2.0, -4.0);
    scene.add(oceanRim);

    const sunsetPoint = new THREE.PointLight("#D94B2B", 2.2, 20);
    sunsetPoint.position.set(3.2, -1.0, -4.0);
    scene.add(sunsetPoint);

    const goldPoint = new THREE.PointLight("#E8A838", 2.0, 20);
    goldPoint.position.set(-3.0, 1.8, -10.0);
    scene.add(goldPoint);

    const computeFrustumAtOrigin = (aspect: number) => {
      const vFovRad = (camera.fov * Math.PI) / 180;
      const height = 2 * Math.tan(vFovRad / 2) * BASE_CAM_Z;
      const width = height * aspect;
      return { width, height };
    };

    const textureLoader = new THREE.TextureLoader();

    // --- 1. CANVAS 1: BÉRO ON THE CANTAGALO ROOFTOP ---
    const heroGroup = new THREE.Group();
    scene.add(heroGroup);

    const heroUniforms = {
      uTexture: { value: null as THREE.Texture | null },
      uImageAspect: { value: 16 / 9 },
      uPlaneAspect: { value: initW / initH },
      uStudioFactor: { value: 0 },
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    };

    const heroPlaneGeo = new THREE.PlaneGeometry(1, 1, isMobileInit ? 12 : 20, isMobileInit ? 12 : 20);
    const heroShaderMat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms: heroUniforms,
    });
    const heroFrontMesh = new THREE.Mesh(heroPlaneGeo, heroShaderMat);
    heroFrontMesh.position.z = 0.04;
    heroGroup.add(heroFrontMesh);

    const stretcherBackMat = new THREE.MeshStandardMaterial({
      color: "#1B1714",
      roughness: 0.82,
    });
    const stretcherTrimMat = new THREE.MeshStandardMaterial({
      color: "#D49B38",
      roughness: 0.36,
      metalness: 0.6,
    });
    const heroBacking = new THREE.Mesh(
      new THREE.BoxGeometry(1, 1, 0.14),
      [
        stretcherTrimMat,
        stretcherTrimMat,
        stretcherTrimMat,
        stretcherTrimMat,
        stretcherBackMat,
        stretcherBackMat,
      ]
    );
    heroBacking.position.z = -0.095;
    heroGroup.add(heroBacking);

    const applyHeroScale = (aspect: number, studioFactor: number) => {
      const f = computeFrustumAtOrigin(aspect);
      const isPortrait = aspect < 0.85;
      // On mobile portrait, detached Beat 1 canvas takes sleek 4:3 gallery frame in upper half!
      const targetAspect = isPortrait ? 1.28 : 1.72;
      const studioW = isPortrait ? f.width * 0.94 : Math.min(f.width * 0.56, 3.85);
      const studioH = studioW / targetAspect;

      const curW = lerp(f.width * 1.008, studioW, studioFactor);
      const curH = lerp(f.height * 1.008, studioH, studioFactor);

      heroFrontMesh.scale.set(curW, curH, 1);
      heroBacking.scale.set(curW + 0.045 * studioFactor, curH + 0.045 * studioFactor, 1);
      heroUniforms.uPlaneAspect.value = curW / curH;
    };

    applyHeroScale(initW / initH, 0);

    const heroTex = textureLoader.load("/images/bero/hero-laje.jpg", (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      heroUniforms.uTexture.value = tex;
      if (tex.image && tex.image.width && tex.image.height) {
        heroUniforms.uImageAspect.value = tex.image.width / tex.image.height;
      }
      setWebglReady(true);
    });

    const buildGalleryCanvas = (
      imgUrl: string,
      width: number,
      height: number,
      edgeColor: string
    ) => {
      const grp = new THREE.Group();
      const tex = textureLoader.load(imgUrl, (loaded) => {
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      });

      const edgeMat = new THREE.MeshStandardMaterial({
        color: edgeColor,
        roughness: 0.5,
        metalness: 0.18,
      });
      const frontMat = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.4,
        metalness: 0.04,
      });
      const backMat = new THREE.MeshStandardMaterial({
        color: "#1B1714",
        roughness: 0.88,
      });

      const canvasMesh = new THREE.Mesh(
        new THREE.BoxGeometry(width, height, 0.14),
        [edgeMat, edgeMat, edgeMat, edgeMat, frontMat, backMat]
      );
      grp.add(canvasMesh);

      const frameMesh = new THREE.Mesh(
        new THREE.BoxGeometry(width + 0.06, height + 0.06, 0.09),
        new THREE.MeshStandardMaterial({
          color: "#D49B38",
          roughness: 0.34,
          metalness: 0.65,
        })
      );
      frameMesh.position.z = -0.04;
      grp.add(frameMesh);

      return { group: grp, tex };
    };

    // --- 2. CANVAS 2: BÉRO PAINTING DETAIL (Clean lateral margin on 360px/390px mobile!) ---
    const ringsObj = buildGalleryCanvas(
      "/images/bero/hero-rings.jpg",
      isMobileInit ? 1.94 : 3.55,
      isMobileInit ? 1.14 : 2.02,
      "#D94B2B"
    );
    ringsObj.group.position.set(isMobileInit ? 0 : -1.35, isMobileInit ? 0.56 : 0.02, -7.2);
    ringsObj.group.rotation.set(0.03, isMobileInit ? 0.08 : 0.24, -0.01);
    scene.add(ringsObj.group);

    // --- 3. CANVAS 3: CASINHAS DO CANTAGALO (Clean lateral margin on 360px/390px mobile!) ---
    const casinhasObj = buildGalleryCanvas(
      "/images/bero/art-casinhas.jpg",
      isMobileInit ? 2.02 : 3.85,
      isMobileInit ? 1.14 : 2.1,
      "#1D4ED8"
    );
    casinhasObj.group.position.set(isMobileInit ? 0 : 1.3, isMobileInit ? 0.56 : 0.02, -14.2);
    casinhasObj.group.rotation.set(-0.02, isMobileInit ? -0.08 : -0.22, 0.01);
    scene.add(casinhasObj.group);

    // --- 4. SCULPTURAL 3D FLOATING CANTAGALO HOUSE PRISMS ---
    const housePalette = [
      "#D94B2B",
      "#E8A838",
      "#1D4ED8",
      "#145C3E",
      "#C83E6B",
      "#6D28D9",
      "#0D9488",
    ];

    interface FloatingHouse {
      mesh: THREE.Group;
      basePos: THREE.Vector3;
      speed: number;
      phase: number;
      rotSpeed: number;
    }

    const housesGroup = new THREE.Group();
    scene.add(housesGroup);
    const floatingHouses: FloatingHouse[] = [];
    const windowMat = new THREE.MeshBasicMaterial({ color: "#FFE8A8" });
    const houseCount = isMobileInit ? 18 : 28;

    for (let i = 0; i < houseCount; i++) {
      const hGrp = new THREE.Group();
      const bw = 0.2 + ((i * 37) % 100) / 420;
      const bh = 0.25 + ((i * 53) % 100) / 340;
      const bd = 0.2 + ((i * 19) % 100) / 450;
      const col = housePalette[i % housePalette.length];

      const body = new THREE.Mesh(
        new THREE.BoxGeometry(bw, bh, bd),
        new THREE.MeshStandardMaterial({
          color: col,
          roughness: 0.48,
          metalness: 0.08,
        })
      );
      hGrp.add(body);

      const win = new THREE.Mesh(new THREE.PlaneGeometry(bw * 0.22, bh * 0.34), windowMat);
      win.position.set(bw * 0.1, 0.02, bd / 2 + 0.004);
      hGrp.add(win);

      const side = i % 2 === 0 ? 1 : -1;
      const topOrSide = i % 3 === 0;
      const px = isMobileInit
        ? side * (1.2 + ((i * 31) % 100) / 95)
        : topOrSide
          ? (((i * 43) % 100) / 100 - 0.5) * 8.5
          : side * (3.6 + ((i * 31) % 100) / 45);
      const py = isMobileInit
        ? (i % 2 === 0 ? 1.55 : -1.05) + (((i * 23) % 100) / 100 - 0.5) * 0.65
        : topOrSide
          ? (i % 6 === 0 ? 1 : -1) * (1.85 + ((i * 23) % 100) / 120)
          : (((i * 29) % 100) / 100 - 0.5) * 3.8;
      const pz = -1.6 - (i / houseCount) * 15.2;

      hGrp.position.set(px, py, pz);
      hGrp.rotation.set(
        (((i * 17) % 100) / 100 - 0.5) * 0.28,
        (((i * 23) % 100) / 100 - 0.5) * 0.7,
        (((i * 13) % 100) / 100 - 0.5) * 0.15
      );
      hGrp.scale.setScalar(0.001);

      housesGroup.add(hGrp);
      floatingHouses.push({
        mesh: hGrp,
        basePos: new THREE.Vector3(px, py, pz),
        speed: 0.35 + (i % 5) * 0.12,
        phase: i * 0.78,
        rotSpeed: (i % 2 === 0 ? 1 : -1) * (0.06 + (i % 4) * 0.03),
      });
    }

    // --- 5. GOLDEN STUDIO PAINT-DUST MOTES ---
    const dustCount = isMobileInit ? 90 : 160;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 14;
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      dustPositions[i * 3 + 2] = 2.0 - Math.random() * 20;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: "#F3C76B",
      size: 0.036,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    const targetMouse = new THREE.Vector2(0, 0);
    const smoothMouse = new THREE.Vector2(0, 0);
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      targetMouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let currentAspect = initW / initH;
    const onResize = () => {
      const { w, h } = getSize();
      currentAspect = w / h;
      camera.aspect = currentAspect;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, w < 768 ? 1.5 : 2));
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let dampedProgress = 0;
    let animId = 0;
    const clock = new THREE.Clock();
    const lookTarget = new THREE.Vector3();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!inViewRef.current) return;

      const elapsed = clock.getElapsedTime();

      dampedProgress += (progressRef.current - dampedProgress) * 0.095;
      smoothMouse.x += (targetMouse.x - smoothMouse.x) * 0.06;
      smoothMouse.y += (targetMouse.y - smoothMouse.y) * 0.06;

      const p = dampedProgress;
      const isMobile = currentAspect < 0.85;

      const studioFactor = smoothstep(0.02, 0.24, p);
      heroUniforms.uStudioFactor.value = studioFactor;
      heroUniforms.uTime.value = elapsed;
      heroUniforms.uMouse.value.copy(smoothMouse);

      applyHeroScale(currentAspect, studioFactor);

      // Canvas 1 detaches cleanly to right on desktop, or rises gracefully to upper half on mobile!
      const passHero = smoothstep(0.38, 0.56, p);
      heroGroup.position.x = lerp(0, isMobile ? 0 : 1.15, studioFactor) + passHero * (isMobile ? 0 : 2.2);
      heroGroup.position.y =
        lerp(0, isMobile ? 0.62 : 0.02, studioFactor) +
        passHero * (isMobile ? 2.4 : 0.6) +
        Math.sin(elapsed * 0.8) * 0.03 * studioFactor;
      heroGroup.rotation.y =
        lerp(0, isMobile ? -0.07 : -0.22, studioFactor) +
        smoothMouse.x * 0.045 * (0.25 + studioFactor * 0.75);
      heroGroup.rotation.x =
        lerp(0, 0.025, studioFactor) +
        smoothMouse.y * 0.028 * (0.25 + studioFactor * 0.75);

      // Clean 3-Bay Museum Corridor Camera Choreography
      const seg1 = smoothstep(0.0, 0.32, p);
      const seg2 = smoothstep(0.36, 0.62, p);
      const seg3 = smoothstep(0.66, 0.90, p);

      let camX = lerp(0, isMobile ? 0 : -0.45, seg1);
      camX = lerp(camX, isMobile ? 0 : 0.35, seg2);
      camX = lerp(camX, isMobile ? 0 : -0.35, seg3);

      let camY = lerp(0, isMobile ? 0.06 : 0.12, seg1);
      camY = lerp(camY, isMobile ? 0.08 : 0.02, seg2);
      camY = lerp(camY, isMobile ? 0.08 : 0.08, seg3);

      let camZ = lerp(BASE_CAM_Z, isMobile ? 5.65 : 5.65, seg1);
      camZ = lerp(camZ, isMobile ? -1.45 : -2.15, seg2);
      camZ = lerp(camZ, isMobile ? -8.35 : -9.0, seg3);

      camera.position.set(
        camX + smoothMouse.x * 0.14 * studioFactor,
        camY + smoothMouse.y * 0.09 * studioFactor,
        camZ
      );

      let lookX = lerp(0, isMobile ? 0 : 0.3, seg1);
      lookX = lerp(lookX, isMobile ? 0 : -0.45, seg2);
      lookX = lerp(lookX, isMobile ? 0 : 0.45, seg3);

      let lookY = lerp(0, isMobile ? 0.04 : 0.02, seg1);
      lookY = lerp(lookY, isMobile ? 0.04 : 0.02, seg2);
      lookY = lerp(lookY, isMobile ? 0.04 : 0.02, seg3);

      let lookZ = lerp(0, 0, seg1);
      lookZ = lerp(lookZ, -7.2, seg2);
      lookZ = lerp(lookZ, -14.2, seg3);

      lookTarget.set(lookX, lookY, lookZ);
      camera.lookAt(lookTarget);

      // Canvas 2 clears cleanly as we fly into Canvas 3
      const passRings = smoothstep(0.68, 0.84, p);
      ringsObj.group.position.x = (isMobile ? 0 : -1.35) - passRings * (isMobile ? 0 : 2.4);
      ringsObj.group.position.y =
        (isMobile ? 0.56 : 0.02) + passRings * (isMobile ? 2.4 : 0) + Math.sin(elapsed * 0.9 + 1.2) * 0.04;
      ringsObj.group.rotation.y = (isMobile ? 0.07 : 0.24) + smoothMouse.x * 0.05;

      casinhasObj.group.position.x = isMobile ? 0 : 1.3;
      casinhasObj.group.position.y = (isMobile ? 0.56 : 0.02) + Math.cos(elapsed * 0.85 + 2.4) * 0.04;
      casinhasObj.group.rotation.y = (isMobile ? -0.07 : -0.22) + smoothMouse.x * 0.05;

      const houseReveal = smoothstep(0.1, 0.28, p);
      for (let i = 0; i < floatingHouses.length; i++) {
        const fh = floatingHouses[i];
        const s = houseReveal * (0.78 + 0.22 * Math.sin(elapsed * fh.speed + fh.phase));
        fh.mesh.scale.setScalar(Math.max(0.001, s));
        fh.mesh.position.y = fh.basePos.y + Math.sin(elapsed * fh.speed + fh.phase) * 0.14;
        fh.mesh.rotation.y += fh.rotSpeed * 0.007;
      }

      dustMat.opacity = smoothstep(0.08, 0.28, p) * 0.55;
      dustPoints.rotation.y = elapsed * 0.02;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      heroTex.dispose();
      ringsObj.tex.dispose();
      casinhasObj.tex.dispose();
      heroPlaneGeo.dispose();
      heroShaderMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      renderer.dispose();
    };
  }, []);

  const introOpacity = 1 - smoothstep(0.02, 0.14, scrollUi);
  const beat1Opacity = smoothstep(0.17, 0.26, scrollUi) * (1 - smoothstep(0.38, 0.46, scrollUi));
  const beat2Opacity = smoothstep(0.49, 0.57, scrollUi) * (1 - smoothstep(0.68, 0.75, scrollUi));
  const beat3Opacity = smoothstep(0.77, 0.84, scrollUi) * (1 - smoothstep(0.95, 1.0, scrollUi));

  const scrollToBeat = (fraction: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    window.scrollTo({ top: top + scrollable * fraction, behavior: "smooth" });
  };

  const chapters = [
    { label: "01", pos: 0.28, active: scrollUi >= 0.14 && scrollUi < 0.46 },
    { label: "02", pos: 0.58, active: scrollUi >= 0.46 && scrollUi < 0.75 },
    { label: "03", pos: 0.85, active: scrollUi >= 0.75 },
  ];

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-[285vh] w-full bg-[#11100E] md:h-[340vh]"
      aria-label="Béro: Introdução 3D"
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#11100E]">
        {/* Immediate crisp photo fallback before WebGL first frame */}
        <img
          src="/images/bero/hero-laje.jpg"
          alt="Béro pintando na laje do Cantagalo com vista para o Rio de Janeiro"
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-[45%_50%] transition-opacity duration-700 md:object-center ${
            webglReady ? "opacity-0" : "opacity-100"
          }`}
        />

        {/* Real Three.js WebGL Canvas */}
        <div
          ref={canvasHostRef}
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        />

        {/* Delicate feathered scrim ONLY behind the top nav & bottom-left copy */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#11100E]/48 via-[#11100E]/14 to-transparent"
          style={{ opacity: Math.max(0.35, introOpacity) }}
        />
        <div
          className="pointer-events-none absolute inset-0 hidden transition-opacity duration-500 md:block"
          style={{
            opacity: introOpacity,
            background:
              "radial-gradient(ellipse 58% 68% at 14% 88%, rgba(14,12,10,0.68) 0%, rgba(14,12,10,0.34) 52%, rgba(14,12,10,0.0) 100%)",
          }}
        />
        {/* Clean mobile bottom readability scrim (leaves Béro's head & canvas vividly lit above!) */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-[#11100E]/88 via-[#11100E]/48 to-transparent transition-opacity duration-500 md:h-[16vh] md:from-[#11100E]/55 md:via-[#11100E]/12"
          style={{ opacity: introOpacity }}
        />

        {/* Mobile Horizontal 3D Chapter Indicator (40px+ accessible thumb pills) */}
        <div
          className="pointer-events-none absolute inset-x-0 top-[66px] z-20 flex justify-center transition-opacity duration-300 lg:hidden"
          style={{
            opacity: smoothstep(0.12, 0.2, scrollUi) * (1 - smoothstep(0.93, 0.99, scrollUi)),
          }}
        >
          <div className="pointer-events-auto inline-flex items-center gap-1 border border-[#F4EFE6]/16 bg-[#11100E]/80 p-1 backdrop-blur-md">
            {chapters.map((ch) => (
              <button
                key={ch.label}
                onClick={() => scrollToBeat(ch.pos)}
                className={`flex min-h-[40px] min-w-[44px] items-center justify-center px-3 font-catalog text-[11px] tracking-[0.18em] transition-colors ${
                  ch.active
                    ? "bg-[#D94B2B] font-semibold text-[#F4EFE6]"
                    : "text-[#F4EFE6]/60 hover:text-[#F4EFE6]"
                }`}
              >
                {ch.label}
              </button>
            ))}
          </div>
        </div>

        {/* === FRAME 0: ICONIC PHOTO INTRO OVERLAY === */}
        <div
          className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-end pb-6 sm:pb-12 md:pb-14"
          style={{
            opacity: introOpacity,
            transform: `translate3d(0, ${-scrollUi * 110}px, 0)`,
            visibility: introOpacity < 0.02 ? "hidden" : "visible",
          }}
        >
          <div className="container">
            <div className="max-w-md lg:max-w-[500px]">
              <h1 className="font-editorial text-[2.05rem] font-semibold leading-[1.03] tracking-[-0.025em] text-[#F4EFE6] drop-shadow-[0_6px_28px_rgba(0,0,0,0.65)] min-[390px]:text-[2.25rem] sm:text-5xl lg:text-[4.25rem]">
                {t("landing.hero.title_line1")}
                <span className="block italic text-[#F3C76B]">
                  {t("landing.hero.title_line2")}
                </span>
              </h1>

              <p className="mt-3 max-w-md text-[14px] leading-relaxed text-[#F4EFE6]/92 drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)] min-[390px]:text-[14.5px] sm:mt-4 sm:text-[15.5px]">
                {t("landing.hero.subtitle")}
              </p>

              {/* Mobile: full-width thumb-friendly actions; Desktop: inline row */}
              <div className="pointer-events-auto mt-4 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <button
                  onClick={onVisitClick}
                  className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#D94B2B] px-5 py-3.5 text-xs font-semibold tracking-[0.1em] text-[#F4EFE6] uppercase transition-all duration-300 hover:bg-[#E85B3A] hover:shadow-[0_12px_32px_-8px_rgba(217,75,43,0.7)] sm:w-auto sm:px-6"
                >
                  <span>{t("landing.hero.cta_primary")}</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </button>

                <button
                  onClick={() => scrollToBeat(0.28)}
                  className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2 border border-[#F4EFE6]/35 bg-[#11100E]/60 px-5 py-3 text-xs font-medium tracking-[0.1em] text-[#F4EFE6] uppercase backdrop-blur-md transition-all duration-300 hover:border-[#E8A838] hover:bg-[#11100E]/80 sm:w-auto sm:py-3.5"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#E8A838]" />
                  <span>{t("landing.hero.cta_secondary")}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Bottom Scroll Cue (Desktop) */}
          <button
            onClick={() => scrollToBeat(0.28)}
            className="pointer-events-auto absolute bottom-8 right-6 hidden flex-col items-center gap-3 text-[#F4EFE6]/85 transition-colors hover:text-[#E8A838] lg:right-12 lg:flex"
          >
            <span className="font-catalog text-[10px] tracking-[0.22em] uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] [writing-mode:vertical-rl]">
              {t("landing.hero.scroll_hint")}
            </span>
            <span className="relative h-14 w-px overflow-hidden bg-[#F4EFE6]/30">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-bounce bg-gradient-to-b from-[#E8A838] to-[#D94B2B]" />
            </span>
          </button>
        </div>

        {/* === 3D SCROLL BEAT 1: THE ROOFTOP DETACHES === */}
        <div
          className="pointer-events-none absolute inset-0 z-10 flex items-end pb-[max(1.75rem,env(safe-area-inset-bottom))] md:items-center md:pb-0"
          style={{
            opacity: beat1Opacity,
            transform: `translate3d(0, ${(1 - beat1Opacity) * 24}px, 0)`,
            visibility: beat1Opacity < 0.02 ? "hidden" : "visible",
          }}
        >
          <div className="container">
            <div className="max-w-sm border-l-2 border-[#D94B2B] bg-[#11100E]/84 p-5 backdrop-blur-md md:max-w-md md:p-8">
              <p className="font-catalog text-[10.5px] tracking-[0.22em] text-[#E8A838] uppercase">
                {t("landing.hero.beat1_tag")}
              </p>
              <h2 className="font-editorial mt-2 text-2xl font-semibold leading-tight text-[#F4EFE6] md:mt-3 md:text-4xl">
                {t("landing.hero.beat1_title")}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F4EFE6]/84 md:mt-3.5 md:text-base">
                {t("landing.hero.beat1_text")}
              </p>
            </div>
          </div>
        </div>

        {/* === 3D SCROLL BEAT 2: THE CRAFT === */}
        <div
          className="pointer-events-none absolute inset-0 z-10 flex items-end pb-[max(1.75rem,env(safe-area-inset-bottom))] md:items-center md:pb-0"
          style={{
            opacity: beat2Opacity,
            transform: `translate3d(0, ${(1 - beat2Opacity) * 24}px, 0)`,
            visibility: beat2Opacity < 0.02 ? "hidden" : "visible",
          }}
        >
          <div className="container flex md:justify-end">
            <div className="max-w-sm border-l-2 border-[#E8A838] bg-[#11100E]/86 p-5 backdrop-blur-md md:max-w-md md:p-8">
              <p className="font-catalog text-[10.5px] tracking-[0.22em] text-[#E8A838] uppercase">
                {t("landing.hero.beat2_tag")}
              </p>
              <h2 className="font-editorial mt-2 text-2xl font-semibold leading-tight text-[#F4EFE6] md:mt-3 md:text-4xl">
                {t("landing.hero.beat2_title")}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F4EFE6]/84 md:mt-3.5 md:text-base">
                {t("landing.hero.beat2_text")}
              </p>
            </div>
          </div>
        </div>

        {/* === 3D SCROLL BEAT 3: LIVING HOUSES === */}
        <div
          className="pointer-events-none absolute inset-0 z-10 flex items-end pb-[max(1.75rem,env(safe-area-inset-bottom))] md:items-center md:pb-0"
          style={{
            opacity: beat3Opacity,
            transform: `translate3d(0, ${(1 - beat3Opacity) * 24}px, 0)`,
            visibility: beat3Opacity < 0.02 ? "hidden" : "visible",
          }}
        >
          <div className="container">
            <div className="max-w-sm border-l-2 border-[#145C3E] bg-[#11100E]/86 p-5 backdrop-blur-md md:max-w-md md:p-8">
              <p className="font-catalog text-[10.5px] tracking-[0.22em] text-[#4ADE80] uppercase">
                {t("landing.hero.beat3_tag")}
              </p>
              <h2 className="font-editorial mt-2 text-2xl font-semibold leading-tight text-[#F4EFE6] md:mt-3 md:text-4xl">
                {t("landing.hero.beat3_title")}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F4EFE6]/84 md:mt-3.5 md:text-base">
                {t("landing.hero.beat3_text")}
              </p>
              <button
                onClick={onExploreClick}
                className="pointer-events-auto mt-4 inline-flex min-h-[40px] items-center gap-2 font-catalog text-xs tracking-[0.16em] text-[#E8A838] uppercase transition-colors hover:text-[#F4EFE6]"
              >
                <span>↓ {t("nav.story")}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Vertical Chapter Progress Rail (Desktop) */}
        <div
          className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 transition-opacity duration-500 lg:flex"
          style={{
            opacity: smoothstep(0.06, 0.16, scrollUi) * (1 - smoothstep(0.92, 0.99, scrollUi)),
            pointerEvents: scrollUi > 0.08 && scrollUi < 0.96 ? "auto" : "none",
          }}
        >
          {chapters.map((dot) => (
            <button
              key={dot.label}
              onClick={() => scrollToBeat(dot.pos)}
              className="group flex items-center gap-2.5"
              aria-label={`Ir para capítulo ${dot.label}`}
            >
              <span
                className={`font-catalog text-[10px] tracking-[0.2em] transition-colors ${
                  dot.active ? "text-[#E8A838]" : "text-[#F4EFE6]/45 group-hover:text-[#F4EFE6]"
                }`}
              >
                {dot.label}
              </span>
              <span
                className={`block transition-all duration-300 ${
                  dot.active
                    ? "h-6 w-1 bg-[#D94B2B]"
                    : "h-2.5 w-0.5 bg-[#F4EFE6]/35 group-hover:bg-[#E8A838]"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Bottom 4-color Brazilian ribbon transition */}
        <div
          className="bero-ribbon pointer-events-none absolute inset-x-0 bottom-0 z-20 h-1.5 transition-opacity duration-300"
          style={{ opacity: smoothstep(0.86, 0.98, scrollUi) }}
        />
      </div>
    </section>
  );
}
