"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import * as T from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { addShipBays } from "./ShipBays";
import Link from "next/link";
import { Canvas, type RootState } from "@react-three/fiber";
import { RoomNavigation } from "./RoomNavigation";
import { useMotionPreference } from "@/lib/motion-preference";

export default function ShowroomViewport({ onConsole, onBay }: { onConsole: () => void; onBay: (bay: string) => void }) {
  const host = useRef<HTMLDivElement>(null);
  const [hint, setHint] = useState("Explore the bridge · click its console or corridor door");
  const navigate = useRef<(view: string) => void>(() => {});
  const fiberState = useRef<RootState | null>(null);
  const [canvasReady, setCanvasReady] = useState(false);
  const connectCanvas = useCallback((state: RootState) => { fiberState.current = state; setCanvasReady(true); }, []);
  const [activeRoom, setActiveRoom] = useState("ship");
  const reduceMotion = useMotionPreference();
  const reduceMotionRef = useRef(reduceMotion);
  useEffect(() => { reduceMotionRef.current = reduceMotion; if(host.current) host.current.dataset.motion = reduceMotion ? "reduced" : "normal"; }, [reduceMotion]);
  const [modelStatus, setModelStatus] = useState("loading");
  useEffect(() => {
    const root = fiberState.current;
    if (!root) return;
    const element = host.current!;
    const { scene, gl: renderer } = root;
    scene.background = new T.Color("#07060d");
    const disposeBays = addShipBays(scene);
    const camera = root.camera as T.PerspectiveCamera;
    camera.position.set(13, 10, 15);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFShadowMap;
    renderer.domElement.className = "showroom-canvas";
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.target.set(0, 1, -2);
    controls.minDistance = 5; controls.maxDistance = 90;
    scene.add(new T.HemisphereLight("#dcd9ff", "#39324e", 1.85));
    const light = new T.DirectionalLight("#e3eaff", 2.4);
    light.castShadow = true;
    light.shadow.mapSize.set(2048, 2048);
    Object.assign(light.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 0.5, far: 65 });
    light.shadow.normalBias = 0.035;
    light.position.set(5, 10, 10); scene.add(light);
    const rim = new T.DirectionalLight("#a78bfa", 1.2);
    rim.position.set(-12, 9, -14); scene.add(rim);
    const cyanLight = new T.PointLight("#38bdf8", 65, 24);
    cyanLight.position.set(-4, 5, -3); scene.add(cyanLight);
    const violetLight = new T.PointLight("#a78bfa", 55, 24);
    violetLight.position.set(5, 4, 3); scene.add(violetLight);
    // Modular service deck: visible panel joints and edge-mounted lighting.
    const detailGeometry = new T.BoxGeometry(1, 1, 1);
    const deckMaterial = new T.MeshStandardMaterial({ color: "#211d32", metalness: 0.5, roughness: 0.55 });
    const trimMaterial = new T.MeshStandardMaterial({ color: "#38bdf8", emissive: "#38bdf8", emissiveIntensity: 1.2 });
    for (let x = -5; x <= 5; x += 2) {
      for (let z = -2; z <= 2; z += 2) {
        const panel = new T.Mesh(detailGeometry, deckMaterial);
        panel.position.set(x, 0.16, z); panel.scale.set(1.94, 0.035, 1.94); scene.add(panel);
      }
    }
    for (const x of [-5.8, 5.8]) {
      for (let z = -2.5; z < 3; z += 1.4) {
        const strip = new T.Mesh(detailGeometry, trimMaterial);
        strip.position.set(x, 0.2, z); strip.scale.set(0.045, 0.025, 0.85); scene.add(strip);
      }
    }
    let seed = 73;
    const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    // Render stars as the sky itself, never as objects the camera can enter.
    const skyCanvas = document.createElement("canvas");
    skyCanvas.width = 4096; skyCanvas.height = 2048;
    const skyContext = skyCanvas.getContext("2d")!;
    skyContext.fillStyle = "#07060d"; skyContext.fillRect(0, 0, 4096, 2048);
    for (let i = 0; i < 5000; i++) {
      const x = random() * 4096, y = random() * 2048;
      const size = random() > 0.94 ? 2 : 1;
      skyContext.fillStyle = random() > 0.5 ? "#f2eeff" : "#c4b5fd";
      skyContext.fillRect(x, y, size, size);
    }
    const skyTexture = new T.CanvasTexture(skyCanvas);
    skyTexture.mapping = T.EquirectangularReflectionMapping;
    skyTexture.colorSpace = T.SRGBColorSpace;
    scene.background = skyTexture;
    let active = true;
    let model: T.Group | undefined;
    let mixer: T.AnimationMixer | undefined;
    let actuatorRod: T.Object3D | undefined;
    let actuatorStroke = 0;
    let door: T.Object3D | undefined;
    let doorClosedX = 0;
    let doorClosedY = 0;
    let doorOpen = false;
    const reducedMotion = { get matches() { return reduceMotionRef.current; } };
    new GLTFLoader().load("/assets/starship_architecture.glb", gltf => {
      if (!active) {
        gltf.scene.traverse(object => {
          if (object instanceof T.Mesh) {
            object.geometry.dispose();
            (Array.isArray(object.material) ? object.material : [object.material]).forEach(material => material.dispose());
          }
        });
        return;
      }
      model = gltf.scene; model.rotation.x = Math.PI / 2;
      model.traverse(o => {
        if (o instanceof T.Mesh) {
          o.castShadow = true;
          o.receiveShadow = true;
          const originals = Array.isArray(o.material) ? o.material : [o.material];
          const materials = originals.map(material => material.clone());
          o.material = Array.isArray(o.material) ? materials : materials[0];
          originals.forEach(material => material.dispose());
          for (const m of materials) {
            if (m instanceof T.MeshStandardMaterial) {
              // Preserve the authored Blender palette; lift only unlit dark metal.
              if (m.emissiveIntensity < 0.1) {
                m.color.lerp(new T.Color("#38354c"), 0.18);
                m.emissive.set("#211b35");
                m.emissiveIntensity = 0.16;
              }
              m.metalness = Math.min(m.metalness, 0.65);
            }
          }
        }
      });
      model.traverse(object => { if (/Mechanical[ _]door[ _]panel/i.test(object.name)) door = object; });
      model.traverse(object => { if (/Mechanical[ _]actuator[ _]rod/i.test(object.name)) actuatorRod = object; });
      doorClosedX = door?.position.x ?? 0;
      if (door instanceof T.Mesh) {
        const materials = Array.isArray(door.material) ? door.material : [door.material];
        materials.forEach(material => {
          if (material instanceof T.MeshStandardMaterial) {
            material.color.set("#49405e"); material.emissive.set("#a78bfa"); material.emissiveIntensity = 0.065;
          }
        });
      }
      doorClosedY = door?.position.y ?? 0;
      if (door) {
        // A vertical pocket sits above the opening, clear of the side walls.
        const pocket = new T.Mesh(new T.BoxGeometry(3.3, 0.45, 0.45), new T.MeshStandardMaterial({ color: "#181526", metalness: 0.6, roughness: 0.45 }));
        pocket.name = "Airlock overhead pocket";
        pocket.castShadow = true; pocket.receiveShadow = true;
        pocket.position.set(doorClosedX, doorClosedY, -2.72);
        model.add(pocket);
      }
      if (gltf.animations.length) {
        mixer = new T.AnimationMixer(model);
        gltf.animations.forEach(clip => mixer!.clipAction(clip).play());
      }
      scene.add(model); controls.update(); renderer.render(scene, camera); setModelStatus("ready");
    }, undefined, () => { if(active) setModelStatus("error"); });
    let cameraTravel: { position: T.Vector3; target: T.Vector3 } | null = null;
    controls.addEventListener("start", () => { cameraTravel = null; });
    const navigateTo = (view: string) => {
      const bayViews: Record<string, [number, number, number]> = { research: [-10, 0, 0], analysis: [10, 0, 0], portfolio: [0, 0, 9] };
      if (bayViews[view]) {
        const [x,,z] = bayViews[view];
        camera.position.set(x + 7, 7, z + 10);
        controls.target.set(x, 1, z); controls.update();
        setHint(`${view} bay · architectural preview · agent runtime not connected`); onBay(view); return;
      }
      if (view === "ship") { camera.position.set(23, 24, 30); controls.target.set(0, 0, 1); controls.update(); return; }
      if (view === "actuator") { camera.position.set(-10, 5, -9); controls.target.set(-3.7, 1.5, -6); controls.update(); return; }
      if (view === "cycle") { if (mixer) { mixer.timeScale = mixer.timeScale ? 0 : 1; setHint(mixer.timeScale ? "Actuator demonstration running" : "Actuator demonstration paused"); } return; }
      if (view === "door") { doorOpen = !doorOpen; setHint(doorOpen ? "Airlock opening · demonstration" : "Airlock closing · demonstration"); return; }
      if (view === "corridor") { camera.position.set(0, 6, -16); controls.target.set(0, 1, -7); }
      else { camera.position.set(13, 10, 15); controls.target.set(0, 1, -2); }
      controls.update();
    };
    const resize = () => { const r = element.getBoundingClientRect(); renderer.setSize(r.width, r.height); camera.aspect = r.width / r.height; camera.updateProjectionMatrix(); controls.update(); renderer.render(scene, camera); };
    navigate.current = view => {
      if (["ship","research","analysis","portfolio"].includes(view)) setActiveRoom(view);
      const previousPosition = camera.position.clone();
      const previousTarget = controls.target.clone();
      navigateTo(view);
      if (view === "door" || view === "cycle" || reducedMotion.matches) return;
      cameraTravel = { position: camera.position.clone(), target: controls.target.clone() };
      camera.position.copy(previousPosition); controls.target.copy(previousTarget); controls.update();
    };
    const observer = new ResizeObserver(resize); observer.observe(element); resize();
    const ray = new T.Raycaster();
    const pick = (e: PointerEvent) => {
      if (!model) return;
      const r = renderer.domElement.getBoundingClientRect();
      ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1, 1-(e.clientY-r.top)/r.height*2), camera);
      return ray.intersectObjects(scene.children, true).find(hit => hit.object instanceof T.Mesh);
    };
    let highlighted: T.Mesh | null = null;
    const restoreHighlight = () => {
      if (!highlighted) return;
      const materials = Array.isArray(highlighted.material) ? highlighted.material : [highlighted.material];
      materials.forEach(material => { if (material instanceof T.MeshStandardMaterial && typeof material.userData.restingEmission === "number") material.emissiveIntensity = material.userData.restingEmission; });
      highlighted = null;
    };
    renderer.domElement.onpointerleave = restoreHighlight;
    renderer.domElement.onpointermove = e => {
      const hit = pick(e);
      const name = hit?.object.name ?? "";
      const consoleHit = /console|display|key|rotary/i.test(name);
      const doorHit = /door/i.test(name);
      restoreHighlight();
      if ((consoleHit || doorHit) && hit?.object instanceof T.Mesh) {
        highlighted = hit.object;
        const materials = Array.isArray(highlighted.material) ? highlighted.material : [highlighted.material];
        materials.forEach(material => { if (material instanceof T.MeshStandardMaterial) { material.userData.restingEmission = material.emissiveIntensity; material.emissiveIntensity += 0.25; } });
      }
      renderer.domElement.style.cursor = consoleHit || doorHit ? "pointer" : "grab";
      const room = name.match(/research|analysis|portfolio/i)?.[0].toLowerCase() ?? "bridge";
      setHint(consoleHit ? `${room} console · click to inspect workspace` : doorHit ? "Corridor airlock · click to open / close · demonstration mechanism" : "Drag to explore · scroll to zoom");
    };
    let start = [0, 0];
    renderer.domElement.onpointerdown = e => { start = [e.clientX, e.clientY]; };
    renderer.domElement.onpointerup = e => {
      if (!model || Math.hypot(e.clientX - start[0], e.clientY - start[1]) > 6) return;
      const hit = pick(e);
      if (hit && /console|display|key|rotary/i.test(hit.object.name)) {
        const bay = hit.object.name.match(/research|analysis|portfolio/i)?.[0].toLowerCase();
        if (bay) navigate.current(bay); else onConsole();
      }
      if (hit && /door/i.test(hit.object.name)) {
        doorOpen = !doorOpen;
        setHint(doorOpen ? "Corridor airlock opening · demonstration" : "Corridor airlock closing · demonstration");
      }
    };
    controls.addEventListener("change", () => renderer.render(scene, camera));
    let previousTime = 0;
    let sampleStart = 0;
    let sampledFrames = 0;
    renderer.setAnimationLoop(time => {
      const delta = previousTime ? Math.min((time - previousTime) / 1000, 0.05) : 0;
      previousTime = time;
      if (cameraTravel) {
        const blend = 1 - Math.exp(-6 * delta);
        camera.position.lerp(cameraTravel.position, blend);
        controls.target.lerp(cameraTravel.target, blend);
        if (camera.position.distanceTo(cameraTravel.position) < 0.015 && controls.target.distanceTo(cameraTravel.target) < 0.015) {
          camera.position.copy(cameraTravel.position); controls.target.copy(cameraTravel.target); cameraTravel = null;
        }
      }
      if (!reducedMotion.matches) mixer?.update(delta);
      if (actuatorRod) {
        // Redirect the authored vertical offset along the housing's piston axis.
        if (!reducedMotion.matches && mixer?.timeScale) actuatorStroke = Math.max(0, -actuatorRod.position.z - 1.95);
        actuatorRod.position.z = -1;
        actuatorRod.position.y = -6 + actuatorStroke;
      }
      if (door) {
        // GLB local -Z is world up after the export-axis correction.
        const target = doorOpen ? 1 : 0;
        const progress = reducedMotion.matches ? target : T.MathUtils.damp(door.userData.openProgress ?? 0, target, 5, delta);
        door.userData.openProgress = progress;
        // Telescope the panel into its overhead cassette; no side-wall intersection.
        door.scale.z = Math.max(0.04, 1 - progress);
        door.position.z = -1.35 - progress * 1.15;
      }
      controls.update(); renderer.render(scene, camera);
      sampledFrames++;
      if (!sampleStart) sampleStart = time;
      if (time - sampleStart >= 1000) {
        element.dataset.sceneFps = (sampledFrames * 1000 / (time - sampleStart)).toFixed(1);
        element.dataset.drawCalls = String(renderer.info.render.calls);
        element.dataset.geometries = String(renderer.info.memory.geometries);
        element.dataset.textures = String(renderer.info.memory.textures);
        sampledFrames = 0; sampleStart = time;
      }
      const viewport = renderer.domElement.getBoundingClientRect();
      scene.traverse(object => {
        if (!(object instanceof T.Sprite)) return;
        const projected = object.getWorldPosition(new T.Vector3()).project(camera);
        const y = (1 - projected.y) * viewport.height / 2;
        object.visible = projected.z < 1 && y > 165 && y < viewport.height - 145;
      });
    });
    return () => {
      active = false; mixer?.stopAllAction(); observer.disconnect(); renderer.setAnimationLoop(null); controls.dispose();
      scene.traverse(object => {
        if (object instanceof T.Mesh) {
          object.geometry.dispose();
          (Array.isArray(object.material) ? object.material : [object.material]).forEach(material => material.dispose());
        }
      });
      scene.clear(); light.shadow.map?.dispose(); skyTexture.dispose(); disposeBays(); detailGeometry.dispose(); deckMaterial.dispose(); trimMaterial.dispose();
    };
  }, [onConsole, onBay, canvasReady]);
  return <>
    <div ref={host} style={{ position: "absolute", inset: 0 }}>
      <Canvas frameloop="never" camera={{ position: [13,10,15], fov:45, near:0.1, far:500 }} gl={{ antialias:true, preserveDrawingBuffer:true }} onCreated={connectCanvas} fallback={<p>3D unavailable. <Link href="/">open dashboard</Link></p>} />
    </div>
    <div role="status" style={{ position:"absolute",top:75,left:24,right:24,pointerEvents:"none",color:"#c4b5fd",fontSize:12 }}>{modelStatus === "ready" ? hint : modelStatus === "error" ? "ship model unavailable · dashboard navigation remains available" : "loading ship architecture…"}</div>
    <RoomNavigation active={activeRoom} onSelect={view => navigate.current(view)} />
    <nav aria-label="Showroom views" style={{ position:"absolute",top:108,left:24,right:24,display:"flex",flexWrap:"wrap",gap:8 }}>
      {["bridge","corridor","door","actuator","cycle"].map(view => <button key={view} onClick={() => navigate.current(view)} style={{padding:"8px 12px",background:"#181526",border:"1px solid #a78bfa",borderRadius:6}}>{view === "door" ? "toggle airlock" : view === "cycle" ? "pause / resume actuator" : `${view} view`}</button>)}
    </nav>
  </>;
}
