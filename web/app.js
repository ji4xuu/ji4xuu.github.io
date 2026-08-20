const copy = {
  id: {
    navWork: "Arah",
    navLibrary: "Catatan",
    navArtifacts: "Artifacts",
    navNotes: "Buka Notes",
    eyebrow: "Mathematics x Cryptography x Engineering x CTF",
    heroTitle: "Hi, saya Ji4xuu.",
    heroLede:
      "Saya sedang membangun profil applied cryptography secara publik: belajar matematika, mengimplementasikan primitive, memecahkan crypto challenges, dan menulis catatan yang bisa dipakai pembaca Indonesia.",
    openNotes: "Buka notes",
    github: "GitHub",
    signalTitle: "Current signal",
    signalRole: "Trajectory",
    signalRoleValue: "Applied cryptography learner",
    signalCore: "Core",
    signalOutput: "Output",
    signalOutputValue: "Notes, implementations, attacks, writeups",
    workEyebrow: "What I am building",
    workTitle: "Satu trajectory, empat thread utama.",
    threadMathTitle: "Mathematics",
    threadMathText:
      "Abstract algebra dan linear algebra sebagai fondasi untuk membaca primitive, proofs, finite fields, lattice intuition, dan protocol design.",
    threadCryptoTitle: "Cryptography",
    threadCryptoText:
      "Applied crypto dari core primitives sampai modern topics seperti ZK, MPC, FHE, dan PQC ketika fondasinya siap.",
    threadEngineeringTitle: "Engineering",
    threadEngineeringText:
      "C, C++, SageMath, dan Rust untuk mengubah teori menjadi implementasi yang bisa diuji, dibaca, dan dipatahkan.",
    threadCtfTitle: "Adversarial Security",
    threadCtfText:
      "CTF crypto sebagai lab untuk melihat asumsi gagal, bug implementasi, dan attack pattern yang muncul berulang.",
    libraryEyebrow: "Knowledge base",
    libraryTitle: "Catatan yang tumbuh dari proses belajar.",
    libraryText:
      "Notes dibuat bilingual. Bahasa Indonesia menjadi jalur utama untuk berbagi resource, dan English menjaga catatan tetap terbaca oleh audiens global.",
    libraryId: "Catatan Indonesia",
    libraryEn: "English notes",
    libraryRoadmap: "Crypto roadmap",
    libraryCtf: "CTF 12-month plan",
    artifactEyebrow: "Artifact standard",
    artifactTitle: "Belajar sampai ada jejak publik.",
    pipeTheory: "Theory",
    pipeIntuition: "Intuition",
    pipeImplementation: "Implementation",
    pipeAttack: "Attack",
    pipeReference: "References",
    pipeNotes: "Notes",
    marketEyebrow: "Market sensor",
    marketTitle: "Requirement industri dipakai sebagai kompas, bukan identitas final.",
    footerText: "Public notes by Ji4xuu."
  },
  en: {
    navWork: "Direction",
    navLibrary: "Notes",
    navArtifacts: "Artifacts",
    navNotes: "Open Notes",
    eyebrow: "Mathematics x Cryptography x Engineering x CTF",
    heroTitle: "Hi, I'm Ji4xuu.",
    heroLede:
      "I am building an applied cryptography profile in public: learning the mathematics, implementing primitives, solving crypto challenges, and writing notes that can help Indonesian readers.",
    openNotes: "Open notes",
    github: "GitHub",
    signalTitle: "Current signal",
    signalRole: "Trajectory",
    signalRoleValue: "Applied cryptography learner",
    signalCore: "Core",
    signalOutput: "Output",
    signalOutputValue: "Notes, implementations, attacks, writeups",
    workEyebrow: "What I am building",
    workTitle: "One trajectory, four main threads.",
    threadMathTitle: "Mathematics",
    threadMathText:
      "Abstract algebra and linear algebra as foundations for primitives, proofs, finite fields, lattice intuition, and protocol design.",
    threadCryptoTitle: "Cryptography",
    threadCryptoText:
      "Applied crypto from core primitives toward modern topics such as ZK, MPC, FHE, and PQC once the foundation is ready.",
    threadEngineeringTitle: "Engineering",
    threadEngineeringText:
      "C, C++, SageMath, and Rust for turning theory into implementations that can be tested, read, and broken.",
    threadCtfTitle: "Adversarial Security",
    threadCtfText:
      "Crypto CTF as a lab for failed assumptions, implementation bugs, and reusable attack patterns.",
    libraryEyebrow: "Knowledge base",
    libraryTitle: "Notes that grow from the learning process.",
    libraryText:
      "The notes are bilingual. Indonesian keeps the resource useful locally, and English keeps the work readable to a broader technical audience.",
    libraryId: "Indonesian notes",
    libraryEn: "English notes",
    libraryRoadmap: "Crypto roadmap",
    libraryCtf: "CTF 12-month plan",
    artifactEyebrow: "Artifact standard",
    artifactTitle: "Learning until there is a public trace.",
    pipeTheory: "Theory",
    pipeIntuition: "Intuition",
    pipeImplementation: "Implementation",
    pipeAttack: "Attack",
    pipeReference: "References",
    pipeNotes: "Notes",
    marketEyebrow: "Market sensor",
    marketTitle: "Industry requirements are a compass, not a final identity.",
    footerText: "Public notes by Ji4xuu."
  }
};

const toggle = document.getElementById("languageToggle");
const label = document.getElementById("languageLabel");
let activeLanguage = localStorage.getItem("ji4xuu-language") || "id";

function setLanguage(language) {
  activeLanguage = language;
  localStorage.setItem("ji4xuu-language", language);
  document.documentElement.lang = language;
  label.textContent = language.toUpperCase();

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    if (copy[language][key]) {
      node.textContent = copy[language][key];
    }
  });

  document.querySelectorAll("[data-href-id][data-href-en]").forEach((node) => {
    node.setAttribute("href", node.getAttribute(`data-href-${language}`));
  });
}

toggle.addEventListener("click", () => {
  setLanguage(activeLanguage === "id" ? "en" : "id");
});

setLanguage(activeLanguage);

const canvas = document.getElementById("cipherCanvas");
const context = canvas.getContext("2d");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let width = 0;
let height = 0;
let points = [];

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);

  const count = Math.max(36, Math.floor((width * height) / 24000));
  points = Array.from({ length: count }, (_, index) => ({
    x: (index * 131) % width,
    y: (index * 197) % height,
    speed: 0.16 + (index % 5) * 0.035,
    phase: index * 0.7
  }));
}

function drawFrame(time = 0) {
  context.clearRect(0, 0, width, height);
  context.strokeStyle = "rgba(110, 231, 183, 0.08)";
  context.lineWidth = 1;

  for (let x = 0; x < width; x += 56) {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, height);
    context.stroke();
  }

  for (let y = 0; y < height; y += 56) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(width, y);
    context.stroke();
  }

  points.forEach((point, index) => {
    const drift = prefersReducedMotion.matches ? 0 : time * point.speed * 0.018;
    const x = (point.x + drift * 9) % width;
    const y = (point.y + Math.sin(time * 0.001 + point.phase) * 18 + height) % height;
    context.fillStyle = index % 3 === 0 ? "rgba(125, 211, 252, 0.5)" : "rgba(110, 231, 183, 0.42)";
    context.fillRect(x, y, 2, 2);
  });

  if (!prefersReducedMotion.matches) {
    requestAnimationFrame(drawFrame);
  }
}

resizeCanvas();
drawFrame();
window.addEventListener("resize", resizeCanvas);
