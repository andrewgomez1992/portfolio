import { useEffect, useRef } from "react";
import * as THREE from "three";
import { getTheme, subscribe } from "./theme.js";

const hx = (c) => parseInt(c.slice(1), 16);

function makeGeometry(kind) {
  switch (kind) {
    case "octa": return new THREE.OctahedronGeometry(1.1);
    case "dodeca": return new THREE.DodecahedronGeometry(1.1);
    case "knot": return new THREE.TorusKnotGeometry(0.75, 0.24, 90, 10);
    case "box": return new THREE.BoxGeometry(1.5, 1.5, 1.5, 2, 2, 2);
    case "ring": return new THREE.TorusGeometry(1.0, 0.2, 8, 40);
    case "disc": return new THREE.CylinderGeometry(1.0, 1.0, 0.3, 18, 1);
    case "beacon": return new THREE.ConeGeometry(0.85, 1.7, 5, 1);
    default: return new THREE.IcosahedronGeometry(1.1, 1);
  }
}

export default function World({ nodes, activeId, onPick, onFail }) {
  const mountRef = useRef(null);
  const labelRefs = useRef({});
  const live = useRef({ activeId: null });

  useEffect(() => {
    live.current.activeId = activeId;
  }, [activeId]);

  useEffect(() => {
    const el = mountRef.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch (e) {
      onFail?.();
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    let T = getTheme();
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(hx(T.fog), 0.032);
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 200);
    camera.position.set(0, 3, 16);

    // floor grid
    const makeGrid = () => {
      const g = new THREE.GridHelper(90, 90, hx(T.dim), hx(T.gridLine));
      g.position.y = -4;
      g.material.transparent = true;
      g.material.opacity = 0.55;
      return g;
    };
    let grid = makeGrid();
    scene.add(grid);

    // stars
    const starCount = 1400;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 18 + Math.random() * 40;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      starPos[i * 3 + 1] = r * Math.cos(ph) * 0.6 + 4;
      starPos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: hx(T.stars), size: 0.07, transparent: true, opacity: 0.7 })
    );
    scene.add(stars);

    // hub
    const hub = new THREE.Group();
    const hubOuter = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.5, 1),
      new THREE.MeshBasicMaterial({ color: hx(T.g), wireframe: true })
    );
    const hubInner = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.7),
      new THREE.MeshBasicMaterial({ color: hx(T.hi), wireframe: true })
    );
    hub.add(hubOuter, hubInner);
    scene.add(hub);

    // nodes, links and data packets
    const picks = [];
    const items = nodes.map((n, i) => {
      const group = new THREE.Group();
      group.position.set(...n.pos);
      const wire = new THREE.Mesh(
        makeGeometry(n.kind),
        new THREE.MeshBasicMaterial({ color: hx(T.g), wireframe: true, transparent: true, opacity: 0.9 })
      );
      const core = new THREE.Mesh(
        makeGeometry(n.kind),
        new THREE.MeshBasicMaterial({ color: hx(n.section ? T.altCore : T.core), transparent: true, opacity: 0.55 })
      );
      core.scale.setScalar(0.92);
      wire.userData.id = n.id;
      group.add(core, wire);
      scene.add(group);
      picks.push(wire);

      const pts = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(...n.pos)];
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: hx(n.section ? T.altDim : T.dim), transparent: true, opacity: 0.6 })
      );
      scene.add(line);

      const packet = new THREE.Mesh(
        new THREE.SphereGeometry(0.09, 8, 8),
        new THREE.MeshBasicMaterial({ color: hx(T.packet) })
      );
      scene.add(packet);
      return { n, group, wire, line, packet, phase: i * 0.7, home: new THREE.Vector3(...n.pos) };
    });

    const applyTheme = () => {
      scene.fog.color.setHex(hx(T.fog));
      stars.material.color.setHex(hx(T.stars));
      hubOuter.material.color.setHex(hx(T.g));
      hubInner.material.color.setHex(hx(T.hi));
      items.forEach((it) => {
        it.line.material.color.setHex(hx(it.n.section ? T.altDim : T.dim));
        it.packet.material.color.setHex(hx(T.packet));
        it.group.children[0].material.color.setHex(hx(it.n.section ? T.altCore : T.core));
      });
      scene.remove(grid);
      grid.geometry.dispose();
      grid.material.dispose();
      grid = makeGrid();
      scene.add(grid);
    };
    const unsub = subscribe(() => {
      T = getTheme();
      applyTheme();
    });

    // sizing
    const resize = () => {
      const w = el.clientWidth || window.innerWidth;
      const h = el.clientHeight || window.innerHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      applyViewOffset(true);
      camera.updateProjectionMatrix();
    };
    // On phones the scene sits lower, below the hero text, when nothing is open. While a
    // node is open the offset eases back to 0 so the node and its label stay in frame.
    let viewY = 0;
    const applyViewOffset = (snap) => {
      const w = el.clientWidth;
      const h = el.clientHeight || window.innerHeight;
      if (w > 720) {
        if (camera.view?.enabled) camera.clearViewOffset();
        viewY = 0;
        return;
      }
      const target = (live.current.activeId ? 0 : -0.14) * h;
      viewY = snap ? target : viewY + (target - viewY) * 0.12;
      if (Math.abs(target - viewY) < 0.5) viewY = target;
      camera.setViewOffset(w, h, 0, Math.round(viewY), w, h);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    // input
    const mouse = new THREE.Vector2(0, 0);
    const ray = new THREE.Raycaster();
    let hoverId = null;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      mouse.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    };
    // A touch tap often fires no pointermove, so `hoverId` can be stale. Re-pick
    // from the click's own coordinates instead (without moving the parallax `mouse`).
    const tap = new THREE.Vector2();
    const onClick = (e) => {
      const r = el.getBoundingClientRect();
      tap.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      tap.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      ray.setFromCamera(tap, camera);
      const hit = ray.intersectObjects(picks, false)[0];
      if (hit) onPick(hit.object.userData.id);
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("click", onClick);

    // zoom: mouse wheel, pinch, on-screen buttons and +/- keys (via "world-zoom")
    const ZMIN = 0.7;
    const ZMAX = 2.2;
    const ZDEFAULT = el.clientWidth < 720 ? 2 : 1.35;
    let zoomT = ZDEFAULT;
    let zoom = ZDEFAULT;
    const clampZ = (z) => Math.min(ZMAX, Math.max(ZMIN, z));
    const onWheel = (e) => {
      e.preventDefault();
      zoomT = clampZ(zoomT * Math.exp(e.deltaY * 0.0012));
    };
    const onZoomEvt = (e) => {
      if (e.detail?.reset) zoomT = ZDEFAULT;
      else zoomT = clampZ(zoomT * (e.detail?.factor || 1));
    };
    const touches = new Map();
    let pinch0 = 0;
    const onDown = (e) => {
      if (e.pointerType !== "touch") return;
      touches.set(e.pointerId, [e.clientX, e.clientY]);
      if (touches.size === 2) {
        const [p, q] = [...touches.values()];
        pinch0 = Math.hypot(p[0] - q[0], p[1] - q[1]);
      }
    };
    const onTouchMove = (e) => {
      if (e.pointerType !== "touch" || !touches.has(e.pointerId)) return;
      touches.set(e.pointerId, [e.clientX, e.clientY]);
      if (touches.size === 2 && pinch0) {
        const [p, q] = [...touches.values()];
        const d = Math.hypot(p[0] - q[0], p[1] - q[1]);
        zoomT = clampZ(zoomT * (pinch0 / d));
        pinch0 = d;
      }
    };
    const onUp = (e) => {
      touches.delete(e.pointerId);
      pinch0 = 0;
    };
    const onDbl = () => {
      if (!hoverId) zoomT = ZDEFAULT;
    };
    el.addEventListener("dblclick", onDbl);
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onTouchMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    window.addEventListener("world-zoom", onZoomEvt);

    // loop
    const clock = new THREE.Clock();
    const desiredPos = new THREE.Vector3();
    const desiredLook = new THREE.Vector3();
    const look = new THREE.Vector3(0, 0, 0);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let angle = 0.5;
    let raf;
    const proj = new THREE.Vector3();

    const tick = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      const active = items.find((it) => it.n.id === live.current.activeId);

      if (active) {
        const outward = active.home.clone().setY(0).normalize();
        desiredPos.copy(active.home).addScaledVector(outward, 4.6 * (0.75 + 0.25 * zoom)).add(new THREE.Vector3(0, 1.2, 0));
        // sidestep so the node sits left of centre, leaving room for the info card
        desiredPos.x += -outward.z * 1.4;
        desiredPos.z += outward.x * 1.4;
        desiredLook.copy(active.home);
      } else {
        if (!reduce) angle += dt * 0.07;
        desiredPos.set(Math.cos(angle) * 15.5 * zoom, (3.2 + Math.sin(t * 0.3) * 0.5) * zoom, Math.sin(angle) * 15.5 * zoom);
        desiredLook.set(0, 0.2, 0);
      }
      desiredPos.x += mouse.x * 0.6;
      desiredPos.y += mouse.y * 0.4;
      const k = 1 - Math.pow(0.02, dt);
      zoom += (zoomT - zoom) * k;
      scene.fog.density = 0.032 / Math.max(zoom, 1);
      camera.position.lerp(desiredPos, k);
      look.lerp(desiredLook, k);
      camera.lookAt(look);
      if (el.clientWidth <= 720) {
        applyViewOffset(false);
        camera.updateProjectionMatrix();
      }

      hub.rotation.y += dt * 0.4;
      hubInner.rotation.x -= dt * 0.8;
      stars.rotation.y += dt * 0.004;

      items.forEach((it) => {
        const isActive = it.n.id === live.current.activeId;
        it.group.rotation.y += dt * (isActive ? 0.9 : 0.35);
        it.group.rotation.x += dt * 0.12;
        it.group.position.y = it.home.y + Math.sin(t * 0.8 + it.phase) * 0.18;
        const target = isActive ? 1.35 : it.n.id === hoverId ? 1.18 : 1;
        it.group.scale.lerp(new THREE.Vector3(target, target, target), k);
        const hot = isActive || it.n.id === hoverId;
        it.wire.material.color.setHex(
          it.n.section ? hx(hot ? T.altHi : T.alt) : hx(hot ? T.hi : T.g)
        );
        const f = (t * 0.25 + it.phase) % 1;
        it.packet.position.set(it.home.x * f, it.home.y * f, it.home.z * f);
      });

      ray.setFromCamera(mouse, camera);
      const hit = ray.intersectObjects(picks, false)[0];
      hoverId = hit ? hit.object.userData.id : null;
      el.style.cursor = hoverId ? "pointer" : "default";

      // HTML labels follow nodes
      items.forEach((it) => {
        const label = labelRefs.current[it.n.id];
        if (!label) return;
        proj.copy(it.group.position).add(new THREE.Vector3(0, 1.7, 0)).project(camera);
        const w = el.clientWidth;
        const h = el.clientHeight;
        const visible = proj.z < 1;
        label.style.transform = `translate(${(proj.x * 0.5 + 0.5) * w}px, ${(-proj.y * 0.5 + 0.5) * h}px) translate(-50%, -100%)`;
        label.style.opacity = visible ? (it.n.id === live.current.activeId ? 1 : 0.85) : 0;
      });

      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      unsub();
      ro.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("click", onClick);
      el.removeEventListener("dblclick", onDbl);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onTouchMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      window.removeEventListener("world-zoom", onZoomEvt);
      scene.traverse((o) => {
        o.geometry?.dispose?.();
        o.material?.dispose?.();
      });
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="world" ref={mountRef} aria-hidden="true">
      {nodes.map((n) => (
        <div
          key={n.id}
          className={`node-label${n.section ? " section" : ""}`}
          ref={(r) => {
            labelRefs.current[n.id] = r;
          }}
        >
          {n.section ? `[ ${n.label} ]` : n.label}
        </div>
      ))}
    </div>
  );
}
