import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const WORKS = [
  {
    id: 'huangzhou-hanshi',
    zone: 'song',
    title: '临苏轼《黄州寒食二首》手卷',
    cat: '宋意行书 · 洒金手卷',
    meta: '落款：右黄州寒食二首 · 李娜临 · 钤朱文印',
    img: 'assets/02_huangzhou_hanshi.webp',
    origin: '师法北宋苏轼「天下第三行书」《黄州寒食诗帖》，采用洒金宣纸横卷形制临创示范。',
    technique: '拆解前密后疏、左低右高的欹侧体势，示范字形大小错落与墨色由润入枯的自然节奏。',
    fit: '适合已完成楷书与晋韵行书基础、想进阶宋元尚意书风与手卷章法的学员。',
    camPos: [0, 2.35, 3.35],
    target: [0, 1.35, -0.35],
  },
  {
    id: 'chibifu-four-panels',
    zone: 'song',
    title: '己亥冬月临松雪《赤壁赋》四条屏',
    cat: '宋元行书 · 四扇折屏',
    meta: '落款：己亥冬月临松雪赤壁赋 · 李娜',
    img: 'assets/11_chibifu_four_panels.webp',
    origin: '取法赵孟頫行书《前赤壁赋》，以四条屏联动形制完整书写苏轼名篇。',
    technique: '演示长篇幅多屏分隔时的行气贯通、笔锋中侧互换与末屏落款钤印位置。',
    fit: '适合准备创作中堂、条屏等展厅级整幅作品的进阶学员。',
    camPos: [0.35, 2.55, 1.8],
    target: [0, 2.05, -2.5],
  },
  {
    id: 'lantingxu-closeup',
    zone: 'jin',
    title: '《兰亭序》通篇对临局部',
    cat: '晋韵行书 · 案头立牌',
    meta: '从「永和九年岁在癸丑」至「后之览者亦将有感于斯文」',
    img: 'assets/04_lantingxu_closeup.webp',
    origin: '王羲之《兰亭集序》神龙本一路，工作室行书入门核心对接范本。',
    technique: '带练楷书转行书的提按过渡、字内牵丝映带以及同字异构的灵活变化。',
    fit: '适合刚完成唐楷筑基、准备转入行书入门的成人与青少年学员。',
    camPos: [-3.9, 2.2, 4.1],
    target: [-5.1, 1.55, 1.85],
  },
  {
    id: 'lantingxu-floor',
    zone: 'jin',
    title: '《兰亭序》完整手卷展卷实录',
    cat: '晋韵行书 · 书案展卷',
    meta: '长卷全貌 · 卷首留白至卷尾朱文印',
    img: 'assets/03_lantingxu_scroll_floor.webp',
    origin: '展示《兰亭序》完整装裱手卷，还原传统长卷从起首、正文到收尾的尺幅比例。',
    technique: '对照整卷看清天头地脚留白与字列疏密呼吸，避免写长卷时越写越歪或前紧后松。',
    fit: '适合想系统了解手卷形制与整篇行气控制的学员。',
    camPos: [-3.4, 2.55, 4.5],
    target: [-5.1, 1.05, 2.3],
  },
  {
    id: 'round-fans-trio',
    zone: 'xiaokai',
    title: '案头小楷团扇三品（《游包山集》《闲情赋》《草堂十志》）',
    cat: '案头小楷 · 宋式团扇',
    meta: '圆形绢面镜片三枚 · 配铜镇纸陈设',
    img: 'assets/06_round_fans_trio.webp',
    origin: '宋代雅玩经典形制——圆形团扇镜片，分别书写《游包山集》《陶渊明闲情赋》《草堂十志》。',
    technique: '演示弧形扇面边沿的字列长短收放，使直行小楷在圆框内稳重不局促。',
    fit: '适合喜欢精致雅玩小品、希望把日常习作直接装裱陈设的学员。',
    camPos: [-3.1, 2.35, -0.1],
    target: [-5.4, 1.85, -1.65],
  },
  {
    id: 'daodejing-xiaokai',
    zone: 'xiaokai',
    title: '仿古宣纸小楷《道德经》长卷',
    cat: '案头小楷 · 仿古长卷',
    meta: '抄录《道德经》开篇「道可道非常道」至诸章',
    img: 'assets/07_daodejing_xiaokai.webp',
    origin: '选用温和仿古宣纸书写小楷经典《道德经》，展现长篇小楷的清雅气韵。',
    technique: '练习指实掌虚、腕部轻移的耐力控制，保持数千字篇幅下字距与字径稳定。',
    fit: '适合希望通过抄经静心、培养长时间稳定控笔能力的成人学员。',
    camPos: [-3.4, 2.1, -0.7],
    target: [-5.3, 1.1, -2.1],
  },
  {
    id: 'heart-sutra-scroll',
    zone: 'xiaokai',
    title: '瓷黄纸小楷《般若波罗蜜多心经》立轴',
    cat: '案头小楷 · 瓷黄挂轴',
    meta: '李娜书 · 钤朱文印 · 轴头装裱',
    img: 'assets/05_heart_sutra_scroll.webp',
    origin: '传统瓷黄纸配深墨小楷，保留完整立轴装裱天头、隔水与下轴杆。',
    technique: '讲解不同纸张吸墨度对小楷锋芒的影响，以及立轴落款、钤印的居中偏左规范。',
    fit: '适合准备独立完成馈赠、悬壁小品作品的小楷阶段学员。',
    camPos: [-3.0, 2.2, -1.35],
    target: [-5.1, 2.0, -3.15],
  },
  {
    id: 'seven-steles-comparison',
    zone: 'tangkai',
    title: '七部历代名碑对照临习范本',
    cat: '唐楷筑基 · 原帖对照墙',
    meta: '颜勤礼碑 / 颜墨迹 / 九成宫 / 雁塔圣教序 / 倪宽赞 / 孔子庙堂碑 / 三门记',
    img: 'assets/10_seven_steles_comparison.webp',
    origin: '工作室核心教研对照教具：七种经典彩色放大碑帖与手写临作同框并列。',
    technique: '直观对比颜真卿厚重、欧阳询险劲、褚遂良清逸、虞世南温润、赵孟頫圆融的起收笔差异。',
    fit: '零基础入门学员第一课选帖必看，帮学员按手部发力习惯选定起步碑帖。',
    camPos: [3.1, 2.25, -0.2],
    target: [5.3, 2.0, -1.65],
  },
  {
    id: 'shengjiaoxu-kaishu',
    zone: 'tangkai',
    title: '《大唐三藏圣教序》大字楷书临作',
    cat: '唐楷筑基 · 挂轴示范',
    meta: '大字楷书单篇 · 取法褚遂良《雁塔圣教序》一路',
    img: 'assets/09_shengjiaoxu_kaishu.webp',
    origin: '截取《大唐三藏圣教序》经典段落进行中大字楷书示范，清晰展示笔画骨肉。',
    technique: '重点拆解横画波磔、竖弯钩蓄势与撇捺舒展，训练初学者「把笔画写实」的发力感。',
    fit: '零基础成人及青少年楷书筑基核心练习范本。',
    camPos: [3.2, 2.15, -1.3],
    target: [5.1, 1.95, -3.2],
  },
  {
    id: 'qianziwen-desk',
    zone: 'tangkai',
    title: '案头《千字文》楷书日常习作',
    cat: '唐楷筑基 · 案头实景',
    meta: '仿古纸《千字文》临本 · 配青瓷笔洗与书斋鲜花',
    img: 'assets/08_qianziwen_desk.webp',
    origin: '还原书斋日常临写《千字文》状态，展示日常练字的真实笔触与桌面陈设。',
    technique: '用「四字一句」韵文节奏练常用偏旁部首，兼顾结构稳固与日常书写速度。',
    fit: '适合希望从《千字文》积累高频汉字结构的楷书初学者。',
    camPos: [3.1, 2.1, 0.85],
    target: [5.1, 1.9, -0.15],
  },
  {
    id: 'studio-space',
    zone: 'studio',
    title: '如绵书法工作室教学空间（半日静坐半日读书）',
    cat: '书斋空间 · 线下实景',
    meta: '原木书案 · 百叶晴窗 · 整墙碑帖画册与习作展墙',
    img: 'assets/01_studio_space.webp',
    origin: '如绵书法工作室真实线下教学环境，无修图滤镜，支持预约到店实看。',
    technique: '独立原木书案保证臂膀舒展与铺纸空间，整墙画册碑帖随堂取阅，让学员静心写好每一笔。',
    fit: '欢迎意向试听的成人学员及少儿家长预约到店实地体验。',
    camPos: [3.25, 2.2, 3.9],
    target: [5.15, 1.85, 2.1],
  },
];

const ZONES = {
  overview: { pos: [0, 4.1, 9.2], target: [0, 1.65, -0.8] },
  song: { pos: [0.1, 2.55, 3.6], target: [0, 1.65, -1.4] },
  jin: { pos: [-2.65, 2.35, 4.3], target: [-5.1, 1.4, 2.05] },
  xiaokai: { pos: [-2.45, 2.25, -0.15], target: [-5.25, 1.65, -2.1] },
  tangkai: { pos: [2.45, 2.25, -0.15], target: [5.2, 1.9, -1.7] },
  studio: { pos: [2.65, 2.25, 4.1], target: [5.15, 1.8, 2.1] },
};

const canvas = document.getElementById('gallery-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;

const scene = new THREE.Scene();
const DAY_BG = new THREE.Color(0xf2eadb);
const NIGHT_BG = new THREE.Color(0x181411);
scene.background = DAY_BG.clone();
scene.fog = new THREE.FogExp2(0xf2eadb, 0.026);

const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 120);
camera.position.set(...ZONES.overview.pos);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.maxPolarAngle = Math.PI * 0.485;
controls.minPolarAngle = 0.25;
controls.minDistance = 2.0;
controls.maxDistance = 14.5;
controls.target.set(...ZONES.overview.target);

// 灯光系统
const hemiLight = new THREE.HemisphereLight(0xfff8ec, 0x8d765c, 1.15);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xfff1d6, 1.75);
sunLight.position.set(5.5, 9.5, 6.2);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.near = 1;
sunLight.shadow.camera.far = 30;
sunLight.shadow.camera.left = -10;
sunLight.shadow.camera.right = 10;
sunLight.shadow.camera.top = 10;
sunLight.shadow.camera.bottom = -10;
sunLight.shadow.bias = -0.0005;
scene.add(sunLight);

const warmFill = new THREE.PointLight(0xffb870, 0.45, 16);
warmFill.position.set(0, 3.6, 0.5);
scene.add(warmFill);

// 材质库
const woodDarkMat = new THREE.MeshStandardMaterial({ color: 0x422a1d, roughness: 0.52, metalness: 0.08 });
const woodWarmMat = new THREE.MeshStandardMaterial({ color: 0x7c5337, roughness: 0.58, metalness: 0.05 });
const bambooMat = new THREE.MeshStandardMaterial({ color: 0xb9935a, roughness: 0.55 });
const silkMat = new THREE.MeshStandardMaterial({ color: 0xe6d7bd, roughness: 0.85 });
const goldMat = new THREE.MeshStandardMaterial({ color: 0xc6a259, roughness: 0.35, metalness: 0.55 });
const cinnabarMat = new THREE.MeshStandardMaterial({ color: 0xa63429, roughness: 0.65 });

// 水墨远山环幕纹理（程序化生成）
function createMountainBackdrop() {
  const c = document.createElement('canvas');
  c.width = 2048;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#f4ede1');
  g.addColorStop(0.6, '#e7dcc8');
  g.addColorStop(1, '#d8c9b0');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 2048, 512);

  const layers = [
    { y: 270, amp: 80, freq: 0.004, color: 'rgba(122, 153, 146, 0.22)' },
    { y: 330, amp: 60, freq: 0.007, color: 'rgba(84, 108, 102, 0.28)' },
    { y: 390, amp: 40, freq: 0.011, color: 'rgba(46, 54, 52, 0.24)' },
  ];
  layers.forEach((L, idx) => {
    ctx.beginPath();
    ctx.moveTo(0, 512);
    for (let x = 0; x <= 2048; x += 8) {
      const n = Math.sin(x * L.freq + idx * 1.9) * L.amp
              + Math.sin(x * L.freq * 2.3 + idx) * (L.amp * 0.42);
      ctx.lineTo(x, L.y - Math.abs(n));
    }
    ctx.lineTo(2048, 512);
    ctx.closePath();
    ctx.fillStyle = L.color;
    ctx.fill();
  });

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  const geo = new THREE.CylinderGeometry(24, 24, 14, 48, 1, true);
  const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, transparent: true, opacity: 0.72 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = 5.2;
  scene.add(mesh);
  return mat;
}
const mountainMat = createMountainBackdrop();

// 地面（宋式书斋木纹与宣纸网格）
function createFloor() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#e7dac4';
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = 'rgba(104, 78, 52, 0.10)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 512; i += 64) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(12, 12);
  tex.colorSpace = THREE.SRGBColorSpace;

  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(24, 64),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.88, metalness: 0.02 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
}
createFloor();

// 泥金墨韵飘浮微粒
const particleCount = 180;
const pGeo = new THREE.BufferGeometry();
const pPos = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount; i++) {
  pPos[i * 3] = (Math.random() - 0.5) * 16;
  pPos[i * 3 + 1] = 0.4 + Math.random() * 5.2;
  pPos[i * 3 + 2] = (Math.random() - 0.5) * 14;
}
pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
const pMat = new THREE.PointsMaterial({ color: 0xc6a259, size: 0.045, transparent: true, opacity: 0.48 });
const particles = new THREE.Points(pGeo, pMat);
scene.add(particles);

// 纹理加载器与进度跟踪
const loadingVeil = document.getElementById('loading-veil');
const loadingFill = document.getElementById('loading-fill');
const loadingStatus = document.getElementById('loading-status');
const manager = new THREE.LoadingManager();
manager.onProgress = (_url, loaded, total) => {
  const pct = Math.round((loaded / Math.max(total, 1)) * 100);
  loadingFill.style.width = `${pct}%`;
  loadingStatus.textContent = `正在装裱与展卷 (${loaded}/${total})……`;
};
manager.onLoad = () => {
  loadingFill.style.width = '100%';
  setTimeout(() => loadingVeil.classList.add('done'), 260);
};
const texLoader = new THREE.TextureLoader(manager);
function loadWorkTex(path) {
  const t = texLoader.load(path);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

const interactables = [];
const animatedFans = [];
let handscrollState = { group: null, artMesh: null, leftRoller: null, rightRoller: null, targetOpen: 1, currentOpen: 1 };

function registerExhibit(mesh, workId) {
  mesh.userData.workId = workId;
  interactables.push(mesh);
}

// 1. 中央宋意双璧：可动态展卷《黄州寒食二首》手卷 + 四扇铰接 Z 字形《赤壁赋》折屏
function buildSongCenterpiece() {
  // 书案底座
  const tableTop = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.1, 1.35), woodWarmMat);
  tableTop.position.set(0, 0.92, -0.35);
  tableTop.castShadow = true; tableTop.receiveShadow = true;
  scene.add(tableTop);
  [[-1.65, -0.88], [1.65, -0.88], [-1.65, 0.18], [1.65, 0.18]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.92, 0.1), woodDarkMat);
    leg.position.set(lx, 0.46, lz);
    leg.castShadow = true;
    scene.add(leg);
  });

  // 手卷（可收卷/展卷）
  const scrollGroup = new THREE.Group();
  scrollGroup.position.set(0, 1.01, -0.35);
  scrollGroup.rotation.x = -0.38;
  const artW = 3.1;
  const artH = 1.0;
  const artMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(artW, artH),
    new THREE.MeshStandardMaterial({ map: loadWorkTex('assets/02_huangzhou_hanshi.webp'), roughness: 0.72 })
  );
  artMesh.castShadow = true;
  registerExhibit(artMesh, 'huangzhou-hanshi');
  scrollGroup.add(artMesh);

  const rollerGeo = new THREE.CylinderGeometry(0.055, 0.055, artH + 0.22, 20);
  const leftRoller = new THREE.Mesh(rollerGeo, woodDarkMat);
  leftRoller.position.set(-artW / 2, 0, 0.02);
  const rightRoller = new THREE.Mesh(rollerGeo, woodDarkMat);
  rightRoller.position.set(artW / 2, 0, 0.02);
  scrollGroup.add(leftRoller, rightRoller);
  scene.add(scrollGroup);
  handscrollState = { group: scrollGroup, artMesh, leftRoller, rightRoller, targetOpen: 1, currentOpen: 1 };

  // 后方《赤壁赋》四扇铰接 Z 字折屏
  const screenTex = loadWorkTex('assets/11_chibifu_four_panels.webp');
  const screenGroup = new THREE.Group();
  screenGroup.position.set(0, 0, -2.5);
  const panelW = 0.78;
  const panelH = 2.9;
  const angles = [0.24, -0.24, 0.24, -0.24];
  let curX = -1.46;
  for (let i = 0; i < 4; i++) {
    const pGroup = new THREE.Group();
    pGroup.position.set(curX + panelW / 2, panelH / 2 + 0.12, (i % 2 === 0 ? 0.08 : -0.08));
    pGroup.rotation.y = angles[i];

    const frame = new THREE.Mesh(new THREE.BoxGeometry(panelW + 0.06, panelH + 0.14, 0.05), woodDarkMat);
    frame.castShadow = true;
    const faceTex = screenTex.clone();
    faceTex.needsUpdate = true;
    faceTex.repeat.set(0.25, 1);
    faceTex.offset.set(i * 0.25, 0);
    const art = new THREE.Mesh(
      new THREE.PlaneGeometry(panelW - 0.02, panelH - 0.06),
      new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.78 })
    );
    art.position.z = 0.028;
    registerExhibit(art, 'chibifu-four-panels');
    pGroup.add(frame, art);
    screenGroup.add(pGroup);
    curX += panelW * 0.94;
  }
  scene.add(screenGroup);
}

// 2. 前左：晋韵手卷《兰亭序》书案 + 赏析立牌
function buildJinZone() {
  const desk = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.1, 1.65), woodWarmMat);
  desk.position.set(-5.1, 0.85, 2.3);
  desk.rotation.y = 0.42;
  desk.castShadow = true; desk.receiveShadow = true;
  scene.add(desk);

  const floorScroll = new THREE.Mesh(
    new THREE.PlaneGeometry(2.1, 1.35),
    new THREE.MeshStandardMaterial({ map: loadWorkTex('assets/03_lantingxu_scroll_floor.webp'), roughness: 0.76 })
  );
  floorScroll.position.set(-5.1, 0.91, 2.3);
  floorScroll.rotation.x = -Math.PI / 2;
  floorScroll.rotation.z = 0.42;
  registerExhibit(floorScroll, 'lantingxu-floor');
  scene.add(floorScroll);

  const plaqueFrame = new THREE.Mesh(new THREE.BoxGeometry(2.55, 1.0, 0.06), woodDarkMat);
  plaqueFrame.position.set(-5.25, 1.85, 1.45);
  plaqueFrame.rotation.y = 0.42;
  plaqueFrame.castShadow = true;
  const plaqueArt = new THREE.Mesh(
    new THREE.PlaneGeometry(2.42, 0.88),
    new THREE.MeshStandardMaterial({ map: loadWorkTex('assets/04_lantingxu_closeup.webp'), roughness: 0.7 })
  );
  plaqueArt.position.z = 0.035;
  registerExhibit(plaqueArt, 'lantingxu-closeup');
  plaqueFrame.add(plaqueArt);
  scene.add(plaqueFrame);
}

// 3. 中左：案头小楷（3 枚悬浮旋转圆形团扇 + 仿古纸《道德经》+ 瓷黄纸《心经》立轴）
function buildXiaokaiZone() {
  const trioTex = loadWorkTex('assets/06_round_fans_trio.webp');
  const fanConfigs = [
    { x: -5.45, y: 2.35, z: -0.95, phase: 0 },
    { x: -5.55, y: 1.75, z: -1.75, phase: 1.8 },
    { x: -5.35, y: 2.30, z: -2.45, phase: 3.4 },
  ];
  fanConfigs.forEach((cfg) => {
    const fGroup = new THREE.Group();
    fGroup.position.set(cfg.x, cfg.y, cfg.z);
    fGroup.rotation.y = Math.PI / 2 + 0.18;

    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.022, 12, 48), bambooMat);
    const face = new THREE.Mesh(
      new THREE.CircleGeometry(0.41, 48),
      new THREE.MeshStandardMaterial({ map: trioTex, roughness: 0.8, side: THREE.DoubleSide })
    );
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.45, 10), bambooMat);
    handle.position.y = -0.62;
    const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.14, 10), cinnabarMat);
    tassel.position.y = -0.88;
    registerExhibit(face, 'round-fans-trio');
    fGroup.add(rim, face, handle, tassel);
    scene.add(fGroup);
    animatedFans.push({ group: fGroup, baseY: cfg.y, phase: cfg.phase });
  });

  // 《道德经》案台
  const dDJStand = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.08, 1.3), woodWarmMat);
  dDJStand.position.set(-5.25, 0.96, -2.05);
  dDJStand.rotation.y = Math.PI / 2;
  dDJStand.rotation.z = -0.22;
  const dDJArt = new THREE.Mesh(
    new THREE.PlaneGeometry(1.62, 1.18),
    new THREE.MeshStandardMaterial({ map: loadWorkTex('assets/07_daodejing_xiaokai.webp'), roughness: 0.78 })
  );
  dDJArt.rotation.x = -Math.PI / 2;
  dDJArt.position.y = 0.045;
  registerExhibit(dDJArt, 'daodejing-xiaokai');
  dDJStand.add(dDJArt);
  scene.add(dDJStand);

  // 《心经》立轴挂轴
  const scrollWrap = new THREE.Group();
  scrollWrap.position.set(-5.05, 2.05, -3.25);
  scrollWrap.rotation.y = Math.PI / 2 - 0.3;
  const backing = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.35), silkMat);
  const art = new THREE.Mesh(
    new THREE.PlaneGeometry(1.52, 1.14),
    new THREE.MeshStandardMaterial({ map: loadWorkTex('assets/05_heart_sutra_scroll.webp'), roughness: 0.74 })
  );
  art.position.z = 0.01;
  const botRod = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.85, 16), woodDarkMat);
  botRod.rotation.z = Math.PI / 2;
  botRod.position.y = -0.68;
  registerExhibit(art, 'heart-sutra-scroll');
  scrollWrap.add(backing, art, botRod);
  scene.add(scrollWrap);
}

// 4. 中右：唐楷筑基（七部名碑对照墙 + 《圣教序》+ 《千字文》）
function buildTangkaiZone() {
  const wallFrame = new THREE.Mesh(new THREE.BoxGeometry(2.55, 2.15, 0.08), woodDarkMat);
  wallFrame.position.set(5.3, 2.0, -1.65);
  wallFrame.rotation.y = -Math.PI / 2 - 0.08;
  wallFrame.castShadow = true;
  const wallArt = new THREE.Mesh(
    new THREE.PlaneGeometry(2.4, 2.0),
    new THREE.MeshStandardMaterial({ map: loadWorkTex('assets/10_seven_steles_comparison.webp'), roughness: 0.74 })
  );
  wallArt.position.z = 0.046;
  registerExhibit(wallArt, 'seven-steles-comparison');
  wallFrame.add(wallArt);
  scene.add(wallFrame);

  // 左侧《千字文》挂轴
  const qzwFrame = new THREE.Mesh(new THREE.BoxGeometry(1.22, 1.62, 0.06), woodWarmMat);
  qzwFrame.position.set(5.1, 1.9, -0.05);
  qzwFrame.rotation.y = -Math.PI / 2 - 0.22;
  const qzwArt = new THREE.Mesh(
    new THREE.PlaneGeometry(1.1, 1.48),
    new THREE.MeshStandardMaterial({ map: loadWorkTex('assets/08_qianziwen_desk.webp'), roughness: 0.75 })
  );
  qzwArt.position.z = 0.035;
  registerExhibit(qzwArt, 'qianziwen-desk');
  qzwFrame.add(qzwArt);
  scene.add(qzwFrame);

  // 右侧《大唐三藏圣教序》挂轴
  const sjxFrame = new THREE.Mesh(new THREE.BoxGeometry(1.28, 1.72, 0.06), woodWarmMat);
  sjxFrame.position.set(5.05, 1.95, -3.25);
  sjxFrame.rotation.y = -Math.PI / 2 + 0.24;
  const sjxArt = new THREE.Mesh(
    new THREE.PlaneGeometry(1.16, 1.56),
    new THREE.MeshStandardMaterial({ map: loadWorkTex('assets/09_shengjiaoxu_kaishu.webp'), roughness: 0.74 })
  );
  sjxArt.position.z = 0.035;
  registerExhibit(sjxArt, 'shengjiaoxu-kaishu');
  sjxFrame.add(sjxArt);
  scene.add(sjxFrame);
}

// 5. 前右：如绵书斋空间窗景 + 匾额
function buildStudioZone() {
  const winGroup = new THREE.Group();
  winGroup.position.set(5.15, 1.85, 2.1);
  winGroup.rotation.y = -Math.PI / 2 + 0.38;

  const frame = new THREE.Mesh(new THREE.BoxGeometry(2.55, 1.92, 0.08), woodDarkMat);
  frame.castShadow = true;
  const photo = new THREE.Mesh(
    new THREE.PlaneGeometry(2.38, 1.76),
    new THREE.MeshStandardMaterial({ map: loadWorkTex('assets/01_studio_space.webp'), roughness: 0.72 })
  );
  photo.position.z = 0.046;
  registerExhibit(photo, 'studio-space');

  // 匾额「半日静坐 · 半日读书」
  const pc = document.createElement('canvas');
  pc.width = 512; pc.height = 112;
  const pctx = pc.getContext('2d');
  pctx.fillStyle = '#382217';
  pctx.fillRect(0, 0, 512, 112);
  pctx.strokeStyle = '#c6a259';
  pctx.lineWidth = 4;
  pctx.strokeRect(8, 8, 496, 96);
  pctx.fillStyle = '#f2dfc0';
  pctx.font = 'bold 40px "Noto Serif SC", "STSong", serif';
  pctx.textAlign = 'center';
  pctx.textBaseline = 'middle';
  pctx.fillText('半日静坐 · 半日读书', 256, 56);
  const pTex = new THREE.CanvasTexture(pc);
  pTex.colorSpace = THREE.SRGBColorSpace;
  const plaque = new THREE.Mesh(
    new THREE.BoxGeometry(1.7, 0.36, 0.07),
    new THREE.MeshStandardMaterial({ map: pTex, roughness: 0.6 })
  );
  plaque.position.set(0, 1.24, 0.02);

  winGroup.add(frame, photo, plaque);
  scene.add(winGroup);
}

buildSongCenterpiece();
buildJinZone();
buildXiaokaiZone();
buildTangkaiZone();
buildStudioZone();

// 高亮线框
const hoverOutline = new THREE.Mesh(
  new THREE.PlaneGeometry(1, 1),
  new THREE.MeshBasicMaterial({ color: 0xa63429, wireframe: true, transparent: true, opacity: 0 })
);
scene.add(hoverOutline);

// 交互状态：相机飞行、昼夜、赏析侧卷
let flyAnim = null;
let autoTour = false;
let isNight = false;
let currentWorkIdx = -1;

const drawer = document.getElementById('detail-drawer');
const hoverTip = document.getElementById('hover-tip');
const hoverCat = document.getElementById('hover-cat');
const hoverTitle = document.getElementById('hover-title');

function flyTo(posArr, targetArr) {
  flyAnim = {
    startPos: camera.position.clone(),
    endPos: new THREE.Vector3(...posArr),
    startTarget: controls.target.clone(),
    endTarget: new THREE.Vector3(...targetArr),
    t: 0,
  };
}

function openWorkDrawer(workId) {
  const idx = WORKS.findIndex((w) => w.id === workId);
  if (idx === -1) return;
  currentWorkIdx = idx;
  const w = WORKS[idx];
  flyTo(w.camPos, w.target);

  document.getElementById('drawer-cat').textContent = w.cat;
  document.getElementById('drawer-title').textContent = w.title;
  document.getElementById('drawer-meta').textContent = w.meta;
  const imgEl = document.getElementById('drawer-img');
  imgEl.src = w.img;
  imgEl.alt = w.title;
  document.getElementById('drawer-origin').textContent = w.origin;
  document.getElementById('drawer-technique').textContent = w.technique;
  document.getElementById('drawer-fit').textContent = w.fit;
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');

  document.querySelectorAll('.zone-pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.zone === w.zone);
  });
}

document.getElementById('drawer-close').addEventListener('click', () => {
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
});

document.getElementById('btn-prev-work').addEventListener('click', () => {
  const next = (currentWorkIdx - 1 + WORKS.length) % WORKS.length;
  openWorkDrawer(WORKS[next].id);
});
document.getElementById('btn-next-work').addEventListener('click', () => {
  const next = (currentWorkIdx + 1) % WORKS.length;
  openWorkDrawer(WORKS[next].id);
});

// 底部区域导航
document.querySelectorAll('.zone-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    const z = ZONES[btn.dataset.zone];
    if (!z) return;
    autoTour = false;
    document.getElementById('btn-tour').classList.remove('active');
    flyTo(z.pos, z.target);
    document.querySelectorAll('.zone-pill').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// 顶部按钮
const btnScroll = document.getElementById('btn-scroll');
const labelScroll = document.getElementById('label-scroll');
btnScroll.addEventListener('click', () => {
  handscrollState.targetOpen = handscrollState.targetOpen > 0.5 ? 0.14 : 1.0;
  labelScroll.textContent = handscrollState.targetOpen > 0.5 ? '收卷' : '展卷';
});

const btnLight = document.getElementById('btn-light');
const labelLight = document.getElementById('label-light');
btnLight.addEventListener('click', () => {
  isNight = !isNight;
  document.body.classList.toggle('night-mode', isNight);
  if (isNight) {
    scene.background = NIGHT_BG.clone();
    scene.fog.color.copy(NIGHT_BG);
    hemiLight.intensity = 0.45;
    sunLight.intensity = 0.55;
    sunLight.color.setHex(0xffb56b);
    warmFill.intensity = 1.65;
    mountainMat.opacity = 0.3;
    labelLight.textContent = '秉烛夜读';
  } else {
    scene.background = DAY_BG.clone();
    scene.fog.color.copy(DAY_BG);
    hemiLight.intensity = 1.15;
    sunLight.intensity = 1.75;
    sunLight.color.setHex(0xfff1d6);
    warmFill.intensity = 0.45;
    mountainMat.opacity = 0.72;
    labelLight.textContent = '晴窗昼景';
  }
});

const btnTour = document.getElementById('btn-tour');
btnTour.addEventListener('click', () => {
  autoTour = !autoTour;
  btnTour.classList.toggle('active', autoTour);
});

// 招生弹窗
const modal = document.getElementById('enroll-modal');
document.getElementById('btn-enroll').addEventListener('click', () => modal.classList.remove('hidden'));
document.getElementById('modal-close').addEventListener('click', () => modal.classList.add('hidden'));
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.add('hidden');
});

// Raycaster 点击与悬停
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let downPos = { x: 0, y: 0 };

canvas.addEventListener('pointerdown', (e) => {
  downPos = { x: e.clientX, y: e.clientY };
});

canvas.addEventListener('pointermove', (e) => {
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(interactables, false);
  if (hits.length > 0) {
    const wid = hits[0].object.userData.workId;
    const w = WORKS.find((item) => item.id === wid);
    if (w) {
      canvas.style.cursor = 'pointer';
      hoverCat.textContent = w.cat;
      hoverTitle.textContent = w.title;
      hoverTip.style.left = `${Math.min(e.clientX + 16, window.innerWidth - 280)}px`;
      hoverTip.style.top = `${Math.min(e.clientY + 16, window.innerHeight - 100)}px`;
      hoverTip.classList.remove('hidden');
      return;
    }
  }
  canvas.style.cursor = 'grab';
  hoverTip.classList.add('hidden');
});

canvas.addEventListener('pointerup', (e) => {
  const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
  if (dist > 6) return; // 拖拽不触发点击
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(interactables, false);
  if (hits.length > 0) {
    autoTour = false;
    btnTour.classList.remove('active');
    openWorkDrawer(hits[0].object.userData.workId);
  }
});

// 动画主循环
const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;

  // 团扇轻微悬浮旋转
  animatedFans.forEach((f) => {
    f.group.position.y = f.baseY + Math.sin(elapsed * 1.15 + f.phase) * 0.045;
    f.group.rotation.y = Math.PI / 2 + 0.18 + Math.sin(elapsed * 0.7 + f.phase) * 0.14;
  });

  // 泥金微粒缓缓飘动
  particles.rotation.y = elapsed * 0.018;

  // 手卷展卷/收卷缓动
  if (handscrollState.artMesh) {
    handscrollState.currentOpen += (handscrollState.targetOpen - handscrollState.currentOpen) * 0.09;
    const s = handscrollState.currentOpen;
    handscrollState.artMesh.scale.x = s;
    handscrollState.leftRoller.position.x = -1.55 * s;
    handscrollState.rightRoller.position.x = 1.55 * s;
  }

  // 相机飞行动画
  if (flyAnim) {
    flyAnim.t = Math.min(flyAnim.t + dt * 1.35, 1);
    const ease = 1 - Math.pow(1 - flyAnim.t, 3);
    camera.position.lerpVectors(flyAnim.startPos, flyAnim.endPos, ease);
    controls.target.lerpVectors(flyAnim.startTarget, flyAnim.endTarget, ease);
    if (flyAnim.t >= 1) flyAnim = null;
  } else if (autoTour) {
    const r = 8.4;
    const ang = elapsed * 0.16;
    camera.position.x = Math.sin(ang) * r;
    camera.position.z = Math.cos(ang) * r;
    camera.position.y = 3.6 + Math.sin(ang * 2) * 0.35;
    controls.target.set(0, 1.55, -0.6);
  }

  controls.update();
  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
