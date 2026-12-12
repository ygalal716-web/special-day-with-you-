function buildVineSVG(height = 1800) {
  let leavesAndRoses = '';
  const step = 36;
  for (let y = 0; y < height; y += step) {
    const offset = (y / step) % 2 === 0 ? 4 : -3;
    leavesAndRoses += `
      <ellipse cx="${12 + offset}" cy="${y + 8}" rx="8" ry="4" transform="rotate(-32 ${12 + offset} ${y + 8})" fill="#1c3322" opacity="0.92"/>
      <ellipse cx="${20 - offset}" cy="${y + 20}" rx="7.5" ry="3.8" transform="rotate(28 ${20 - offset} ${y + 20})" fill="#25422c" opacity="0.88"/>
      <ellipse cx="${9}" cy="${y + 26}" rx="6.5" ry="3.2" transform="rotate(-18 9 ${y + 26})" fill="#16291b" opacity="0.95"/>
      <circle cx="${15 + offset}" cy="${y + 14}" r="6.5" fill="#6e1120"/>
      <circle cx="${14 + offset}" cy="${y + 13}" r="4.2" fill="#9c1b30"/>
      <circle cx="${13.5 + offset}" cy="${y + 12.5}" r="2" fill="#c72c44"/>
      <circle cx="${23}" cy="${y + 30}" r="4.5" fill="#590d19"/>
      <circle cx="${22.5}" cy="${y + 29.5}" r="2.5" fill="#8c182b"/>
      <circle cx="${7}" cy="${y + 18}" r="3.5" fill="#7d1424"/>
    `;
  }

  return `
    <svg width="34" height="${height}" viewBox="0 0 34 ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 0 Q 20 90, 12 180 T 15 360 T 12 540 T 16 720 T 12 900 T 15 1080 T 12 1260 T 15 1440 T 13 1620 T 14 ${height}"
            stroke="#1c2e1e" stroke-width="2.5" fill="none"/>
      <path d="M21 0 Q 15 110, 23 220 T 19 440 T 22 660 T 18 880 T 22 1100 T 19 1320 T 21 1540 T 20 ${height}"
            stroke="#291216" stroke-width="1.8" fill="none" opacity="0.85"/>
      ${leavesAndRoses}
    </svg>
  `;
}

function buildCornerVineSVG() {
  return `
    <svg viewBox="0 0 100 80" class="w-full h-full" fill="none">
      <ellipse cx="14" cy="68" rx="11" ry="5" transform="rotate(-25 14 68)" fill="#1d3623"/>
      <ellipse cx="32" cy="72" rx="10" ry="4.5" transform="rotate(15 32 72)" fill="#24422b"/>
      <ellipse cx="10" cy="48" rx="9" ry="4.5" transform="rotate(-55 10 48)" fill="#182e1d"/>
      <ellipse cx="26" cy="56" rx="9" ry="4" transform="rotate(-15 26 56)" fill="#294a31"/>
      <circle cx="15" cy="62" r="8" fill="#6b101e"/>
      <circle cx="14" cy="61" r="5" fill="#9c1b30"/>
      <circle cx="30" cy="66" r="6.5" fill="#5e0d1a"/>
      <circle cx="29" cy="65" r="3.8" fill="#8f172a"/>
      <circle cx="12" cy="45" r="5.5" fill="#751222"/>
      <circle cx="11.5" cy="44.5" r="3" fill="#a81d34"/>
      <circle cx="44" cy="74" r="4.5" fill="#6b101e"/>
    </svg>
  `;
}

document.getElementById('leftVineBorder').innerHTML = buildVineSVG(1900);
document.getElementById('rightVineBorder').innerHTML = buildVineSVG(1900);
document.getElementById('cornerVineLeft').innerHTML = buildCornerVineSVG();
document.getElementById('cornerVineRight').innerHTML = buildCornerVineSVG();

const envelopeTrigger = document.getElementById('envelopeTrigger');
const closedScreen = document.getElementById('closedScreen');
const openedContent = document.getElementById('openedContent');

function openEnvelope() {
  envelopeTrigger.classList.add('envelope-opened');
  setTimeout(() => {
    closedScreen.classList.add('hidden');
    openedContent.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, 520);
}

envelopeTrigger.addEventListener('click', openEnvelope);
envelopeTrigger.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') openEnvelope();
});

const loveBtn = document.getElementById('loveBtn');
const letterSection = document.getElementById('letterSection');

loveBtn.addEventListener('click', (e) => {
  for (let i = 0; i < 8; i++) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart text-[#e85d75] text-lg';
    heart.innerHTML = '❤';
    heart.style.left = (e.clientX + (Math.random() * 90 - 45)) + 'px';
    heart.style.top = (e.clientY + (Math.random() * 20 - 10)) + 'px';
    heart.style.animationDelay = (i * 0.08) + 's';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 2500);
  }

  letterSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

const customizeBtn = document.getElementById('customizeBtn');
const customizeModal = document.getElementById('customizeModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const saveCustomizeBtn = document.getElementById('saveCustomizeBtn');

customizeBtn.addEventListener('click', () => {
  customizeModal.classList.remove('hidden');
});

closeModalBtn.addEventListener('click', () => {
  customizeModal.classList.add('hidden');
});

saveCustomizeBtn.addEventListener('click', () => {
  document.getElementById('displayName').textContent = document.getElementById('inputName').value || 'Sara';
  document.getElementById('displaySubtitleTop').textContent = document.getElementById('inputSubTop').value;
  document.getElementById('displayOccasion').textContent = document.getElementById('inputOccasion').value;
  document.getElementById('displayLetterTitle').textContent = document.getElementById('inputLetterTitle').value;
  document.getElementById('displayLetterBody').textContent = document.getElementById('inputLetterBody').value;
  customizeModal.classList.add('hidden');
});

document.querySelectorAll('.img-upload-input').forEach((input) => {
  input.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const targetId = input.getAttribute('data-target');
    const reader = new FileReader();
    reader.onload = (e) => {
      document.getElementById(targetId).src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
});