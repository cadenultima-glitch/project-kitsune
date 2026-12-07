const STORAGE_KEY = 'project_kitsune_db_v1';

const defaultEntries = [
  {
    id: 1,
    title: 'ADS-B Aircraft Transponders',
    category: 'Radio & SDR',
    meta: '1090.000 MHz',
    notes: 'Live plane tracking frequency. Decode with dump1090 or SDR++ using an RTL-SDR or HackRF.',
    tags: ['ads-b', 'sdr', 'aviation', '1090mhz']
  },
  {
    id: 2,
    title: 'NOAA Weather Broadcasts',
    category: 'Radio & SDR',
    meta: '162.400 - 162.550 MHz',
    notes: 'Continuous regional weather alerts and forecasts on NFM mode.',
    tags: ['noaa', 'vhf', 'weather', 'listening']
  },
  {
    id: 3,
    title: 'Key Fob & Sub-GHz Testing',
    category: 'Radio & SDR',
    meta: '315.000 MHz / 433.920 MHz',
    notes: 'Standard ISM bands used by garage remotes, sensors, and Flipper Zero Sub-GHz tools.',
    tags: ['flipper', 'sub-ghz', '315mhz', 'rf']
  },
  {
    id: 4,
    title: 'CachyOS System Update',
    category: 'Linux & Android',
    meta: 'paru -Syu',
    notes: 'Updates official Arch/CachyOS repositories and all installed AUR packages in one step.',
    tags: ['cachyos', 'arch', 'paru', 'terminal']
  },
  {
    id: 5,
    title: 'Wireless ADB Connection',
    category: 'Linux & Android',
    meta: 'adb connect <IP>:<PORT>',
    notes: 'Pair and debug Android tablets or phones over Wi-Fi without needing a USB cable.',
    tags: ['adb', 'android', 'shizuku', 'linux']
  },
  {
    id: 6,
    title: 'Parkour Legacy Dash Combo',
    category: 'Gaming',
    meta: 'Wallrun -> Jump -> Dash',
    notes: 'Chain wallrun momentum into a timed jump and gearless dash to clear wide rooftop gaps.',
    tags: ['roblox', 'parkour-legacy', 'movement']
  },
  {
    id: 7,
    title: 'Kasane Teto & Miku Synth Setup',
    category: 'Vocaloid & Music',
    meta: 'OpenUTAU + USTx',
    notes: 'Load USTx project files into OpenUTAU on Linux and assign Kasane Teto voicebanks.',
    tags: ['utau', 'kasane-teto', 'vocaloid', 'openutau']
  }
];

let entries = JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultEntries;
let activeCategory = 'All';

const databaseGrid = document.getElementById('databaseGrid');
const searchInput = document.getElementById('searchInput');
const filterBar = document.getElementById('filterBar');
const entryForm = document.getElementById('entryForm');
const entryCount = document.getElementById('entryCount');
const resetBtn = document.getElementById('resetBtn');
const exportBtn = document.getElementById('exportBtn');
const importInput = document.getElementById('importInput');

function saveEntries() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

function renderEntries() {
  const query = searchInput.value.toLowerCase().trim();

  const filtered = entries.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesQuery =
      item.title.toLowerCase().includes(query) ||
      item.meta.toLowerCase().includes(query) ||
      item.notes.toLowerCase().includes(query) ||
      item.tags.some(tag => tag.toLowerCase().includes(query));
    return matchesCategory && matchesQuery;
  });

  entryCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'Entry' : 'Entries'} Displayed`;

  databaseGrid.innerHTML = filtered.map(item => `
    <article class="card">
      <div>
        <div class="card-top">
          <span class="badge">${escapeHtml(item.category)}</span>
          <button class="delete-btn" onclick="deleteEntry(${item.id})" title="Delete entry">✕</button>
        </div>
        <h3>${escapeHtml(item.title)}</h3>
      </div>
      <div class="meta-box">${escapeHtml(item.meta)}</div>
      <p class="notes">${escapeHtml(item.notes)}</p>
      <div class="tags">
        ${item.tags.map(tag => `<span class="tag">#${escapeHtml(tag)}</span>`).join('')}
      </div>
    </article>
  `).join('');
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

window.deleteEntry = function(id) {
  entries = entries.filter(item => item.id !== id);
  saveEntries();
  renderEntries();
};

entryForm.addEventListener('submit', e => {
  e.preventDefault();
  const title = document.getElementById('titleInput').value.trim();
  const category = document.getElementById('categoryInput').value;
  const meta = document.getElementById('metaInput').value.trim();
  const notes = document.getElementById('notesInput').value.trim();
  const rawTags = document.getElementById('tagsInput').value;

  const tags = rawTags
    .split(',')
    .map(t => t.trim().replace(/^#/, ''))
    .filter(Boolean);

  entries.unshift({
    id: Date.now(),
    title,
    category,
    meta,
    notes,
    tags
  });

  saveEntries();
  entryForm.reset();
  renderEntries();
});

filterBar.addEventListener('click', e => {
  if (!e.target.classList.contains('filter-btn')) return;
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  e.target.classList.add('active');
  activeCategory = e.target.dataset.category;
  renderEntries();
});

searchInput.addEventListener('input', renderEntries);

resetBtn.addEventListener('click', () => {
  entries = [...defaultEntries];
  saveEntries();
  renderEntries();
});

exportBtn.addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(entries, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'project-kitsune-backup.json';
  a.click();
  URL.revokeObjectURL(url);
});

importInput.addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = event => {
    try {
      const imported = JSON.parse(event.target.result);
      if (Array.isArray(imported)) {
        entries = imported;
        saveEntries();
        renderEntries();
      }
    } catch {
      alert('Invalid JSON file.');
    }
  };
  reader.readAsText(file);
});

renderEntries();
