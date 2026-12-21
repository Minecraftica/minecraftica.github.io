// Booth 01 · fixed-frame tower collapse and magnetic blueprint recovery.
import * as THREE from "./vendor/three.module.min.js";

const blockSize = 1.05;
const towerX = -5.6;
const pivotX = towerX + 2 * blockSize;
const quarterTurn = Math.PI / 2;
const { clamp, smoothstep } = THREE.MathUtils;

const bands = [
  {
    until: 0.25,
    zh: { name: "纯脚本电影", effect: "整体刚体倾倒", hint: "整体刚体巨构平滑倾倒，轮廓可控、节奏克制，适合过场剧情与地标定向倒塌。" },
    en: { name: "Scripted Cinema", effect: "Rigid Topple", hint: "Smooth rigid-body monolith topple with tightly controlled cinematic framing." },
  },
  {
    until: 0.65,
    zh: { name: "混合写实", effect: "中空腰部折断", hint: "平衡整体巨构惯性与中空折断碎块，倒塌后生成 90° 可探索废墟与经典碎石堆。" },
    en: { name: "Balanced Hybrid", effect: "Waist Fracture", hint: "Balances cohesive monolith weight with mid-air flexural fracture and explorable 90° ruins." },
  },
  {
    until: 0.85,
    zh: { name: "重型巨构", effect: "重型分体砸地", hint: "强化冲击惯性，塔基、腰部与塔冠错位砸地，激起大片烟尘。" },
    en: { name: "Heavy Monolith", effect: "Staggered Impact", hint: "Stronger momentum splits the base, waist and crown into staggered, dust-raising impacts." },
  },
  {
    until: Infinity,
    zh: { name: "强物理碎裂", effect: "自由体素碎裂", hint: "剧烈爆破冲击与高能自由碎块散射弹跳，每一块建材独立翻滚落定满地废墟。" },
    en: { name: "Full Physics Shatter", effect: "Voxel Shatter", hint: "High-energy blast jolt with individual tumbling and bouncing debris blocks across the ground." },
  },
];

export function collapseBand(blend, lang) {
  return bands.find((band) => blend < band.until)[lang === "en" ? "en" : "zh"];
}

// Reset on each cut so replays and batched stepping follow identical trajectories.
function randomStream(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function makeMaterials() {
  const random = randomStream(802);
  function surface(colors, detail, repeatX = 1, repeatY = 1, pixel = 2) {
    const tile = document.createElement("canvas");
    tile.width = tile.height = 32;
    const ctx = tile.getContext("2d");
    function rect(color, x, y, width, height) {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, width, height);
    }
    for (let y = 0; y < 32; y += pixel) {
      for (let x = 0; x < 32; x += pixel) {
        rect(colors[Math.floor(random() * colors.length)], x, y, pixel, pixel);
      }
    }
    detail?.(rect);
    ctx.strokeStyle = repeatX > 1 ? "rgba(24,34,41,0.14)" : "#182229";
    ctx.strokeRect(0.5, 0.5, 31, 31);
    const map = new THREE.CanvasTexture(tile);
    map.magFilter = map.minFilter = THREE.NearestFilter;
    map.colorSpace = THREE.SRGBColorSpace;
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(repeatX, repeatY);
    return new THREE.MeshLambertMaterial({ map });
  }

  function bricks(rect) {
    rect("#586673", 0, 15, 32, 2);
    rect("#586673", 10, 0, 2, 16);
    rect("#586673", 24, 16, 2, 16);
    rect("#ffffff66", 0, 1, 32, 1);
    rect("#ffffff66", 0, 17, 32, 1);
  }
  const stone = surface(["#B8C3CE", "#C5CED6", "#AFBDCA", "#B8C3CE"], bricks);
  const support = stone.clone();
  support.color.set("#FF975A");
  support.emissive.set("#A0370B");
  const dirt = ["#9B6E47", "#8B5E3A", "#A77A52", "#7C5231"];
  const grassLip = (rect) => rect("#69B54C", 0, 0, 32, 5);
  const glass = surface(["#65C3EF", "#7AD1F4", "#81D8FF"], (rect) => {
    for (let i = 0; i < 6; i++) rect("#D6F8FF", 3 + i * 3, 18 - i * 3, 4, 3);
    rect("#416480", 0, 15, 32, 2);
    rect("#416480", 15, 0, 2, 32);
    rect("#366884", 0, 0, 32, 3);
  });
  glass.emissive.set("#124464");
  return {
    stone, support, glass,
    grass: surface(["#79C85E", "#70BF55", "#83D167", "#74C459"], null, 38, 26, 4),
    dirtX: surface(dirt, grassLip, 38),
    dirtZ: surface(dirt, grassLip, 26),
    cobble: surface(["#818B96", "#A8B1B8", "#909BA0"], bricks, 6, 6, 4),
    slate: surface(["#465975", "#596B84", "#4B5E78"], (rect) => {
      rect("#8FA4BB", 1, 1, 30, 3);
      rect("#2D3E54", 1, 26, 30, 3);
    }),
    oak: surface(["#A56A38", "#B47D48", "#AB733F"], (rect) => {
      for (let x = 3; x < 32; x += 6) rect("#784320", x, Math.floor(random() * 12), 2, 21);
      rect("#663D22", 1, 28, 30, 3);
      rect("#DAA363", 1, 1, 30, 2);
    }),
    deck: surface(["#EDBC77", "#D89E58", "#E3AA67"], (rect) => {
      for (let y = 7; y < 32; y += 8) rect("#90552B", 0, y, 32, 1);
    }),
    leaves: surface(["#4EA847", "#3D8F3B", "#5CB953", "#347D33"], null, 1, 1, 4),
  };
}

function buildDiorama(scene, cube, materials) {
  function prop(material, x, y, z, width, height, depth) {
    const mesh = new THREE.Mesh(cube, material);
    mesh.position.set(x, y, z);
    mesh.scale.set(width, height, depth);
    mesh.castShadow = mesh.receiveShadow = true;
    scene.add(mesh);
  }
  const { dirtX, dirtZ, grass, cobble, oak, leaves } = materials;
  prop([dirtZ, dirtZ, grass, dirtX, dirtX, dirtX], 0, -1, 0, 38, 2, 26);
  prop(cobble, towerX, -0.08, 0, 6, 0.18, 6);
  for (const [x, z] of [[-11, -4], [6, -8]]) {
    prop(oak, x, 0.55, z, 0.55, 1.1, 0.55);
    prop(leaves, x, 1.4, z, 1.85, 1.55, 1.85);
    prop(leaves, x + 1.2, 0.65, z + 0.3, 1.3, 1.3, 1.3);
    for (const dx of [-1.4, -3.4]) prop(oak, x + dx, 0.65, z, 0.28, 1.3, 0.28);
    for (const y of [0.45, 1]) prop(oak, x - 2.4, y, z, 2, 0.18, 0.18);
  }
}

function buildTower(scene, cube, materials) {
  const blocks = [];
  const batches = new Map();
  const warningEdges = new THREE.EdgesGeometry(cube);
  const amber = new THREE.LineBasicMaterial({ color: "#FFB122" });
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 4; c++) {
      for (let d = 0; d < 4; d++) {
        const side = c === 0 || c === 3;
        const front = d === 0 || d === 3;
        const corner = side && front;
        const inside = !side && !front;
        const deck = r === 9 && inside;
        if (r < 2 && !corner) continue;
        if (inside && !deck) continue;
        if (r === 9 && !deck && (c + d) % 2) continue;
        const west = r < 2 && c === 0;
        const windowPane = !corner && [3, 5, 7].includes(r);
        let kind = "stone";
        if (west) kind = "support";
        else if (r === 9) kind = deck ? "deck" : "slate";
        else if (windowPane) kind = "glass";
        else if (corner && r >= 2) kind = "oak";

        const size = new THREE.Vector3(1, deck ? 0.26 : 1, 1).multiplyScalar(blockSize);
        if (windowPane) size[side ? "x" : "z"] *= 0.62;
        const home = new THREE.Vector3(
          towerX + (c - 1.5) * blockSize, r * blockSize + size.y / 2, (d - 1.5) * blockSize
        );
        const block = {
          r, corner, west, home, size, position: home.clone(), rotation: new THREE.Quaternion(),
          scale: 1, velocity: new THREE.Vector3(), spin: new THREE.Euler(),
        };
        if (west) {
          block.outline = new THREE.LineSegments(warningEdges, amber);
          block.outline.position.copy(home);
          block.outline.scale.copy(size).multiplyScalar(1.016);
          scene.add(block.outline);
        }
        blocks.push(block);
        if (!batches.has(kind)) batches.set(kind, []);
        batches.get(kind).push(block);
      }
    }
  }

  // Keep one draw per surface even when every stone moves independently.
  const meshes = [];
  for (const [kind, members] of batches) {
    const mesh = new THREE.InstancedMesh(cube, materials[kind], members.length);
    mesh.frustumCulled = false;
    mesh.castShadow = mesh.receiveShadow = true;
    scene.add(mesh);
    meshes.push({ mesh, members });
  }
  const ghost = new THREE.LineSegments(warningEdges, new THREE.LineBasicMaterial({
    color: "#1D9A5C", transparent: true, opacity: 0.84, depthWrite: false,
  }));
  ghost.position.set(towerX, 5 * blockSize, 0);
  ghost.scale.set(4, 10, 4).multiplyScalar(blockSize);
  scene.add(ghost);

  const matrix = new THREE.Matrix4();
  const scale = new THREE.Vector3();
  function sync(standing) {
    ghost.visible = !standing;
    for (const { mesh, members } of meshes) {
      mesh.count = 0;
      for (const block of members) {
        if (block.outline) block.outline.visible = standing;
        if (!block.scale) continue;
        scale.copy(block.size).multiplyScalar(block.scale);
        mesh.setMatrixAt(mesh.count++, matrix.compose(block.position, block.rotation, scale));
      }
      mesh.instanceMatrix.needsUpdate = true;
    }
  }
  return { blocks, sync };
}

function makeDust(scene, cube) {
  const particles = [];
  const dust = new THREE.InstancedMesh(cube, new THREE.MeshBasicMaterial(), 360);
  dust.frustumCulled = false;
  dust.count = 0;
  scene.add(dust);
  const colors = ["#EAE0CE", "#B8B6AE", "#D5CCBB", "#EEE8D9", "#FFB325"].map(hex => new THREE.Color(hex));
  const matrix = new THREE.Matrix4();

  function burst(position, count, random, sparks = false) {
    for (let i = 0; i < count && particles.length < dust.instanceMatrix.count; i++) {
      const spark = sparks && i % 3 === 0;
      const speed = (0.04 + random() * 0.1) * (spark ? 2 : 1);
      const angle = random() * Math.PI * 2;
      particles.push({
        position: position.clone(),
        velocity: new THREE.Vector3(Math.cos(angle) * speed, 0.05 + random() * 0.14, Math.sin(angle) * speed),
        color: colors[spark ? 4 : i % 4], size: spark ? 0.12 : 0.22 + random() * 0.38,
        life: 1, decay: 1 / (14 + random() * 15),
      });
    }
  }

  function step() {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= p.decay;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      p.position.add(p.velocity);
      p.position.y = Math.max(0.1, p.position.y);
      p.velocity.y -= 0.011;
    }
  }

  function sync() {
    dust.count = particles.length;
    particles.forEach((p, i) => {
      const s = p.size * Math.sqrt(p.life);
      dust.setMatrixAt(i, matrix.makeScale(s, s, s).setPosition(p.position));
      dust.setColorAt(i, p.color);
    });
    dust.instanceMatrix.needsUpdate = true;
    if (dust.instanceColor) dust.instanceColor.needsUpdate = true;
  }
  return { burst, step, sync, clear() { particles.length = 0; }, get active() { return particles.length > 0; } };
}

// All chunks share the east hinge until release. Each then has its own impact
// time, lateral displacement, yaw and ballistic lift, preserving local distances.
const pivot = new THREE.Vector3(pivotX, 0, 0);
const yawAxis = new THREE.Vector3(0, 1, 0);
const rollAxis = new THREE.Vector3(0, 0, 1);
const lean = 0.055;

function poseChunk(chunk, angle, separation, jitter = 0) {
  chunk.rotation.setFromAxisAngle(yawAxis, chunk.yaw * separation)
    .multiply(chunk.roll.setFromAxisAngle(rollAxis, -angle));
  chunk.origin.copy(pivot);
  chunk.origin.x += chunk.shift * separation + jitter;
  chunk.origin.y += chunk.lift * 4 * separation * (1 - separation);
  chunk.origin.z += chunk.drift * separation;
}

function followChunk(block, chunk) {
  block.rotation.copy(chunk.rotation);
  block.position.copy(block.home).sub(pivot).applyQuaternion(chunk.rotation).add(chunk.origin);
}

function planFall(blocks, blend, random) {
  const heavy = blend >= 0.65;
  const split = smoothstep(blend, 0.16, 0.5);
  const strength = split * (0.35 + 1.3 * blend);
  const duration = Math.round(65 - blend * 22);
  const release = Math.round(duration * (0.5 - 0.36 * smoothstep(blend, 0.5, 1)));
  const seams = heavy ? [4, 7] : [5];
  const chunks = [0, ...seams].map((start, i) => {
    const direction = i === 1 ? -1 : 1;
    return {
      start, release: release + i * (heavy ? 3 : 0),
      impact: duration + Math.round(i * 6 * split),
      shift: i * 1.25 * strength,
      drift: i ? direction * strength * 0.95 : 0,
      yaw: i ? -direction * 0.095 * strength : 0,
      lift: i * 0.68 * strength,
      rotation: new THREE.Quaternion(), roll: new THREE.Quaternion(), origin: new THREE.Vector3(),
    };
  });
  const debris = [];
  for (const block of blocks) {
    if (block.west) continue;
    block.chunk = chunks.findLast(chunk => block.r >= chunk.start);
    block.free = false;
    block.rest = null;
    block.bounces = 0;
    const distance = Math.min(...seams.map(row => Math.abs(block.r + 0.5 - row)));
    const score = distance * 0.68 + random() - (block.corner ? 0.38 : 0);
    debris.push({ block, score });
  }
  // Interpolate the number of detached stones between the four display presets.
  const count = 19 * split + 15 * smoothstep(blend, 0.5, 0.72)
    + (debris.length - 34) * smoothstep(blend, 0.72, 1);
  debris.sort((a, b) => a.score - b.score);
  for (let i = 0; i < Math.round(count); i++) debris[i].block.free = true;

  // Reserve the final footprints of solid masonry before loose stones land.
  const occupied = [];
  for (const chunk of chunks) poseChunk(chunk, quarterTurn, 1);
  for (const block of blocks) {
    if (block.west || block.free) continue;
    const chunk = block.chunk;
    const center = block.home.clone().sub(pivot).applyQuaternion(chunk.rotation).add(chunk.origin);
    occupied.push({ center, top: center.y + block.size.x / 2 });
  }
  return { blend, chunks, duration, occupied };
}

// Keep a wider landing apron at the hinge and taper the near edge in the east.
function boundDebris(p) {
  p.x = clamp(p.x, -8.6, 12);
  p.z = clamp(p.z, -5.8, Math.min(5.6, 7.4 - p.x * 0.36));
  return p;
}

function findRest(block, occupied) {
  const p = block.position;
  const half = block.size.y * 0.5;
  const candidate = new THREE.Vector3();
  // A bounded spiral favours an open patch or a well-supported second layer.
  let bestHeight = Infinity;
  const best = new THREE.Vector3();
  for (let i = 0; i < 128; i++) {
    const radius = 0.45 * Math.sqrt(i);
    candidate.set(p.x + radius * Math.cos(i * 2.4), half, p.z + radius * Math.sin(i * 2.4));
    boundDebris(candidate);
    let height = 0;
    let supported = true;
    for (const { center, top } of occupied) {
      const distance = Math.hypot(candidate.x - center.x, candidate.z - center.z);
      if (distance >= 1.15 || top < height) continue;
      height = top;
      supported = distance < 0.55;
    }
    if (height < bestHeight) {
      bestHeight = height;
      best.copy(candidate);
      best.y += height;
    }
    if (supported && height < blockSize * 1.6) {
      best.copy(candidate);
      best.y += height;
      break;
    }
  }
  occupied.push({ center: best, top: best.y + half });
  return best;
}

function launch(block, blend, random) {
  const outward = Math.sign(block.home.z);
  const blast = smoothstep(blend, 0.72, 1);
  block.velocity.set(
    0.05 + block.r * 0.017 + random() * (0.085 + 0.12 * blast),
    0.035 + random() * 0.095 + blast * 0.1,
    outward * (0.065 + random() * 0.12) * (1 - blast * 0.5) + (random() - 0.5) * blast * 0.19
  );
  const spin = () => (random() - 0.5) * (0.15 + blend * 0.27);
  block.spin.set(spin(), spin(), spin() - 0.05);
  block.restRotation = new THREE.Quaternion().setFromAxisAngle(yawAxis, random() * Math.PI);
}

// The vertical support radius of a spinning box reduces to half its height at rest.
const basis = new THREE.Matrix4();
function floorHeight({ rotation, size }) {
  const m = basis.makeRotationFromQuaternion(rotation).elements;
  return (Math.abs(m[1]) * size.x + Math.abs(m[5]) * size.y + Math.abs(m[9]) * size.z) / 2;
}

const spinStep = new THREE.Quaternion();
function tumble(block, fall, dust, random) {
  const { position, rotation, velocity, spin } = block;
  if (block.rest) {
    if (block.settling >= 10) return true;
    block.settling++;
    const t = smoothstep(block.settling, 0, 10);
    position.lerpVectors(block.contact, block.rest, t);
    position.y += 0.22 * Math.sin(Math.PI * t);
    rotation.slerpQuaternions(block.contactRotation, block.restRotation, t);
    position.y = Math.max(position.y, floorHeight(block));
    return block.settling >= 10;
  }
  velocity.y -= 0.018;
  boundDebris(position.add(velocity));
  rotation.multiply(spinStep.setFromEuler(spin));
  const floor = floorHeight(block);
  if (position.y > floor) return false;
  position.y = floor;
  if (block.bounces++ === 0) dust.burst(position, 2 + Math.floor(3 * fall.blend), random);
  velocity.y *= -(0.21 + fall.blend * 0.12);
  velocity.x *= 0.6;
  velocity.z *= 0.6;
  spin.set(spin.x * 0.58, spin.y * 0.58, spin.z * 0.58);
  if (velocity.y < 0.064) {
    block.rest = findRest(block, fall.occupied);
    block.contact = position.clone();
    block.contactRotation = rotation.clone();
    block.settling = 0;
  }
  return false;
}

function topple(blocks, fall, frame, dust, random) {
  const { chunks, duration, blend } = fall;
  for (const chunk of chunks) {
    const sinceBreak = Math.max(0, frame - chunk.release);
    const flight = chunk.impact - chunk.release;
    const t = Math.min(1, (Math.min(frame, chunk.release) + sinceBreak * (duration - chunk.release) / flight) / duration);
    const angle = lean + (quarterTurn - lean) * (0.1 * t + 0.9 * t * t);
    poseChunk(chunk, angle, smoothstep(sinceBreak, 0, flight));
  }
  let settled = true;
  for (const block of blocks) {
    if (block.west) continue;
    const chunk = block.chunk;
    if (block.free && frame > chunk.release) {
      if (!tumble(block, fall, dust, random)) settled = false;
      continue;
    }
    followChunk(block, chunk);
    if (frame === chunk.release && block.free) launch(block, blend, random);
    if (frame < chunk.impact) settled = false;
    if (frame === chunk.impact && block.position.y < blockSize) {
      dust.burst(block.position, 4 + Math.round(10 * blend), random);
    }
  }
  return settled;
}

function makeOrbit(canvas, camera, resetBtnEl, render) {
  const target = new THREE.Vector3(1.2, 4.8, 0);
  const defaults = { theta: 0.34, phi: 1.10, radius: 36 };
  const current = { ...defaults };
  const goal = { ...defaults };
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let drag = null;
  let dirty = true;

  function update() {
    if (!dirty) return false;
    dirty = false;
    for (const key of ["theta", "phi", "radius"]) {
      const delta = goal[key] - current[key];
      if (Math.abs(delta) < 0.0001 || reduced.matches) current[key] = goal[key];
      else {
        current[key] += delta * 0.16;
        dirty = true;
      }
    }

    // Increase the minimum range on end-on or steep views. Project the near
    // landing edge and far roof edge onto the orbit's horizontal direction.
    const { theta, phi } = current;
    const x = Math.sin(theta);
    const z = Math.cos(theta);
    const sin = Math.sin(phi);
    const cos = Math.cos(phi);
    const slope = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const near = 0.92 + Math.max(
      (12 - target.x) * x + 3.08 * z, (12 - target.x) * x - 5.8 * z,
      (-8.6 - target.x) * x + 5.6 * Math.abs(z), (5 - target.x) * x + 5.6 * z
    );
    const far = (towerX - target.x) * x - 2 * blockSize * (Math.abs(x) + Math.abs(z));
    const roof = blockSize * 10 - target.y;
    const radius = Math.max(current.radius,
      near * sin - target.y * cos + (target.y * sin + near * cos) / (slope * 0.82),
      far * sin + roof * cos + (roof * sin - far * cos) / (slope * 0.69)
    );
    camera.position.set(radius * sin * x, radius * cos, radius * sin * z).add(target);
    camera.lookAt(target);
    camera.updateMatrixWorld();
    return true;
  }

  function setOrbit(theta, phi, radius) {
    if (Number.isFinite(theta)) goal.theta = theta;
    if (Number.isFinite(phi)) goal.phi = clamp(phi, 0.48, 1.32);
    if (Number.isFinite(radius)) goal.radius = clamp(radius, 32, 80);
    dirty = true;
    if (reduced.matches) {
      update();
      render();
    }
  }
  function resetCamera() {
    const turns = Math.round((current.theta - defaults.theta) / (2 * Math.PI));
    setOrbit(defaults.theta + turns * 2 * Math.PI, defaults.phi, defaults.radius);
  }

  canvas.style.cursor = "grab";
  canvas.style.touchAction = "pan-y pinch-zoom";
  canvas.addEventListener("pointerdown", (e) => {
    if (drag || e.button !== 0) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = "grabbing";
  });
  canvas.addEventListener("pointermove", (e) => {
    if (drag?.id !== e.pointerId) return;
    setOrbit(goal.theta - (e.clientX - drag.x) * 0.009, goal.phi - (e.clientY - drag.y) * 0.007);
    drag.x = e.clientX;
    drag.y = e.clientY;
  });
  function endDrag(e) {
    if (drag?.id !== e.pointerId) return;
    drag = null;
    canvas.style.cursor = "grab";
  }
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);
  canvas.addEventListener("lostpointercapture", endDrag);
  resetBtnEl?.addEventListener("click", resetCamera);
  return { update, setOrbit, resetCamera };
}

function updateOverlay(canvas, camera, hud, pill, phase, blend, lang) {
  const standing = phase === "STANDING";
  const restoring = phase === "RESTORING";
  const english = lang === "en";
  const band = collapseBand(blend, lang);
  const value = blend.toFixed(2);
  const accent = restoring ? "#7DD3FC" : "#FBBF24";
  if (hud) {
    const text = standing ? "3D · tower_alpha · STANDING" : `3D · blend = ${value} · ${band.name}`;
    if (hud.textContent !== text) hud.textContent = text;
    hud.style.setProperty("--pill-accent", standing ? "#1D9A5C" : accent);
  }
  if (!pill) return;
  let label = `${value} ${band.effect}`;
  if (standing) label = english ? "Sever West Columns" : "待切断：西侧承重柱";
  if (restoring) label = english ? "Restoring Blueprint…" : "蓝图无损复原中…";
  pill.hidden = false;
  if (pill.textContent !== label) pill.textContent = label;
  pill.style.setProperty("--co-bg", restoring ? "#075985" : "#92400E");
  pill.style.setProperty("--co-accent", accent);

  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const half = pill.offsetWidth / 2;
  const height = pill.offsetHeight;
  const margin = 8;
  const left = margin + half;
  const right = w - margin - half;
  if (hud) {
    // Wrap long localized band names inside the HUD so the callout can stay in
    // the top strip even while the fractured crown passes through the sky.
    hud.style.maxWidth = standing ? "" : `${Math.max(0, right - half - hud.offsetLeft - margin)}px`;
    hud.style.whiteSpace = standing ? "" : "normal";
  }
  let x = right;
  let bottom = margin + height;
  if (standing) {
    // Anchor just below the nearer west support, keeping its warning edges visible.
    const z = camera.position.z >= 0 ? 2 : -2;
    const point = new THREE.Vector3(towerX - 1.5 * blockSize, 0, z * blockSize).project(camera);
    point.x = (1 + point.x) * w / 2;
    point.y = (1 - point.y) * h / 2;
    x = clamp(point.x, left, right);
    bottom = Math.min(h - margin, point.y + height + margin);
    const bar = canvas.parentElement?.querySelector(".orbit-bar");
    if (bar && x + half > bar.offsetLeft - margin) bottom = Math.min(bottom, bar.offsetTop - margin);
  }
  pill.style.left = `${clamp(x, left, right)}px`;
  pill.style.top = `${Math.min(bottom, h - margin)}px`;
}

export function createCollapseSim3D({ canvas, hudPillEl, calloutEl, resetBtnEl, getLang, onPhaseChange }) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas, antialias: true, alpha: false, powerPreference: "high-performance", preserveDrawingBuffer: true,
    });
  } catch (error) {
    console.error("Collapse WebGL init failed:", error);
    if (hudPillEl) hudPillEl.textContent = getLang() === "en" ? "WebGL unavailable" : "WebGL 不可用";
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(600, 390, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#D8EEFC");
  const camera = new THREE.PerspectiveCamera(34, 600 / 390, 0.5, 160);
  const sun = new THREE.DirectionalLight("#FFFDF5", 1.35);
  sun.position.set(26, 38, 22);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -24, right: 24, bottom: -24, top: 24, near: 6, far: 110 });
  sun.shadow.bias = -0.00045;
  sun.shadow.normalBias = 0.025;
  scene.add(sun, new THREE.HemisphereLight("#E8F6FF", "#87B674", 0.95));

  const cube = new THREE.BoxGeometry();
  const materials = makeMaterials();
  buildDiorama(scene, cube, materials);
  const tower = buildTower(scene, cube, materials);
  const dust = makeDust(scene, cube);
  const orbit = makeOrbit(canvas, camera, resetBtnEl, () => {
    overlayDirty = sceneDirty = true;
    render();
  });
  const sim = { blend: 0.5, phase: "STANDING" };
  const identity = new THREE.Quaternion();
  let frame = 0;
  let fall;
  let random;
  let sceneDirty = true;
  let overlayDirty = true;
  let language;

  function transition(phase) {
    sim.phase = phase;
    frame = 0;
    sceneDirty = overlayDirty = true;
    onPhaseChange?.(phase);
  }

  function resetTower() {
    for (const block of tower.blocks) {
      block.position.copy(block.home);
      block.rotation.identity();
      block.scale = 1;
    }
    fall = null;
    dust.clear();
    transition("STANDING");
  }

  function sever() {
    if (sim.phase === "RUINS") resetTower();
    if (sim.phase !== "STANDING") return;
    random = randomStream(1042);
    fall = planFall(tower.blocks, sim.blend, random);
    for (const block of tower.blocks) {
      if (!block.west) continue;
      block.scale = 0;
      dust.burst(block.home, 18, random, true);
    }
    transition("WARNING");
    render();
  }

  function restore() {
    if (sim.phase === "STANDING" || sim.phase === "RESTORING") return;
    dust.clear();
    for (const block of tower.blocks) {
      block.from = block.position.clone();
      block.fromRotation = block.rotation.clone();
      if (block.west) block.from.y = 0;
    }
    transition("RESTORING");
    render();
  }

  function step() {
    if (orbit.update()) overlayDirty = sceneDirty = true;
    if (dust.active) {
      dust.step();
      sceneDirty = true;
    }
    if (sim.phase === "STANDING" || sim.phase === "RUINS") return;
    sceneDirty = true;
    frame++;
    if (sim.phase === "WARNING") {
      const t = frame / 24;
      const jitter = (1 - t) * Math.sin(frame * 1.8) * (0.035 + 0.12 * fall.blend);
      const hinge = fall.chunks[0];
      poseChunk(hinge, lean * t * t, 0, jitter);
      for (const block of tower.blocks) {
        if (!block.west) followChunk(block, hinge);
      }
      if (frame >= 24) transition("TOPPLING");
    } else if (sim.phase === "TOPPLING") {
      if (topple(tower.blocks, fall, frame, dust, random) || frame >= 150) transition("RUINS");
    } else if (sim.phase === "RESTORING") {
      const t = smoothstep(frame, 0, 36);
      for (const block of tower.blocks) {
        block.position.lerpVectors(block.from, block.home, t);
        block.position.y += Math.sin(t * Math.PI) * (block.west ? 0.4 : 1.6);
        block.rotation.slerpQuaternions(block.fromRotation, identity, t);
        if (block.west) block.scale = smoothstep(t, 0.25, 0.95);
      }
      if (frame >= 36) resetTower();
    }
  }

  function render() {
    if (sceneDirty) {
      tower.sync(sim.phase === "STANDING");
      dust.sync();
      renderer.render(scene, camera);
      sceneDirty = false;
    }
    if (overlayDirty || language !== getLang()) {
      language = getLang();
      canvas.setAttribute("aria-label", language === "en" ? "3D tower collapse simulation" : "3D 高塔坍塌模拟");
      updateOverlay(canvas, camera, hudPillEl, calloutEl, sim.phase, fall?.blend ?? sim.blend, language);
      overlayDirty = false;
    }
  }

  function stepFrames(n) {
    for (let i = 0; i < n; i++) step();
    render();
  }
  function stepAndRender() {
    stepFrames(1);
  }
  function setBlend(b) {
    if (Number.isFinite(b)) sim.blend = clamp(b, 0, 1);
  }
  function refreshLayout() {
    // Reserve a second HUD line on small screens, with extra room below for rubble.
    if (canvas.clientWidth < 450) {
      camera.zoom = 0.89;
      camera.setViewOffset(600, 390, 0, -16, 600, 390);
    } else {
      camera.zoom = 1;
      camera.clearViewOffset();
    }
    overlayDirty = sceneDirty = true;
    render();
  }

  // Reduced-motion styles apply a short transition to every property. Projected
  // labels must instead track the exact camera pose, even for single-frame jumps.
  if (calloutEl) calloutEl.style.transition = "none";
  if (hudPillEl) hudPillEl.style.transition = "none";
  orbit.update();
  refreshLayout();
  new ResizeObserver(refreshLayout).observe(canvas);
  document.fonts?.ready.then(refreshLayout);
  return {
    sim, step, render, stepAndRender, stepFrames, sever, restore, setBlend,
    setOrbit: orbit.setOrbit, resetCamera: orbit.resetCamera, getPhase: () => sim.phase,
  };
}
