import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Pause, Play, RotateCcw, ChevronUp, ChevronDown } from "lucide-react";
import { ORBIT_NODES, type OrbitNode, type TabId } from "@/hubData";
import { cn } from "@/utils";

interface Props {
  activeTab: TabId;
  dark: boolean;
  onSelectNode: (tab: TabId) => void;
}

export function ThreeOrbitStage({ activeTab, dark, onSelectNode }: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [autoSpin, setAutoSpin] = useState(true);
  const [compact, setCompact] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [labelPositions, setLabelPositions] = useState<
    Array<{ id: string; label: string; color: string; tab: TabId; x: number; y: number; visible: boolean; depth: number }>
  >([]);

  const stateRef = useRef({
    autoSpin: true,
    targetYaw: 0.45,
    targetPitch: 0.25,
    yaw: 0.45,
    pitch: 0.25,
    dragging: false,
    lastX: 0,
    lastY: 0,
    downX: 0,
    downY: 0,
    dark,
    activeTab,
  });

  useEffect(() => {
    stateRef.current.autoSpin = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    stateRef.current.dark = dark;
  }, [dark]);

  useEffect(() => {
    stateRef.current.activeTab = activeTab;
    const node = ORBIT_NODES.find((n) => n.tab === activeTab);
    if (node) {
      stateRef.current.targetYaw = Math.PI / 2 - node.angle;
      stateRef.current.targetPitch = node.y > 0 ? 0.14 : 0.34;
    }
  }, [activeTab]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, el.clientWidth / el.clientHeight, 0.1, 100);
    camera.position.set(0, 0.3, 7.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(el.clientWidth, el.clientHeight);
    el.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambient);
    const keyLight = new THREE.PointLight(0xff5a36, 4.5, 20);
    keyLight.position.set(4, 3, 5);
    scene.add(keyLight);
    const fillLight = new THREE.PointLight(0x3b82f6, 3.5, 20);
    fillLight.position.set(-4, -2, 4);
    scene.add(fillLight);

    // Master rotating universe group
    const rig = new THREE.Group();
    scene.add(rig);

    // Central geodesic core (solid + wireframe)
    const coreGroup = new THREE.Group();
    rig.add(coreGroup);

    const coreGeo = new THREE.IcosahedronGeometry(0.88, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xee3d1c,
      emissive: 0xee3d1c,
      emissiveIntensity: 0.28,
      roughness: 0.25,
      metalness: 0.65,
      flatShading: true,
      transparent: true,
      opacity: 0.85,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreGroup.add(coreMesh);

    const wireGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.06, 1));
    const wireMat = new THREE.LineBasicMaterial({ color: 0xff6b4a, transparent: true, opacity: 0.55 });
    const coreWire = new THREE.LineSegments(wireGeo, wireMat);
    coreGroup.add(coreWire);

    // Orbital Rings
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.42, 0.012, 16, 120),
      new THREE.MeshBasicMaterial({ color: 0x6b7280, transparent: true, opacity: 0.32 })
    );
    ring1.rotation.x = Math.PI / 2.15;
    ring1.rotation.y = 0.14;
    rig.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.68, 0.01, 16, 120),
      new THREE.MeshBasicMaterial({ color: 0x6b7280, transparent: true, opacity: 0.22 })
    );
    ring2.rotation.x = Math.PI / 1.88;
    ring2.rotation.y = -0.18;
    rig.add(ring2);

    // Background 3D Starfield
    const starCount = 160;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 3.6 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.cos(phi) * 0.55;
      starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({ color: 0x9ca3af, size: 0.055, transparent: true, opacity: 0.55 });
    const starField = new THREE.Points(starGeo, starMat);
    rig.add(starField);

    // 5 Pillar Orbital Planet Nodes + Connection Beams + Traveling Pulses
    const nodeEntries: Array<{
      meta: OrbitNode;
      mesh: THREE.Mesh;
      halo: THREE.Mesh;
      beam: THREE.Line;
      pulse: THREE.Mesh;
    }> = [];

    for (const meta of ORBIT_NODES) {
      const col = new THREE.Color(meta.color);
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 32, 32),
        new THREE.MeshStandardMaterial({
          color: col,
          emissive: col,
          emissiveIntensity: 0.45,
          roughness: 0.2,
          metalness: 0.35,
        })
      );
      mesh.userData = { nodeId: meta.id, tab: meta.tab };

      const halo = new THREE.Mesh(
        new THREE.SphereGeometry(0.37, 24, 24),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.14 })
      );
      mesh.add(halo);
      rig.add(mesh);

      const beamGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(1, 0, 0)]);
      const beam = new THREE.Line(
        beamGeo,
        new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.38 })
      );
      rig.add(beam);

      const pulse = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 12, 12),
        new THREE.MeshBasicMaterial({ color: col })
      );
      rig.add(pulse);

      nodeEntries.push({ meta, mesh, halo, beam, pulse });
    }

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const getHitNode = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(nodeEntries.map((e) => e.mesh), false);
      return hits.length > 0 ? (hits[0].object.userData as { nodeId: string; tab: TabId }) : null;
    };

    const onPointerDown = (e: PointerEvent) => {
      stateRef.current.dragging = true;
      stateRef.current.lastX = e.clientX;
      stateRef.current.lastY = e.clientY;
      stateRef.current.downX = e.clientX;
      stateRef.current.downY = e.clientY;
      renderer.domElement.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (stateRef.current.dragging) {
        const dx = e.clientX - stateRef.current.lastX;
        const dy = e.clientY - stateRef.current.lastY;
        stateRef.current.targetYaw += dx * 0.008;
        stateRef.current.targetPitch = Math.max(-0.75, Math.min(0.75, stateRef.current.targetPitch + dy * 0.006));
        stateRef.current.lastX = e.clientX;
        stateRef.current.lastY = e.clientY;
        return;
      }
      const hit = getHitNode(e.clientX, e.clientY);
      setHoveredId(hit ? hit.nodeId : null);
      renderer.domElement.style.cursor = hit ? "pointer" : "grab";
    };

    const onPointerUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - stateRef.current.downX, e.clientY - stateRef.current.downY);
      stateRef.current.dragging = false;
      if (moved < 6) {
        const hit = getHitNode(e.clientX, e.clientY);
        if (hit) {
          setAutoSpin(false);
          onSelectNode(hit.tab);
        }
      }
    };

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerup", onPointerUp);

    const resizeObserver = new ResizeObserver(() => {
      if (!el) return;
      const w = Math.max(1, el.clientWidth);
      const h = Math.max(1, el.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(el);

    let rafId = 0;
    let frameCount = 0;
    const clock = new THREE.Clock();
    const tmpVec = new THREE.Vector3();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (stateRef.current.autoSpin && !stateRef.current.dragging) {
        stateRef.current.targetYaw += 0.0028;
      }
      stateRef.current.yaw += (stateRef.current.targetYaw - stateRef.current.yaw) * 0.075;
      stateRef.current.pitch += (stateRef.current.targetPitch - stateRef.current.pitch) * 0.075;

      rig.rotation.y = stateRef.current.yaw;
      rig.rotation.x = stateRef.current.pitch;

      coreGroup.rotation.y = t * 0.48;
      coreGroup.rotation.x = Math.sin(t * 0.5) * 0.25;
      starField.rotation.y = -t * 0.04;

      // Adapt star/ring opacity for light vs dark mode
      starMat.opacity = stateRef.current.dark ? 0.55 : 0.35;
      (ring1.material as THREE.MeshBasicMaterial).opacity = stateRef.current.dark ? 0.3 : 0.22;

      const w = el.clientWidth;
      const h = el.clientHeight;
      const nextLabels: typeof labelPositions = [];

      nodeEntries.forEach((entry, idx) => {
        const { meta, mesh, halo, beam, pulse } = entry;
        const a = meta.angle + t * 0.16;
        const x = Math.cos(a) * meta.radius;
        const z = Math.sin(a) * meta.radius;
        const y = meta.y + Math.sin(t * 1.3 + idx) * 0.12;
        mesh.position.set(x, y, z);

        const isActive = stateRef.current.activeTab === meta.tab;
        const targetScale = isActive ? 1.28 : 1.0;
        mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
        (halo.material as THREE.MeshBasicMaterial).opacity = isActive ? 0.28 : 0.12;

        // Update beam end point
        const posArr = beam.geometry.attributes.position as THREE.BufferAttribute;
        posArr.setXYZ(1, x, y, z);
        posArr.needsUpdate = true;
        (beam.material as THREE.LineBasicMaterial).opacity = isActive ? 0.8 : 0.3;

        // Traveling signal pulse along beam
        const p = (t * 0.55 + idx * 0.21) % 1;
        pulse.position.set(x * p, y * p, z * p);

        // Project 3D world position to 2D overlay label
        mesh.getWorldPosition(tmpVec);
        tmpVec.project(camera);
        nextLabels.push({
          id: meta.id,
          label: meta.label,
          color: meta.color,
          tab: meta.tab,
          x: (tmpVec.x * 0.5 + 0.5) * w,
          y: (-tmpVec.y * 0.5 + 0.5) * h,
          visible: tmpVec.z < 1,
          depth: tmpVec.z,
        });
      });

      renderer.render(scene, camera);

      frameCount++;
      if (frameCount % 2 === 0) {
        setLabelPositions(nextLabels);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      renderer.dispose();
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, [onSelectNode]);

  const activeNode = ORBIT_NODES.find((n) => n.tab === activeTab);

  return (
    <section className="relative overflow-hidden rounded-2xl border border-border bg-card">
      <div
        ref={containerRef}
        className={cn("w-full transition-[height] duration-300", compact ? "h-[160px]" : "h-[300px] sm:h-[330px]")}
      />

      {/* Interactive 3D projected labels */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {labelPositions.map((lp) => {
          if (!lp.visible) return null;
          const isActive = activeTab === lp.tab;
          const isHover = hoveredId === lp.id;
          return (
            <button
              key={lp.id}
              onClick={() => {
                setAutoSpin(false);
                onSelectNode(lp.tab);
              }}
              style={{
                transform: `translate(-50%, 16px) translate(${lp.x}px, ${lp.y}px)`,
                opacity: Math.max(0.5, Math.min(1, 1.35 - lp.depth * 0.65)),
                borderColor: isActive || isHover ? lp.color : undefined,
              }}
              className={cn(
                "pointer-events-auto absolute top-0 left-0 flex items-center gap-1.5 rounded-lg border border-border bg-card/85 px-2.5 py-1 text-xs font-semibold text-foreground shadow-sm backdrop-blur-md transition-colors hover:bg-accent cursor-pointer",
                isActive && "ring-1 ring-primary"
              )}
            >
              <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: lp.color }} />
              {lp.label}
            </button>
          );
        })}
      </div>

      {/* Top left badge */}
      <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2">
        <span className="rounded-lg border border-border bg-card/85 px-2.5 py-1 text-xs font-semibold text-foreground backdrop-blur-md">
          Three.js WebGL 3D Yörünge
        </span>
        <span className="hidden md:inline-block rounded-lg border border-border bg-card/75 px-2.5 py-1 text-xs text-muted-foreground backdrop-blur-md">
          Sürükle &amp; döndür • Küreye tıklayıp modüle geç
        </span>
      </div>

      {/* Top right 3D controls */}
      <div className="absolute top-3 right-3 flex items-center gap-1.5">
        <button
          onClick={() => setAutoSpin((s) => !s)}
          className="inline-flex items-center gap-1 rounded-lg border border-border bg-card/85 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur-md hover:bg-accent cursor-pointer"
        >
          {autoSpin ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {autoSpin ? "Durdur" : "Döndür"}
        </button>
        <button
          onClick={() => {
            stateRef.current.targetYaw = 0.45;
            stateRef.current.targetPitch = 0.25;
            setAutoSpin(true);
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-border bg-card/85 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur-md hover:bg-accent cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Sıfırla
        </button>
        <button
          onClick={() => setCompact((c) => !c)}
          className="inline-flex items-center gap-1 rounded-lg border border-border bg-card/85 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur-md hover:bg-accent cursor-pointer"
        >
          {compact ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          {compact ? "Genişlet" : "Küçült"}
        </button>
      </div>

      {/* Bottom status */}
      <div className="pointer-events-none absolute bottom-3 right-3 hidden sm:block">
        <span className="rounded-lg border border-border bg-card/85 px-2.5 py-1 font-mono text-xs text-muted-foreground backdrop-blur-md">
          Odak: {activeNode ? `${activeNode.label} (${activeNode.sub})` : "Tüm Ekosistem"}
        </span>
      </div>
    </section>
  );
}
