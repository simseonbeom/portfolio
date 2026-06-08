/* 8B-Studio — hero 3D: load GLB model with three.js, scroll-driven rotation */
(function () {
  function build() {
    const canvas = document.getElementById('three-canvas');
    if (!canvas || !window.THREE) return;
    const THREE = window.THREE;
    const loadingEl = document.getElementById('figure-loading');
    const pctEl = document.getElementById('load-pct');

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.9;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 6.3);

    // ---- environment for PBR reflections ----
    function envEquirect() {
      const c = document.createElement('canvas'); c.width = 1024; c.height = 512;
      const g = c.getContext('2d');
      const grd = g.createLinearGradient(0, 0, 0, 512);
      grd.addColorStop(0, '#d4d4d9'); grd.addColorStop(0.45, '#bdbdc3');
      grd.addColorStop(0.55, '#9c9ca3'); grd.addColorStop(1, '#5e5e64');
      g.fillStyle = grd; g.fillRect(0, 0, 1024, 512);
      g.fillStyle = 'rgba(255,255,255,.55)';
      g.beginPath(); g.ellipse(360, 140, 180, 70, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(760, 120, 120, 50, 0, 0, Math.PI * 2); g.fill();
      const t = new THREE.CanvasTexture(c);
      t.mapping = THREE.EquirectangularReflectionMapping; t.encoding = THREE.sRGBEncoding;
      return t;
    }
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromEquirectangular(envEquirect()).texture;
    scene.environment = envTex;

    // ---- lights (soft, dimmed) ----
    scene.add(new THREE.AmbientLight(0xffffff, 0.28));
    const key = new THREE.DirectionalLight(0xffffff, 1.05); key.position.set(3, 5, 4); scene.add(key);
    const fill = new THREE.DirectionalLight(0xffffff, 0.38); fill.position.set(-4, 1, 3); scene.add(fill);
    const rim = new THREE.DirectionalLight(0xfff0e6, 0.6); rim.position.set(-2, 3, -5); scene.add(rim);
    const accent = new THREE.PointLight(new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#FF5A1F'), 1.6, 24);
    accent.position.set(-2.5, 0.5, 3); scene.add(accent);
    window.__set8BAccent = (hex) => { accent.color = new THREE.Color(hex); };

    const group = new THREE.Group();
    scene.add(group);

    // ---- load model ----
    const loader = new THREE.GLTFLoader();
    let model = null, ready = false;
    loader.load('assets/figure.glb', (gltf) => {
      model = gltf.scene;
      // frame & center
      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      model.position.sub(center);                  // center at origin
      const targetH = 2.7;
      const s = targetH / (size.y || 1);
      model.scale.setScalar(s);
      model.position.multiplyScalar(s);
      // dim the material response from the environment
      model.traverse((o) => {
        if (o.isMesh && o.material) {
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          mats.forEach((m) => {
            if ('envMapIntensity' in m) m.envMapIntensity = 0.45;
            if (m.emissive) m.emissive.multiplyScalar(0.25);
            m.needsUpdate = true;
          });
        }
      });
      group.add(model);
      ready = true;
      if (loadingEl) loadingEl.style.opacity = '0';
      setTimeout(() => loadingEl && loadingEl.remove(), 500);
    }, (xhr) => {
      if (pctEl && xhr.total) pctEl.textContent = Math.round((xhr.loaded / xhr.total) * 100);
    }, (err) => {
      console.error('GLB load error', err);
      if (loadingEl) loadingEl.querySelector('span').textContent = '3D MODEL FAILED TO LOAD';
    });

    // ---- interaction ----
    let mx = 0, my = 0, tx = 0, ty = 0, spinVel = 0, spinAngle = 0;
    function onMove(e) { mx = e.clientX / window.innerWidth - 0.5; my = e.clientY / window.innerHeight - 0.5; }
    window.addEventListener('mousemove', onMove, { passive: true });
    window.__8bSpin = () => { spinVel += 7; };

    let respScale = 1;
    function onResize() {
      camera.aspect = window.innerWidth / window.innerHeight;
      respScale = window.innerWidth < 760 ? 0.62 : (window.innerWidth < 1100 ? 0.82 : 1);
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }
    window.addEventListener('resize', onResize); onResize();

    const clamp01 = (x) => x < 0 ? 0 : x > 1 ? 1 : x;

    const clock = new THREE.Clock();
    function tick() {
      const t = clock.getElapsedTime();
      const y = window.scrollY || window.pageYOffset;
      tx += (mx - tx) * 0.05; ty += (my - ty) * 0.05;
      spinVel *= 0.94; spinAngle += spinVel * 0.016;
      if (model) {
        const vh = window.innerHeight;
        let worldY = 0, op = 1, sc = 1;
        const card = document.getElementById('showcase-card');
        if (card) {
          const r = card.getBoundingClientRect();
          const fov = camera.fov * Math.PI / 180;
          const wpp = (2 * Math.tan(fov / 2) * camera.position.z) / vh; // world units / px
          const cardCenter = r.top + r.height / 2;
          const dyPx = cardCenter - vh / 2;
          const enter = clamp01((vh - r.top) / (vh * 0.85)); // 0 below viewport -> 1 docked
          worldY = -dyPx * wpp * enter;               // track the card center
          op = (r.top > vh) ? 1 : clamp01(r.bottom / (vh * 0.5)); // fade as card leaves top
          sc = 0.94 + 0.06 * enter;
        }
        group.position.y = worldY + Math.sin(t * 0.6) * 0.04 * op;
        group.scale.setScalar(respScale * sc);
        group.rotation.y = t * 0.24 + y * 0.0018 + tx * 0.6 + spinAngle;
        group.rotation.x = ty * 0.16;
        canvas.style.opacity = String(op);
      }
      renderer.render(scene, camera);
      requestAnimationFrame(tick);
    }
    tick();
  }

  if (document.readyState === 'complete' || document.readyState === 'interactive') setTimeout(build, 0);
  else window.addEventListener('DOMContentLoaded', build);
})();
