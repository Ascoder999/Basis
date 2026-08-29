"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

// A rolling wireframe terrain, standing in for a live yield-curve surface.
// Height is driven by a handful of overlaid sine waves rather than an
// external noise library, so the motion stays readable and controllable —
// it should look like a chart, not like smoke.
function heightAt(x: number, y: number, t: number) {
  return (
    Math.sin(x * 0.35 + t * 0.6) * 1.1 +
    Math.cos(y * 0.28 - t * 0.4) * 0.9 +
    Math.sin((x + y) * 0.18 + t * 0.25) * 0.6 +
    Math.sin(x * 0.9 - y * 0.6 + t * 0.8) * 0.18
  );
}

const COLOR_LOW = new THREE.Color("#11151D");
const COLOR_MID = new THREE.Color("#8A7440");
const COLOR_HIGH = new THREE.Color("#37B893");

export default function Hero3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isSmall = window.innerWidth < 768;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b0e13, 0.045);

    const camera = new THREE.PerspectiveCamera(
      42,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 6.2, 11.5);
    camera.lookAt(0, -0.6, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    // --- Terrain -----------------------------------------------------
    const segments = isSmall ? 46 : 72;
    const size = 26;
    const geometry = new THREE.PlaneGeometry(size, size, segments, segments);
    geometry.rotateX(-Math.PI / 2.35);

    const posAttr = geometry.attributes.position as THREE.BufferAttribute;
    const vertexCount = posAttr.count;
    const colors = new Float32Array(vertexCount * 3);
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const baseX = new Float32Array(vertexCount);
    const baseZ = new Float32Array(vertexCount);
    for (let i = 0; i < vertexCount; i++) {
      baseX[i] = posAttr.getX(i);
      baseZ[i] = posAttr.getZ(i);
    }

    const wireMaterial = new THREE.MeshBasicMaterial({
      vertexColors: true,
      wireframe: true,
      transparent: true,
      opacity: 0.85,
    });
    const terrain = new THREE.Mesh(geometry, wireMaterial);
    scene.add(terrain);

    const fillMaterial = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
    });
    const terrainFill = new THREE.Mesh(geometry, fillMaterial);
    scene.add(terrainFill);

    function updateTerrain(t: number) {
      const tmpColor = new THREE.Color();
      for (let i = 0; i < vertexCount; i++) {
        const x = baseX[i];
        const zPlane = baseZ[i];
        const h = heightAt(x, zPlane, t);
        posAttr.setY(i, h);

        const n = THREE.MathUtils.clamp((h + 1.6) / 3.2, 0, 1);
        if (n < 0.5) {
          tmpColor.copy(COLOR_LOW).lerp(COLOR_MID, n / 0.5);
        } else {
          tmpColor.copy(COLOR_MID).lerp(COLOR_HIGH, (n - 0.5) / 0.5);
        }
        colors[i * 3] = tmpColor.r;
        colors[i * 3 + 1] = tmpColor.g;
        colors[i * 3 + 2] = tmpColor.b;
      }
      posAttr.needsUpdate = true;
      (geometry.attributes.color as THREE.BufferAttribute).needsUpdate = true;
      geometry.computeVertexNormals();
    }

    updateTerrain(0);

    // --- Sparse particle field (depth cue) ---------------------------
    const particleCount = isSmall ? 90 : 160;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 34;
      particlePositions[i * 3 + 1] = Math.random() * 8 + 1;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 34;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );
    const particleMaterial = new THREE.PointsMaterial({
      color: 0xede9df,
      size: 0.035,
      transparent: true,
      opacity: 0.35,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // --- Interaction ---------------------------------------------------
    let mouseX = 0;
    let mouseY = 0;
    function handlePointerMove(e: PointerEvent) {
      const rect = mount!.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    }
    mount.addEventListener("pointermove", handlePointerMove);

    function handleResize() {
      if (!mount) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    }
    window.addEventListener("resize", handleResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    function renderFrame() {
      const t = clock.getElapsedTime();
      updateTerrain(t * 0.55);
      terrain.rotation.y = t * 0.02;
      terrainFill.rotation.y = terrain.rotation.y;
      particles.rotation.y = t * 0.008;

      camera.position.x += (mouseX * 1.4 - camera.position.x + 0) * 0.02;
      camera.position.y += (6.2 - mouseY * 0.6 - camera.position.y) * 0.02;
      camera.lookAt(0, -0.6, 0);

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderFrame);
    }

    if (prefersReducedMotion) {
      updateTerrain(2.4);
      renderer.render(scene, camera);
    } else {
      renderFrame();
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      mount?.removeEventListener("pointermove", handlePointerMove);
      geometry.dispose();
      wireMaterial.dispose();
      fillMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0"
      aria-hidden="true"
      role="presentation"
    />
  );
}
