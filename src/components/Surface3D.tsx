"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Surface3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // --------------------------------------------------
    // Scene
    // --------------------------------------------------

    const scene = new THREE.Scene();

    const width = container.clientWidth;
    const height = container.clientHeight;

    // --------------------------------------------------
    // Camera
    // Farther away so the complete surface is visible.
    // --------------------------------------------------

    const camera = new THREE.PerspectiveCamera(
      27,
      width / height,
      0.1,
      100
    );

    const defaultCamera = {
      x: 12.5,
      y: 8.5,
      z: 13.8,
    };

    camera.position.set(
      defaultCamera.x,
      defaultCamera.y,
      defaultCamera.z
    );

    camera.lookAt(0, 0.65, 0);

    // --------------------------------------------------
    // Renderer
    // --------------------------------------------------

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 2)
    );

    renderer.setSize(width, height);

    renderer.setClearColor(
      0x000000,
      0
    );

    renderer.outputColorSpace =
      THREE.SRGBColorSpace;

    container.appendChild(
      renderer.domElement
    );

    // --------------------------------------------------
    // Gaussian surface
    // z = e^(-(x² + y²))
    //
    // Three.js coordinates:
    // X = horizontal
    // Y = height
    // Z = depth
    // --------------------------------------------------

    const size = 5.8;
    const segments = 54;

    const vertices: number[] = [];
    const indices: number[] = [];

    for (
      let row = 0;
      row <= segments;
      row++
    ) {
      for (
        let column = 0;
        column <= segments;
        column++
      ) {
        const x =
          -size / 2 +
          (column / segments) * size;

        const z =
          -size / 2 +
          (row / segments) * size;

        const mountainHeight =
          2.3 *
          Math.exp(
            -0.55 *
              (x * x + z * z)
          );

        vertices.push(
          x,
          mountainHeight + 0.02,
          z
        );
      }
    }

    for (
      let row = 0;
      row < segments;
      row++
    ) {
      for (
        let column = 0;
        column < segments;
        column++
      ) {
        const a =
          row * (segments + 1) +
          column;

        const b = a + 1;

        const c =
          a + (segments + 1);

        const d = c + 1;

        indices.push(a, c, b);
        indices.push(b, c, d);
      }
    }

    const geometry =
      new THREE.BufferGeometry();

    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(
        vertices,
        3
      )
    );

    geometry.setIndex(indices);

    geometry.computeVertexNormals();

    // --------------------------------------------------
    // Main mountain
    // --------------------------------------------------

    const surfaceMaterial =
      new THREE.MeshStandardMaterial({
        color: 0x1267e8,
        roughness: 0.48,
        metalness: 0.03,
        side: THREE.DoubleSide,
      });

    const surface =
      new THREE.Mesh(
        geometry,
        surfaceMaterial
      );

    scene.add(surface);

    // --------------------------------------------------
    // Wireframe overlay
    // --------------------------------------------------

    const wireGeometry =
      geometry.clone();

    const wireMaterial =
      new THREE.MeshBasicMaterial({
        color: 0x73c8ff,
        wireframe: true,
        transparent: true,
        opacity: 0.32,
      });

    const wireframe =
      new THREE.Mesh(
        wireGeometry,
        wireMaterial
      );

    wireframe.position.y = 0.008;

    scene.add(wireframe);

    // --------------------------------------------------
    // Background grid
    //
    // Slightly larger than the mountain surface.
    // Entire grid remains visible.
    // --------------------------------------------------

    const grid = new THREE.GridHelper(
      7.2,
      22,
      0x1b5799,
      0x102947
    );

    grid.position.y = 0;

    scene.add(grid);

    // --------------------------------------------------
    // Lighting
    // --------------------------------------------------

    const ambient =
      new THREE.AmbientLight(
        0xffffff,
        1.5
      );

    scene.add(ambient);

    const keyLight =
      new THREE.DirectionalLight(
        0xffffff,
        1.55
      );

    keyLight.position.set(
      -3,
      7,
      5
    );

    scene.add(keyLight);

    const blueLight =
      new THREE.DirectionalLight(
        0x268cff,
        1.25
      );

    blueLight.position.set(
      6,
      3,
      -5
    );

    scene.add(blueLight);

    const rimLight =
      new THREE.DirectionalLight(
        0x70d9ff,
        0.75
      );

    rimLight.position.set(
      -4,
      4,
      -6
    );

    scene.add(rimLight);

    // --------------------------------------------------
    // Mouse interaction
    //
    // Surface and grid remain fixed.
    // Only camera position changes slightly.
    // --------------------------------------------------

    let targetX = defaultCamera.x;
    let targetY = defaultCamera.y;
    let targetZ = defaultCamera.z;

    const handlePointerMove = (
      event: PointerEvent
    ) => {
      const rect =
        container.getBoundingClientRect();

      const mouseX =
        (
          event.clientX -
          rect.left
        ) /
          rect.width -
        0.5;

      const mouseY =
        (
          event.clientY -
          rect.top
        ) /
          rect.height -
        0.5;

      targetX =
        defaultCamera.x +
        mouseX * 0.65;

      targetY =
        defaultCamera.y -
        mouseY * 0.35;

      targetZ =
        defaultCamera.z -
        mouseX * 0.35;
    };

    const handlePointerLeave = () => {
      targetX = defaultCamera.x;
      targetY = defaultCamera.y;
      targetZ = defaultCamera.z;
    };

    container.addEventListener(
      "pointermove",
      handlePointerMove
    );

    container.addEventListener(
      "pointerleave",
      handlePointerLeave
    );

    // --------------------------------------------------
    // Animation loop
    // No automatic rotation.
    // --------------------------------------------------

    let animationFrameId = 0;

    const animate = () => {
      animationFrameId =
        requestAnimationFrame(
          animate
        );

      camera.position.x +=
        (targetX -
          camera.position.x) *
        0.035;

      camera.position.y +=
        (targetY -
          camera.position.y) *
        0.035;

      camera.position.z +=
        (targetZ -
          camera.position.z) *
        0.035;

      camera.lookAt(
        0,
        0.65,
        0
      );

      renderer.render(
        scene,
        camera
      );
    };

    animate();

    // --------------------------------------------------
    // Resize
    // --------------------------------------------------

    const handleResize = () => {
      const newWidth =
        container.clientWidth;

      const newHeight =
        container.clientHeight;

      if (
        newWidth === 0 ||
        newHeight === 0
      ) {
        return;
      }

      camera.aspect =
        newWidth /
        newHeight;

      camera.updateProjectionMatrix();

      renderer.setSize(
        newWidth,
        newHeight
      );
    };

    window.addEventListener(
      "resize",
      handleResize
    );

    // --------------------------------------------------
    // Cleanup
    // --------------------------------------------------

    return () => {
      cancelAnimationFrame(
        animationFrameId
      );

      window.removeEventListener(
        "resize",
        handleResize
      );

      container.removeEventListener(
        "pointermove",
        handlePointerMove
      );

      container.removeEventListener(
        "pointerleave",
        handlePointerLeave
      );

      geometry.dispose();
      wireGeometry.dispose();

      surfaceMaterial.dispose();
      wireMaterial.dispose();

      renderer.dispose();

      if (
        renderer.domElement.parentNode ===
        container
      ) {
        container.removeChild(
          renderer.domElement
        );
      }
    };
  }, []);

  return (
    <div className="relative h-[520px] w-full">
      <div
        ref={containerRef}
        className="absolute inset-0 cursor-crosshair"
      />

      <div className="pointer-events-none absolute bottom-6 left-6">
        <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
          Numerical Surface
        </p>

        <p className="mt-2 font-mono text-sm text-zinc-300">
          z = e
          <sup>-(x² + y²)</sup>
        </p>
      </div>
    </div>
  );
}