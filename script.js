const state = { s: [], w: [], o: [], t: [] };

    /* ─── NAV ─── */
    function showSection(id) {
      document.querySelectorAll('.section').forEach(el => el.classList.remove('active'));
      document.querySelectorAll('.nav-btn').forEach(el => el.classList.remove('active'));
      document.getElementById('sec-' + id).classList.add('active');
      const ids = ['intro', 'swot', 'tows', 'steps', 'practice'];
      document.querySelectorAll('.nav-btn')[ids.indexOf(id)].classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    /* ─── TAG MANAGEMENT ─── */
    function addFromDrop(type) {
      const sel = document.getElementById('drop-' + type);
      const val = sel.value.trim();
      if (!val) return;
      addTag(type, val);
      sel.value = '';
    }

    function addManual(type) {
      const inp = document.getElementById('manual-' + type);
      const val = inp.value.trim();
      if (!val) return;
      addTag(type, val);
      inp.value = '';
    }

    function addTag(type, text) {
      if (state[type].includes(text)) return;
      state[type].push(text);
      renderTags(type);
    }

    function removeTag(type, idx) {
      state[type].splice(idx, 1);
      renderTags(type);
    }

    function renderTags(type) {
      const container = document.getElementById('tags-' + type);
      const counter = document.getElementById('cnt-' + type);
      container.innerHTML = '';
      state[type].forEach((text, i) => {
        const tag = document.createElement('div');
        tag.className = 'tag-item tag-' + type;
        tag.innerHTML = `<span>${text}</span><button onclick="removeTag('${type}',${i})" title="ลบ">×</button>`;
        container.appendChild(tag);
      });
      counter.textContent = state[type].length;
    }

    /* ─── TOWS GENERATION ─── */
    function generateTOWS() {
      const warn = document.getElementById('empty-warn');
      if (!state.s.length || !state.w.length || !state.o.length || !state.t.length) {
        warn.classList.add('show');
        return;
      }
      warn.classList.remove('show');

      const S = state.s; const W = state.w;
      const O = state.o; const T = state.t;

      /* Build strategies with examples */
      const soStrats = buildStrategies('so', S, O);
      const woStrats = buildStrategies('wo', W, O);
      const stStrats = buildStrategies('st', S, T);
      const wtStrats = buildStrategies('wt', W, T);

      renderResult('result-so', soStrats, 'so');
      renderResult('result-wo', woStrats, 'wo');
      renderResult('result-st', stStrats, 'st');
      renderResult('result-wt', wtStrats, 'wt');

      const res = document.getElementById('result-section');
      res.classList.add('show');
      setTimeout(() => res.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    }

    function buildStrategies(type, A, B) {
      /* Pick up to 2 combos */
      const results = [];
      const maxA = Math.min(A.length, 2);
      const maxB = Math.min(B.length, 2);
      for (let i = 0; i < maxA; i++) {
        for (let j = 0; j < maxB && results.length < 2; j++) {
          results.push({ a: A[i], b: B[j], strat: makeStrategy(type, A[i], B[j]), example: makeExample(type, A[i], B[j]) });
        }
      }
      return results;
    }

    function makeStrategy(type, a, b) {
      const aShort = a.length > 40 ? a.substring(0, 40) + '...' : a;
      const bShort = b.length > 40 ? b.substring(0, 40) + '...' : b;
      const templates = {
        so: [
          `นำ "${aShort}" เป็นกลไกหลักในการขับเคลื่อน "${bShort}" ให้เกิดผลเป็นรูปธรรมในชุมชน`,
          `พัฒนาโปรแกรมเชิงรุกโดยอาศัย "${aShort}" เพื่อใช้ประโยชน์จาก "${bShort}" ให้เต็มที่`,
        ],
        wo: [
          `ใช้ "${bShort}" เป็นทรัพยากรเสริมเพื่อแก้ไขปัญหา "${aShort}"`,
          `สร้างความร่วมมือโดยอาศัย "${bShort}" มาช่วยเติมเต็มจุดอ่อนที่ "${aShort}"`,
        ],
        st: [
          `ระดมจุดแข็ง "${aShort}" เพื่อสร้างระบบป้องกันและรับมือกับ "${bShort}"`,
          `พัฒนากลไกเฝ้าระวังโดยใช้ "${aShort}" ลดผลกระทบจาก "${bShort}"`,
        ],
        wt: [
          `วางแผนลด "${aShort}" พร้อมกันกับการหลีกเลี่ยงความเสี่ยงจาก "${bShort}"`,
          `จัดลำดับความสำคัญและสร้างแผนฉุกเฉินเพื่อรับมือทั้ง "${aShort}" และ "${bShort}"`,
        ],
      };
      const pool = templates[type];
      return pool[Math.floor(Math.random() * pool.length)];
    }

    function makeExample(type, a, b) {
      const examples = {
        so: [
          'ตัวอย่างการเขียนแผน: จัดทำโครงการ "ดูแลสุขภาพชุมชนเชิงรุก" โดยระบุกลุ่มเป้าหมาย 100 ครัวเรือน กำหนดผู้รับผิดชอบ ระยะเวลา 6 เดือน และ KPI: ร้อยละ 80 ของกลุ่มเป้าหมายได้รับการดูแลครบตามเกณฑ์',
          'ตัวอย่างการเขียนแผน: พัฒนาโปรแกรมติดตามผลโดยใช้ Line Official Account แจ้งเตือนนัดหมาย วัดผลด้วยอัตราการมารับบริการตามนัด เป้าหมาย ≥ 85%',
        ],
        wo: [
          'ตัวอย่างการเขียนแผน: จัดทำ MOU กับ อบต. เพื่อสนับสนุนงบประมาณและบุคลากรเสริม 2 อัตรา ภายในไตรมาส 1 วัดผลด้วยจำนวนกิจกรรมที่ดำเนินการได้เพิ่มขึ้น',
          'ตัวอย่างการเขียนแผน: อบรม อสม. 20 คน ให้ทำหน้าที่ Care Coordinator ดูแล case ที่ยังขาดการดูแล วัดผลด้วยจำนวน case ที่ได้รับการดูแลเพิ่มขึ้นภายใน 3 เดือน',
        ],
        st: [
          'ตัวอย่างการเขียนแผน: จัดตั้ง "ทีม Rapid Response" ใช้ข้อมูลในระบบแจ้งเตือนทีมภายใน 24 ชั่วโมงเมื่อพบผู้ป่วยกลุ่มเสี่ยง เป้าหมาย: ตอบสนองได้ภายใน 48 ชั่วโมง',
          'ตัวอย่างการเขียนแผน: สร้าง "เครือข่ายสุขภาพหมู่บ้าน" โดยใช้ความสัมพันธ์ที่มีอยู่กับชุมชน เพื่อกระจายข้อมูลที่ถูกต้องและลดผลกระทบจากข่าวสารที่ไม่ถูกต้อง',
        ],
        wt: [
          'ตัวอย่างการเขียนแผน: ทบทวนและจัดลำดับความสำคัญของโปรแกรมงาน ลดงานที่ไม่ส่งผลต่อสุขภาพชุมชนโดยตรง พร้อมจัดทำแผนรองรับสถานการณ์ฉุกเฉินแบบเบ็ดเสร็จ',
          'ตัวอย่างการเขียนแผน: จัดทำคู่มือปฏิบัติงานและ SOP เพื่อลดการพึ่งพาบุคคลเฉพาะ รับมือกับการโอนย้ายบุคลากรและความไม่แน่นอนของงบประมาณ',
        ],
      };
      const pool = examples[type];
      return pool[Math.floor(Math.random() * pool.length)];
    }

    function renderResult(containerId, strats, type) {
      const el = document.getElementById(containerId);
      if (!strats.length) { el.innerHTML = '<p style="font-size:0.82rem;color:var(--muted)">ไม่มีข้อมูลเพียงพอสำหรับสร้างกลยุทธ์</p>'; return; }

      const labelMap = { so: ['logic-s', 'logic-o'], wo: ['logic-w', 'logic-o'], st: ['logic-s', 'logic-t'], wt: ['logic-w', 'logic-t'] };
      const [cls1, cls2] = labelMap[type];

      el.innerHTML = strats.map(s => `
    <div class="strat-item">
      <div class="strat-logic">
        <span class="${cls1}">${s.a.length > 32 ? s.a.substring(0, 32) + '…' : s.a}</span>
        <span style="opacity:.5">+</span>
        <span class="${cls2}">${s.b.length > 32 ? s.b.substring(0, 32) + '…' : s.b}</span>
      </div>
      <div class="strat-text">${s.strat}</div>
      <div class="strat-example ${type}-example">${s.example}</div>
    </div>
  `).join('');
    }

    function resetAll() {
      ['s', 'w', 'o', 't'].forEach(type => {
        state[type] = [];
        renderTags(type);
        document.getElementById('drop-' + type).value = '';
        document.getElementById('manual-' + type).value = '';
      });
      document.getElementById('result-section').classList.remove('show');
      document.getElementById('empty-warn').classList.remove('show');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    /* ─── LOGIN SYSTEM ─── */
    // NOTE: เปลี่ยน URL นี้เป็น Web App URL ของคุณที่ได้จากการ Deploy Google Apps Script (Code.gs)
    const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwQSIvw1dGkP4eWp15JWe2NaM4agxPE6nrXDAfWwpcKf-CNN4Li4vHTMei-St2mi41bbw/exec';

    document.addEventListener('DOMContentLoaded', () => {
      checkLoginState();

      const loginForm = document.getElementById('loginForm');
      loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const password = document.getElementById('passwordInput').value;
        const loginBtn = document.getElementById('loginBtn');
        const errorDiv = document.getElementById('loginError');

        if (!password) return;

        loginBtn.disabled = true;
        loginBtn.textContent = 'กำลังตรวจสอบ...';
        errorDiv.style.display = 'none';

        if (SCRIPT_URL === 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE') {
          // โหมดทดสอบ (เมื่อยังไม่ได้ใส่ SCRIPT_URL)
          // จำลองว่าล็อกอินสำเร็จ เพื่อให้ผู้ใช้ทดลองได้
          setTimeout(() => {
            loginSuccess();
          }, 1000);
          return;
        }

        try {
          const response = await fetch(SCRIPT_URL, {
            method: 'POST',
            headers: {
              'Content-Type': 'text/plain;charset=utf-8'
            },
            body: JSON.stringify({ action: 'login', password: password })
          });

          const result = await response.json();

          if (result.status === 'success') {
            loginSuccess();
          } else {
            errorDiv.textContent = result.message || 'รหัสผ่านไม่ถูกต้อง';
            errorDiv.style.display = 'block';
            loginBtn.disabled = false;
            loginBtn.textContent = 'เข้าสู่ระบบ';
          }
        } catch (error) {
          console.error('Login error:', error);
          errorDiv.textContent = 'เกิดข้อผิดพลาดในการเชื่อมต่อ (CORS หรือ URL ไม่ถูกต้อง)';
          errorDiv.style.display = 'block';
          loginBtn.disabled = false;
          loginBtn.textContent = 'เข้าสู่ระบบ';
        }
      });
    });

    function loginSuccess() {
      localStorage.setItem('swot_isLoggedIn', 'true');
      document.getElementById('loginOverlay').classList.add('hidden');
      document.getElementById('logoutBtn').style.display = 'inline-block';
      document.getElementById('passwordInput').value = '';
    }

    function checkLoginState() {
      const isLoggedIn = localStorage.getItem('swot_isLoggedIn');
      if (isLoggedIn === 'true') {
        document.getElementById('loginOverlay').classList.add('hidden');
        document.getElementById('logoutBtn').style.display = 'inline-block';
      }
    }

    function logout() {
      localStorage.removeItem('swot_isLoggedIn');
      location.reload();
    }
