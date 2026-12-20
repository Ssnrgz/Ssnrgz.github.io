const translations = {
  tr: {
    'nav.domains': 'Uzmanlıklar',
    'nav.experience': 'Deneyim',
    'nav.projects': 'Projeler',
    'nav.stack': 'Teknolojiler',
    'nav.contact': 'İletişim',
    'hero.badge': 'ROS 1 & ROS 2 • Otonom Sistemler • Sensör Füzyonu & Yapay Zeka',
    'hero.subtitle':
      'Otonom kara araçları, GNSS-bağımsız navigasyon, 3B LiDAR algılama (ROS 2 Humble & PCL), EKF sensör füzyonu ve gerçek zamanlı bilgisayarlı görü üzerine çalışan yapay zeka & robotik yazılım mühendisi.',
    'hero.ctaProjects': 'Projeleri İncele',
    'hero.m1': 'Noetic, Humble & PCL',
    'hero.m2': 'Gerçek Zamanlı Sistemler',
    'hero.m3': 'Sensör Füzyonu & CV',
    'hero.cardRole': 'Yapay Zeka & Robotik Yazılım Mühendisi',
    'domains.tag': '01 // UZMANLIK ALANLARI',
    'domains.title': 'Odaklandığım Mühendislik Alanları',
    'domains.d1Title': 'Otonom Sistemler & ROS 2',
    'domains.d1Desc':
      'ROS 2 Humble üzerinde modüler düğüm mimarileri, PCL ile 3B LiDAR nokta bulutu filtreleme, sensör kalibrasyonu ve dinamik parametre yönetimi.',
    'domains.d2Title': 'Bilgisayarlı Görü & Yapay Zeka',
    'domains.d2Desc':
      'YOLOv11 ile gerçek zamanlı nesne tespiti, C++ / Python tabanlı görüntü işleme, şerit ve renk takibi algoritmaları.',
    'domains.d3Title': 'Sistem Programlama & Linux',
    'domains.d3Desc':
      'Modern C++17, CMake/Colcon derleme sistemleri, Docker konteynerleri, düşük gecikmeli veri işleme boru hatları ve Ubuntu Linux geliştirme ortamları.',
    'domains.d4Title': 'Web & Kurumsal Uygulamalar',
    'domains.d4Desc':
      'Python Flask, PostgreSQL, React ve modern JavaScript ile yüksek performanslı full-stack web platformları ve CAD görüntüleyici entegrasyonları.',
    'experience.tag': '02 // DENEYİM & LİDERLİK',
    'experience.title': 'Deneyim, Ödüller & Eğitim',
    'experience.e1Org': 'Kapsül RACLAB SIGUN — TEKNOFEST Otonom Araç Takımı',
    'experience.e1Role': 'Kaptan Yardımcısı & Yapay Zeka Yazılım Mühendisi · 2024–2025',
    'experience.e1Desc':
      'Kendi oluşturduğum kamera veri setiyle eğitilen gerçek zamanlı YOLO trafik levhası tespiti, sabit ve hareketli engelleri ayıran 3B LiDAR algılama, SLAM haritasında elle düzenleme ve optimizasyon. Tüm algoritmalar önce Gazebo\'da doğrulanıp gerçek araca (Jetson Orin/TX2, ZED Stereo, RPLIDAR A2, BNO055 IMU, VESC) entegre edildi.',
    'experience.e2Role': 'Full-Stack Yazılım Stajyeri · Temmuz–Ağustos 2026',
    'experience.e2Desc':
      'MECNET kurumsal web uygulamasında Python (Flask) ve PostgreSQL ile kalite, sipariş planlama ve depo stok modüllerine API\'ler geliştirdim, sorguları optimize ettim. Tarayıcıda 2B DXF ve 3B STEP/STL görüntüleyiciyi entegre ettim ve şirket içi eğitim platformu Mecprom Akademi\'yi sıfırdan kurdum.',
    'experience.e1Award':
      '🏆 TEKNOFEST 2025 Robotaksi, Hazır Araç kategorisi: Türkiye 2.\'liği ve En Özgün Yazılım Ödülü. Parkuru kurallara uygun tamamlayan ilk takım olduk.',
    'experience.eduOrg':
      'Konya Teknik Üniversitesi',
    'experience.eduRole':
      'Bilgisayar Mühendisliği (Lisans) · 2023–devam ediyor',
    'experience.eduDesc':
      'İnsansız sistemler ve yapay zeka alanında uzmanlaşmayı hedefliyorum; otonom araç çalışmalarımı üniversitenin RACLAB topluluğunda yürütüyorum.',
    'projects.tag': '03 // PROJELER',
    'projects.title': 'Öne Çıkan Sistemler & GitHub Repoları',
    'projects.fAll': 'Tümü',
    'projects.fRobotics': 'Robotik & Otonomi',
    'projects.fAi': 'Yapay Zeka & CV',
    'projects.fWeb': 'Web & Sistem',
    'projects.badgeHw': 'Gerçek Araç',
    'projects.badgeThesis': 'Bitirme Projesi',
    'projects.badgeSim': 'Simülasyon',
    'projects.caseStudy': 'Sistem Mimarisi',
    'projects.c0Title': 'Otonom 1/10 Ackermann Yarış Aracı (Jetson TX2)',
    'projects.c0Desc':
      'Jetson TX2 üzerinde ROS 2 Humble & C++17 ile çalışan 4-sensörlü EKF (2× BNO055 IMU, rf2o LiDAR, VESC), çift haritalı AMCL + Nav2 (SmacPlannerHybrid, RegulatedPurePursuit) ve 2 turlu durak + park görevi (Docker).',
    'projects.watchDemo': 'Demo Videosu ▶',
    'projects.c1Title': 'GNSS-Denied Otonom Navigasyon & Spoofing Tespiti',
    'projects.c1Desc':
      'ROS 2 Humble ve Docker üzerinde gerçek zamanlı makine öğrenmesi tabanlı GNSS güven skoru hesaplayan, sinyal bozulmasında LiDAR + EKF sensör füzyonu ile yerel sensörlere otonom geçiş yapan navigasyon mimarisi.',
    'projects.c1Foot': 'Bitirme Projesi • Vaka Çalışması',
    'projects.c2Title': 'Otonom Fabrika Güvenlik Robotu (özgün Ackermann rover)',
    'projects.c2Desc':
      'AWS deposunda 17 noktalı Nav2 devriyesi (AMCL + Smac Hybrid, Ackermann kurtarma ağacı). C++17 tarama-harita eşleştirmesiyle haritada olmayan nesneleri bulup kamerayla fotoğraflar; 33 dakikalık testte 9 tam tur, 4/4 nesne, 0 yanlış alarm.',
    'projects.c2Foot': 'Simülasyon • Vaka Çalışması',
    'projects.viewRepo': 'Repoyu İncele →',
    'projects.privateRepo': '🔒 Kaynak kod gizli · talep üzerine paylaşılır',
    'projects.p1Desc':
      'ROS 2 Humble & PCL tabanlı modüler 3B LiDAR filtreleme düğümü. Eğim telafisi, LiDAR yüksekliğine göre zemin/tavan kesme, ego-box, menzil, Voxel Grid, SOR ve dinamik parametre doğrulama içerir.',
    'projects.p2Desc':
      'ROS 1 Noetic ve ROS 2 Humble için tek kaynaktan derlenen C++17 YOLO11 tespit paketi. OpenCV DNN veya ONNX Runtime arka ucu, vision_msgs çıktısı, gtest testleri ve iki dağıtım için CI.',
    'projects.p7Desc':
      'Diferansiyel sürüşlü robotlar için C++17 ve Eigen ile sıfırdan yazılmış EKF: tekerlek odometrisini IMU jiroskobuyla birleştirir, Joseph formu ve LDLᵀ çözümü kullanır; robot_localization kullanılmadı. Testler ve CI içerir.',
    'projects.p8Desc':
      'Tam boy bir Ackermann aracı için tünelli, bariyerli yarış pisti senaryosu (Gazebo 11). Hazır ROS 2 paketlerini (Nav2, AMCL, slam_toolbox, robot_localization, LIO-SAM) kopyalamadan bu senaryoya göre ayarlar; harita üretici ve testler içerir.',
    'projects.liveApp': 'Canlı Uygulama ↗',
    'projects.liveBooks': 'Kitap Takipçisi ↗',
    'projects.liveJobs': 'İş Başvurusu Takipçisi ↗',
    'footer.siteSource': 'Bu sitenin kaynak kodu',
    'projects.p3Desc':
      'TurtleBot3 için ROS 2 Humble şerit takibi ve dur tabelası tespiti (OpenCV). Şerit ya da görüntü verisi kesildiğinde robotu durdurur; birim testleri ve CI içerir.',
    'projects.p4Desc':
      'TurtleBot3 için ROS 2 Humble renkli hedef takibi: OpenCV ile parametrik HSV tespiti ve LiDAR durma mesafesi. Taze veri yokken ileri gitmez; testler ve CI içerir.',
    'projects.p5Desc':
      'İki kişilik ortak ajanda: Firebase Auth ve emulator ile test edilen Security Rules, tiplenmiş vanilla JS, Playwright testleri, PWA ve testlere bağlı yayın.',
    'projects.p6Desc':
      'React + Vite ile iki uygulama: kitap takipçisi ve iş başvurusu takipçisi (LocalStorage, Recharts grafikleri, Tailwind CSS). Her PR\'da lint ve build çalışır.',
    'stack.tag': '04 // TEKNOLOJİ YIĞINI',
    'stack.title': 'Araçlar & Teknolojiler',
    'stack.g1': 'Robotik & Otonomi',
    'stack.g2': 'Yapay Zeka & Sistem',
    'stack.g3': 'Web & Veri',
    'contact.tag': '05 // İLETİŞİM',
    'contact.title': 'Birlikte Çalışalım',
    'contact.desc':
      'Otonom sistemler, robotik projeler veya yazılım iş birlikleri için bana GitHub, LinkedIn, Medium ya da e-posta üzerinden ulaşabilirsiniz.',
    'contact.copied': 'E-posta kopyalandı!'
  },
  en: {
    'nav.domains': 'Domains',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.stack': 'Tech Stack',
    'nav.contact': 'Contact',
    'hero.badge': 'ROS 1 & ROS 2 • Autonomous Systems • Sensor Fusion & AI',
    'hero.subtitle':
      'AI & Robotics Software Engineer focused on autonomous ground vehicles, GNSS-denied navigation, 3D LiDAR perception (ROS 2 Humble & PCL), EKF sensor fusion, and real-time computer vision.',
    'hero.ctaProjects': 'Explore Projects',
    'hero.m1': 'Noetic, Humble & PCL',
    'hero.m2': 'Real-Time Systems',
    'hero.m3': 'Sensor Fusion & CV',
    'hero.cardRole': 'AI & Robotics Software Engineer',
    'domains.tag': '01 // CORE DOMAINS',
    'domains.title': 'Engineering Focus Areas',
    'domains.d1Title': 'Autonomous Systems & ROS 2',
    'domains.d1Desc':
      'Modular ROS 2 Humble node architectures, 3D LiDAR point-cloud filtering with PCL, sensor calibration, and runtime parameter management.',
    'domains.d2Title': 'Computer Vision & AI',
    'domains.d2Desc':
      'Real-time object detection with YOLOv11, C++ / Python vision pipelines, and autonomous line & color tracking algorithms.',
    'domains.d3Title': 'Systems Programming & Linux',
    'domains.d3Desc':
      'Modern C++17, CMake/Colcon build workflows, Docker containers, low-latency data pipelines, and Ubuntu Linux robotics environments.',
    'domains.d4Title': 'Web & Enterprise Apps',
    'domains.d4Desc':
      'High-performance full-stack web platforms and browser-based CAD viewer integrations built with Python Flask, PostgreSQL, React, and modern JavaScript.',
    'experience.tag': '02 // EXPERIENCE & LEADERSHIP',
    'experience.title': 'Experience, Awards & Education',
    'experience.e1Org': 'Kapsül RACLAB SIGUN — TEKNOFEST Autonomous Vehicle Team',
    'experience.e1Role': 'Vice-Captain & AI Software Engineer · 2024–2025',
    'experience.e1Desc':
      'Real-time YOLO traffic-sign detection trained on a camera dataset I built, 3D LiDAR perception that separates static from moving obstacles, and manual editing and optimisation of the SLAM map. Every algorithm was validated in Gazebo first, then integrated on the real vehicle (Jetson Orin/TX2, ZED Stereo, RPLIDAR A2, BNO055 IMU, VESC).',
    'experience.e2Role': 'Full-Stack Software Intern · Jul–Aug 2026',
    'experience.e2Desc':
      'Built APIs for the quality, order-planning and warehouse-stock modules of the MECNET enterprise web app with Python (Flask) and PostgreSQL and optimised its queries. Integrated an in-browser 2D DXF and 3D STEP/STL viewer and built the company\'s training platform, Mecprom Akademi, from scratch.',
    'experience.e1Award':
      '🏆 TEKNOFEST 2025 Robotaxi, Ready-Vehicle category: 2nd place in Türkiye and the Most Original Software Award, as the first team to complete the course within the rules.',
    'experience.eduOrg':
      'Konya Technical University',
    'experience.eduRole':
      'B.Sc. Computer Engineering · 2023–present',
    'experience.eduDesc':
      'Focusing on unmanned systems and AI; my autonomous-vehicle work runs in the university\'s RACLAB community.',
    'projects.tag': '03 // PROJECTS',
    'projects.title': 'Featured Systems & GitHub Repositories',
    'projects.fAll': 'All',
    'projects.fRobotics': 'Robotics & Autonomy',
    'projects.fAi': 'AI & CV',
    'projects.fWeb': 'Web & Systems',
    'projects.badgeHw': 'Real Vehicle',
    'projects.badgeThesis': 'Senior Thesis',
    'projects.badgeSim': 'Simulation',
    'projects.caseStudy': 'System Architecture',
    'projects.c0Title': 'Autonomous 1/10 Ackermann Racecar (Jetson TX2)',
    'projects.c0Desc':
      'ROS 2 Humble & C++17 stack on Jetson TX2 featuring 4-sensor EKF (2× BNO055 IMU, rf2o LiDAR, VESC), dual-map AMCL + Nav2 (SmacPlannerHybrid, RegulatedPurePursuit), and a 2-lap stop + park mission packaged in Docker.',
    'projects.watchDemo': 'Demo Video ▶',
    'projects.c1Title': 'GNSS-Denied Autonomous Navigation & Spoofing Detection',
    'projects.c1Desc':
      'Resilient navigation architecture on ROS 2 Humble & Docker featuring real-time ML-based GNSS trust scoring and seamless failover to local sensors with LiDAR + EKF sensor fusion.',
    'projects.c1Foot': 'Senior Thesis • Case Study',
    'projects.c2Title': 'Autonomous Factory Security Robot (original Ackermann rover)',
    'projects.c2Desc':
      '17-waypoint Nav2 patrol of the AWS warehouse (AMCL + Smac Hybrid, an Ackermann recovery tree). C++17 scan-to-map matching finds objects that are not on the map and photographs them; in a 33-minute test: 9 full laps, 4/4 objects, 0 false alarms.',
    'projects.c2Foot': 'Simulation • Case Study',
    'projects.viewRepo': 'View Repository →',
    'projects.privateRepo': '🔒 Source is private · available on request',
    'projects.p1Desc':
      'Modular ROS 2 Humble & PCL 3D LiDAR filtering node featuring tilt compensation, height-based ground/ceiling removal, ego-box crop, range filtering, Voxel Grid, SOR, and runtime parameter validation.',
    'projects.p2Desc':
      'C++17 YOLO11 detection package built from one source tree for ROS 1 Noetic and ROS 2 Humble. OpenCV DNN or ONNX Runtime backends, vision_msgs output, gtest suite and CI on both distros.',
    'projects.p7Desc':
      'Extended Kalman Filter written from scratch in C++17/Eigen for differential-drive robots: fuses wheel odometry with an IMU gyro, Joseph-form covariance and an LDLᵀ solve instead of a matrix inverse; no robot_localization. Tests and CI.',
    'projects.p8Desc':
      'Race-track scenario with a tunnel and barriers for a full-size Ackermann car in Gazebo 11. Configures off-the-shelf ROS 2 stacks (Nav2, AMCL, slam_toolbox, robot_localization, LIO-SAM) for it without copying them; map generator and tests included.',
    'projects.liveApp': 'Live App ↗',
    'projects.liveBooks': 'Book Tracker ↗',
    'projects.liveJobs': 'Job Tracker ↗',
    'footer.siteSource': 'Source of this site',
    'projects.p3Desc':
      'ROS 2 Humble lane following and stop-sign detection for TurtleBot3 with OpenCV. The robot stops whenever the line or vision data is lost; unit tests and CI.',
    'projects.p4Desc':
      'ROS 2 Humble colour-target following for TurtleBot3: parameterised HSV detection with OpenCV and a LiDAR stop distance. Never drives forward without fresh data; tests and CI.',
    'projects.p5Desc':
      'Shared agenda for two: Firebase Auth with emulator-tested Security Rules, type-checked vanilla JS, Playwright tests, PWA and a test-gated deploy.',
    'projects.p6Desc':
      'Two React + Vite apps: a book tracker and a job-application tracker (LocalStorage, Recharts, Tailwind CSS); lint and build on every PR.',
    'stack.tag': '04 // TECH STACK',
    'stack.title': 'Tools & Technologies',
    'stack.g1': 'Robotics & Autonomy',
    'stack.g2': 'AI & Systems',
    'stack.g3': 'Web & Data',
    'contact.tag': '05 // CONTACT',
    'contact.title': "Let's Build Together",
    'contact.desc':
      'Reach out via GitHub, LinkedIn, Medium, or email for autonomous systems, robotics collaborations, or software engineering opportunities.',
    'contact.copied': 'Email copied!'
  }
};

let currentLang = localStorage.getItem('portfolio_lang') || 'tr';

function applyLanguage(lang) {
  currentLang = translations[lang] ? lang : 'tr';
  localStorage.setItem('portfolio_lang', currentLang);
  document.documentElement.lang = currentLang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (translations[currentLang][key]) {
      el.textContent = translations[currentLang][key];
    }
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });
}

// Language switcher
document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

// Multi-category project filtering
document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.project-card').forEach((card) => {
      const categories = (card.dataset.categories || '').split(/\s+/).filter(Boolean);
      const match = filter === 'all' || categories.includes(filter);
      card.classList.toggle('hidden', !match);
    });
  });
});

// Copy email button
const copyBtn = document.getElementById('copy-email-btn');
const copyLabel = document.getElementById('copy-email-label');
if (copyBtn && copyLabel) {
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      copyLabel.textContent = translations[currentLang]['contact.copied'];
      setTimeout(() => {
        copyLabel.textContent = email;
      }, 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

// Hydrate live GitHub stars gracefully
async function loadGitHubStars() {
  try {
    const res = await fetch('https://api.github.com/users/Ssnrgz/repos?per_page=50');
    if (!res.ok) return;
    const repos = await res.json();
    repos.forEach((repo) => {
      const badge = document.querySelector(`[data-stars="${repo.name}"]`);
      if (badge && repo.stargazers_count > 0) {
        badge.textContent = `★ ${repo.stargazers_count}`;
      }
    });
  } catch {
    // Offline or rate-limited — silently skip
  }
}

// Subtle LiDAR Point-Cloud Radar Background
function initLidarCanvas() {
  const canvas = document.getElementById('lidar-bg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = 0;
  let height = 0;
  let angle = 0;
  const points = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    points.length = 0;
    const count = Math.min(75, Math.floor((width * height) / 18000));
    for (let i = 0; i < count; i++) {
      points.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.8 + 0.8,
        alpha: Math.random() * 0.35 + 0.1
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    const cx = width * 0.78;
    const cy = height * 0.32;
    const maxR = Math.max(width, height) * 0.55;

    // Concentric LiDAR rings
    ctx.strokeStyle = 'rgba(99, 102, 241, 0.07)';
    ctx.lineWidth = 1;
    for (let r = 110; r < maxR; r += 110) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Sweep line
    const sx = cx + Math.cos(angle) * maxR;
    const sy = cy + Math.sin(angle) * maxR;
    const grad = ctx.createLinearGradient(cx, cy, sx, sy);
    grad.addColorStop(0, 'rgba(96, 165, 250, 0.22)');
    grad.addColorStop(1, 'rgba(99, 102, 241, 0)');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(sx, sy);
    ctx.stroke();

    // Point-cloud pings
    for (const pt of points) {
      const dx = pt.x - cx;
      const dy = pt.y - cy;
      const ptAngle = Math.atan2(dy, dx);
      let diff = angle - ptAngle;
      while (diff < 0) diff += Math.PI * 2;
      while (diff >= Math.PI * 2) diff -= Math.PI * 2;

      const boost = diff < 0.45 ? (1 - diff / 0.45) * 0.55 : 0;
      ctx.fillStyle = boost > 0.15
        ? `rgba(147, 197, 253, ${Math.min(0.85, pt.alpha + boost)})`
        : `rgba(148, 163, 204, ${pt.alpha * 0.8})`;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r + boost * 1.1, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!reduceMotion) {
      angle = (angle + 0.008) % (Math.PI * 2);
      requestAnimationFrame(draw);
    }
  }

  resize();
  window.addEventListener('resize', resize);
  draw();
}

document.getElementById('year').textContent = new Date().getFullYear();
applyLanguage(currentLang);
loadGitHubStars();
initLidarCanvas();
