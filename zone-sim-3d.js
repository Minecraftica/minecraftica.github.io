// Minecraftica Exhibition Hall — True 3D WebGL Spatial Zone Simulator (Self-Hosted Three.js)
// Features:
//  - Real 360° drag-to-orbit 3D Minecraft courtyard diorama (zero external CDN)
//  - Real GLSL world-space SDF spatial clipping on ground, cottage, trees & paths:
//      * Outside the zone: crisp untouched bright daylight
//      * Inside the zone: localized lunar regolith (L1), emerald shield grid (L0),
//        or dramatic twilight volumetric lighting + glowing lanterns/windows (L3)
//  - Strict inside-vs-outside live physics for EVERY prop:
//      * L1 Low-Gravity Moon: blocks & 3D Steve float ONLY when covered by the Box/Sphere;
//        blocks outside fall under 1.0x gravity & lie flat on the grass (Box->Sphere drops corners!)
//      * L0 Safe Haven: TNT inside is deflected by a 3D emerald shield (0 dmg);
//        TNT outside detonates and scatters its wooden crate stack!
//      * L3 Cozy Hearth & Arcane Study: lanterns & windows switch on only when covered by the zone;
//        feathered volumetric 3D glow shell + real 3D point lights + rising embers / orbiting runes!

import * as THREE from "./vendor/three.module.min.js";

// ---- Procedural Crisp Minecraft Pixel Textures ----
function makePixelTexture(size, drawFn, repeatX = 1, repeatY = 1) {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  drawFn(ctx, size);
  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  if (repeatX > 1 || repeatY > 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  return tex;
}

function createTextures() {
  // Bright Minecraft meadow grass with subtle voxel noise & 1m grid hint
  const grass = makePixelTexture(32, (ctx, s) => {
    const greens = ["#79C85E", "#70BF55", "#83D167", "#6BB750"];
    for (let y = 0; y < s; y += 4) {
      for (let x = 0; x < s; x += 4) {
        ctx.fillStyle = greens[((x * 7 + y * 13) >> 2) & 3];
        ctx.fillRect(x, y, 4, 4);
      }
    }
    ctx.strokeStyle = "rgba(35, 92, 34, 0.14)";
    ctx.lineWidth = 1;
    ctx.strokeRect(0.5, 0.5, s - 1, s - 1);
  }, 24, 24);

  const dirt = makePixelTexture(16, (ctx, s) => {
    const cols = ["#9B6E47", "#8B5E3A", "#A77A52", "#7C5231"];
    for (let y = 0; y < s; y += 2) {
      for (let x = 0; x < s; x += 2) {
        ctx.fillStyle = cols[((x * 5 + y * 11) >> 1) & 3];
        ctx.fillRect(x, y, 2, 2);
      }
    }
    ctx.fillStyle = "#6BB750";
    ctx.fillRect(0, 0, s, 3);
  }, 14, 1);

  const plasterWall = makePixelTexture(16, (ctx, s) => {
    ctx.fillStyle = "#EAE0CE";
    ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = "#DFD3BC";
    for (let y = 0; y < s; y += 4) {
      ctx.fillRect(0, y, s, 1);
    }
    ctx.fillStyle = "#B28A5B";
    ctx.fillRect(0, 0, 2, s);
    ctx.fillRect(s - 2, 0, 2, s);
  }, 2, 2);

  const roofTile = makePixelTexture(16, (ctx, s) => {
    const cols = ["#C4663B", "#B35931", "#CE7145", "#A64E28"];
    for (let y = 0; y < s; y += 4) {
      for (let x = 0; x < s; x += 4) {
        ctx.fillStyle = cols[((x + y * 3) >> 2) & 3];
        ctx.fillRect(x, y, 4, 4);
      }
    }
  }, 3, 2);

  const crate = makePixelTexture(16, (ctx, s) => {
    ctx.fillStyle = "#C69354";
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = "#7D5428";
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, s - 2, s - 2);
    ctx.beginPath();
    ctx.moveTo(2, 2); ctx.lineTo(s - 2, s - 2);
    ctx.moveTo(s - 2, 2); ctx.lineTo(2, s - 2);
    ctx.stroke();
    ctx.fillStyle = "#D8A665";
    ctx.fillRect(4, 4, s - 8, s - 8);
    ctx.strokeStyle = "#8C5F2E";
    ctx.lineWidth = 1;
    ctx.strokeRect(4.5, 4.5, s - 9, s - 9);
  });

  const tntSide = makePixelTexture(32, (ctx, s) => {
    ctx.fillStyle = "#DC2626";
    ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = "#B91C1C";
    for (let x = 0; x < s; x += 4) ctx.fillRect(x, 0, 2, s);
    ctx.fillStyle = "#F8FAFC";
    ctx.fillRect(0, 10, s, 12);
    ctx.fillStyle = "#182229";
    ctx.font = "900 11px Consolas, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("TNT", s / 2, s / 2 + 1);
  });

  const tntTop = makePixelTexture(16, (ctx, s) => {
    ctx.fillStyle = "#B91C1C";
    ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = "#7F1D1D";
    ctx.fillRect(2, 2, s - 4, s - 4);
    ctx.fillStyle = "#334155";
    ctx.fillRect(6, 6, 4, 4);
  });

  const stone = makePixelTexture(16, (ctx, s) => {
    ctx.fillStyle = "#94A3B8";
    ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = "#64748B";
    ctx.fillRect(0, 7, s, 1);
    ctx.fillRect(0, 15, s, 1);
    ctx.fillRect(7, 0, 1, 7);
    ctx.fillRect(15, 8, 1, 8);
  }, 2, 2);

  const leaves = makePixelTexture(16, (ctx, s) => {
    const cols = ["#4EA847", "#3D8F3B", "#5CB953", "#347D33"];
    for (let y = 0; y < s; y += 2) {
      for (let x = 0; x < s; x += 2) {
        ctx.fillStyle = cols[((x * 3 + y * 7) >> 1) & 3];
        ctx.fillRect(x, y, 2, 2);
      }
    }
  });

  const blockFace = (base, hi, lo) => makePixelTexture(16, (ctx, s) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = hi;
    ctx.fillRect(0, 0, s, 2);
    ctx.fillRect(0, 0, 2, s);
    ctx.fillStyle = lo;
    ctx.fillRect(0, s - 2, s, 2);
    ctx.fillRect(s - 2, 0, 2, s);
    ctx.fillStyle = hi;
    ctx.fillRect(4, 4, 3, 3);
  });

  return {
    grass, dirt, plasterWall, roofTile, crate, tntSide, tntTop, stone, leaves,
    diamond: blockFace("#38BDF8", "#BAE6FD", "#0284C7"),
    emerald: blockFace("#22C55E", "#86EFAC", "#15803D"),
    gold: blockFace("#F59E0B", "#FEF08A", "#B45309"),
    iron: blockFace("#F1F5F9", "#FFFFFF", "#94A3B8"),
    amber: blockFace("#FB923C", "#FED7AA", "#C2410C"),
    cyan: blockFace("#2DD4BF", "#99F6E4", "#0F766E"),
    ruby: blockFace("#EF4444", "#FCA5A5", "#991B1B"),
    coral: blockFace("#F43F5E", "#FDA4AF", "#9F1239"),
  };
}

// ---- World-Space GLSL Spatial Zone SDF Shader Patch ----
// Makes EVERY static surface (ground, cottage walls, roof, trees, path) respond
// ONLY inside the live Box or Sphere boundary while keeping the outside in crisp daylight!
function patchSpatialMaterial(material, uniforms, opts = {}) {
  const isGround = Boolean(opts.isGround);
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vZoneWPos;`
      )
      .replace(
        "#include <project_vertex>",
        `#include <project_vertex>
        vZoneWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vZoneWPos;
        uniform int uZoneMode;
        uniform int uZoneShape;
        uniform vec3 uHalfExtents;
        uniform float uRadius;
        uniform float uFeather;
        uniform vec3 uZoneColor;
        uniform float uTime;
        uniform vec3 uLanternPos[4];
        uniform float uLanternOn[4];

        float mcZoneSdf(vec3 p) {
          if (uZoneShape == 0) {
            vec3 c = vec3(0.0, uHalfExtents.y * 0.75, 0.0);
            vec3 h = vec3(uHalfExtents.x, uHalfExtents.y * 0.75, uHalfExtents.z);
            vec3 q = abs(p - c) - h;
            return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
          } else {
            return length(p - vec3(0.0, 2.2, 0.0)) - uRadius;
          }
        }`
      )
      .replace(
        "#include <dithering_fragment>",
        `
        float zSdf = mcZoneSdf(vZoneWPos);
        float zInside = 1.0 - smoothstep(-uFeather, 0.25, zSdf);
        float zRim = exp(-abs(zSdf) * 2.1);

        if (uZoneMode == 0) {
          // L0 Safe Haven: subtle emerald sanctuary footprint & crisp boundary seam on ground
          ${isGround ? `
          float grid = (step(0.93, fract(vZoneWPos.x * 0.5)) + step(0.93, fract(vZoneWPos.z * 0.5))) * 0.14;
          gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * vec3(0.94, 1.06, 0.96) + vec3(0.0, grid, grid * 0.5), zInside * 0.65);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.14, 0.76, 0.44), zRim * 0.55);
          ` : `
          gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.18, 0.80, 0.48), zRim * 0.22);
          `}
        } else if (uZoneMode == 1) {
          // L1 Low-Gravity Moon: ground INSIDE the zone turns into pale cratered lunar regolith while outside stays bright green grass!
          ${isGround ? `
          float luma = dot(gl_FragColor.rgb, vec3(0.3, 0.59, 0.11));
          float cRing = smoothstep(0.76, 0.88, sin(vZoneWPos.x * 0.85) * cos(vZoneWPos.z * 0.85) * 0.5 + 0.5);
          float cPit = smoothstep(0.86, 0.96, sin(vZoneWPos.x * 0.85 + 0.3) * cos(vZoneWPos.z * 0.85 + 0.3) * 0.5 + 0.5);
          vec3 lunar = vec3(0.82, 0.84, 0.88) * (0.88 + 0.14 * luma) + cRing * 0.05 - cPit * 0.12;
          gl_FragColor.rgb = mix(gl_FragColor.rgb, lunar, zInside * 0.96);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.24, 0.56, 0.98), zRim * 0.65);
          ` : `
          gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * vec3(0.92, 0.96, 1.05), zInside * 0.40);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.28, 0.62, 1.0), zRim * 0.25);
          `}
        } else {
          // L3 Cozy Hearth (mode 2) & Arcane Study (mode 3):
          // SHARP INSIDE-VS-OUTSIDE LOCALIZED SHADER ATMOSPHERE!
          // Outside stays bright cool daylight; inside enters a rich twilight light pocket
          // illuminated by live RGB mood bounce + glowing cottage windows + lit in-zone lanterns!
          vec3 moodBase = (uZoneMode == 2)
            ? mix(vec3(0.28, 0.17, 0.11), uZoneColor * 0.78, 0.58)
            : mix(vec3(0.11, 0.19, 0.28), uZoneColor * 0.72, 0.62);

          // Dim flat daylight inside the pocket so real localized warm/RGB light pools POP dramatically!
          vec3 twilight = gl_FragColor.rgb * 0.44 + gl_FragColor.rgb * moodBase * 0.82;

          // Warm/RGB central cottage & hearth glow bounce inside the zone
          float homeDist = length(vZoneWPos - vec3(0.0, 2.5, 0.0));
          float homeGlow = exp(-homeDist * 0.125) * (0.42 + 0.05 * sin(uTime * 3.2));
          twilight += uZoneColor * homeGlow * 0.72;

          // Real localized light pools beneath every LIT lantern inside the zone!
          for (int i = 0; i < 4; i++) {
            if (uLanternOn[i] > 0.5) {
              float ld = length(vZoneWPos - uLanternPos[i]);
              float pool = exp(-ld * 0.24) * (0.55 + 0.05 * sin(uTime * 4.0 + float(i)));
              twilight += mix(uZoneColor, vec3(1.0, 0.92, 0.72), uZoneMode == 2 ? 0.45 : 0.25) * pool * 0.68;
            }
          }

          gl_FragColor.rgb = mix(gl_FragColor.rgb, twilight, zInside * 0.94);
          // Crisp feathered glowing light curtain edge where the zone touches surfaces!
          vec3 rimCol = mix(uZoneColor, vec3(1.0, 0.96, 0.88), 0.35);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, rimCol, zRim * ${isGround ? "0.68" : "0.35"});
        }
        #include <dithering_fragment>
        `
      );
  };
  material.customProgramCacheKey = () => `mc_spatial_${isGround ? "g" : "s"}`;
  return material;
}

// ---- Custom Fresnel Volumetric Atmosphere Shell Material (Box or Sphere) ----
function createVolumeShellMaterial(uniforms) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uColor: { value: new THREE.Color("#D97706") },
      uOpacity: { value: 0.0 },
      uTime: uniforms.uTime,
    },
    vertexShader: `
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uTime;
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;
      void main() {
        if (uOpacity <= 0.005) discard;
        float ndotv = abs(dot(normalize(vNormalW), normalize(vViewDir)));
        float fresnel = pow(1.0 - ndotv, 1.7);
        float shimmer = 0.92 + 0.08 * sin(uTime * 2.2 + vLocalPos.y * 4.0);
        float alpha = uOpacity * (0.20 + fresnel * 0.85) * shimmer;
        vec3 col = mix(uColor, vec3(1.0, 0.97, 0.9), fresnel * 0.32);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

// ---- Build Blocky 3D Minecraft Steve Figurine ----
function createSteveMesh() {
  const group = new THREE.Group();
  const mat = (col) => new THREE.MeshStandardMaterial({ color: col, roughness: 0.78 });

  const legGeo = new THREE.BoxGeometry(0.46, 0.95, 0.48);
  const leftLeg = new THREE.Mesh(legGeo, mat("#1D4ED8"));
  leftLeg.position.set(-0.25, 0.48, 0);
  leftLeg.castShadow = true;
  const rightLeg = new THREE.Mesh(legGeo, mat("#1E40AF"));
  rightLeg.position.set(0.25, 0.48, 0);
  rightLeg.castShadow = true;

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.98, 1.05, 0.52), mat("#0EA5E9"));
  torso.position.set(0, 1.48, 0);
  torso.castShadow = true;

  // Articulated arms (pivot from shoulder so Steve raises arms when floating!)
  const armGeo = new THREE.BoxGeometry(0.40, 0.96, 0.44);
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.70, 1.92, 0);
  const leftArm = new THREE.Mesh(armGeo, mat("#38BDF8"));
  leftArm.position.set(0, -0.42, 0);
  leftArm.castShadow = true;
  leftArmPivot.add(leftArm);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.70, 1.92, 0);
  const rightArm = new THREE.Mesh(armGeo, mat("#38BDF8"));
  rightArm.position.set(0, -0.42, 0);
  rightArm.castShadow = true;
  rightArmPivot.add(rightArm);

  // Head with crisp pixel hair & eyes
  const headTex = makePixelTexture(16, (ctx, s) => {
    ctx.fillStyle = "#FED7AA";
    ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = "#451A03";
    ctx.fillRect(0, 0, s, 4);
    ctx.fillRect(0, 4, 2, 3);
    ctx.fillRect(s - 2, 4, 2, 3);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(3, 7, 4, 2);
    ctx.fillRect(9, 7, 4, 2);
    ctx.fillStyle = "#1E3A8A";
    ctx.fillRect(5, 7, 2, 2);
    ctx.fillRect(9, 7, 2, 2);
    ctx.fillStyle = "#B45309";
    ctx.fillRect(6, 10, 4, 2);
  });
  const skinMat = mat("#FDBA74");
  const hairMat = mat("#451A03");
  const faceMat = new THREE.MeshStandardMaterial({ map: headTex, roughness: 0.72 });
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.92, 0.92), [
    skinMat, skinMat, hairMat, skinMat, faceMat, hairMat,
  ]);
  head.position.set(0, 2.48, 0);
  head.castShadow = true;

  group.add(leftLeg, rightLeg, torso, leftArmPivot, rightArmPivot, head);
  group.scale.setScalar(1.38);
  group.userData = { leftLeg, rightLeg, leftArmPivot, rightArmPivot };
  return group;
}

// ---- Create 3D Yard Lantern Post ----
function createLantern(x, z, uniforms) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const postMat = patchSpatialMaterial(new THREE.MeshStandardMaterial({ color: "#475569", roughness: 0.75 }), uniforms);
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.32, 3.2, 0.32), postMat);
  post.position.y = 1.6;
  post.castShadow = true;
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.24, 0.28), postMat);
  arm.position.set(0.32, 3.12, 0);
  const cap = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.16, 0.68), postMat);
  cap.position.set(0.62, 2.98, 0);

  const bulbMat = new THREE.MeshStandardMaterial({
    color: "#64748B",
    emissive: new THREE.Color("#000000"),
    emissiveIntensity: 0,
    roughness: 0.3,
  });
  const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.68, 0.54), bulbMat);
  bulb.position.set(0.62, 2.58, 0);

  // Soft 3D halo sphere around lit lantern
  const haloMat = new THREE.MeshBasicMaterial({
    color: "#F59E0B",
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const halo = new THREE.Mesh(new THREE.SphereGeometry(1.45, 14, 12), haloMat);
  halo.position.copy(bulb.position);

  g.add(post, arm, cap, bulb, halo);
  return { group: g, x, z, bulbMat, haloMat, worldBulbPos: new THREE.Vector3(x + 0.62, 2.58, z), lit: false };
}

// ---- Create 3D Minecraft Oak Tree ----
function createTree(x, z, tex, uniforms) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const trunkMat = patchSpatialMaterial(new THREE.MeshStandardMaterial({ color: "#7C5332", roughness: 0.85 }), uniforms);
  const leafMat = patchSpatialMaterial(new THREE.MeshStandardMaterial({ map: tex.leaves, roughness: 0.82 }), uniforms);

  const trunk = new THREE.Mesh(new THREE.BoxGeometry(1.1, 3.6, 1.1), trunkMat);
  trunk.position.y = 1.8;
  trunk.castShadow = true;
  const canopy1 = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.8, 3.8), leafMat);
  canopy1.position.y = 4.2;
  canopy1.castShadow = true;
  const canopy2 = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.3, 2.4), leafMat);
  canopy2.position.y = 5.65;
  canopy2.castShadow = true;
  g.add(trunk, canopy1, canopy2);
  return g;
}

// ---- Create 3D TNT + Destructible Crate Cluster ----
function createTntStation(x, z, tex, isOuter) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);

  const tntMaterials = [
    new THREE.MeshStandardMaterial({ map: tex.tntSide, roughness: 0.6 }),
    new THREE.MeshStandardMaterial({ map: tex.tntSide, roughness: 0.6 }),
    new THREE.MeshStandardMaterial({ map: tex.tntTop, roughness: 0.65 }),
    new THREE.MeshStandardMaterial({ map: tex.tntTop, roughness: 0.65 }),
    new THREE.MeshStandardMaterial({ map: tex.tntSide, roughness: 0.6 }),
    new THREE.MeshStandardMaterial({ map: tex.tntSide, roughness: 0.6 }),
  ];
  const tntMesh = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.9, 1.9), tntMaterials);
  tntMesh.position.y = 0.95;
  tntMesh.castShadow = true;
  tntMesh.receiveShadow = true;
  group.add(tntMesh);

  // Fuse spark cube
  const spark = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.45, 0.45),
    new THREE.MeshBasicMaterial({ color: "#FACC15" })
  );
  spark.position.set(0, 2.25, 0);
  spark.visible = false;
  group.add(spark);

  // 3D Emerald Shield Dome (appears when PROTECTED inside L0!)
  const shieldMat = new THREE.MeshBasicMaterial({
    color: "#22C55E",
    transparent: true,
    opacity: 0,
    wireframe: false,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const shieldDome = new THREE.Mesh(new THREE.IcosahedronGeometry(2.8, 1), shieldMat);
  shieldDome.position.y = 1.4;
  const shieldWireMat = new THREE.MeshBasicMaterial({
    color: "#4ADE80",
    wireframe: true,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const shieldWire = new THREE.Mesh(new THREE.IcosahedronGeometry(2.86, 1), shieldWireMat);
  shieldWire.position.y = 1.4;
  group.add(shieldDome, shieldWire);

  // 3D Orange Explosion Flash Sphere (appears when UNPROTECTED outside L0!)
  const blastMat = new THREE.MeshBasicMaterial({
    color: "#FB923C",
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const blastSphere = new THREE.Mesh(new THREE.IcosahedronGeometry(2.4, 1), blastMat);
  blastSphere.position.y = 1.2;
  group.add(blastSphere);

  // Nearby stack of wooden oak crates (positioned tightly so all scattered crates stay 100% inside viewport!)
  const crateMat = new THREE.MeshStandardMaterial({ map: tex.crate, roughness: 0.78 });
  const crateOffsets = isOuter
    ? [[1.8, 0.6, -1.2], [2.4, 0.6, 0.1], [0.8, 0.6, -2.0], [1.8, 1.8, -0.7]]
    : [[-3.1, 0.6, 1.1], [-3.1, 0.6, 2.4], [-3.1, 1.8, 1.7]];
  const crates = crateOffsets.map(([cx, cy, cz]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.18, 1.18), crateMat);
    m.position.set(cx, cy, cz);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
    return {
      mesh: m,
      hx: cx, hy: cy, hz: cz,
      vx: 0, vy: 0, vz: 0,
      rx: 0, ry: 0, rz: 0,
      scattered: false,
    };
  });

  return {
    group, x, z, isOuter, tntMesh, tntMaterials, spark,
    shieldDome, shieldMat, shieldWire, shieldWireMat,
    blastSphere, blastMat, crates,
    lastDetonatedProtected: true,
  };
}

// =========================================================================
// MAIN FACTORY: createZoneSim3D
// =========================================================================
export function createZoneSim3D({
  canvas,
  hudPillEl,
  calloutPrimaryEl,
  calloutSecondaryEl,
  resetBtnEl,
  getLang,
}) {
  const W = 600;
  const H = 390;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
      preserveDrawingBuffer: true, // ensures crisp screenshots & captures
    });
  } catch (err) {
    console.error("WebGL init failed:", err);
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(W, H, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#D8EEFC");

  const camera = new THREE.PerspectiveCamera(35, W / H, 0.5, 220);

  // Smooth Orbit Camera state (framed wide enough that ALL inner, corner & 16-18m outer props sit cleanly in-frame!)
  const orbit = {
    theta: 0.66,
    phi: 0.67,
    radius: 56,
    targetTheta: 0.66,
    targetPhi: 0.67,
    targetRadius: 56,
    target: new THREE.Vector3(0.8, 2.2, -0.6),
    dragging: false,
    lastX: 0,
    lastY: 0,
  };

  function updateCamera(instant = false) {
    const k = instant ? 1.0 : 0.16;
    orbit.theta += (orbit.targetTheta - orbit.theta) * k;
    orbit.phi += (orbit.targetPhi - orbit.phi) * k;
    orbit.radius += (orbit.targetRadius - orbit.radius) * k;
    const sinPhi = Math.sin(orbit.phi);
    camera.position.set(
      orbit.target.x + orbit.radius * sinPhi * Math.sin(orbit.theta),
      orbit.target.y + orbit.radius * Math.cos(orbit.phi),
      orbit.target.z + orbit.radius * sinPhi * Math.cos(orbit.theta)
    );
    camera.lookAt(orbit.target);
  }
  updateCamera(true);

  // Pointer drag for 360° 3D Orbit (does NOT hijack vertical page scroll!)
  canvas.style.cursor = "grab";
  canvas.addEventListener("pointerdown", (e) => {
    orbit.dragging = true;
    orbit.lastX = e.clientX;
    orbit.lastY = e.clientY;
    canvas.style.cursor = "grabbing";
    canvas.setPointerCapture?.(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!orbit.dragging) return;
    const dx = e.clientX - orbit.lastX;
    const dy = e.clientY - orbit.lastY;
    orbit.lastX = e.clientX;
    orbit.lastY = e.clientY;
    orbit.targetTheta -= dx * 0.009;
    orbit.targetPhi = Math.max(0.24, Math.min(1.26, orbit.targetPhi - dy * 0.007));
  });
  const endDrag = () => {
    orbit.dragging = false;
    canvas.style.cursor = "grab";
  };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);

  if (resetBtnEl) {
    resetBtnEl.addEventListener("click", () => {
      orbit.targetTheta = 0.66;
      orbit.targetPhi = 0.67;
      orbit.targetRadius = 56;
    });
  }

  // ---- Shared Simulation State ----
  const sim = {
    shape: "box",       // "box" | "sphere"
    hx: 12,
    hy: 8,
    hz: 12,
    r: 14,
    preset: "safe_haven",
    rgb: "#2D7D5B",
    tick: 0,
    tntTimer: 56,       // 0..48 fuse blink, 48..135 shield/blast showcase, 135..175 settle
    jumpBoost: 0,
    tintFlash: 0,
  };

  const MODE_INDEX = { safe_haven: 0, moon_gravity: 1, cozy_hearth: 2, arcane_study: 3 };

  // Shared GLSL Uniforms for Spatial Zone SDF Clipping
  const spatialUniforms = {
    uZoneMode: { value: 0 },
    uZoneShape: { value: 0 },
    uHalfExtents: { value: new THREE.Vector3(12, 8, 12) },
    uRadius: { value: 14 },
    uFeather: { value: 2.2 },
    uZoneColor: { value: new THREE.Color("#2D7D5B") },
    uTime: { value: 0 },
    uLanternPos: {
      value: [
        new THREE.Vector3(-7.0, 2.5, 6.0),
        new THREE.Vector3(9.2, 2.5, 9.8),
        new THREE.Vector3(15.8, 2.5, -5.8),
        new THREE.Vector3(-5.8, 2.5, 14.8),
      ],
    },
    uLanternOn: { value: [0, 0, 0, 0] },
  };

  // Exact CPU-side mirror of GLSL `mcZoneSdf` — single spatial source of truth!
  function isPointInZone(x, y, z) {
    if (sim.shape === "box") {
      return Math.abs(x) <= sim.hx && Math.abs(z) <= sim.hz && y >= -0.5 && y <= sim.hy * 1.5;
    }
    const dy = y - 2.2;
    return Math.sqrt(x * x + dy * dy + z * z) <= sim.r;
  }

  // ---- Daylight Exhibition Lighting + Localized Zone Mood PointLight ----
  const hemiLight = new THREE.HemisphereLight("#E8F6FF", "#87B674", 0.95);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight("#FFFDF5", 1.35);
  sunLight.position.set(26, 38, 22);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(1024, 1024);
  sunLight.shadow.camera.near = 6;
  sunLight.shadow.camera.far = 110;
  sunLight.shadow.camera.left = -28;
  sunLight.shadow.camera.right = 28;
  sunLight.shadow.camera.top = 28;
  sunLight.shadow.camera.bottom = -28;
  sunLight.shadow.bias = -0.0012;
  scene.add(sunLight);

  // Real dynamic 3D PointLight inside the zone for L3 Cozy Hearth / Arcane Study
  const moodLight = new THREE.PointLight("#D97706", 0, 28, 1.4);
  moodLight.position.set(0, 5.2, 2.2);
  scene.add(moodLight);

  const tex = createTextures();

  // ---- Diorama Meadow Plinth (54 x 54m) ----
  const topGrassMat = patchSpatialMaterial(
    new THREE.MeshStandardMaterial({ map: tex.grass, roughness: 0.92 }),
    spatialUniforms,
    { isGround: true }
  );
  const sideDirtMat = new THREE.MeshStandardMaterial({ map: tex.dirt, roughness: 0.95 });
  const ground = new THREE.Mesh(new THREE.BoxGeometry(54, 2.4, 54), [
    sideDirtMat, sideDirtMat, topGrassMat, sideDirtMat, sideDirtMat, sideDirtMat,
  ]);
  ground.position.y = -1.2;
  ground.receiveShadow = true;
  scene.add(ground);

  // Stone path leading out front
  const pathMat = patchSpatialMaterial(
    new THREE.MeshStandardMaterial({ map: tex.stone, roughness: 0.9 }),
    spatialUniforms,
    { isGround: true }
  );
  const pathMesh = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.08, 14.0), pathMat);
  pathMesh.position.set(0, 0.04, 10.0);
  pathMesh.receiveShadow = true;
  scene.add(pathMesh);

  // ---- Central Cozy Minecraft Cottage ----
  const cottageGroup = new THREE.Group();
  const wallMat = patchSpatialMaterial(
    new THREE.MeshStandardMaterial({ map: tex.plasterWall, roughness: 0.85 }),
    spatialUniforms
  );
  const roofMat = patchSpatialMaterial(
    new THREE.MeshStandardMaterial({ map: tex.roofTile, roughness: 0.82 }),
    spatialUniforms
  );
  const stoneMat = patchSpatialMaterial(
    new THREE.MeshStandardMaterial({ map: tex.stone, roughness: 0.88 }),
    spatialUniforms
  );

  const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.7, 6.4), stoneMat);
  basePlinth.position.set(0, 0.35, -1.0);
  basePlinth.castShadow = true;
  basePlinth.receiveShadow = true;

  const walls = new THREE.Mesh(new THREE.BoxGeometry(7.2, 4.4, 6.0), wallMat);
  walls.position.set(0, 2.9, -1.0);
  walls.castShadow = true;
  walls.receiveShadow = true;

  // Stepped voxel pitched roof
  const roof1 = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.85, 7.2), roofMat);
  roof1.position.set(0, 5.5, -1.0);
  roof1.castShadow = true;
  const roof2 = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.85, 5.6), roofMat);
  roof2.position.set(0, 6.32, -1.0);
  roof2.castShadow = true;
  const roof3 = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.75, 4.0), roofMat);
  roof3.position.set(0, 7.1, -1.0);
  roof3.castShadow = true;

  // Stone chimney
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(1.3, 2.8, 1.3), stoneMat);
  chimney.position.set(-2.2, 7.6, -2.1);
  chimney.castShadow = true;

  // Wooden door
  const door = new THREE.Mesh(
    new THREE.BoxGeometry(1.35, 2.4, 0.16),
    new THREE.MeshStandardMaterial({ color: "#7C4A26", roughness: 0.85 })
  );
  door.position.set(0, 1.9, 2.04);

  // Glowing windows (bright daylight sky glass normally; warm/RGB glowing emissive in L3 when covered!)
  const windowMat = new THREE.MeshStandardMaterial({
    color: "#7DD3FC",
    emissive: new THREE.Color("#000000"),
    emissiveIntensity: 0,
    roughness: 0.25,
  });
  const winPositions = [
    [-2.1, 2.9, 2.05, 1.4, 1.4, 0.14],
    [2.1, 2.9, 2.05, 1.4, 1.4, 0.14],
    [3.64, 2.9, -1.0, 0.14, 1.4, 1.8],
    [-3.64, 2.9, -1.0, 0.14, 1.4, 1.8],
  ];
  for (const [wx, wy, wz, sw, sh, sd] of winPositions) {
    const w = new THREE.Mesh(new THREE.BoxGeometry(sw, sh, sd), windowMat);
    w.position.set(wx, wy, wz);
    cottageGroup.add(w);
  }
  cottageGroup.add(basePlinth, walls, roof1, roof2, roof3, chimney, door);
  scene.add(cottageGroup);

  // Domain Rule Core Pedestal right in front of cottage
  const coreMat = new THREE.MeshStandardMaterial({
    color: "#22C55E",
    emissive: new THREE.Color("#15803D"),
    emissiveIntensity: 0.45,
    roughness: 0.35,
  });
  const coreBlock = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.35, 1.35), coreMat);
  coreBlock.position.set(0, 0.68, 4.4);
  coreBlock.castShadow = true;
  scene.add(coreBlock);

  // Two stylised voxel trees in outer yard (react dramatically when L3 light reaches them!)
  scene.add(createTree(-14.5, -13.5, tex, spatialUniforms));
  scene.add(createTree(16.5, -14.5, tex, spatialUniforms));

  // ---- 4 Spatial Yard Lanterns (2 inside 12m box + 2 clearly visible unlit outside in front-left & right lawns!) ----
  const lanterns = [
    createLantern(-7.6, 6.0, spatialUniforms),   // inside 12m box
    createLantern(9.2, 9.8, spatialUniforms),    // inside 12m box, outside R=12 sphere!
    createLantern(15.8, -5.8, spatialUniforms),  // OUTSIDE 12m box & R=14 sphere -> clear sunlit right lawn!
    createLantern(-5.8, 14.8, spatialUniforms),  // OUTSIDE 12m box & R=14 sphere -> clear sunlit front-left lawn!
  ];
  lanterns.forEach((l) => scene.add(l.group));

  // ---- Square Minecraft Moon in High Sky (visible only in L1 Moon Gravity) ----
  const moonGroup = new THREE.Group();
  const moonMesh = new THREE.Mesh(
    new THREE.BoxGeometry(4.5, 4.5, 0.6),
    new THREE.MeshBasicMaterial({ color: "#FFFBEB" })
  );
  const moonCrater = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 1.2, 0.72),
    new THREE.MeshBasicMaterial({ color: "#CBD5E1" })
  );
  moonCrater.position.set(0.9, -0.7, 0.02);
  moonGroup.add(moonMesh, moonCrater);
  moonGroup.position.set(16, 23, -24);
  moonGroup.lookAt(0, 0, 0);
  moonGroup.visible = false;
  scene.add(moonGroup);

  // ---- 3D Zone Wireframe + Inner Feather Wireframe + Volumetric Atmosphere Shell ----
  const zoneVisuals = new THREE.Group();
  scene.add(zoneVisuals);

  const boxOuterMat = new THREE.LineBasicMaterial({ color: "#1D9A5C" });
  const boxInnerMat = new THREE.LineBasicMaterial({ color: "#1D9A5C", transparent: true, opacity: 0.4 });
  const unitBoxEdges = new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1));
  const boxOuterWire = new THREE.LineSegments(unitBoxEdges, boxOuterMat);
  const boxInnerWire = new THREE.LineSegments(unitBoxEdges, boxInnerMat);

  // 3 intersecting meridian/equator rings for clean 3D Sphere wireframe
  const sphereGroup = new THREE.Group();
  const sphereOuterMat = new THREE.LineBasicMaterial({ color: "#1D9A5C" });
  const sphereInnerMat = new THREE.LineBasicMaterial({ color: "#1D9A5C", transparent: true, opacity: 0.35 });
  function makeCircleLoop(mat, segs = 64) {
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a), 0, Math.sin(a)));
    }
    return new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat);
  }
  const sEq = makeCircleLoop(sphereOuterMat);
  const sM1 = makeCircleLoop(sphereOuterMat); sM1.rotation.x = Math.PI / 2;
  const sM2 = makeCircleLoop(sphereOuterMat); sM2.rotation.z = Math.PI / 2;
  const sIn = makeCircleLoop(sphereInnerMat); sIn.scale.setScalar(0.84);
  sphereGroup.add(sEq, sM1, sM2, sIn);

  // Volumetric translucent tinted Box & Sphere shells (for L3 Localized Atmosphere!)
  const volBoxMat = createVolumeShellMaterial(spatialUniforms);
  const volBoxMesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), volBoxMat);
  const volSphereMat = createVolumeShellMaterial(spatialUniforms);
  const volSphereMesh = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 20), volSphereMat);

  zoneVisuals.add(boxOuterWire, boxInnerWire, sphereGroup, volBoxMesh, volSphereMesh);

  // ---- L0 SAFE HAVEN GROUP: Left Inner TNT (protected) | Center Cottage | Right Outer TNT (unprotected blast!) ----
  const havenGroup = new THREE.Group();
  const innerTnt = createTntStation(-4.8, 8.6, tex, false);  // INSIDE default 12m box, clear of lantern (-7.6, 6.0) & path!
  const outerTnt = createTntStation(14.0, -9.6, tex, true);  // OUTSIDE default 12m box, cleanly clear of right lamp (15.8, -5.8)!
  havenGroup.add(innerTnt.group, outerTnt.group);
  scene.add(havenGroup);

  // ---- L1 LOW-GRAVITY MOON GROUP: 7 High-Contrast Outlined Voxel Blocks + Jumping 3D Pixel Steve (8 total) ----
  // Every single block is mathematically placed in clear open sightlines (zero cottage/HUD occlusion, zero camouflage):
  //   - 2 inner blocks (inside 12m Box & 14m Sphere)
  //   - 2 CORNER blocks at (-10.4, +10.4) & (+10.4, -10.4) -> dist 14.71m: FLOAT in 12m Box, DROP in 14m Sphere!
  //   - 3 OUTER blocks (Ruby Red right, Gold left, Iron front-left) -> LIE FLAT ON GREEN GRASS in 12m, FLOAT in 20m!
  const moonPropsGroup = new THREE.Group();
  const blockSpecs = [
    { x: -6.8, z: 4.8, tex: tex.coral, h: 5.0, ph: 0.0, s: 1.80 },    // Inner left (vivid Coral, zero blue camouflage!)
    { x: 4.2, z: 10.4, tex: tex.amber, h: 3.8, ph: 1.4, s: 1.75 },    // Inner front-center (100% open below cottage & clear of Steve pill!)
    { x: -8.6, z: 8.6, tex: tex.emerald, h: 4.5, ph: 2.6, s: 1.80 },  // Inner front-left (vivid Emerald, 1.8m clear of wireframe corner!)
    { x: 10.4, z: -10.4, tex: tex.gold, h: 5.0, ph: 0.8, s: 1.75 },   // Corner back-right (drops on Sphere R=14!)
    { x: 15.0, z: -5.4, tex: tex.ruby, h: 5.0, ph: 2.0, s: 1.85 },    // Outer East (vivid Ruby Red on green grass!)
    { x: 14.6, z: 2.6, tex: tex.gold, h: 4.8, ph: 4.1, s: 1.80 },     // Outer South-East (bright Gold on pure foreground green grass!)
    { x: -2.2, z: 14.5, tex: tex.iron, h: 4.4, ph: 5.2, s: 1.75 },    // Outer South (bright White beside stone path!)
  ];

  const ringGeo = new THREE.RingGeometry(0.95, 1.32, 24);
  const shadowDiscGeo = new THREE.CircleGeometry(1.15, 20);
  const outlineMat = new THREE.LineBasicMaterial({ color: "#182229" });
  const floatBlocks = blockSpecs.map((sp) => {
    const boxGeo = new THREE.BoxGeometry(sp.s, sp.s, sp.s);
    const mesh = new THREE.Mesh(
      boxGeo,
      new THREE.MeshStandardMaterial({ map: sp.tex, roughness: 0.58 })
    );
    // Crisp dark voxel border on every block so grounded blocks pop unmistakably against grass & lunar ground!
    mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(boxGeo), outlineMat));
    mesh.position.set(sp.x, sp.s / 2, sp.z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    const shadowDisc = new THREE.Mesh(
      shadowDiscGeo,
      new THREE.MeshBasicMaterial({ color: "#0F172A", transparent: true, opacity: 0.24, depthWrite: false })
    );
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.set(sp.x, 0.06, sp.z);

    const ringMat = new THREE.MeshBasicMaterial({
      color: "#38BDF8",
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(sp.x, 0.12, sp.z);
    ring.renderOrder = 6;

    const lineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(sp.x, 0.12, sp.z),
      new THREE.Vector3(sp.x, sp.s / 2, sp.z),
    ]);
    const lineMat = new THREE.LineBasicMaterial({ color: "#38BDF8", transparent: true, opacity: 0 });
    const tether = new THREE.Line(lineGeo, lineMat);
    tether.renderOrder = 6;

    moonPropsGroup.add(mesh, shadowDisc, ring, tether);
    return {
      ...sp,
      mesh, ring, ringMat, tether, lineMat,
      y: sp.s / 2,
      vy: 0,
      inZone: false,
    };
  });

  // 3D Pixel Steve placed at (6.5, 0, 4.8): inside default 12m box (jumping!), drops to 1.0x G if shrunk < 7m!
  const steveObj = {
    x: 6.5,
    z: 4.8,
    y: 0,
    vy: 0,
    inZone: true,
    mesh: createSteveMesh(),
  };
  steveObj.mesh.position.set(steveObj.x, 0, steveObj.z);
  const steveRingMat = new THREE.MeshBasicMaterial({
    color: "#38BDF8",
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const steveRing = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.55, 24), steveRingMat);
  steveRing.rotation.x = -Math.PI / 2;
  steveRing.position.set(steveObj.x, 0.12, steveObj.z);
  steveRing.renderOrder = 6;
  const steveTetherGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(steveObj.x, 0.12, steveObj.z),
    new THREE.Vector3(steveObj.x, 0.2, steveObj.z),
  ]);
  const steveTetherMat = new THREE.LineBasicMaterial({ color: "#38BDF8", transparent: true, opacity: 0 });
  const steveTether = new THREE.Line(steveTetherGeo, steveTetherMat);
  steveTether.renderOrder = 6;
  moonPropsGroup.add(steveObj.mesh, steveRing, steveTether);
  moonPropsGroup.visible = false;
  scene.add(moonPropsGroup);

  // ---- L3 COZY HEARTH: Chimney Smoke + Rising 3D Embers strictly inside zone! ----
  const hearthGroup = new THREE.Group();
  const smokePuffs = [];
  for (let i = 0; i < 7; i++) {
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(0.85, 0.85, 0.85),
      new THREE.MeshBasicMaterial({ color: "#FFFBEB", transparent: true, opacity: 0.72 })
    );
    hearthGroup.add(m);
    smokePuffs.push({ mesh: m, offset: i / 7 });
  }
  const embers = [];
  for (let i = 0; i < 22; i++) {
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.32, 0.32),
      new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? "#FDE047" : "#FB923C" })
    );
    hearthGroup.add(m);
    embers.push({
      mesh: m,
      ang: (i / 22) * Math.PI * 2,
      radFrac: 0.25 + ((i * 37) % 68) / 100,
      phase: (i * 0.19) % 1,
    });
  }
  hearthGroup.visible = false;
  scene.add(hearthGroup);

  // ---- L3 ARCANE STUDY: 6 Glowing 3D Orbiting Diamond Rune Crystals! ----
  const arcaneGroup = new THREE.Group();
  const runeOrbs = [];
  const octGeo = new THREE.OctahedronGeometry(0.72, 0);
  const haloGeo = new THREE.SphereGeometry(1.25, 12, 10);
  for (let i = 0; i < 6; i++) {
    const orbG = new THREE.Group();
    const core = new THREE.Mesh(
      octGeo,
      new THREE.MeshBasicMaterial({ color: "#FFFFFF" })
    );
    const wire = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.84, 0),
      new THREE.MeshBasicMaterial({ color: "#2E6A75", wireframe: true })
    );
    const aura = new THREE.Mesh(
      haloGeo,
      new THREE.MeshBasicMaterial({
        color: "#2E6A75",
        transparent: true,
        opacity: 0.28,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    orbG.add(core, wire, aura);
    arcaneGroup.add(orbG);
    runeOrbs.push({ group: orbG, wireMat: wire.material, auraMat: aura.material, idx: i });
  }
  arcaneGroup.visible = false;
  scene.add(arcaneGroup);

  // ---- Project 3D World Position to CSS % on Canvas Stage for Crisp DOM Callouts ----
  const tmpProj = new THREE.Vector3();
  const lastPrimary = { x: -999, y: -999, halfPct: 14, active: false };
  function placeCallout(el, worldPos, text, bg, accent, visible, isSecondary = false) {
    if (!el) return;
    if (!visible) {
      el.hidden = true;
      if (!isSecondary) lastPrimary.active = false;
      return;
    }
    tmpProj.copy(worldPos).project(camera);
    if (tmpProj.z > 1) {
      el.hidden = true;
      if (!isSecondary) lastPrimary.active = false;
      return;
    }
    const px = (tmpProj.x * 0.5 + 0.5) * 100;
    const py = (-tmpProj.y * 0.5 + 0.5) * 100;
    // Measure pill width dynamically with generous 3.6% edge padding (>=12px even on 390px mobile!)
    el.hidden = false;
    el.textContent = text;
    const halfPct = (el.offsetWidth && canvas.clientWidth)
      ? Math.min(28, (el.offsetWidth / canvas.clientWidth) * 50 + 3.6)
      : 15;
    let clampedX = Math.max(halfPct, Math.min(100 - halfPct, px));
    let clampedY = Math.max(22, Math.min(77, py));
    if (isSecondary && lastPrimary.active) {
      const minHorizSep = lastPrimary.halfPct + halfPct - 4.0;
      if (Math.abs(clampedX - lastPrimary.x) < minHorizSep && Math.abs(clampedY - lastPrimary.y) < 14) {
        clampedY = Math.min(77, lastPrimary.y + 15);
      }
    } else if (!isSecondary) {
      lastPrimary.x = clampedX;
      lastPrimary.y = clampedY;
      lastPrimary.halfPct = halfPct;
      lastPrimary.active = true;
    }
    el.style.left = `${clampedX}%`;
    el.style.top = `${clampedY}%`;
    el.style.opacity = "1";
    el.style.setProperty("--co-bg", bg);
    el.style.setProperty("--co-accent", accent);
  }

  function resetCrates(station) {
    for (const c of station.crates) {
      c.mesh.position.set(c.hx, c.hy, c.hz);
      c.mesh.rotation.set(0, 0, 0);
      c.vx = 0; c.vy = 0; c.vz = 0;
      c.rx = 0; c.ry = 0; c.rz = 0;
      c.scattered = false;
    }
  }

  function detonateStation(station) {
    const protectedNow = isPointInZone(station.x, 0.8, station.z);
    station.lastDetonatedProtected = protectedNow;
    if (!protectedNow) {
      // Deterministic, crisp upward 3D blast scatter kept strictly within the visible right lawn!
      const impulses = [
        [0.08, 0.34, -0.10],
        [0.11, 0.28, -0.02],
        [-0.06, 0.32, -0.12],
        [0.05, 0.40, -0.06],
      ];
      station.crates.forEach((c, i) => {
        const [vx, vy, vz] = impulses[i % impulses.length];
        c.scattered = true;
        c.vx = vx;
        c.vy = vy;
        c.vz = vz;
        c.rx = (i % 2 === 0 ? 1 : -1) * 0.14;
        c.ry = 0.11;
        c.rz = (i % 2 === 0 ? -1 : 1) * 0.12;
      });
    } else {
      resetCrates(station);
    }
  }

  // ---- Main Step & Render ----
  function stepAndRender() {
    sim.tick += 0.032;
    if (sim.jumpBoost > 0) sim.jumpBoost = Math.max(0, sim.jumpBoost - 0.016);
    if (sim.tintFlash > 0) sim.tintFlash = Math.max(0, sim.tintFlash - 0.035);

    updateCamera(false);

    const isHaven = sim.preset === "safe_haven";
    const isMoon = sim.preset === "moon_gravity";
    const isHearth = sim.preset === "cozy_hearth";
    const isArcane = sim.preset === "arcane_study";
    const isMood = isHearth || isArcane;
    const lang = getLang();

    // Update shared spatial GLSL uniforms
    spatialUniforms.uZoneMode.value = MODE_INDEX[sim.preset] ?? 0;
    spatialUniforms.uZoneShape.value = sim.shape === "box" ? 0 : 1;
    spatialUniforms.uHalfExtents.value.set(sim.hx, sim.hy, sim.hz);
    spatialUniforms.uRadius.value = sim.r;
    spatialUniforms.uZoneColor.value.set(sim.rgb);
    spatialUniforms.uTime.value = sim.tick;

    // Sky background stays bright, crisp daylight exhibition tone!
    scene.background.set(isMoon ? "#C4E2FC" : "#D8EEFC");

    // Update 3D Zone Wireframes & Volumetric Atmosphere Shell
    const accentHex = isHaven ? "#1D9A5C" : isMoon ? "#2563EB" : sim.rgb;
    boxOuterMat.color.set(accentHex);
    boxInnerMat.color.set(accentHex);
    sphereOuterMat.color.set(accentHex);
    sphereInnerMat.color.set(accentHex);
    coreMat.color.set(accentHex);
    coreMat.emissive.set(accentHex);

    const isBox = sim.shape === "box";
    const boxH = sim.hy * 1.5;
    boxOuterWire.visible = isBox;
    boxInnerWire.visible = isBox;
    boxOuterWire.scale.set(sim.hx * 2, boxH, sim.hz * 2);
    boxOuterWire.position.set(0, boxH * 0.5, 0);
    boxInnerWire.scale.set(Math.max(1, sim.hx * 2 - 3.6), Math.max(1, boxH - 2.4), Math.max(1, sim.hz * 2 - 3.6));
    boxInnerWire.position.set(0, boxH * 0.5, 0);

    sphereGroup.visible = !isBox;
    sphereGroup.scale.setScalar(sim.r);
    sphereGroup.position.set(0, 2.2, 0);

    // Volumetric glowing atmosphere shell ONLY active in L3 moods (and faint emerald tint in L0)
    const volOpacity = isMood ? (0.34 + sim.tintFlash * 0.14) : 0.0;
    volBoxMesh.visible = isBox && isMood;
    volBoxMesh.scale.set(sim.hx * 2, boxH, sim.hz * 2);
    volBoxMesh.position.set(0, boxH * 0.5, 0);
    volBoxMat.uniforms.uColor.value.set(sim.rgb);
    volBoxMat.uniforms.uOpacity.value = volOpacity;

    volSphereMesh.visible = !isBox && isMood;
    volSphereMesh.scale.setScalar(sim.r);
    volSphereMesh.position.set(0, 2.2, 0);
    volSphereMat.uniforms.uColor.value.set(sim.rgb);
    volSphereMat.uniforms.uOpacity.value = volOpacity;

    // Update Cottage Windows & 4 Spatial Yard Lanterns strictly by inside-vs-outside!
    let litLanternCount = 0;
    const cottageInZone = isPointInZone(0, 2.5, 0);
    if (isMood && cottageInZone) {
      const glowCol = isHearth ? new THREE.Color(sim.rgb).lerp(new THREE.Color("#FEF08A"), 0.45) : new THREE.Color(sim.rgb).lerp(new THREE.Color("#E0F2FE"), 0.35);
      windowMat.color.copy(glowCol);
      windowMat.emissive.copy(glowCol);
      windowMat.emissiveIntensity = 1.35 + Math.sin(sim.tick * 3.5) * 0.12;
      moodLight.color.set(sim.rgb);
      moodLight.intensity = 16 + sim.tintFlash * 10;
      moodLight.distance = Math.max(sim.hx, sim.hz, sim.r) * 1.45;
    } else {
      windowMat.color.set("#7DD3FC");
      windowMat.emissive.set("#000000");
      windowMat.emissiveIntensity = 0;
      moodLight.intensity = 0;
    }

    lanterns.forEach((l, idx) => {
      const inZone = isMood && isPointInZone(l.x, 1.5, l.z);
      l.lit = inZone;
      spatialUniforms.uLanternOn.value[idx] = inZone ? 1.0 : 0.0;
      if (inZone) {
        litLanternCount++;
        const col = isHearth
          ? new THREE.Color(sim.rgb).lerp(new THREE.Color("#FEF9C3"), 0.62)
          : new THREE.Color("#FEF08A").lerp(new THREE.Color("#FFFFFF"), 0.55);
        l.bulbMat.color.copy(col);
        l.bulbMat.emissive.copy(col);
        l.bulbMat.emissiveIntensity = 2.6;
        l.haloMat.color.set(isHearth ? sim.rgb : "#FEF08A");
        l.haloMat.opacity = 0.58 + Math.sin(sim.tick * 4 + idx) * 0.06;
      } else {
        l.bulbMat.color.set("#64748B");
        l.bulbMat.emissive.set("#000000");
        l.bulbMat.emissiveIntensity = 0;
        l.haloMat.opacity = 0;
      }
    });

    // Toggle preset prop groups
    havenGroup.visible = isHaven;
    moonPropsGroup.visible = isMoon;
    moonGroup.visible = isMoon;
    hearthGroup.visible = isHearth;
    arcaneGroup.visible = isArcane;

    let hudText = "";

    // ---- MODE 0: L0 SAFE HAVEN (Inner Protected vs Outer Unprotected TNT!) ----
    if (isHaven) {
      const prevT = Math.floor(sim.tntTimer);
      sim.tntTimer = (sim.tntTimer + 1) % 175;
      const curT = Math.floor(sim.tntTimer);
      const isFusing = curT < 48;
      const isBurst = curT >= 48 && curT < 138;

      if (curT === 0) {
        resetCrates(innerTnt);
        resetCrates(outerTnt);
      }
      if (prevT < 48 && curT >= 48) {
        detonateStation(innerTnt);
        detonateStation(outerTnt);
      }

      const blinkWhite = isFusing && Math.floor(curT / 6) % 2 === 0;
      for (const st of [innerTnt, outerTnt]) {
        st.spark.visible = isFusing;
        if (isFusing) {
          st.spark.position.y = 2.2 + Math.sin(curT * 0.8) * 0.25;
        }
        st.tntMaterials.forEach((m) => {
          m.emissive.set(blinkWhite ? "#FFFFFF" : "#000000");
          m.emissiveIntensity = blinkWhite ? 0.85 : 0;
        });

        const inNow = isPointInZone(st.x, 0.8, st.z);
        if (isBurst) {
          const p = (curT - 48) / 90;
          if (inNow) {
            // Crisp translucent 3D emerald geodesic dome (thin fill so red/white TNT inside stays razor-sharp!)
            const sc = 0.78 + Math.min(1, p * 2.2) * 0.36;
            const alpha = Math.max(0.22, 1 - p * 0.68);
            st.shieldDome.scale.setScalar(sc);
            st.shieldWire.scale.setScalar(sc);
            st.shieldMat.opacity = alpha * 0.13;
            st.shieldWireMat.opacity = alpha * 0.82;
            st.blastMat.opacity = 0;
            // Subtle readability boost on the shielded TNT inside the glass dome
            st.tntMaterials.forEach((m) => {
              m.emissive.set("#7F1D1D");
              m.emissiveIntensity = 0.25;
            });
          } else {
            // Unprotected blast flash + tumbling voxel crates!
            st.shieldMat.opacity = 0;
            st.shieldWireMat.opacity = 0;
            const bp = Math.min(1, p * 3.0);
            st.blastSphere.scale.setScalar(0.5 + bp * 1.9);
            st.blastMat.opacity = Math.max(0, (1 - bp) * 0.82);
          }
        } else {
          st.shieldMat.opacity = 0;
          st.shieldWireMat.opacity = 0;
          st.blastMat.opacity = 0;
        }

        // Step scattered crates with gravity & floor bounce
        for (const c of st.crates) {
          if (!c.scattered) continue;
          c.vy -= 0.022;
          c.mesh.position.x += c.vx;
          c.mesh.position.y += c.vy;
          c.mesh.position.z += c.vz;
          c.mesh.rotation.x += c.rx;
          c.mesh.rotation.y += c.ry;
          c.mesh.rotation.z += c.rz;
          if (c.mesh.position.y < 0.6) {
            c.mesh.position.y = 0.6;
            c.vy = -c.vy * 0.35;
            c.vx *= 0.74;
            c.vz *= 0.74;
            c.rx *= 0.65; c.ry *= 0.65; c.rz *= 0.65;
          }
        }
      }

      const innerProtected = isPointInZone(innerTnt.x, 0.8, innerTnt.z);
      const outerProtected = isPointInZone(outerTnt.x, 0.8, outerTnt.z);
      const protCount = (innerProtected ? 1 : 0) + (outerProtected ? 1 : 0);

      hudText = `${isBox ? "BOX" : "SPHERE"} · ${
        lang === "en" ? `SAFE HAVEN · ${protCount}/2 TNT SHIELDED` : `安全主城 · 护盾覆盖 ${protCount}/2 颗 TNT`
      }`;

      placeCallout(
        calloutPrimaryEl,
        new THREE.Vector3(innerTnt.x - 1.6, 6.3, innerTnt.z),
        innerProtected
          ? (lang === "en" ? "IN-ZONE SHIELD · 0 DMG" : "框内护盾拦截 · 0 伤害")
          : (lang === "en" ? "OUTSIDE · BLAST!" : "已移出护盾 · 实炸!"),
        innerProtected ? "#14532D" : "#9A3412",
        innerProtected ? "#4ADE80" : "#FB923C",
        isBurst || !innerProtected
      );
      placeCallout(
        calloutSecondaryEl,
        new THREE.Vector3(outerTnt.x + 1.8, 5.2, outerTnt.z - 1.2),
        outerProtected
          ? (lang === "en" ? "COVERED · SHIELDED!" : "已纳入范围 · 护盾生效!")
          : (lang === "en" ? "OUTSIDE · UNPROTECTED" : "框外未保护 · 炸飞木箱"),
        outerProtected ? "#14532D" : "#B45309",
        outerProtected ? "#4ADE80" : "#FDE047",
        true,
        true
      );
    }

    // ---- MODE 1: L1 LOW-GRAVITY MOON (Strictly floats ONLY inside zone; outside drops to grass!) ----
    else if (isMoon) {
      let floatingCount = 0;
      let sampleOutside = null;

      for (const b of floatBlocks) {
        const inZone = isPointInZone(b.x, 0.8, b.z);
        b.inZone = inZone;
        if (inZone) {
          floatingCount++;
          const targetY = b.h + Math.sin(sim.tick * 1.45 + b.ph) * 1.15 + sim.jumpBoost * 2.4;
          b.vy += (targetY - b.y) * 0.024;
          b.vy *= 0.86;
          b.y += b.vy;
          b.mesh.rotation.x += 0.008;
          b.mesh.rotation.y += 0.012;
          b.ringMat.opacity = 0.92;
          b.lineMat.opacity = 0.92;
        } else {
          // Real 1.0x gravity! Drops cleanly onto the green grass & lies flat!
          if (!sampleOutside && b.x > 8) sampleOutside = b;
          b.vy -= 0.055;
          b.y += b.vy;
          const floorY = b.s / 2;
          if (b.y <= floorY) {
            b.y = floorY;
            if (Math.abs(b.vy) > 0.08) b.vy = -b.vy * 0.22;
            else b.vy = 0;
          }
          b.mesh.rotation.x *= 0.82;
          b.mesh.rotation.y *= 0.82;
          b.mesh.rotation.z *= 0.82;
          b.ringMat.opacity = 0;
          b.lineMat.opacity = 0;
        }
        b.mesh.position.y = b.y;
        const posArr = b.tether.geometry.attributes.position.array;
        posArr[4] = b.y;
        b.tether.geometry.attributes.position.needsUpdate = true;
      }

      // 3D Pixel Steve also obeys exact spatial zone bounds!
      const steveInZone = isPointInZone(steveObj.x, 0.8, steveObj.z);
      steveObj.inZone = steveInZone;
      const { leftArmPivot, rightArmPivot, leftLeg, rightLeg } = steveObj.mesh.userData;
      if (steveInZone) {
        floatingCount++;
        const baseHop = 2.4 + Math.abs(Math.sin(sim.tick * 1.15)) * 2.8;
        const boostHop = Math.sin(sim.jumpBoost * Math.PI) * 5.6;
        const targetY = Math.max(baseHop, boostHop);
        steveObj.vy += (targetY - steveObj.y) * 0.04;
        steveObj.vy *= 0.84;
        steveObj.y += steveObj.vy;
        // Raised joyful low-G arms & gentle leg kick
        leftArmPivot.rotation.z = -2.3 + Math.sin(sim.tick * 2.2) * 0.25;
        rightArmPivot.rotation.z = 2.3 - Math.sin(sim.tick * 2.2) * 0.25;
        leftLeg.rotation.x = Math.sin(sim.tick * 2.2) * 0.28;
        rightLeg.rotation.x = -Math.sin(sim.tick * 2.2) * 0.28;
        steveRingMat.opacity = 0.95;
        steveTetherMat.opacity = 0.95;
      } else {
        steveObj.vy -= 0.06;
        steveObj.y = Math.max(0, steveObj.y + steveObj.vy);
        if (steveObj.y === 0) steveObj.vy = 0;
        leftArmPivot.rotation.z *= 0.82;
        rightArmPivot.rotation.z *= 0.82;
        leftLeg.rotation.x *= 0.82;
        rightLeg.rotation.x *= 0.82;
        steveRingMat.opacity = 0;
        steveTetherMat.opacity = 0;
      }
      steveObj.mesh.position.y = steveObj.y;
      const sPosArr = steveTether.geometry.attributes.position.array;
      sPosArr[4] = Math.max(0.1, steveObj.y + 0.15);
      steveTether.geometry.attributes.position.needsUpdate = true;

      // Prefer the vivid Ruby Red right-lawn outer block (15.0, -5.4) as the unmistakable grounded callout target!
      const totalMoonEnts = floatBlocks.length + 1;
      const eastOuter = floatBlocks[4];
      if (!eastOuter.inZone) sampleOutside = eastOuter;
      else if (!sampleOutside) sampleOutside = floatBlocks.find((b) => !b.inZone) || null;

      hudText = `${isBox ? "BOX" : "SPHERE"} · ${
        lang === "en" ? `MOON 0.30× G · ${floatingCount}/${totalMoonEnts} FLOATING` : `低重月球 0.30× · 框内浮空 ${floatingCount}/${totalMoonEnts}`
      }`;

      placeCallout(
        calloutPrimaryEl,
        new THREE.Vector3(steveObj.x - 0.2, steveObj.y + 8.8, steveObj.z),
        steveInZone
          ? (lang === "en" ? "0.30× G · FLOATING ↑" : "框内 0.30× G · 浮空 ↑")
          : (lang === "en" ? "OUTSIDE · 1.0× G" : "框外 1.0× · 落地站立"),
        steveInZone ? "#1D4ED8" : "#475569",
        steveInZone ? "#93C5FD" : "#CBD5E1",
        true
      );
      placeCallout(
        calloutSecondaryEl,
        sampleOutside
          ? new THREE.Vector3(sampleOutside.x + 1.0, 0.2, sampleOutside.z + 4.0)
          : new THREE.Vector3(eastOuter.x + 1.0, 1.1, eastOuter.z + 2.4),
        sampleOutside
          ? (lang === "en" ? "OUTSIDE · 1.0× ON GROUND" : "框外 1.0× · 躺平地面")
          : (lang === "en" ? `ALL ${totalMoonEnts} IN LOW-G!` : `全部 ${totalMoonEnts} 个已浮空!`),
        sampleOutside ? "#334155" : "#1D4ED8",
        sampleOutside ? "#94A3B8" : "#93C5FD",
        true,
        true
      );
    }

    // ---- MODE 2 & 3: L3 COZY HEARTH / ARCANE STUDY (Localized Volumetric Lighting!) ----
    else {
      if (isHearth) {
        for (const p of smokePuffs) {
          const prog = (sim.tick * 0.22 + p.offset) % 1;
          p.mesh.position.set(-2.2 + Math.sin(prog * 5 + p.offset * 6) * 0.5, 9.1 + prog * 4.5, -2.1);
          p.mesh.scale.setScalar(0.6 + prog * 1.15);
          p.mesh.material.opacity = (1 - prog) * 0.72;
        }
        const spanX = isBox ? sim.hx * 0.85 : sim.r * 0.7;
        const spanZ = isBox ? sim.hz * 0.85 : sim.r * 0.7;
        const maxY = isBox ? boxH * 0.92 : sim.r * 0.85;
        for (const e of embers) {
          const prog = (sim.tick * 0.28 + e.phase) % 1;
          const ex = Math.cos(e.ang + sim.tick * 0.3) * spanX * e.radFrac;
          const ez = Math.sin(e.ang + sim.tick * 0.3) * spanZ * e.radFrac;
          const ey = 0.8 + prog * maxY;
          e.mesh.position.set(ex, ey, ez);
          e.mesh.visible = isPointInZone(ex, ey, ez);
        }
      } else if (isArcane) {
        const orbitR = Math.min(isBox ? Math.min(sim.hx, sim.hz) * 0.76 : sim.r * 0.72, 11.5);
        for (const o of runeOrbs) {
          const ang = sim.tick * 0.9 + (o.idx * Math.PI * 2) / runeOrbs.length;
          const ox = Math.cos(ang) * orbitR;
          const oz = Math.sin(ang) * orbitR;
          const oy = 4.6 + Math.sin(ang * 2 + o.idx) * 1.3;
          o.group.position.set(ox, oy, oz);
          o.group.rotation.y = sim.tick * 1.6 + o.idx;
          o.group.rotation.x = Math.sin(sim.tick + o.idx) * 0.4;
          o.wireMat.color.set(sim.rgb);
          o.auraMat.color.set(sim.rgb);
        }
      }

      const modeName = isHearth
        ? (lang === "en" ? "HEARTH LIGHT" : "暖炉光影")
        : (lang === "en" ? "ARCANE MIST" : "秘境光影");
      hudText = `${isBox ? "BOX" : "SPHERE"} · ${modeName} ${sim.rgb.toUpperCase()} · ${
        lang === "en" ? `${litLanternCount}/4 LAMPS LIT` : `点亮 ${litLanternCount}/4 路灯`
      }`;

      // Show unmistakable inside-vs-outside callout contrast (clear of cottage chimney & sphere rim!)
      const outerLamp = lanterns[2]; // (15.8, 0, -5.8) — bright sunlit outer right lawn!
      placeCallout(
        calloutPrimaryEl,
        new THREE.Vector3(-7.5, 8.6, -4.5),
        lang === "en" ? `IN-ZONE SHADER · ${sim.rgb.toUpperCase()}` : `框内局部光影 · ${sim.rgb.toUpperCase()}`,
        "#182229",
        sim.rgb,
        true
      );
      placeCallout(
        calloutSecondaryEl,
        new THREE.Vector3(outerLamp.x + 5.2, 7.6, outerLamp.z - 2.6),
        outerLamp.lit
          ? (lang === "en" ? "COVERED · LAMP LIT!" : "已覆盖 · 路灯点亮!")
          : (lang === "en" ? "OUTSIDE · DAYLIGHT" : "框外 · 保持自然日光"),
        outerLamp.lit ? "#182229" : "#334155",
        outerLamp.lit ? sim.rgb : "#94A3B8",
        true,
        true
      );
    }

    if (hudPillEl) {
      hudPillEl.textContent = hudText;
      hudPillEl.style.setProperty("--pill-accent", accentHex);
    }

    renderer.render(scene, camera);
  }

  // Seed initial Safe Haven showcase state so inner shield + outer blast are immediately live on load
  detonateStation(innerTnt);
  detonateStation(outerTnt);

  return {
    sim,
    stepAndRender,
    triggerPresetAction(swatches) {
      if (sim.preset === "safe_haven") {
        sim.tntTimer = 0;
      } else if (sim.preset === "moon_gravity") {
        sim.jumpBoost = 1.0;
      } else {
        const idx = swatches.findIndex((c) => c.toLowerCase() === sim.rgb.toLowerCase());
        sim.rgb = swatches[(idx + 1 + swatches.length) % swatches.length];
        sim.tintFlash = 1.0;
      }
      return sim.rgb;
    },
    setPreset(presetName, presetRgb) {
      sim.preset = presetName;
      sim.rgb = presetRgb;
      if (presetName === "safe_haven") {
        // Trigger clean showcase state right after detonation so shield & outer blast are visible!
        resetCrates(innerTnt);
        resetCrates(outerTnt);
        detonateStation(innerTnt);
        detonateStation(outerTnt);
        sim.tntTimer = 54;
      } else if (presetName === "moon_gravity") {
        sim.jumpBoost = 0.55;
        // Snap currently in-zone blocks directly into crisp buoyancy while leaving out-of-zone blocks grounded on grass!
        for (const b of floatBlocks) {
          const inside = isPointInZone(b.x, 0.8, b.z);
          b.y = inside ? b.h : b.s / 2;
          b.vy = 0;
          b.mesh.position.y = b.y;
          if (!inside) b.mesh.rotation.set(0, 0, 0);
        }
        steveObj.y = isPointInZone(steveObj.x, 0.8, steveObj.z) ? 3.8 : 0;
        steveObj.vy = 0;
        steveObj.mesh.position.y = steveObj.y;
      } else {
        sim.tintFlash = 0.85;
      }
    },
    setOrbit(theta, phi, radius) {
      if (typeof theta === "number") orbit.targetTheta = theta;
      if (typeof phi === "number") orbit.targetPhi = phi;
      if (typeof radius === "number") orbit.targetRadius = radius;
    },
  };
}
