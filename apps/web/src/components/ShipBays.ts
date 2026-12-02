import * as T from "three";

export function addShipBays(scene: T.Scene) {
  const labels: T.Sprite[] = [];
  const geometry = new T.BoxGeometry(1, 1, 1);
  const metal = new T.MeshStandardMaterial({ color: "#181526", emissive: "#a78bfa", emissiveIntensity: 0.035, metalness: 0.45, roughness: 0.45 });
  const screen = new T.MeshStandardMaterial({ color: "#11101a", emissive: "#a78bfa", emissiveIntensity: 0.4 });
  const cyan = new T.MeshStandardMaterial({ color: "#38bdf8", emissive: "#38bdf8", emissiveIntensity: 1 });
  const block = (parent: T.Object3D, x: number, y: number, z: number, w: number, h: number, d: number, material = metal) => {
    const mesh = new T.Mesh(geometry, material); mesh.castShadow = true; mesh.receiveShadow = true; mesh.position.set(x,y,z); mesh.scale.set(w,h,d); parent.add(mesh); return mesh;
  };
  ["Research", "Analysis", "Portfolio"].forEach((name, index) => {
    const bay = new T.Group(); bay.name = name + " bay"; bay.position.set(index === 0 ? -10 : index === 1 ? 10 : 0, 0, index === 2 ? 9 : 0); scene.add(bay);
    const canvas = document.createElement("canvas"); canvas.width = 2048; canvas.height = 384;
    const context = canvas.getContext("2d")!;
    context.scale(4,4);
    context.fillStyle = "#11101a"; context.fillRect(0,0,512,96);
    context.strokeStyle = "#a78bfa"; context.lineWidth = 3; context.strokeRect(2,2,508,92);
    context.fillStyle = "#f2eeff"; context.font = "28px monospace"; context.textAlign = "center"; context.fillText(name.toLowerCase() + " bay",256,43);
    context.fillStyle = "#d8cfee"; context.font = "bold 18px monospace"; context.fillText(["evidence · sources", "models · computation", "risk · paper portfolio"][index],256,74);
    const texture = new T.CanvasTexture(canvas);
    texture.colorSpace = T.SRGBColorSpace;
    texture.minFilter = T.LinearFilter;
    texture.generateMipmaps = false;
    const label = new T.Sprite(new T.SpriteMaterial({ map: texture, depthTest: false, toneMapped: false, sizeAttenuation: true }));
    label.renderOrder = 10;
    label.position.set(0,3.5,-2.3); label.scale.set(4,0.75,1); bay.add(label); labels.push(label);
    block(bay,0,0,0,7,0.2,6);
    for (const side of [-3.3,3.3]) {
      // Leave a full-width passage at each connector instead of a solid barrier.
      for(const z of [-2,2]) block(bay,side,0.6,z,0.2,1.2,1.5);
      block(bay,side,1.5,-2.7,0.25,3,0.3);
    }
    // Layered armor skirt and angled load-bearing braces, keeping the deck open.
    block(bay,0,-0.28,0,7.35,0.3,6.3);
    block(bay,0,-0.5,0,6.8,0.15,5.8);
    for(const x of [-3.3,3.3]) {
      const brace=block(bay,x,2.55,-2.25,0.16,1.1,0.18);
      brace.rotation.x = -Math.PI / 4;
      for(let z=-2;z<=2;z+=1) block(bay,x,-0.1,z,0.26,0.25,0.45);
    }
    // Cable trays beneath the rear console bank and recessed service boxes.
    block(bay,0,0.55,-2.35,5.6,0.16,0.25);
    for(let x=-2;x<=2;x+=0.5) block(bay,x,0.55,-2.2,0.06,0.13,0.05,cyan);
    for(const x of [-2.2,2.2]) block(bay,x,0.65,2.65,0.65,0.8,0.25);
    block(bay,0,3,-2.7,6.8,0.2,0.3);
    block(bay,0,0.95,-0.6,4.6,0.2,1.6);
    block(bay,0,0.16,2.8,6.5,0.03,0.05,cyan);
    // Agent figures are authored once in the Blender model.
    for (const x of [-1.4,0,1.4]) {
      const display = block(bay,x,1.7,-1.1,1.25,0.85,0.12,screen); display.name = name + " console";
      display.rotation.y = -x * 0.12;
      block(bay,x,1.08,-0.25,1.1,0.035,0.3,screen);
      for (let key = 0; key < 7; key++) block(bay,x - 0.4 + key * 0.13,1.11,-0.23,0.08,0.02,0.13);
    }
    // Operator seat and articulated workstation pedestal.
    block(bay,0,0.22,1.25,1.15,0.12,1.05);
    block(bay,0,0.55,1.25,0.22,0.65,0.22);
    block(bay,0,0.85,1.25,0.9,0.18,0.8);
    const back = block(bay,0,1.35,1.6,0.9,0.95,0.16); back.rotation.x = -0.12;
    for (const side of [-0.55,0.55]) block(bay,side,1.15,1.25,0.12,0.12,0.7);
    // Recessed deck plates and segmented service ribs.
    for (let x=-2.5;x<=2.5;x+=1) for(let z=-2;z<=2;z+=1) block(bay,x,0.12,z,0.96,0.025,0.96);
    for(const x of [-3.15,3.15]) for(let y=0.3;y<1.2;y+=0.3) block(bay,x,y,-1.7,0.08,0.035,1.3,cyan);
    if(index === 0) {
      for(const x of [-2.5,2.5]) { block(bay,x,1.6,-1.9,0.8,1.6,0.35); block(bay,x,1.65,-1.7,0.65,1.25,0.04,screen); }
    }
    if(index === 2) {
      for(const x of [-2.5,2.5]) { const wing=block(bay,x,1,-0.1,1.1,0.2,1.7); wing.rotation.y = x < 0 ? -0.25 : 0.25; block(bay,x,1.4,-0.6,0.9,0.55,0.1,screen).name = "Portfolio console"; }
    }
    if (index === 1) for (const x of [-2.5,2.5]) { block(bay,x,1.3,-1.8,0.6,2.4,0.8); for(let y=0.4;y<2.4;y+=0.35) block(bay,x,y,-1.38,0.45,0.04,0.02,cyan); }
    block(scene,index === 2 ? 0 : bay.position.x * 0.67,0,index === 2 ? 5.8 : 0,index === 2 ? 2.5 : 2.2,0.18,index === 2 ? 3.5 : 2.5);
  });
  return () => { labels.forEach(label => { label.material.map?.dispose(); label.material.dispose(); }); geometry.dispose(); metal.dispose(); screen.dispose(); cyan.dispose(); };
}
