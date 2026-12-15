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
    camPos: [0, 2.15, 2.35],
    target: [0, 1.05, -0.35],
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
    camPos: [0.35, 2.1, 0.4],
    target: [0, 1.75, -3.15],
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
    camPos: [-1.4, 1.85, 3.3],
    target: [-3.35, 1.25, 1.8],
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
    fit: '适合想了解手卷形制与整篇行气控制的学员。',
    camPos: [-1.5, 2.25, 3.8],
    target: [-3.35, 0.85, 2.35],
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
    camPos: [-2.4, 2.0, -1.6],
    target: [-4.65, 1.75, -2.55],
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
    camPos: [-2.4, 1.95, -2.6],
    target: [-4.65, 1.0, -3.55],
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
    camPos: [-4.2, 2.15, -3.3],
    target: [-4.95, 2.15, -5.85],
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
    camPos: [3.6, 2.1, -0.5],
    target: [6.85, 2.05, -0.5],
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
    camPos: [3.6, 2.05, -3.0],
    target: [6.85, 2.05, -3.0],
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
    camPos: [3.6, 2.05, 1.9],
    target: [6.85, 2.0, 1.9],
  },
];

const ZONES = {
  overview: { pos: [2.1, 2.7, 5.7], target: [-0.9, 1.55, -1.6] },
  song: { pos: [0.15, 2.15, 2.45], target: [0, 1.35, -1.5] },
  jin: { pos: [-1.1, 2.15, 4.1], target: [-3.35, 1.1, 2.15] },
  xiaokai: { pos: [-2.1, 2.1, -1.3], target: [-4.75, 1.75, -3.8] },
  tangkai: { pos: [3.1, 2.1, -0.4], target: [6.85, 2.0, -0.6] },
};

const canvas = document.getElementById('gallery-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
const DAY_BG = new THREE.Color(0xf2ebe0);
const NIGHT_BG = new THREE.Color(0x161210);
scene.background = DAY_BG.clone();
scene.fog = new THREE.FogExp2(0xf2ebe0, 0.018);

const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 60);
camera.position.set(...ZONES.overview.pos);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.maxPolarAngle = Math.PI * 0.49;
controls.minPolarAngle = 0.22;
controls.minDistance = 1.5;
controls.maxDistance = 9.5;
controls.target.set(...ZONES.overview.target);

// 灯光系统
const hemiLight = new THREE.HemisphereLight(0xfffaf0, 0x9b7c5c, 1.15);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xfff3dc, 1.85);
sunLight.position.set(1.5, 4.2, -5.2);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.near = 0.5;
sunLight.shadow.camera.far = 22;
sunLight.shadow.camera.left = -8;
sunLight.shadow.camera.right = 8;
sunLight.shadow.camera.top = 6;
sunLight.shadow.camera.bottom = -6;
sunLight.shadow.bias = -0.0005;
scene.add(sunLight);

const moonLight = new THREE.PointLight(0xffdfb0, 0.55, 8);
moonLight.position.set(-4.3, 3.05, -0.7);
scene.add(moonLight);

const roomFill = new THREE.PointLight(0xffcb8a, 0.35, 16);
roomFill.position.set(0, 3.7, 1.5);
scene.add(roomFill);

// 材质库（还原真实工作室的浅橡木、哑光白柜、黑木框、青绿毡）
const oakMat = new THREE.MeshStandardMaterial({ color: 0xb98c5f, roughness: 0.62 });
const oakLightMat = new THREE.MeshStandardMaterial({ color: 0xd3af85, roughness: 0.58 });
const woodDarkMat = new THREE.MeshStandardMaterial({ color: 0x3b2619, roughness: 0.55 });
const whiteCabMat = new THREE.MeshStandardMaterial({ color: 0xf4f1eb, roughness: 0.72 });
const wallMat = new THREE.MeshStandardMaterial({ color: 0xf5f2ec, roughness: 0.9, side: THREE.FrontSide });
const ceilingMat = new THREE.MeshStandardMaterial({ color: 0xf1eee8, roughness: 0.88, side: THREE.FrontSide });
const feltMat = new THREE.MeshStandardMaterial({ color: 0x9eb8ae, roughness: 0.95 });
const cushionMat = new THREE.MeshStandardMaterial({ color: 0x263242, roughness: 0.85 });
const silkMat = new THREE.MeshStandardMaterial({ color: 0xe6d7bd, roughness: 0.85 });
const bambooMat = new THREE.MeshStandardMaterial({ color: 0xc29b61, roughness: 0.55 });
const cinnabarMat = new THREE.MeshStandardMaterial({ color: 0xa63429, roughness: 0.65 });
const ceramicMat = new THREE.MeshStandardMaterial({ color: 0xdce4e0, roughness: 0.3 });
const leafMat = new THREE.MeshStandardMaterial({ color: 0x3c6b39, roughness: 0.72 });

// 纹理加载
const loadingVeil = document.getElementById('loading-veil');
const loadingFill = document.getElementById('loading-fill');
const loadingStatus = document.getElementById('loading-status');
const manager = new THREE.LoadingManager();
manager.onProgress = (_url, loaded, total) => {
  const pct = Math.round((loaded / Math.max(total, 1)) * 100);
  loadingFill.style.width = `${pct}%`;
  loadingStatus.textContent = `正在布置书斋与装裱作品 (${loaded}/${total})……`;
};
manager.onLoad = () => {
  loadingFill.style.width = '100%';
  setTimeout(() => loadingVeil.classList.add('done'), 240);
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
let handscrollState = { artMesh: null, leftRoller: null, rightRoller: null, targetOpen: 1, currentOpen: 1 };
let windowGlowMat = null;
let sunShaftMeshes = [];
let blindStripeMat = null;
let moonLampMat = null;

function registerExhibit(mesh, workId) {
  mesh.userData.workId = workId;
  interactables.push(mesh);
}

// 1. 房间外壳（原木地板 + 天花板横梁线管射灯 + 内向墙壁 + 百叶窗光影）
function buildStudioShell() {
  // 橡木拼接地板
  const fc = document.createElement('canvas');
  fc.width = 512; fc.height = 512;
  const fctx = fc.getContext('2d');
  fctx.fillStyle = '#c4986a';
  fctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 64) {
    fctx.fillStyle = (y / 64) % 2 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(60,35,15,0.05)';
    fctx.fillRect(0, y, 512, 64);
    fctx.strokeStyle = 'rgba(84, 52, 26, 0.22)';
    fctx.lineWidth = 2;
    fctx.beginPath(); fctx.moveTo(0, y); fctx.lineTo(512, y); fctx.stroke();
    const seamX = ((y / 64) * 180) % 512;
    fctx.beginPath(); fctx.moveTo(seamX, y); fctx.lineTo(seamX, y + 64); fctx.stroke();
  }
  const floorTex = new THREE.CanvasTexture(fc);
  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
  floorTex.repeat.set(6, 5);
  floorTex.colorSpace = THREE.SRGBColorSpace;

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(14.4, 12.4),
    new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.72, metalness: 0.04 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // 百叶窗斜射光影条纹（地面 + 后左墙）
  const sc = document.createElement('canvas');
  sc.width = 512; sc.height = 512;
  const sctx = sc.getContext('2d');
  sctx.clearRect(0, 0, 512, 512);
  for (let i = 0; i < 16; i++) {
    sctx.fillStyle = 'rgba(255, 246, 224, 0.34)';
    sctx.fillRect(20, i * 31 + 6, 472, 16);
  }
  const stripeTex = new THREE.CanvasTexture(sc);
  stripeTex.colorSpace = THREE.SRGBColorSpace;
  blindStripeMat = new THREE.MeshBasicMaterial({ map: stripeTex, transparent: true, opacity: 0.72, depthWrite: false });
  const floorStripes = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 5.2), blindStripeMat);
  floorStripes.rotation.x = -Math.PI / 2;
  floorStripes.rotation.z = -0.35;
  floorStripes.position.set(-1.6, 0.008, -2.5);
  scene.add(floorStripes);

  const wallStripes = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.8), blindStripeMat);
  wallStripes.position.set(-4.8, 1.8, -6.07);
  scene.add(wallStripes);

  // 天花板、结构横梁、白色明装线管与轨道射灯
  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(14.4, 12.4), ceilingMat);
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = 4.4;
  scene.add(ceiling);

  [-2.6, 1.4].forEach((bz) => {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(14.4, 0.36, 0.42), ceilingMat);
    beam.position.set(0, 4.22, bz);
    scene.add(beam);
  });

  // 白色线管与轨道射灯
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 11.2, 12), whiteCabMat);
  pipe.rotation.z = Math.PI / 2;
  pipe.position.set(-0.6, 3.98, 0.8);
  scene.add(pipe);

  const trackRail = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.04, 0.06), whiteCabMat);
  trackRail.position.set(0.2, 4.02, -3.5);
  scene.add(trackRail);
  [-1.0, -0.2, 0.6, 1.4].forEach((sx) => {
    const spot = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.16, 12), whiteCabMat);
    spot.position.set(sx, 3.9, -3.45);
    spot.rotation.x = 0.55;
    scene.add(spot);
  });

  // 四壁（FrontSide 面向室内，外部视角自动透明不遮挡）
  const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(12.4, 4.4), wallMat);
  leftWall.rotation.y = Math.PI / 2;
  leftWall.position.set(-7.2, 2.2, 0);
  scene.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(12.4, 4.4), wallMat);
  rightWall.rotation.y = -Math.PI / 2;
  rightWall.position.set(7.2, 2.2, 0);
  scene.add(rightWall);

  const frontWall = new THREE.Mesh(new THREE.PlaneGeometry(14.4, 4.4), wallMat);
  frontWall.rotation.y = Math.PI;
  frontWall.position.set(0, 2.2, 6.2);
  scene.add(frontWall);

  // 后墙分段：留出中区百叶窗洞口
  const backLeft = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4.4), wallMat);
  backLeft.position.set(-5.0, 2.2, -6.2);
  const backRight = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 4.4), wallMat);
  backRight.position.set(4.8, 2.2, -6.2);
  const backTop = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 1.0), wallMat);
  backTop.position.set(-0.2, 3.9, -6.2);
  const backBot = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 0.9), wallMat);
  backBot.position.set(-0.2, 0.45, -6.2);
  scene.add(backLeft, backRight, backTop, backBot);

  // 百叶晴窗（X: -2.8 ~ +2.4, Y: 0.9 ~ 3.4）
  windowGlowMat = new THREE.MeshBasicMaterial({ color: 0xfff8e6 });
  const winBackdrop = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 2.5), windowGlowMat);
  winBackdrop.position.set(-0.2, 2.15, -6.34);
  scene.add(winBackdrop);

  for (let sy = 1.02; sy <= 3.28; sy += 0.14) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.02, 0.06), whiteCabMat);
    slat.position.set(-0.2, sy, -6.22);
    slat.rotation.x = 0.25;
    scene.add(slat);
  }
  const sill = new THREE.Mesh(new THREE.BoxGeometry(5.3, 0.08, 0.24), oakLightMat);
  sill.position.set(-0.2, 0.9, -6.14);
  scene.add(sill);

  // 柔和斜射阳光光束
  const shaftMat = new THREE.MeshBasicMaterial({
    color: 0xfff3d4,
    transparent: true,
    opacity: 0.085,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  [-1.4, 0.6].forEach((sx) => {
    const shaft = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 5.4), shaftMat);
    shaft.position.set(sx, 1.85, -3.8);
    shaft.rotation.x = -0.68;
    shaft.rotation.z = -0.18;
    scene.add(shaft);
    sunShaftMeshes.push(shaft);
  });

  // 后右墙：「半日静坐半日读书」作品展墙
  const bc = document.createElement('canvas');
  bc.width = 768; bc.height = 1024;
  const bctx = bc.getContext('2d');
  bctx.fillStyle = '#f5f0e6';
  bctx.fillRect(0, 0, 768, 1024);
  bctx.strokeStyle = '#c8beab';
  bctx.lineWidth = 8;
  bctx.strokeRect(12, 12, 744, 1000);

  // 右起竖排大字「半日靜坐半日讀書」
  bctx.fillStyle = '#1f1b18';
  bctx.font = 'bold 82px "Noto Serif SC", "STSong", "SimSun", serif';
  bctx.textAlign = 'center';
  const cols = [
    ['半', '日', '靜'],
    ['坐', '半', '日'],
    ['讀', '書', ''],
  ];
  cols.forEach((col, ci) => {
    const cx = 610 - ci * 135;
    col.forEach((ch, ri) => {
      if (ch) bctx.fillText(ch, cx, 130 + ri * 102);
    });
  });
  // 右侧小字题跋模拟与下方墨竹小品格
  bctx.fillStyle = 'rgba(31,27,24,0.6)';
  for (let i = 0; i < 6; i++) {
    bctx.fillRect(100 + i * 24, 70, 6, 260);
  }
  bctx.strokeStyle = '#d3c8b4';
  bctx.lineWidth = 3;
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 3; c++) {
      const bx = 66 + c * 222;
      const by = 430 + r * 265;
      bctx.fillStyle = '#ede5d4';
      bctx.fillRect(bx, by, 198, 240);
      bctx.strokeRect(bx, by, 198, 240);
      bctx.fillStyle = 'rgba(35,30,26,0.45)';
      for (let ln = 0; ln < 5; ln++) {
        bctx.fillRect(bx + 26 + ln * 32, by + 28, 8, 175);
      }
    }
  }
  const boardTex = new THREE.CanvasTexture(bc);
  boardTex.colorSpace = THREE.SRGBColorSpace;
  const studyBoard = new THREE.Mesh(
    new THREE.PlaneGeometry(2.65, 3.4),
    new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.85 })
  );
  studyBoard.position.set(4.65, 2.25, -6.16);
  scene.add(studyBoard);
}

// 2. 左墙通顶原木书架 + 白色柜门 + 月球吊灯 + 绿植
function buildBookshelfWall() {
  const shelf = new THREE.Group();
  shelf.position.set(-6.75, 0, 0.3);

  // 背板与侧板
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.08, 4.15, 7.2), oakMat);
  back.position.set(-0.36, 2.075, 0);
  shelf.add(back);

  [-3.6, -2.55, -0.35, 0.65, 3.55].forEach((pz) => {
    const div = new THREE.Mesh(new THREE.BoxGeometry(0.66, 4.15, 0.06), oakMat);
    div.position.set(-0.05, 2.075, pz);
    div.castShadow = true; div.receiveShadow = true;
    shelf.add(div);
  });

  // 横向隔板
  [0.06, 1.18, 2.1, 2.98, 3.78, 4.12].forEach((py) => {
    const plank = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.05, 7.15), oakMat);
    plank.position.set(-0.05, py, 0);
    plank.castShadow = true; plank.receiveShadow = true;
    shelf.add(plank);
  });

  // 白色柜门（最左通顶高门、下部双开门、中窄长门、右下双抽屉）
  const leftTallDoor = new THREE.Mesh(new THREE.BoxGeometry(0.04, 4.04, 0.98), whiteCabMat);
  leftTallDoor.position.set(0.28, 2.08, -3.08);
  const botDoubleDoor = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.08, 2.12), whiteCabMat);
  botDoubleDoor.position.set(0.28, 0.62, -1.45);
  const midTallDoor = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.48, 0.94), whiteCabMat);
  midTallDoor.position.set(0.28, 2.52, 0.15);
  const rightDrawers = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.42, 2.82), whiteCabMat);
  rightDrawers.position.set(0.28, 1.42, 2.1);
  shelf.add(leftTallDoor, botDoubleDoor, midTallDoor, rightDrawers);

  // 原木门把手
  [[-1.56, 0.85], [-1.34, 0.85], [-0.24, 2.25]].forEach(([pz, py]) => {
    const pull = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.03), oakMat);
    pull.position.set(0.32, py, pz);
    shelf.add(pull);
  });

  // 书籍、叠放宣纸、笔筒与白盆绿植
  const bookColors = [0x8f3328, 0x2d4f49, 0x385873, 0xc69c4d, 0xd8cdb8, 0x624433];
  [-1.9, -1.45, -0.9].forEach((bz, bi) => {
    for (let k = 0; k < 6; k++) {
      const b = new THREE.Mesh(
        new THREE.BoxGeometry(0.26, 0.26 + (k % 3) * 0.04, 0.045),
        new THREE.MeshStandardMaterial({ color: bookColors[(bi + k) % bookColors.length], roughness: 0.75 })
      );
      b.position.set(0.05, 2.28, bz + k * 0.052);
      shelf.add(b);
    }
  });

  // 右侧叠放宣纸与手卷
  const paperStack = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.26, 0.85), whiteCabMat);
  paperStack.position.set(0.04, 0.78, 2.0);
  shelf.add(paperStack);

  // 绿植盆栽
  [[-1.95, 3.04], [-1.0, 3.04], [2.1, 3.04], [1.65, 2.15], [2.55, 2.15]].forEach(([pz, py]) => {
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.08, 0.16, 12), whiteCabMat);
    pot.position.set(0.08, py + 0.08, pz);
    const leaves = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18, 0), leafMat);
    leaves.position.set(0.08, py + 0.24, pz);
    shelf.add(pot, leaves);
  });

  scene.add(shelf);

  // 垂吊发光月球灯
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 1.25, 8), whiteCabMat);
  cord.position.set(-4.3, 3.85, -0.7);
  const mc = document.createElement('canvas');
  mc.width = 256; mc.height = 128;
  const mctx = mc.getContext('2d');
  mctx.fillStyle = '#fff5d8';
  mctx.fillRect(0, 0, 256, 128);
  for (let i = 0; i < 40; i++) {
    mctx.fillStyle = 'rgba(205, 182, 130, 0.35)';
    mctx.beginPath();
    mctx.arc(Math.random() * 256, Math.random() * 128, 4 + Math.random() * 12, 0, Math.PI * 2);
    mctx.fill();
  }
  const moonTex = new THREE.CanvasTexture(mc);
  moonLampMat = new THREE.MeshStandardMaterial({
    map: moonTex,
    emissive: new THREE.Color(0xffe1a0),
    emissiveIntensity: 0.9,
    roughness: 0.7,
  });
  const moon = new THREE.Mesh(new THREE.SphereGeometry(0.28, 28, 28), moonLampMat);
  moon.position.set(-4.3, 3.08, -0.7);
  scene.add(cord, moon);
}

// 3. 工作室斜腿原木书桌 + 青绿书画毡 + 曲木软垫椅（可复用）
function createStudioDesk(x, z, rotY = 0, withChairs = true) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rotY;

  const top = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.06, 1.15), oakLightMat);
  top.position.y = 0.76;
  top.castShadow = true; top.receiveShadow = true;
  g.add(top);

  const felt = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.012, 0.84), feltMat);
  felt.position.set(0, 0.796, 0);
  felt.receiveShadow = true;
  g.add(felt);

  // 斜腿支架
  [[-0.95, -0.44], [0.95, -0.44], [-0.95, 0.44], [0.95, 0.44]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.76, 0.06), oakMat);
    leg.position.set(lx, 0.38, lz);
    leg.rotation.z = lx > 0 ? -0.1 : 0.1;
    leg.castShadow = true;
    g.add(leg);
  });

  // 文房墨汁瓶与陶瓷水盂
  const inkBottle = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.12, 12), woodDarkMat);
  inkBottle.position.set(0.75, 0.85, -0.25);
  const washer = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.05, 0.055, 14), ceramicMat);
  washer.position.set(0.6, 0.82, -0.22);
  g.add(inkBottle, washer);

  if (withChairs) {
    [-0.55, 0.55].forEach((cx) => {
      const chair = new THREE.Group();
      chair.position.set(cx, 0, 0.74);
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.05, 0.44), cushionMat);
      seat.position.y = 0.45;
      seat.castShadow = true;
      const backRim = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.025, 8, 18, Math.PI), oakMat);
      backRim.rotation.x = Math.PI / 2;
      backRim.position.set(0, 0.74, 0.16);
      chair.add(seat, backRim);
      [[-0.19, -0.17], [0.19, -0.17], [-0.19, 0.17], [0.19, 0.17]].forEach(([px, pz]) => {
        const cleg = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.018, 0.45, 8), oakMat);
        cleg.position.set(px, 0.225, pz);
        chair.add(cleg);
      });
      g.add(chair);
    });
  }

  scene.add(g);
  return g;
}

// 4. 摆放 10 件书法真迹于工作室各区域
function buildExhibits() {
  // (A) 中央宋意主桌：《黄州寒食二首》可展卷手卷 + 《赤壁赋》四扇 Z 字折屏
  createStudioDesk(0, -0.35, 0, true);
  const artW = 2.05;
  const artH = 0.66;
  const scrollGroup = new THREE.Group();
  scrollGroup.position.set(0, 1.12, -0.38);
  scrollGroup.rotation.x = -0.35;
  const artMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(artW, artH),
    new THREE.MeshStandardMaterial({ map: loadWorkTex('assets/02_huangzhou_hanshi.webp'), roughness: 0.72 })
  );
  artMesh.castShadow = true;
  registerExhibit(artMesh, 'huangzhou-hanshi');
  const rollerGeo = new THREE.CylinderGeometry(0.042, 0.042, artH + 0.16, 16);
  const leftRoller = new THREE.Mesh(rollerGeo, woodDarkMat);
  leftRoller.position.set(-artW / 2, 0, 0.02);
  const rightRoller = new THREE.Mesh(rollerGeo, woodDarkMat);
  rightRoller.position.set(artW / 2, 0, 0.02);
  scrollGroup.add(artMesh, leftRoller, rightRoller);
  scene.add(scrollGroup);
  handscrollState = { artMesh, leftRoller, rightRoller, targetOpen: 1, currentOpen: 1 };

  // 《赤壁赋》四扇折屏
  const screenTex = loadWorkTex('assets/11_chibifu_four_panels.webp');
  const screenGroup = new THREE.Group();
  screenGroup.position.set(0, 0, -3.15);
  const panelW = 0.72;
  const panelH = 2.65;
  const angles = [0.22, -0.22, 0.22, -0.22];
  let curX = -1.36;
  for (let i = 0; i < 4; i++) {
    const pGroup = new THREE.Group();
    pGroup.position.set(curX + panelW / 2, panelH / 2 + 0.1, i % 2 === 0 ? 0.07 : -0.07);
    pGroup.rotation.y = angles[i];
    const frame = new THREE.Mesh(new THREE.BoxGeometry(panelW + 0.05, panelH + 0.12, 0.045), woodDarkMat);
    frame.castShadow = true;
    const faceTex = screenTex.clone();
    faceTex.needsUpdate = true;
    faceTex.repeat.set(0.25, 1);
    faceTex.offset.set(i * 0.25, 0);
    const art = new THREE.Mesh(
      new THREE.PlaneGeometry(panelW - 0.02, panelH - 0.06),
      new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.78 })
    );
    art.position.z = 0.026;
    registerExhibit(art, 'chibifu-four-panels');
    pGroup.add(frame, art);
    screenGroup.add(pGroup);
    curX += panelW * 0.94;
  }
  scene.add(screenGroup);

  // (B) 前左书桌：晋韵《兰亭序》展卷 + 案头立牌
  createStudioDesk(-3.35, 2.35, 0.35, true);
  const lantingFlat = new THREE.Mesh(
    new THREE.PlaneGeometry(1.55, 0.95),
    new THREE.MeshStandardMaterial({ map: loadWorkTex('assets/03_lantingxu_scroll_floor.webp'), roughness: 0.76 })
  );
  lantingFlat.position.set(-3.35, 0.808, 2.35);
  lantingFlat.rotation.x = -Math.PI / 2;
  lantingFlat.rotation.z = 0.35;
  registerExhibit(lantingFlat, 'lantingxu-floor');
  scene.add(lantingFlat);

  const lantingStand = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.78, 0.05), woodDarkMat);
  lantingStand.position.set(-3.45, 1.48, 1.65);
  lantingStand.rotation.y = 0.35;
  const lantingClose = new THREE.Mesh(
    new THREE.PlaneGeometry(1.84, 0.68),
    new THREE.MeshStandardMaterial({ map: loadWorkTex('assets/04_lantingxu_closeup.webp'), roughness: 0.7 })
  );
  lantingClose.position.z = 0.03;
  registerExhibit(lantingClose, 'lantingxu-closeup');
  lantingStand.add(lantingClose);
  scene.add(lantingStand);

  // (C) 前右教学练习桌（纯场景家具，体现真实多人习字教室）
  createStudioDesk(3.45, 2.35, -0.35, true);
  const practicePaper = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.65), whiteCabMat);
  practicePaper.rotation.x = -Math.PI / 2;
  practicePaper.rotation.z = -0.35;
  practicePaper.position.set(3.45, 0.808, 2.35);
  scene.add(practicePaper);

  // (D) 中左小楷区：悬浮团扇三品 + 《道德经》案台 + 后左墙《心经》立轴
  const trioTex = loadWorkTex('assets/06_round_fans_trio.webp');
  [
    { x: -4.75, y: 2.15, z: -1.9, phase: 0 },
    { x: -4.85, y: 1.62, z: -2.6, phase: 1.8 },
    { x: -4.65, y: 2.1, z: -3.2, phase: 3.4 },
  ].forEach((cfg) => {
    const fGroup = new THREE.Group();
    fGroup.position.set(cfg.x, cfg.y, cfg.z);
    fGroup.rotation.y = Math.PI / 2 + 0.2;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.02, 12, 42), bambooMat);
    const face = new THREE.Mesh(
      new THREE.CircleGeometry(0.34, 42),
      new THREE.MeshStandardMaterial({ map: trioTex, roughness: 0.8, side: THREE.DoubleSide })
    );
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.38, 10), bambooMat);
    handle.position.y = -0.52;
    const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.12, 10), cinnabarMat);
    tassel.position.y = -0.74;
    registerExhibit(face, 'round-fans-trio');
    fGroup.add(rim, face, handle, tassel);
    scene.add(fGroup);
    animatedFans.push({ group: fGroup, baseY: cfg.y, phase: cfg.phase });
  });

  const ddjStand = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.07, 1.08), oakLightMat);
  ddjStand.position.set(-4.65, 0.92, -3.55);
  ddjStand.rotation.y = Math.PI / 2;
  ddjStand.rotation.z = -0.22;
  const ddjArt = new THREE.Mesh(
    new THREE.PlaneGeometry(1.34, 0.98),
    new THREE.MeshStandardMaterial({ map: loadWorkTex('assets/07_daodejing_xiaokai.webp'), roughness: 0.78 })
  );
  ddjArt.rotation.x = -Math.PI / 2;
  ddjArt.position.y = 0.04;
  registerExhibit(ddjArt, 'daodejing-xiaokai');
  ddjStand.add(ddjArt);
  scene.add(ddjStand);

  const xinJingWrap = new THREE.Group();
  xinJingWrap.position.set(-4.95, 2.15, -5.98);
  const xjBacking = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 1.25), silkMat);
  const xjArt = new THREE.Mesh(
    new THREE.PlaneGeometry(1.38, 1.04),
    new THREE.MeshStandardMaterial({ map: loadWorkTex('assets/05_heart_sutra_scroll.webp'), roughness: 0.74 })
  );
  xjArt.position.z = 0.01;
  const botRod = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.7, 14), woodDarkMat);
  botRod.rotation.z = Math.PI / 2;
  botRod.position.y = -0.63;
  registerExhibit(xjArt, 'heart-sutra-scroll');
  xinJingWrap.add(xjBacking, xjArt, botRod);
  scene.add(xinJingWrap);

  // (E) 右墙：唐楷筑基展墙（七部名碑对照 + 《大唐三藏圣教序》 + 《千字文》）
  const steleFrame = new THREE.Mesh(new THREE.BoxGeometry(2.35, 1.98, 0.07), woodDarkMat);
  steleFrame.position.set(7.05, 2.05, -0.5);
  steleFrame.rotation.y = -Math.PI / 2;
  const steleArt = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 1.84),
    new THREE.MeshStandardMaterial({ map: loadWorkTex('assets/10_seven_steles_comparison.webp'), roughness: 0.74 })
  );
  steleArt.position.z = 0.04;
  registerExhibit(steleArt, 'seven-steles-comparison');
  steleFrame.add(steleArt);
  scene.add(steleFrame);

  const sjxFrame = new THREE.Mesh(new THREE.BoxGeometry(1.32, 1.76, 0.06), oakMat);
  sjxFrame.position.set(7.05, 2.05, -3.0);
  sjxFrame.rotation.y = -Math.PI / 2;
  const sjxArt = new THREE.Mesh(
    new THREE.PlaneGeometry(1.2, 1.6),
    new THREE.MeshStandardMaterial({ map: loadWorkTex('assets/09_shengjiaoxu_kaishu.webp'), roughness: 0.74 })
  );
  sjxArt.position.z = 0.035;
  registerExhibit(sjxArt, 'shengjiaoxu-kaishu');
  sjxFrame.add(sjxArt);
  scene.add(sjxFrame);

  const qzwFrame = new THREE.Mesh(new THREE.BoxGeometry(1.26, 1.68, 0.06), oakMat);
  qzwFrame.position.set(7.05, 2.0, 1.9);
  qzwFrame.rotation.y = -Math.PI / 2;
  const qzwArt = new THREE.Mesh(
    new THREE.PlaneGeometry(1.14, 1.52),
    new THREE.MeshStandardMaterial({ map: loadWorkTex('assets/08_qianziwen_desk.webp'), roughness: 0.75 })
  );
  qzwArt.position.z = 0.035;
  registerExhibit(qzwArt, 'qianziwen-desk');
  qzwFrame.add(qzwArt);
  scene.add(qzwFrame);
}

buildStudioShell();
buildBookshelfWall();
buildExhibits();

// 泥金微粒
const pCount = 130;
const pGeo = new THREE.BufferGeometry();
const pPos = new Float32Array(pCount * 3);
for (let i = 0; i < pCount; i++) {
  pPos[i * 3] = (Math.random() - 0.5) * 12;
  pPos[i * 3 + 1] = 0.4 + Math.random() * 3.5;
  pPos[i * 3 + 2] = (Math.random() - 0.5) * 10;
}
pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0xc6a259, size: 0.038, transparent: true, opacity: 0.42 }));
scene.add(particles);

// 交互控制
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
  openWorkDrawer(WORKS[(currentWorkIdx - 1 + WORKS.length) % WORKS.length].id);
});
document.getElementById('btn-next-work').addEventListener('click', () => {
  openWorkDrawer(WORKS[(currentWorkIdx + 1) % WORKS.length].id);
});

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

const labelScroll = document.getElementById('label-scroll');
document.getElementById('btn-scroll').addEventListener('click', () => {
  handscrollState.targetOpen = handscrollState.targetOpen > 0.5 ? 0.14 : 1.0;
  labelScroll.textContent = handscrollState.targetOpen > 0.5 ? '收卷' : '展卷';
});

const labelLight = document.getElementById('label-light');
document.getElementById('btn-light').addEventListener('click', () => {
  isNight = !isNight;
  document.body.classList.toggle('night-mode', isNight);
  if (isNight) {
    scene.background = NIGHT_BG.clone();
    scene.fog.color.copy(NIGHT_BG);
    hemiLight.intensity = 0.38;
    sunLight.intensity = 0.25;
    moonLight.intensity = 2.1;
    roomFill.intensity = 1.1;
    if (moonLampMat) moonLampMat.emissiveIntensity = 1.65;
    if (windowGlowMat) windowGlowMat.color.setHex(0x162238);
    if (blindStripeMat) blindStripeMat.opacity = 0.08;
    sunShaftMeshes.forEach((m) => (m.visible = false));
    labelLight.textContent = '秉烛夜读';
  } else {
    scene.background = DAY_BG.clone();
    scene.fog.color.copy(DAY_BG);
    hemiLight.intensity = 1.15;
    sunLight.intensity = 1.85;
    moonLight.intensity = 0.55;
    roomFill.intensity = 0.35;
    if (moonLampMat) moonLampMat.emissiveIntensity = 0.9;
    if (windowGlowMat) windowGlowMat.color.setHex(0xfff8e6);
    if (blindStripeMat) blindStripeMat.opacity = 0.72;
    sunShaftMeshes.forEach((m) => (m.visible = true));
    labelLight.textContent = '晴窗昼景';
  }
});

const btnTour = document.getElementById('btn-tour');
btnTour.addEventListener('click', () => {
  autoTour = !autoTour;
  btnTour.classList.toggle('active', autoTour);
});

const modal = document.getElementById('enroll-modal');
document.getElementById('btn-enroll').addEventListener('click', () => modal.classList.remove('hidden'));
document.getElementById('modal-close').addEventListener('click', () => modal.classList.add('hidden'));
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.add('hidden');
});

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
    const w = WORKS.find((item) => item.id === hits[0].object.userData.workId);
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
  if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 6) return;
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

const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;

  animatedFans.forEach((f) => {
    f.group.position.y = f.baseY + Math.sin(elapsed * 1.15 + f.phase) * 0.04;
    f.group.rotation.y = Math.PI / 2 + 0.2 + Math.sin(elapsed * 0.7 + f.phase) * 0.14;
  });

  particles.rotation.y = elapsed * 0.015;

  if (handscrollState.artMesh) {
    handscrollState.currentOpen += (handscrollState.targetOpen - handscrollState.currentOpen) * 0.09;
    const s = handscrollState.currentOpen;
    handscrollState.artMesh.scale.x = s;
    handscrollState.leftRoller.position.x = -1.025 * s;
    handscrollState.rightRoller.position.x = 1.025 * s;
  }

  if (flyAnim) {
    flyAnim.t = Math.min(flyAnim.t + dt * 1.35, 1);
    const ease = 1 - Math.pow(1 - flyAnim.t, 3);
    camera.position.lerpVectors(flyAnim.startPos, flyAnim.endPos, ease);
    controls.target.lerpVectors(flyAnim.startTarget, flyAnim.endTarget, ease);
    if (flyAnim.t >= 1) flyAnim = null;
  } else if (autoTour) {
    const ang = elapsed * 0.14;
    camera.position.x = Math.sin(ang) * 4.8;
    camera.position.z = 1.1 + Math.cos(ang) * 4.2;
    camera.position.y = 2.55 + Math.sin(ang * 2) * 0.22;
    controls.target.set(0, 1.45, -1.6);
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
