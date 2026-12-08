import {
  BoxGeometry,
  Color,
  DirectionalLight,
  Fog,
  GridHelper,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from 'three';
import './style.css';

const canvas = document.querySelector('#scene');
const status = document.querySelector('#status');
const animationButton = document.querySelector('#animation');
const context = canvas.getContext('webgl2', { antialias: true, alpha: false });

if (context) {
  startScene(context);
} else {
  canvas.hidden = true;
  status.hidden = false;
  status.textContent = 'Para ver el cubo necesitas un navegador con WebGL 2.';
}

function startScene(context) {
  const renderer = new WebGLRenderer({ canvas, context });
  const scene = new Scene();
  scene.background = new Color('#151a29');
  scene.fog = new Fog(scene.background, 6, 14);

  const camera = new PerspectiveCamera(38, 1, 0.1, 30);
  camera.position.set(3.2, 2.3, 5.2);
  camera.lookAt(0, 0, 0);

  const cube = new Mesh(
    new BoxGeometry(1.6, 1.6, 1.6),
    new MeshStandardMaterial({ color: '#7894ff', roughness: 0.42 }),
  );
  cube.rotation.set(0.24, 0.4, 0.08);

  const grid = new GridHelper(18, 30, '#34415d', '#2b354b');
  grid.position.y = -1.35;

  const keyLight = new DirectionalLight('#e5ecff', 3);
  keyLight.position.set(2, 4, 3);
  scene.add(cube, grid, keyLight, new HemisphereLight('#c1d0ff', '#292e4a', 1.8));

  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (width === 0 || height === 0) return;

    camera.aspect = width / height;
    camera.zoom = Math.min(1, camera.aspect / 0.7);
    camera.updateProjectionMatrix();
    renderer.setDrawingBufferSize(width, height, Math.min(window.devicePixelRatio || 1, 2));
    renderer.render(scene, camera);
  }

  let playing = false;
  let previousTime;

  function animate(time) {
    const delta = Math.min((time - (previousTime ?? time)) / 1000, 0.05);
    previousTime = time;
    cube.rotation.x += delta * 0.36;
    cube.rotation.y += delta * 0.65;
    renderer.render(scene, camera);
  }

  function setPlaying(nextPlaying) {
    playing = nextPlaying;
    previousTime = undefined;
    animationButton.textContent = playing ? 'Pausar' : 'Reanudar';
    renderer.setAnimationLoop(playing ? animate : null);
  }

  resize();
  new ResizeObserver(resize).observe(canvas);
  animationButton.addEventListener('click', () => setPlaying(!playing));
  setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  animationButton.hidden = false;
}
