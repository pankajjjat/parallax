import * as THREE from './vendor/three.module.js';

const canvas = document.getElementById('scene');
const wrap = document.getElementById('field');

if (canvas && wrap) {
  try {
    const rootStyle = getComputedStyle(document.documentElement);
    const token = (name) => rootStyle.getPropertyValue(name).trim();

    const paper = new THREE.Color(token('--scene-paper'));
    const ink = new THREE.Color(token('--scene-ink'));
    const accent = new THREE.Color(token('--scene-accent'));
    const soft = new THREE.Color(token('--scene-accent-soft'));

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0, 8);

    const group = new THREE.Group();
    group.scale.setScalar(0.8);
    scene.add(group);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.15, 1),
      new THREE.MeshStandardMaterial({ color: accent, roughness: 0.42, metalness: 0.06, flatShading: true })
    );
    group.add(core);

    const shell = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.6, 1)),
      new THREE.LineBasicMaterial({ color: ink, transparent: true, opacity: 0.32 })
    );
    group.add(shell);

    const makeRing = (radius, tube, color, opacity, rx, ry, rz) => {
      const mesh = new THREE.Mesh(
        new THREE.TorusGeometry(radius, tube, 8, 180),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity })
      );
      mesh.rotation.set(rx, ry, rz);
      group.add(mesh);
      return mesh;
    };
    const ringA = makeRing(2.05, 0.012, ink, 0.45, Math.PI / 2.6, 0.4, 0);
    const ringB = makeRing(2.45, 0.008, accent, 0.5, Math.PI / 1.85, 0, 0.8);

    const orbit = (ring, radius, size, color, speed, phase) => {
      const pivot = new THREE.Group();
      pivot.rotation.copy(ring.rotation);
      const spin = new THREE.Group();
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(size, 24, 24),
        new THREE.MeshStandardMaterial({ color, roughness: 0.3 })
      );
      orb.position.x = radius;
      spin.add(orb);
      pivot.add(spin);
      group.add(pivot);
      return { spin, speed, phase };
    };
    const orbs = [
      orbit(ringA, 2.05, 0.1, accent, 0.5, 0),
      orbit(ringB, 2.45, 0.07, ink, -0.35, 2.2),
      orbit(ringA, 2.05, 0.055, ink, 0.75, 3.9),
    ];

    scene.add(new THREE.AmbientLight(paper, 1.4));
    const key = new THREE.DirectionalLight(paper, 2.4);
    key.position.set(3, 5, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(soft, 1.6);
    rim.position.set(-5, -3, -4);
    scene.add(rim);

    const resize = () => {
      const { width, height } = wrap.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    new ResizeObserver(resize).observe(wrap);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    window.addEventListener('pointermove', (event) => {
      pointer.tx = event.clientX / window.innerWidth - 0.5;
      pointer.ty = event.clientY / window.innerHeight - 0.5;
    }, { passive: true });

    const render = () => renderer.render(scene, camera);

    const renderStill = () => {
      group.rotation.set(-0.12, 0.5, 0);
      core.rotation.set(0.3, 0.5, 0);
      orbs.forEach((orb) => { orb.spin.rotation.z = orb.phase; });
      render();
    };

    let running = false;
    let frameId = 0;
    let elapsed = 0;
    let last = 0;

    const tick = (now) => {
      if (!running) return;
      if (last) elapsed += Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = elapsed;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      group.rotation.y = t * 0.12 + pointer.x * 0.6;
      group.rotation.x = Math.sin(t * 0.18) * 0.08 + pointer.y * 0.4;
      core.rotation.y = -t * 0.25;
      core.rotation.x = t * 0.08;
      shell.rotation.y = t * 0.05;
      shell.rotation.z = -t * 0.04;
      for (const orb of orbs) orb.spin.rotation.z = t * orb.speed + orb.phase;
      render();
      frameId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || reduce.matches) return;
      running = true;
      last = 0;
      frameId = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frameId);
    };

    let inView = true;

    wrap.classList.add('is-live');
    resize();

    if (reduce.matches) {
      renderStill();
    } else {
      start();
      const observer = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        inView && !document.hidden ? start() : stop();
      }, { threshold: 0.05 });
      observer.observe(wrap);
      document.addEventListener('visibilitychange', () => {
        document.hidden || !inView ? stop() : start();
      });
    }
  } catch {
    /* no WebGL: the drawn fallback in .field stays */
  }
}
