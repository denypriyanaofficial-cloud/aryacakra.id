import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const GLOBE_RADIUS = 1.8;
const NODE_COUNT = 60;
const ARC_COUNT = 30;

// Lat/lng to 3D vector on sphere
function latLngToVec3(lat, lng, r = GLOBE_RADIUS) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  );
}

// Generate great-circle arc between two points
function createArc(p1, p2, segments = 64) {
  const points = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const v = new THREE.Vector3().lerpVectors(p1, p2, t).normalize().multiplyScalar(GLOBE_RADIUS * 1.05 + Math.sin(Math.PI * t) * 0.35);
    points.push(v);
  }
  return points;
}

export default function GlobeHero() {
  const mountRef = useRef(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const W = el.clientWidth;
    const H = el.clientHeight;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, W / H, 0.1, 100);
    camera.position.set(0, 0.2, 6.5);

    // Globe base — subtle dark sphere
    const globeGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 64, 64);
    const globeMat = new THREE.MeshPhongMaterial({
      color: new THREE.Color('#f8f8fa'),
      emissive: new THREE.Color('#e8eaf0'),
      emissiveIntensity: 0.3,
      transparent: true,
      opacity: 0.92,
      shininess: 20,
    });
    const globe = new THREE.Mesh(globeGeo, globeMat);
    scene.add(globe);

    // Globe wireframe (latitude/longitude lines)
    const wireGeo = new THREE.SphereGeometry(GLOBE_RADIUS + 0.002, 36, 36);
    const wireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#d0d4e8'),
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    scene.add(new THREE.Mesh(wireGeo, wireMat));

    // Glow halo
    const glowGeo = new THREE.SphereGeometry(GLOBE_RADIUS + 0.18, 32, 32);
    const glowMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#f97316'),
      transparent: true,
      opacity: 0.05,
      side: THREE.BackSide,
    });
    scene.add(new THREE.Mesh(glowGeo, glowMat));

    // Outer atmospheric ring
    const atmGeo = new THREE.SphereGeometry(GLOBE_RADIUS + 0.38, 32, 32);
    const atmMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#f97316'),
      transparent: true,
      opacity: 0.025,
      side: THREE.BackSide,
    });
    scene.add(new THREE.Mesh(atmGeo, atmMat));

    // Generate random nodes on surface
    const nodePositions = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      const lat = (Math.random() - 0.5) * 160;
      const lng = (Math.random() - 0.5) * 360;
      nodePositions.push(latLngToVec3(lat, lng));
    }

    // Node dots
    const dotGeo = new THREE.SphereGeometry(0.025, 8, 8);
    nodePositions.forEach((pos) => {
      const isHot = Math.random() > 0.7;
      const mat = new THREE.MeshBasicMaterial({
        color: isHot ? new THREE.Color('#f97316') : new THREE.Color('#94a3b8'),
        transparent: true,
        opacity: isHot ? 0.9 : 0.5,
      });
      const dot = new THREE.Mesh(dotGeo, mat);
      dot.position.copy(pos);
      globe.add(dot);
    });

    // Connection arcs
    const arcGroup = new THREE.Group();
    scene.add(arcGroup);

    const arcObjects = [];
    for (let i = 0; i < ARC_COUNT; i++) {
      const a = nodePositions[Math.floor(Math.random() * nodePositions.length)];
      const b = nodePositions[Math.floor(Math.random() * nodePositions.length)];
      if (a === b) continue;

      const pts = createArc(a, b);
      const curve = new THREE.CatmullRomCurve3(pts);
      const allPts = curve.getPoints(80);

      const isHot = Math.random() > 0.5;
      const color = isHot ? new THREE.Color('#f97316') : new THREE.Color('#64748b');

      // Full arc (dim)
      const fullGeo = new THREE.BufferGeometry().setFromPoints(allPts);
      const fullMat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: isHot ? 0.12 : 0.07 });
      arcGroup.add(new THREE.Line(fullGeo, fullMat));

      // Animated traveling segment
      const segLen = Math.floor(15 + Math.random() * 20);
      const segGeo = new THREE.BufferGeometry().setFromPoints(allPts.slice(0, segLen));
      const segMat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: isHot ? 0.9 : 0.55 });
      const seg = new THREE.Line(segGeo, segMat);
      arcGroup.add(seg);

      arcObjects.push({ seg, segMat, allPts, segLen, progress: Math.random() * allPts.length, speed: 0.3 + Math.random() * 0.5, isHot, color });
    }

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 1.2));
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(5, 3, 5);
    scene.add(dirLight);
    const rimLight = new THREE.DirectionalLight(0xf97316, 0.3);
    rimLight.position.set(-5, -2, -3);
    scene.add(rimLight);

    // Mouse interaction
    let mouseX = 0, mouseY = 0;
    const onMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouseY = -((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    el.addEventListener('mousemove', onMouseMove);

    // Auto-rotate group
    const pivot = new THREE.Group();
    pivot.add(globe);
    pivot.add(arcGroup);
    scene.add(pivot);

    // Resize
    const onResize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize);

    // Animation loop
    let frame;
    let t = 0;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      t += 0.01;

      // Slow auto-rotate
      pivot.rotation.y += 0.0015;
      // Subtle mouse tilt
      pivot.rotation.x += (mouseY * 0.18 - pivot.rotation.x) * 0.03;

      // Animate traveling segments
      arcObjects.forEach(obj => {
        obj.progress += obj.speed;
        if (obj.progress > obj.allPts.length) obj.progress = 0;

        const start = Math.floor(obj.progress);
        const end = Math.min(start + obj.segLen, obj.allPts.length);
        const slice = obj.allPts.slice(start, end);
        if (slice.length < 2) return;

        const newGeo = new THREE.BufferGeometry().setFromPoints(slice);
        obj.seg.geometry.dispose();
        obj.seg.geometry = newGeo;

        // Fade in/out at endpoints
        const frac = obj.progress / obj.allPts.length;
        const fade = Math.sin(frac * Math.PI);
        obj.segMat.opacity = (obj.isHot ? 0.9 : 0.55) * fade;
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="w-full h-full"
      style={{ cursor: 'grab' }}
    />
  );
}