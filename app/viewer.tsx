"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  Lightformer,
  Bounds,
  useGLTF,
  useAnimations,
  useProgress,
} from "@react-three/drei";
import { KTX2Loader } from "three/examples/jsm/loaders/KTX2Loader.js";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";
import * as T from "three";
import {
  Component,
  Suspense,
  useRef,
  useState,
  useEffect,
  useMemo,
} from "react";
import { Maximize, Pause, Play, RotateCcw, Move3d, X } from "lucide-react";
class Guard extends Component<any, any> {
  state = { bad: false };
  static getDerivedStateFromError() {
    return { bad: true };
  }
  render() {
    return this.state.bad ? this.props.fallback : this.props.children;
  }
}
function StudioLight({ warm }: any) {
  return (
    <Environment resolution={256}>
      {[
        [0, 5, 1, 10, 4, 6],
        [-5, 1, -2, 3, 7, 4],
        [4, 2, 2, 1, 7, 8],
        [0, -5, -2, 8, 3, 2],
        [0, 0, -6, 8, 1, 7],
        [-3, 0, 4, 1, 6, 3],
        [5, -3, -3, 5, 6, 10],
      ].map(([x, y, z, w, h, i], n) => (
        <Lightformer
          key={n}
          position={[x, y, z]}
          scale={[w, h, 1]}
          intensity={i}
          color={
            n === 6 || (n === 3 && warm)
              ? "#ff5200"
              : warm
                ? "#ffe4c5"
                : "#e4ecff"
          }
          onUpdate={(s) => s.lookAt(0, 0, 0)}
        />
      ))}
    </Environment>
  );
}
function Sculpture({ mode }: any) {
  let aspect = useThree((s) => s.size.width / s.size.height);
  let geo = useMemo(() => {
    let g = new T.TorusKnotGeometry(1, 0.46, 720, 96, 2, 3),
      p = g.attributes.position,
      c = [];
    for (let i = 0; i < p.count; i++) {
      let u = Math.floor(i / 97) / 720,
        v = (i % 97) / 96,
        a = 2 * Math.PI * (v * 12 + u * 18),
        s = Math.cos(a),
        r =
          0.034 * s +
          0.018 * Math.cos(a * 2) +
          0.015 * Math.sin(6.283 * (v * 3 + u * 6));
      let n = g.attributes.normal;
      p.setXYZ(
        i,
        p.getX(i) + r * n.getX(i),
        p.getY(i) + r * n.getY(i),
        p.getZ(i) + r * n.getZ(i),
      );
      let stripe = (v * 3 + u * 4.5) % 1;
      c.push(
        ...(stripe > 0.33 && stripe < 0.41
          ? [1, 0.12, 0.003]
          : [0.56, 0.59, 0.63]),
      );
    }
    g.setAttribute("color", new T.Float32BufferAttribute(c, 3));
    g.computeVertexNormals();
    g.center();
    return g;
  }, []);
  return (
    <mesh
      scale={0.79 * Math.min(1, aspect)}
      geometry={geo}
      rotation={[0.22, -0.23, -0.5]}
    >
      <meshStandardMaterial
        vertexColors={mode === 0}
        metalness={mode === 0 ? 0.94 : 0}
        roughness={mode === 0 ? 0.23 : 0.65}
        color={mode === 3 ? "#ff5500" : "white"}
        wireframe={mode === 1}
      />
    </mesh>
  );
}
const views: Record<string, [number, number, number]> = {
  "/giong-alpha.glb": [-1.8, 0.45, 6.45],
  "/de-xa.glb": [0, 0.45, 6],
  "/ngua-mecha.glb": [3.25, 0.95, 6.35],
  "/huyen-giao.glb": [3.3, 3.3, 3.8],
  "/kinh-thanh.glb": [3.6, 3.65, 3.12],
  "/cau-rong.glb": [3.25, 1.7, -4.75],
  "/thanh-pho-hoang-tan.glb": [3, 3.6, 3.75],
};
function FileScene({ src, mode, play, loaded }: any) {
  const aspect = useThree((s) => s.size.width / s.size.height);
  let gl = useThree((s) => s.gl),
    { scene: sourceScene, animations } = useGLTF(
      String(src),
      "/draco/",
      true,
      (l) =>
        l.setKTX2Loader(
          new KTX2Loader()
            .setTranscoderPath("/basis/")
            .detectSupport(gl) as any,
        ),
    ),
    scene = useMemo(() => clone(sourceScene), [sourceScene]),
    { actions } = useAnimations(animations, scene);
  useEffect(() => {
    loaded(true);
    scene.traverse((o: any) => {
      if (o.isMesh) {
        o.userData.original ??= o.material;
        o.material = mode
          ? new T.MeshStandardMaterial({
              wireframe: mode === 1,
              color: mode === 3 ? "#ff5500" : "white",
            })
          : o.userData.original;
      }
    });
  }, [scene, mode]);
  useEffect(() => {
    let a = Object.values(actions)[0];
    if (a) {
      a.play();
      a.paused = !play;
    }
  }, [actions, play]);
  const framing = useMemo(() => {
    if (!views[src]) return null;
    const box = new T.Box3().setFromObject(scene, true);
    const size = box.getSize(new T.Vector3());
    return {
      offset: box.getCenter(new T.Vector3()).negate(),
      diameter: Math.hypot(size.x, size.z),
      height: size.y,
    };
  }, [src, scene]);
  if (framing)
    return (
      <group
        scale={Math.min(
          (3.85 * aspect) / framing.diameter,
          (src === "/cau-rong.glb" ? 6.6 : 4.5) / framing.diameter,
          3.7 / framing.height,
        )}
      >
        <group position={framing.offset}>
          <primitive object={scene} />
        </group>
      </group>
    );
  if (src === "/giong.glb")
    return (
      <group rotation={[0.16, -0.94, 0]} scale={Math.min(1.19, 1.06 * aspect)}>
        <primitive object={scene} position={[0, -1.49, -0.84]} />
      </group>
    );
  return (
    <Bounds fit clip observe margin={1.25}>
      <primitive object={scene} />
    </Bounds>
  );
}
function Spin({ children, auto }: any) {
  let ref = useRef<any>(null),
    time = useRef(0);
  useFrame(({ pointer }, dt) => {
    if (auto) {
      time.current += Math.min(dt, 0.04);
      ref.current.rotation.y =
        0.42 * Math.sin(time.current * 0.46) + pointer.x * 0.13;
      ref.current.rotation.x = pointer.y * 0.1;
    }
  });
  return <group ref={ref}>{children}</group>;
}
export default function Viewer({
  src = "orbit",
  hero = false,
  en,
  image = "/4.webp",
}: any) {
  const rider = src === "/giong.glb";
  let [mode, M] = useState(0),
    [warm, W] = useState(false),
    [bg, B] = useState(""),
    [full, F] = useState(false),
    [auto, A] = useState(false),
    [play, P] = useState(true),
    [reset, R] = useState(0),
    [ok, O] = useState(false),
    [ready, D] = useState(false),
    { progress, active } = useProgress();
  useEffect(() => {
    O(!!document.createElement("canvas").getContext("webgl2"));
    const motion = !matchMedia("(prefers-reduced-motion:reduce)").matches;
    A(motion && !rider);
    P(motion);
    function esc(e: any) {
      if (e.key === "Escape") F(false);
    }
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);
  let fallback = <img className="poster" src={image} alt="3D preview" />;
  return (
    <div
      className={"viewer " + (full ? "full " : "") + (hero ? "compact" : "")}
      style={{ background: hero && !full ? "transparent" : bg || undefined }}
    >
      {(!ready || !ok) && fallback}
      {ok && (
        <Guard key={src} fallback={fallback}>
          <Canvas
            key={reset}
            dpr={[1, 1.6]}
            camera={{ position: views[src] || [0, 0, 6], fov: 41 }}
            gl={{ alpha: true, antialias: true, preserveDrawingBuffer: true }}
            onCreated={() => {
              if (src === "orbit") D(true);
            }}
          >
            <ambientLight intensity={0.4} />
            <directionalLight position={[4, 6, 4]} intensity={2} />
            <StudioLight warm={warm} />
            <Suspense fallback={null}>
              {src === "orbit" ? (
                <Spin auto={auto}>
                  <Sculpture mode={mode} />
                </Spin>
              ) : (
                <FileScene {...{ src, mode, play }} loaded={D} />
              )}
            </Suspense>
            <OrbitControls
              makeDefault
              enableZoom={!hero || full}
              enablePan={!hero || full}
              autoRotateSpeed={views[src] ? 0.55 : 2}
              autoRotate={auto && src !== "orbit"}
            />
          </Canvas>
        </Guard>
      )}
      {active && <progress value={progress} max="100" />}
      <div className="tools">
        {ok && (
          <>
            <button
              title={
                rider && !full
                  ? play
                    ? en
                      ? "Pause"
                      : "Tạm dừng"
                    : en
                      ? "Play"
                      : "Phát"
                  : en
                    ? "Rotate"
                    : "Xoay"
              }
              onClick={() => (rider && !full ? P(!play) : A(!auto))}
            >
              {(rider && !full ? play : auto) ? <Pause /> : <Play />}
            </button>
            {hero && !full ? (
              <small>
                <Move3d />
                {en ? "Drag to rotate" : "Kéo để xoay"}
              </small>
            ) : (
              <>
                <button title="Reset" onClick={() => R(reset + 1)}>
                  <RotateCcw />
                </button>
                <select
                  aria-label="Material"
                  value={mode}
                  onChange={(e) => M(+e.target.value)}
                >
                  {["Original", "Wireframe", "Clay", "Orange"].map((a, i) => (
                    <option key={a} value={i}>
                      {a}
                    </option>
                  ))}
                </select>
                <button onClick={() => W(!warm)}>
                  {warm ? "Warm HDR" : "Studio HDR"}
                </button>
                <input
                  aria-label="Background"
                  type="color"
                  value={bg || "#f3f2ef"}
                  onChange={(e) => B(e.target.value)}
                />
                {src !== "orbit" && !views[src] && (
                  <button onClick={() => P(!play)}>
                    Animation {play ? "Ⅱ" : "▶"}
                  </button>
                )}
              </>
            )}
          </>
        )}
        <button title="Fullscreen" onClick={() => F(!full)}>
          {full ? <X /> : <Maximize />}
        </button>
      </div>
    </div>
  );
}
