// 1. Dark Mode (đồng bộ nhẹ nhàng trên trình duyệt)
const themeBtn = document.getElementById('theme-toggle');
function applyTheme(isDark) {
  document.body.classList.toggle('dark', isDark);
  if (themeBtn) {
    themeBtn.textContent = isDark ? '☀️ Chế độ sáng' : '🌙 Chế độ tối';
  }
}
const savedTheme = localStorage.getItem('hub_theme') === 'dark';
applyTheme(savedTheme);

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const next = !document.body.classList.contains('dark');
    localStorage.setItem('hub_theme', next ? 'dark' : 'light');
    applyTheme(next);
  });
}

window.addEventListener('storage', (e) => {
  if (e.key === 'hub_theme') {
    applyTheme(e.newValue === 'dark');
  }
});

window.addEventListener('pageshow', () => {
  applyTheme(localStorage.getItem('hub_theme') === 'dark');
});

// 2. Ngày & Giờ TP.HCM (múi giờ Asia/Ho_Chi_Minh)
function updateDateTime() {
  const now = new Date();
  const tz = 'Asia/Ho_Chi_Minh';

  const parts = new Intl.DateTimeFormat('vi-VN', {
    timeZone: tz,
    weekday: 'long',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).formatToParts(now);

  const get = (type) => (parts.find((p) => p.type === type) || {}).value || '';
  const weekdayRaw = get('weekday');
  const weekday = weekdayRaw.charAt(0).toUpperCase() + weekdayRaw.slice(1);
  const day = get('day');
  const month = get('month');
  const year = get('year');
  const hour = get('hour');
  const minute = get('minute');
  const second = get('second');

  const todayEl = document.getElementById('today-date');
  const clockEl = document.getElementById('clock-time');
  const greetEl = document.getElementById('greeting-text');

  if (todayEl) {
    todayEl.textContent = `Hôm nay là ${weekday}, ngày ${day} tháng ${month} năm ${year}`;
  }
  if (clockEl) {
    clockEl.textContent = `${hour}:${minute}:${second}`;
  }

  const h = parseInt(hour, 10);
  let greet = 'Chúc bạn học tập hiệu quả!';
  if (h >= 5 && h < 11) greet = 'Chào buổi sáng ☀️';
  else if (h >= 11 && h < 14) greet = 'Chào buổi trưa 🌤️';
  else if (h >= 14 && h < 18) greet = 'Chào buổi chiều ☕';
  else if (h >= 18 && h < 22) greet = 'Chào buổi tối 🌙';
  else greet = 'Ôn bài khuya nhớ giữ sức khỏe nhé ✨';

  if (greetEl) {
    greetEl.textContent = greet;
  }
}
updateDateTime();
setInterval(updateDateTime, 1000);

// 3. Thời tiết TP.HCM (Open-Meteo - miễn phí, không cần API key)
function getWeatherMeta(code, isDay) {
  if (code === 0) return { icon: isDay ? '☀️' : '🌙', text: 'Trời quang đãng' };
  if (code === 1) return { icon: isDay ? '🌤️' : '🌙', text: 'Ít mây' };
  if (code === 2) return { icon: '⛅', text: 'Có mây' };
  if (code === 3) return { icon: '☁️', text: 'Nhiều mây' };
  if (code === 45 || code === 48) return { icon: '🌫️', text: 'Có sương mù' };
  if ([51, 53, 55, 56, 57].includes(code)) return { icon: '🌦️', text: 'Mưa phùn nhẹ' };
  if ([61, 63, 65, 66, 67].includes(code)) return { icon: '🌧️', text: 'Trời có mưa' };
  if ([80, 81, 82].includes(code)) return { icon: '🌦️', text: 'Mưa rào rải rác' };
  if ([95, 96, 99].includes(code)) return { icon: '⛈️', text: 'Có mưa dông' };
  return { icon: '🌡️', text: 'Thời tiết ổn định' };
}

async function fetchHcmWeather() {
  const url =
    'https://api.open-meteo.com/v1/forecast?latitude=10.8231&longitude=106.6297&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code&timezone=Asia%2FHo_Chi_Minh';
  const iconEl = document.getElementById('weather-icon');
  const tempEl = document.getElementById('weather-temp');
  const descEl = document.getElementById('weather-desc');
  if (!iconEl || !tempEl || !descEl) return;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    const cur = data.current;
    if (!cur) throw new Error('No data');

    const temp = Math.round(cur.temperature_2m);
    const feelsLike = Math.round(cur.apparent_temperature);
    const humidity = cur.relative_humidity_2m;
    const meta = getWeatherMeta(cur.weather_code, cur.is_day === 1);

    iconEl.textContent = meta.icon;
    tempEl.textContent = `${temp}°C`;
    descEl.textContent = `${meta.text} • Cảm giác ${feelsLike}°C • Độ ẩm ${humidity}%`;
  } catch (e) {
    iconEl.textContent = '🌐';
    tempEl.textContent = '--°C';
    descEl.textContent = 'Không tải được thời tiết (kiểm tra mạng)';
  }
}
fetchHcmWeather();
setInterval(fetchHcmWeather, 15 * 60 * 1000);

// 4. Đọc thống kê từng môn từ localStorage & render danh sách môn linh hoạt
function readSubjectStats(subject) {
  let answered = 0;
  let examCount = 0;
  let bestScore = null;

  try {
    const raw = localStorage.getItem(subject.practiceKey);
    const data = raw ? JSON.parse(raw) : {};
    if (data.userAnswers && typeof data.userAnswers === 'object') {
      answered = Object.keys(data.userAnswers).length;
    }
  } catch (e) {}

  try {
    const rawHist = localStorage.getItem(subject.historyKey);
    const hist = rawHist ? JSON.parse(rawHist) : [];
    if (Array.isArray(hist)) {
      examCount = hist.length;
      hist.forEach((item) => {
        if (item && typeof item.score10 === 'number') {
          if (bestScore === null || item.score10 > bestScore) {
            bestScore = item.score10;
          }
        }
      });
    }
  } catch (e) {}

  const total = subject.totalQuestions || 1;
  const pct = Math.min(100, Math.round((answered / total) * 100));

  return { answered, total, pct, examCount, bestScore };
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderDashboard(filterQuery = '') {
  const subjects = Array.isArray(window.SUBJECTS) ? window.SUBJECTS : [];
  const grid = document.getElementById('subject-grid');
  if (!grid) return;

  const enriched = subjects.map((subj) => ({
    ...subj,
    stats: readSubjectStats(subj)
  }));

  // Lọc theo từ khóa nếu có
  const q = filterQuery.trim().toLowerCase();
  const visible = q
    ? enriched.filter((s) => {
        const hay = `${s.title} ${s.subtitle || ''} ${s.description || ''} ${(s.tags || []).join(' ')} ${s.code || ''}`.toLowerCase();
        return hay.includes(q);
      })
    : enriched;

  if (visible.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        Không tìm thấy môn học nào khớp với "${escapeHtml(filterQuery)}".
      </div>
    `;
    return;
  }

  grid.innerHTML = visible
    .map((s) => {
      const { answered, total, pct, examCount, bestScore } = s.stats;
      const partsLabel = s.partsCount ? ` • ${s.partsCount} phần` : '';
      const bestLabel = bestScore !== null ? `<span>🏆 Cao nhất: ${bestScore.toFixed(2)}</span>` : '';

      return `
        <a class="card" href="${escapeHtml(s.href)}" data-tone="${escapeHtml(s.tone || 'forest')}">
          <div class="card-top">
            <span class="badge">${total} câu hỏi${partsLabel}</span>
            <span class="exam-pill">${escapeHtml(s.examLabel || 'Thi thử')}</span>
          </div>

          <div class="card-heading">
            <h3>${escapeHtml(s.title)}</h3>
            ${s.subtitle ? `<div class="card-subtitle">${escapeHtml(s.subtitle)}</div>` : ''}
          </div>

          <p class="card-desc">${escapeHtml(s.description)}</p>

          <div class="progress-wrap">
            <div class="meta-row">
              <span>📝 Đã thi: ${examCount} lượt</span>
              ${bestLabel}
            </div>
            <div class="progress-meta">
              <span>Tiến độ ôn tập</span>
              <span>${answered} / ${total} (${pct}%)</span>
            </div>
            <div class="bar">
              <div class="fill" style="width: ${pct}%"></div>
            </div>
          </div>

          <div class="card-footer">
            <span class="cta">Vào ôn tập →</span>
          </div>
        </a>
      `;
    })
    .join('');
}

const searchInput = document.getElementById('subject-search');
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    renderDashboard(e.target.value);
  });
}

renderDashboard();
