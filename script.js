// Сцена
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);

// Камера
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
camera.position.set(10, 15, 25);

// Рендерер
const renderer = new THREE.WebGLRenderer({antialias: true});
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Свет
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(10, 20, 10);
scene.add(light);

// Функция для здания
function createBuilding(x, z, height) {
    const geometry = new THREE.BoxGeometry(5, height, 5);
    const material = new THREE.MeshPhongMaterial({color: 0x999999});
    const building = new THREE.Mesh(geometry, material);
    building.position.set(x, height/2, z);
    scene.add(building);
    return building;
}

// Создаём три здания
const b1 = createBuilding(-10, 0, 20);
const b2 = createBuilding(10, 0, 20);
const b3 = createBuilding(0, -15, 20);

// Линии (тросы)
const ropeMaterial = new THREE.LineBasicMaterial({color: 0xff0000});

function connectBuildings(b1, b2) {
    const points = [];
    points.push(b1.position.clone().add(new THREE.Vector3(0, 10, 0)));
    points.push(b2.position.clone().add(new THREE.Vector3(0, 10, 0)));
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const line = new THREE.Line(geometry, ropeMaterial);
    scene.add(line);
}

connectBuildings(b1, b2);
connectBuildings(b1, b3);
connectBuildings(b2, b3);

// Генератор (кубик рядом с зданием 1)
const generatorGeo = new THREE.BoxGeometry(2, 2, 2);
const generatorMat = new THREE.MeshPhongMaterial({color: 0x222222});
const generator = new THREE.Mesh(generatorGeo, generatorMat);
generator.position.set(-13, 1, 3);
scene.add(generator);

// Анимация
function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}
animate();

// Ресайз окна
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth/window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});