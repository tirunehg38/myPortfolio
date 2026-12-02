import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import {
  BallCollider,
  CuboidCollider,
  interactionGroups,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
} from "@react-three/rapier";
import * as THREE from "three";
import { profile as fallbackProfile } from "../../data/profile";

const ROPE_COLLISION_GROUP = interactionGroups([1], []);
const RIBBON_SEGMENTS = 36;
const RIBBON_HALF_WIDTH = 0.19;
const RIBBON_TWIST_RADIANS = Math.PI * 0.86;

class LanyardErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error("Lanyard3D render error:", error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}

function createRibbonGeometry() {
  const vertexCount = (RIBBON_SEGMENTS + 1) * 2;
  const positions = new Float32Array(vertexCount * 3);
  const normals = new Float32Array(vertexCount * 3);
  const uvs = new Float32Array(vertexCount * 2);
  const indices = [];

  for (let i = 0; i <= RIBBON_SEGMENTS; i++) {
    const t = i / RIBBON_SEGMENTS;
    const vIdx = i * 2;
    uvs[vIdx * 2] = t * 1.45;
    uvs[vIdx * 2 + 1] = 0;
    uvs[(vIdx + 1) * 2] = t * 1.45;
    uvs[(vIdx + 1) * 2 + 1] = 1;

    if (i < RIBBON_SEGMENTS) {
      const a = vIdx;
      const b = vIdx + 1;
      const c = vIdx + 2;
      const d = vIdx + 3;
      indices.push(a, b, c, b, d, c);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
  geometry.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  return geometry;
}

function createLanyardBandTexture(label) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");

  // Dark charcoal woven fabric base matching 33.png
  ctx.fillStyle = "#2b2b33";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle horizontal/diagonal fabric rib weave
  for (let x = 0; x < canvas.width; x += 6) {
    ctx.fillStyle = x % 12 === 0 ? "rgba(255, 255, 255, 0.035)" : "rgba(0, 0, 0, 0.16)";
    ctx.fillRect(x, 0, 2, canvas.height);
  }

  // Subtle edge shading for fabric depth
  const edgeShade = ctx.createLinearGradient(0, 0, 0, canvas.height);
  edgeShade.addColorStop(0, "rgba(0, 0, 0, 0.25)");
  edgeShade.addColorStop(0.12, "rgba(0, 0, 0, 0)");
  edgeShade.addColorStop(0.88, "rgba(0, 0, 0, 0)");
  edgeShade.addColorStop(1, "rgba(0, 0, 0, 0.25)");
  ctx.fillStyle = edgeShade;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Thin dashed muted-gold edge stitching lines matching 33.png
  ctx.save();
  ctx.strokeStyle = "rgba(224, 194, 136, 0.45)";
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 6]);
  ctx.beginPath();
  ctx.moveTo(0, 14);
  ctx.lineTo(canvas.width, 14);
  ctx.moveTo(0, canvas.height - 14);
  ctx.lineTo(canvas.width, canvas.height - 14);
  ctx.stroke();
  ctx.restore();

  // Centered cream monospace text running vertically along the strap
  ctx.fillStyle = "#f2e7d0";
  ctx.font = "600 22px 'JetBrains Mono', monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, canvas.width * 0.25, canvas.height / 2);
  ctx.fillText(label, canvas.width * 0.75, canvas.height / 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function drawRoundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawCopyGlyph(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 3.5;
  ctx.lineJoin = "round";
  drawRoundedRect(ctx, x + 9, y + 9, 22, 22, 4);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 4, y + 22);
  ctx.lineTo(x + 2, y + 22);
  ctx.lineTo(x + 2, y + 2);
  ctx.lineTo(x + 22, y + 2);
  ctx.lineTo(x + 22, y + 4);
  ctx.stroke();
  ctx.restore();
}

function drawExternalArrowGlyph(ctx, x, y, color = "#475569") {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.8;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(x + 6, y + 26);
  ctx.lineTo(x + 26, y + 6);
  ctx.moveTo(x + 12, y + 6);
  ctx.lineTo(x + 26, y + 6);
  ctx.lineTo(x + 26, y + 20);
  ctx.stroke();
  ctx.restore();
}

function createBackCardTexture(data) {
  // Matches 1.26 : 1.38 card ratio cleanly
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1120;
  const ctx = canvas.getContext("2d");

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  const renderCard = (qrImg = null) => {
    // Crisp light gray background
    const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
    bg.addColorStop(0, "#e5e7eb");
    bg.addColorStop(1, "#d8dde4");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle inner border
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);

    // Top slot cutout pill
    ctx.fillStyle = "#cbd5e1";
    drawRoundedRect(ctx, canvas.width / 2 - 72, 42, 144, 20, 10);
    ctx.fill();

    // Header row
    ctx.fillStyle = "#334155";
    ctx.font = "700 40px 'Plus Jakarta Sans', sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillText("Contact", 68, 138);

    ctx.fillStyle = "#64748b";
    ctx.font = "700 36px 'JetBrains Mono', monospace";
    ctx.textAlign = "right";
    ctx.fillText(data.badgeNumber, canvas.width - 68, 138);

    ctx.fillStyle = "#cbd5e1";
    ctx.fillRect(68, 170, canvas.width - 136, 3);

    const rows = [
      { label: "PHONE", value: data.phone, glyph: "copy", y: 248 },
      { label: "EMAIL", value: data.email, glyph: "copy", y: 428 },
      {
        label: "LINKEDIN",
        value: data.linkedinHandle,
        glyph: "arrow",
        y: 608,
        linkColor: "#0a66c2",
      },
    ];

    rows.forEach((row, idx) => {
      ctx.fillStyle = "#475569";
      ctx.font = "700 26px 'Plus Jakarta Sans', sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(row.label, 68, row.y);

      const valueColor = row.linkColor ?? "#0f172a";
      ctx.fillStyle = valueColor;
      ctx.font = "800 42px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(row.value, 68, row.y + 58);

      if (row.linkColor) {
        const textWidth = ctx.measureText(row.value).width;
        ctx.fillStyle = row.linkColor;
        ctx.fillRect(68, row.y + 68, textWidth, 3);
      }

      if (row.glyph === "copy") {
        drawCopyGlyph(ctx, canvas.width - 110, row.y + 16);
      } else {
        drawExternalArrowGlyph(ctx, canvas.width - 110, row.y + 16, valueColor);
      }

      if (idx < rows.length - 1) {
        ctx.fillStyle = "#cbd5e1";
        ctx.fillRect(68, row.y + 112, canvas.width - 136, 3);
      }
    });

    // Bottom QR code frame + identity
    const qrBoxSize = 184;
    const qrX = 68;
    const qrY = canvas.height - 64 - qrBoxSize;

    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, qrX, qrY, qrBoxSize, qrBoxSize, 22);
    ctx.fill();
    ctx.stroke();

    if (qrImg) {
      ctx.drawImage(qrImg, qrX + 14, qrY + 14, qrBoxSize - 28, qrBoxSize - 28);
    }

    ctx.fillStyle = "#0f172a";
    ctx.font = "800 38px 'Plus Jakarta Sans', sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(data.name, qrX + qrBoxSize + 34, qrY + 76);

    ctx.fillStyle = "#334155";
    ctx.font = "600 28px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(data.badgeIssuedText, qrX + qrBoxSize + 34, qrY + 126);

    texture.needsUpdate = true;
  };

  renderCard();

  const qrImg = new Image();
  qrImg.crossOrigin = "anonymous";
  qrImg.onload = () => renderCard(qrImg);
  qrImg.src = data.qrCode;

  return texture;
}

function BandAndCard({
  profile = fallbackProfile,
  maxSpeed = 24,
  minSpeed = 6,
  onActionFeedback,
}) {
  const gl = useThree((state) => state.gl);
  const band = useRef(null);
  const fixed = useRef(null);
  const j1 = useRef(null);
  const j2 = useRef(null);
  const j3 = useRef(null);
  const card = useRef(null);
  const flipGroup = useRef(null);

  const vec = useMemo(() => new THREE.Vector3(), []);
  const ang = useMemo(() => new THREE.Vector3(), []);
  const rot = useMemo(() => new THREE.Vector3(), []);
  const dir = useMemo(() => new THREE.Vector3(), []);
  const ribbonPt = useMemo(() => new THREE.Vector3(), []);
  const ribbonTan = useMemo(() => new THREE.Vector3(), []);
  const ribbonSide0 = useMemo(() => new THREE.Vector3(), []);
  const ribbonSide1 = useMemo(() => new THREE.Vector3(), []);
  const ribbonSide = useMemo(() => new THREE.Vector3(), []);
  const ribbonNorm = useMemo(() => new THREE.Vector3(), []);
  const cardRight = useMemo(() => new THREE.Vector3(), []);
  const worldRight = useMemo(() => new THREE.Vector3(1, 0, 0), []);
  const claspAnchorWorld = useMemo(() => new THREE.Vector3(), []);
  const cardQuat = useMemo(() => new THREE.Quaternion(), []);
  const dragTarget = useMemo(() => new THREE.Vector3(), []);
  const dragCurrent = useMemo(() => new THREE.Vector3(), []);

  const [dragged, setDragged] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  const pointerDownInfoRef = useRef({
    active: false,
    x: 0,
    y: 0,
    uv: null,
  });
  const isFlippedRef = useRef(false);
  const flipDirRef = useRef(1);

  useEffect(() => {
    isFlippedRef.current = isFlipped;
  }, [isFlipped]);

  const segmentProps = useMemo(
    () => ({
      type: "dynamic",
      canSleep: true,
      colliders: false,
      angularDamping: 4.5,
      linearDamping: 4.5,
      collisionGroups: ROPE_COLLISION_GROUP,
    }),
    []
  );

  const [curve] = useState(() => {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1.35, 0),
      new THREE.Vector3(0, 1.66, 0),
      new THREE.Vector3(0, 1.97, 0),
      new THREE.Vector3(0, 2.28, 0),
    ]);
    c.curveType = "chordal";
    return c;
  });

  const ribbonGeometry = useMemo(() => createRibbonGeometry(), []);

  const bandTexture = useMemo(
    () => createLanyardBandTexture(profile.lanyardTag || fallbackProfile.lanyardTag),
    [profile.lanyardTag]
  );

  // Load the exact image file directly for the front badge face
  const frontTexture = useMemo(() => {
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");
    const tex = loader.load(profile.photo || fallbackProfile.photo);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }, [profile.photo]);

  const backTexture = useMemo(
    () =>
      createBackCardTexture({
        badgeNumber: profile.badgeNumber || fallbackProfile.badgeNumber,
        phone: profile.phone || fallbackProfile.phone,
        email: profile.email || fallbackProfile.email,
        linkedinHandle: profile.linkedinHandle || fallbackProfile.linkedinHandle,
        qrCode: profile.qrCode || fallbackProfile.qrCode,
        name: profile.name || fallbackProfile.name,
        badgeIssuedText: profile.badgeIssuedText || fallbackProfile.badgeIssuedText,
      }),
    [
      profile.badgeNumber,
      profile.phone,
      profile.email,
      profile.linkedinHandle,
      profile.qrCode,
      profile.name,
      profile.badgeIssuedText,
    ]
  );

  const updateRibbonVertices = useMemo(
    () => (activeCardQuat = null) => {
      const posAttr = ribbonGeometry.getAttribute("position");
      const normAttr = ribbonGeometry.getAttribute("normal");
      if (!posAttr || !normAttr) return;

      if (activeCardQuat) {
        cardRight.set(1, 0, 0).applyQuaternion(activeCardQuat).normalize();
      } else {
        cardRight.copy(worldRight);
      }

      for (let i = 0; i <= RIBBON_SEGMENTS; i++) {
        const t = i / RIBBON_SEGMENTS;
        curve.getPointAt(t, ribbonPt);
        curve.getTangentAt(t, ribbonTan).normalize();

        // Blend from card's bottom clasp orientation to world X at the top anchor
        ribbonSide0.copy(cardRight).lerp(worldRight, t);
        ribbonSide0.addScaledVector(ribbonTan, -ribbonSide0.dot(ribbonTan));
        if (ribbonSide0.lengthSq() < 1e-5) {
          ribbonSide0.copy(worldRight);
        } else {
          ribbonSide0.normalize();
        }

        ribbonSide1.crossVectors(ribbonSide0, ribbonTan).normalize();

        const twist = t * RIBBON_TWIST_RADIANS;
        const cosT = Math.cos(twist);
        const sinT = Math.sin(twist);

        ribbonSide
          .copy(ribbonSide0)
          .multiplyScalar(cosT)
          .addScaledVector(ribbonSide1, sinT);

        ribbonNorm.crossVectors(ribbonSide, ribbonTan).normalize();

        const vIdx = i * 2;
        posAttr.setXYZ(
          vIdx,
          ribbonPt.x - ribbonSide.x * RIBBON_HALF_WIDTH,
          ribbonPt.y - ribbonSide.y * RIBBON_HALF_WIDTH,
          ribbonPt.z - ribbonSide.z * RIBBON_HALF_WIDTH
        );
        posAttr.setXYZ(
          vIdx + 1,
          ribbonPt.x + ribbonSide.x * RIBBON_HALF_WIDTH,
          ribbonPt.y + ribbonSide.y * RIBBON_HALF_WIDTH,
          ribbonPt.z + ribbonSide.z * RIBBON_HALF_WIDTH
        );

        normAttr.setXYZ(vIdx, ribbonNorm.x, ribbonNorm.y, ribbonNorm.z);
        normAttr.setXYZ(vIdx + 1, ribbonNorm.x, ribbonNorm.y, ribbonNorm.z);
      }

      posAttr.needsUpdate = true;
      normAttr.needsUpdate = true;
    },
    [
      cardRight,
      curve,
      ribbonGeometry,
      ribbonNorm,
      ribbonPt,
      ribbonSide,
      ribbonSide0,
      ribbonSide1,
      ribbonTan,
      worldRight,
    ]
  );

  useEffect(() => {
    updateRibbonVertices();
    return () => {
      ribbonGeometry.dispose();
      bandTexture.dispose();
      frontTexture.dispose();
      backTexture.dispose();
    };
  }, [
    backTexture,
    bandTexture,
    frontTexture,
    ribbonGeometry,
    updateRibbonVertices,
  ]);

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = dragged ? "grabbing" : "grab";
      return () => {
        document.body.style.cursor = "auto";
      };
    }
    return undefined;
  }, [hovered, dragged]);

  const handleCardAction = async (uv) => {
    if (isFlippedRef.current && uv) {
      if (uv.x > 0.72 && uv.y >= 0.65 && uv.y <= 0.78) {
        try {
          await navigator.clipboard?.writeText(profile.phone);
          onActionFeedback?.("Copied phone number");
        } catch {
          // Ignore clipboard errors
        }
        return;
      }

      if (uv.x > 0.72 && uv.y >= 0.48 && uv.y <= 0.62) {
        try {
          await navigator.clipboard?.writeText(profile.email);
          onActionFeedback?.("Copied email address");
        } catch {
          // Ignore clipboard errors
        }
        return;
      }

      if (uv.y >= 0.32 && uv.y <= 0.46) {
        window.open(profile.linkedinUrl, "_blank", "noopener,noreferrer");
        return;
      }
    }

    flipDirRef.current *= -1;
    const impulseDir = flipDirRef.current;
    setIsFlipped((prev) => !prev);

    if (card.current) {
      card.current.wakeUp();
      card.current.applyImpulse(
        { x: impulseDir * 0.14, y: 0.08, z: 0.035 },
        true
      );
      card.current.applyTorqueImpulse(
        { x: 0, y: impulseDir * 0.045, z: -impulseDir * 0.025 },
        true
      );
    }
  };

  useEffect(() => {
    if (!dragged) return undefined;

    const handleWindowPointerUp = (event) => {
      setDragged(false);
      if (pointerDownInfoRef.current.active) {
        const moved = Math.hypot(
          event.clientX - pointerDownInfoRef.current.x,
          event.clientY - pointerDownInfoRef.current.y
        );
        const uv = pointerDownInfoRef.current.uv;
        pointerDownInfoRef.current.active = false;
        if (moved < 12) {
          handleCardAction(uv);
        }
      }
    };

    window.addEventListener("pointerup", handleWindowPointerUp);
    window.addEventListener("pointercancel", handleWindowPointerUp);
    return () => {
      window.removeEventListener("pointerup", handleWindowPointerUp);
      window.removeEventListener("pointercancel", handleWindowPointerUp);
    };
  });

  // 3 rope joints (0.31 each = 0.93 total, matching 33.png length) + 1 spherical card joint
  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 0.31]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 0.31]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 0.31]);
  useSphericalJoint(j3, card, [
    [0, 0, 0],
    [0, 1.54, 0],
  ]);

  useFrame((state, delta) => {
    if (dragged && card.current) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp());

      dragTarget.set(
        THREE.MathUtils.clamp(vec.x - dragged.x, -1.15, 1.15),
        THREE.MathUtils.clamp(vec.y - dragged.y, -1.25, 0.75),
        THREE.MathUtils.clamp(vec.z - dragged.z, -0.7, 0.7)
      );
      const cur = card.current.translation();
      dragCurrent.set(cur.x, cur.y, cur.z).lerp(
        dragTarget,
        Math.min(1, delta * 8)
      );
      card.current.setNextKinematicTranslation({
        x: dragCurrent.x,
        y: dragCurrent.y,
        z: dragCurrent.z,
      });
    }

    if (
      fixed.current &&
      j1.current &&
      j2.current &&
      j3.current &&
      card.current
    ) {
      [j1, j2].forEach((ref) => {
        if (!ref.current.lerped) {
          ref.current.lerped = new THREE.Vector3().copy(
            ref.current.translation()
          );
        }
        const clampedDistance = Math.max(
          0.1,
          Math.min(1, ref.current.lerped.distanceTo(ref.current.translation()))
        );
        ref.current.lerped.lerp(
          ref.current.translation(),
          delta * (minSpeed + clampedDistance * (maxSpeed - minSpeed))
        );
      });

      const r = card.current.rotation();
      cardQuat.set(r.x, r.y, r.z, r.w);
      claspAnchorWorld
        .set(0, 1.51, 0)
        .applyQuaternion(cardQuat)
        .add(card.current.translation());

      curve.points[0].copy(claspAnchorWorld);
      curve.points[1].copy(j2.current.lerped);
      curve.points[2].copy(j1.current.lerped);
      curve.points[3].copy(fixed.current.translation());
      updateRibbonVertices(cardQuat);

      ang.copy(card.current.angvel());
      rot.copy(card.current.rotation());
      card.current.setAngvel({
        x: ang.x,
        y: ang.y - rot.y * 0.25,
        z: ang.z,
      });
    }

    if (flipGroup.current) {
      const targetRotationY = isFlipped ? Math.PI : 0;
      flipGroup.current.rotation.y = THREE.MathUtils.lerp(
        flipGroup.current.rotation.y,
        targetRotationY,
        Math.min(1, delta * 3.6)
      );
    }
  });

  return (
    <>
      <group position={[0, 2.28, 0]}>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />
        <RigidBody position={[0.01, -0.31, 0]} ref={j1} {...segmentProps}>
          <BallCollider args={[0.05]} mass={0.5} />
        </RigidBody>
        <RigidBody position={[0.02, -0.62, 0]} ref={j2} {...segmentProps}>
          <BallCollider args={[0.05]} mass={0.5} />
        </RigidBody>
        <RigidBody position={[0.01, -0.93, 0]} ref={j3} {...segmentProps}>
          <BallCollider args={[0.05]} mass={0.5} />
        </RigidBody>

        <RigidBody
          position={[0.01, -2.47, 0]}
          ref={card}
          {...segmentProps}
          type={dragged ? "kinematicPosition" : "dynamic"}
        >
          <CuboidCollider
            args={[1.18, 1.3, 0.05]}
            position={[0, 0, 0]}
            mass={0.5}
          />

          <group
            scale={1.76}
            position={[0, 0, 0]}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            onPointerDown={(e) => {
              e.stopPropagation();
              try {
                gl.domElement.setPointerCapture?.(e.pointerId);
              } catch {
                // Ignore if pointer capture is unavailable
              }
              pointerDownInfoRef.current = {
                active: true,
                x: e.clientX,
                y: e.clientY,
                uv: e.uv ? e.uv.clone() : null,
              };
              setDragged(
                new THREE.Vector3()
                  .copy(e.point)
                  .sub(vec.copy(card.current.translation()))
              );
            }}
            onPointerUp={(e) => {
              e.stopPropagation();
              try {
                if (gl.domElement.hasPointerCapture?.(e.pointerId)) {
                  gl.domElement.releasePointerCapture(e.pointerId);
                }
              } catch {
                // Ignore release errors
              }
              setDragged(false);
              if (pointerDownInfoRef.current.active) {
                const moved = Math.hypot(
                  e.clientX - pointerDownInfoRef.current.x,
                  e.clientY - pointerDownInfoRef.current.y
                );
                const uv = e.uv ?? pointerDownInfoRef.current.uv;
                pointerDownInfoRef.current.active = false;
                if (moved < 12) {
                  handleCardAction(uv);
                }
              }
            }}
          >
            {/* 33.png-style Brushed Gold Clasp + Small Eyelet + Large C-Ring */}
            <group>
              {/* Wide brushed-gold clasp holding the strap */}
              <RoundedBox
                args={[0.25, 0.11, 0.052]}
                radius={0.022}
                smoothness={4}
                position={[0, 0.82, 0]}
              >
                <meshStandardMaterial
                  color="#cdb078"
                  metalness={0.8}
                  roughness={0.3}
                />
              </RoundedBox>

              {/* Small gold eyelet ring directly below clasp */}
              <mesh position={[0, 0.752, 0]}>
                <torusGeometry args={[0.032, 0.01, 14, 28]} />
                <meshStandardMaterial
                  color="#dfc287"
                  metalness={0.86}
                  roughness={0.22}
                />
              </mesh>

              {/* Large gold C-ring hooking through eyelet into badge slot */}
              <mesh
                position={[0, 0.714, 0.019]}
                rotation={[0.24, 0.28, 1.13]}
              >
                <torusGeometry args={[0.046, 0.011, 16, 36, Math.PI * 1.56]} />
                <meshStandardMaterial
                  color="#e7ca8f"
                  metalness={0.88}
                  roughness={0.22}
                />
              </mesh>
            </group>

            {/* 3D Flippable Card Body (exact i1.png ratio 1.26 : 1.38) */}
            <group ref={flipGroup} position={[0, 0, 0]}>
              <RoundedBox
                args={[1.34, 1.48, 0.036]}
                radius={0.075}
                smoothness={4}
              >
                <meshStandardMaterial
                  color={isFlipped ? "#cbd5e1" : "#1a1a24"}
                  roughness={0.35}
                  metalness={0.12}
                />
              </RoundedBox>

              {/* Front Face (+Z): Exact Portrait Image File */}
              <mesh position={[0, 0, 0.022]}>
                <planeGeometry args={[1.26, 1.38]} />
                <meshStandardMaterial
                  map={frontTexture}
                  emissive="#ffffff"
                  emissiveMap={frontTexture}
                  emissiveIntensity={0.22}
                  roughness={0.35}
                  metalness={0.02}
                />
              </mesh>

              {/* Top pill slot recess on front face where the C-ring hooks */}
              <RoundedBox
                args={[0.165, 0.024, 0.004]}
                radius={0.011}
                smoothness={3}
                position={[0, 0.672, 0.0225]}
              >
                <meshStandardMaterial
                  color="#1c2030"
                  roughness={0.75}
                  metalness={0.05}
                />
              </RoundedBox>

              {/* Back Face (-Z): Light Gray Contact Card + QR Code */}
              <mesh position={[0, 0, -0.022]} rotation={[0, Math.PI, 0]}>
                <planeGeometry args={[1.26, 1.38]} />
                <meshStandardMaterial
                  map={backTexture}
                  emissive="#ffffff"
                  emissiveMap={backTexture}
                  emissiveIntensity={0.48}
                  roughness={0.45}
                  metalness={0.02}
                />
              </mesh>
            </group>
          </group>
        </RigidBody>
      </group>

      {/* Twisted 3D Woven Lanyard Band matching 33.png */}
      <mesh ref={band} geometry={ribbonGeometry} frustumCulled={false}>
        <meshStandardMaterial
          map={bandTexture}
          emissive="#ffffff"
          emissiveMap={bandTexture}
          emissiveIntensity={0.28}
          roughness={0.78}
          metalness={0.06}
          side={THREE.DoubleSide}
        />
      </mesh>
    </>
  );
}

export default function Lanyard3D({ profile = fallbackProfile, fallback }) {
  const [feedback, setFeedback] = useState("");
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleActionFeedback = (message) => {
    setFeedback(message);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setFeedback(""), 2000);
  };

  return (
    <LanyardErrorBoundary fallback={fallback}>
      <div className="relative h-[390px] w-full sm:h-[500px]">
        <Canvas
          style={{ touchAction: "pan-y" }}
          camera={{ position: [0, 0.15, 9.5], fov: 25 }}
          dpr={[1, 2]}
          gl={{ alpha: true, antialias: true }}
          onCreated={({ gl }) => {
            gl.setClearColor(new THREE.Color(0x000000), 0);
          }}
        >
          <ambientLight intensity={1.75} />
          <hemisphereLight args={["#fff8eb", "#1b1a23", 1.1]} />
          <directionalLight position={[3, 5, 6]} intensity={1.8} />
          <directionalLight
            position={[-4, 2, 4]}
            intensity={0.85}
            color="#f8d49a"
          />
          <pointLight position={[0, -2, 5]} intensity={0.9} color="#ffffff" />
          <Suspense fallback={null}>
            <Physics
              interpolate
              gravity={[0, -11, 0]}
              numSolverIterations={16}
              numInternalPgsIterations={4}
              timeStep={1 / 60}
            >
              <BandAndCard
                profile={profile}
                onActionFeedback={handleActionFeedback}
              />
            </Physics>
          </Suspense>
        </Canvas>

        {feedback && (
          <div
            role="status"
            className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-[#f8d49a]/35 bg-[#17161e]/90 px-3.5 py-1 text-xs font-medium text-[#f8d49a] shadow-lg backdrop-blur-sm"
          >
            {feedback}
          </div>
        )}
      </div>
    </LanyardErrorBoundary>
  );
}
