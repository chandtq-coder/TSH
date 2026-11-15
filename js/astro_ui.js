// Giao diện Trang chủ Chiêm Tinh Học, 8 mục chiêm tinh và bảng trọng lượng Cân cốt toán.
import { solarToLunar } from "./lunar.js";
import {
  SIGNS, ELEMENTS_W, MODALITIES_W, ANIMALS, TAM_HOP, LUC_HOP, LUC_XUNG, LUC_HAI, NAP_AM, NAP_AM_NOTE, CONSTELLATIONS, OTHER_CONSTELLATIONS,
  NINE_STARS, DONG_TU_MENH, TAY_TU_MENH, CUU_DIEU, CUU_DIEU_INFO, FOUR_SYMBOLS, EIGHT_TRIGRAMS, MANSIONS, QUARTER_BEAST,
} from "./astro_data.js";
import {
  signIndex, compareSigns, chineseProfile, chiRelation, canChiOfYear, chiIndexOfYear, sunConstellation, kuaOf, directionsOf, GOOD_DIRS, BAD_DIRS,
  yearCenterStar, ageMu, saoHan, kimLau, tamTai, symbolOfLunarMonth, mansionOfDate, remainder9,
} from "./astro.js";
import { buildZiwei, menhSummary, BRANCHES, STAR_NOTE, TU_HOA_NAMES, TU_HOA_NOTE } from "./ziwei.js";
import { YEAR_W, MONTH_W, DAY_W, HOUR_W, CHI_NAMES, CHI_HOURS } from "./bone_data.js";
import { TIERS, fmtLuongChi } from "./bone.js";
import { WEEKDAYS } from "./lucky.js";

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = (s, r = document) => r.querySelector(s);
const pad = (n) => String(n).padStart(2, "0");

export const ASTRO_PAGES = [
  { id: "western", title: "Chiêm tinh phương Tây", glyph: "♈︎", desc: "12 cung hoàng đạo, nguyên tố, tương hợp" },
  { id: "chinese", title: "Chiêm tinh Trung Quốc", glyph: "子", desc: "12 con giáp, Can Chi, nạp âm, tam hợp – lục xung" },
  { id: "constellations", title: "Chòm sao", glyph: "✦", desc: "Chòm hoàng đạo, Mặt Trời đang ở chòm nào" },
  { id: "ziwei", title: "Tử vi đẩu số", glyph: "紫", desc: "Lập lá số: Mệnh, Thân, Cục, 14 chính tinh, Tứ hóa" },
  { id: "ninestars", title: "Tử vi cửu tinh", glyph: "九", desc: "Cửu tinh bản mệnh, cung phi, hướng Bát trạch" },
  { id: "eastern", title: "Tử vi Đông phương", glyph: "運", desc: "Xem tuổi: sao hạn Cửu diệu, Tam tai, Kim lâu" },
  { id: "symbols", title: "Tứ tượng", glyph: "☯︎", desc: "Thanh Long, Chu Tước, Bạch Hổ, Huyền Vũ và Bát quái" },
  { id: "mansions", title: "Nhị thập bát tú", glyph: "宿", desc: "28 tú, sao của ngày và lịch 7 ngày" },
];

function parseDateValue(v) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || "");
  if (!m) return null;
  const y = +m[1], mo = +m[2], d = +m[3];
  const t = new Date(y, mo - 1, d);
  return t.getFullYear() === y && t.getMonth() === mo - 1 && t.getDate() === d ? { y, m: mo, d } : null;
}
const todayParts = () => { const t = new Date(); return { y: t.getFullYear(), m: t.getMonth() + 1, d: t.getDate() }; };
const toISO = ({ y, m, d }) => `${y}-${pad(m)}-${pad(d)}`;
const dmy = ({ y, m, d }) => `${pad(d)}/${pad(m)}/${y}`;
const err = (el, msg) => { el.hidden = !msg; el.textContent = msg || ""; };

const genderField = (name) => `<fieldset class="chips-field"><legend>Giới tính <span class="muted">(tùy chọn)</span></legend><div class="radio-chips">
  <label><input type="radio" name="${name}" value="" checked><span>Không nêu</span></label>
  <label><input type="radio" name="${name}" value="nam"><span>Nam</span></label>
  <label><input type="radio" name="${name}" value="nu"><span>Nữ</span></label></div></fieldset>`;
const genderOf = (name) => document.querySelector(`input[name="${name}"]:checked`)?.value || null;

const pageHead = (glyph, title, intro) => `<div class="page-head"><span class="page-glyph" aria-hidden="true">${glyph}</span><div><h2>${esc(title)}</h2><p>${intro}</p></div></div>`;
const NOTE = '<p class="disclaimer">Nội dung thuộc văn hóa, tín ngưỡng và kiến thức tham khảo; <b>không có cơ sở khoa học về dự đoán</b>. Đừng dùng làm căn cứ cho quyết định về sức khỏe, tài chính hay hôn nhân.</p>';
const kdet = (title, body, open = false) => `<details class="kdet"${open ? " open" : ""}><summary>${esc(title)}</summary><div class="kbody">${body}</div></details>`;
const row = (k, v) => `<div class="row"><b>${esc(k)}:</b> ${v}</div>`;

export function initAstro({ state, setTab }) {
  const ran = {};
  const prefillBirth = (inputId) => { const el = $(inputId); if (el && !el.value && state.birth) el.value = toISO(state.birth); };

  /* ================================================================ Trang chủ ==== */
  function renderHome() {
    const t = todayParts();
    const lun = solarToLunar(t.d, t.m, t.y);
    const animal = ANIMALS[chiIndexOfYear(lun.year)];
    const man = mansionOfDate(t.y, t.m, t.d);
    const star = yearCenterStar(t.y);
    const wd = WEEKDAYS[new Date(t.y, t.m - 1, t.d).getDay()];
    const cc = chineseProfile(t.y, t.m, t.d);
    const tiles = ASTRO_PAGES.map((p) => `<button type="button" class="tile" data-go="${p.id}"><span class="tile-glyph" aria-hidden="true">${p.glyph}</span><b>${esc(p.title)}</b><small>${esc(p.desc)}</small></button>`).join("");
    $("#home-body").innerHTML = `
      <section class="hero">
        <div class="hero-ring" aria-hidden="true">${SIGNS.map((s, i) => `<span style="--i:${i}">${s.glyph}</span>`).join("")}</div>
        <p class="eyebrow">Đông – Tây · Số · Sao</p>
        <h2>Chiêm Tinh Học</h2>
        <p>Thần số học, Cân cốt toán và các hệ chiêm tinh phương Đông – phương Tây, gom về một nơi.</p>
      </section>

      <section class="card today" aria-label="Hôm nay">
        <h3>Hôm nay · ${esc(wd)}, ${dmy(t)}</h3>
        <div class="facts">
          <span class="badge neutral">Âm lịch ${lun.day}/${lun.month}${lun.leap ? " nhuận" : ""} năm ${esc(cc.canChi)} (${esc(animal.vi)})</span>
          <span class="badge neutral">Nạp âm: ${esc(cc.napAm.name)}</span>
          <span class="badge ${man.luck === "Cát" ? "good" : "warn"}">Sao ${esc(man.vi)} (${esc(man.day)} ${esc(man.animal.split(" ")[0])}) · ${esc(man.luck)}</span>
          <span class="badge neutral">Cửu tinh năm ${t.y}: ${esc(star.name)}</span>
        </div>
      </section>

      <section class="card" aria-labelledby="quick-h">
        <h3 id="quick-h">Tra nhanh theo ngày sinh</h3>
        <form id="quick-form" class="form" novalidate>
          <label for="quick-date">Ngày sinh (dương lịch)</label>
          <input id="quick-date" type="date" min="1900-01-01">
          ${genderField("quick-gender")}
          <div class="actions"><button type="submit" class="btn primary">Xem nhanh</button></div>
          <p id="quick-error" class="error" role="alert" hidden></p>
        </form>
        <div id="quick-result" aria-live="polite"></div>
      </section>

      <h3 class="section-title">Thần số học</h3>
      <section class="card group-card">
        <p>Bát tinh (8 từ trường) qua dãy số: tra SĐT, CCCD, đề xuất SĐT theo nhà mạng và số may mắn xổ số miền Nam.</p>
        <div class="chip-links">
          <button type="button" class="btn ghost small" data-go="lookup">Tra cứu SĐT/CCCD</button>
          <button type="button" class="btn ghost small" data-go="suggest">Đề xuất SĐT</button>
          <button type="button" class="btn ghost small" data-go="list">Chấm số</button>
          <button type="button" class="btn ghost small" data-go="lucky">Số may mắn</button>
          <button type="button" class="btn ghost small" data-go="learn">Kiến thức</button>
        </div>
      </section>

      <h3 class="section-title">Cân cốt toán</h3>
      <section class="card group-card">
        <p>Cân xương theo ngày giờ sinh âm lịch (lượng, chỉ), lời ca cổ cho từng mức cân, bảng SĐT hợp và số may mắn.</p>
        <div class="chip-links">
          <button type="button" class="btn ghost small" data-go="bone">Cân xương</button>
          <button type="button" class="btn ghost small" data-go="boneTable">Bảng trọng lượng</button>
        </div>
      </section>

      <h3 class="section-title">Phong thủy</h3>
      <section class="card group-card">
        <p>Phong thủy nhà ở và mồ mả theo Bát trạch, Tứ tượng; xem hướng nhà, bố trí, tuổi làm nhà, tuổi tu tạo.</p>
        <div class="chip-links">
          <button type="button" class="btn ghost small" data-go="duongtrach">Dương trạch</button>
          <button type="button" class="btn ghost small" data-go="amtrach">Âm trạch</button>
        </div>
      </section>

      <h3 class="section-title">Chiêm tinh</h3>
      <div class="tiles">${tiles}</div>`;
    $("#quick-form").addEventListener("submit", (e) => { e.preventDefault(); quickLookup(); });
  }

  function quickLookup() {
    const e = $("#quick-error");
    err(e, "");
    const b = parseDateValue($("#quick-date").value);
    if (!b) { err(e, "Hãy chọn ngày sinh."); return; }
    state.birth = b;
    state.gender = genderOf("quick-gender");
    const sign = SIGNS[signIndex(b.m, b.d)];
    const cp = chineseProfile(b.y, b.m, b.d);
    const man = mansionOfDate(b.y, b.m, b.d);
    const cons = sunConstellation(b.m, b.d);
    const consVi = (CONSTELLATIONS.find((c) => c.key === cons) || { vi: cons }).vi;
    const go = (id, label) => `<button type="button" class="btn ghost small" data-go="${id}">${label}</button>`;
    $("#quick-result").innerHTML = `<div class="remedy" style="margin-top:12px">
      ${row("Cung hoàng đạo", `${sign.glyph} <b>${esc(sign.vi)}</b> · ${esc(sign.element)} · ${esc(sign.ruler)} ${go("western", "Chi tiết")}`)}
      ${row("Con giáp", `<b>${esc(cp.animal.vi)}</b> (${esc(cp.canChi)}) · nạp âm ${esc(cp.napAm.name)} ${go("chinese", "Chi tiết")}`)}
      ${row("Âm lịch", `${cp.lunar.day}/${cp.lunar.month}${cp.lunar.leap ? " nhuận" : ""}/${cp.lunar.year}`)}
      ${row("Sao Nhị thập bát tú của ngày sinh", `<b>${esc(man.vi)}</b> (${esc(man.day)} ${esc(man.animal.split(" ")[0])}) ${go("mansions", "Chi tiết")}`)}
      ${row("Mặt Trời ở chòm sao (IAU)", `<b>${esc(consVi)}</b> ${go("constellations", "Chi tiết")}`)}
      <div class="chip-links">${go("ziwei", "Lập lá số Tử vi")} ${go("ninestars", "Cửu tinh bản mệnh")} ${go("eastern", "Sao hạn")} ${go("bone", "Cân xương")}</div></div>`;
  }

  /* ================================================================ Hub Chiêm tinh ==== */
  function renderHub() {
    $("#tab-astro").innerHTML = `${pageHead("✦", "Chiêm tinh", "Các hệ chiêm tinh Đông – Tây: chọn một mục để tra cứu và tìm hiểu.")}
      <div class="tiles">${ASTRO_PAGES.map((p) => `<button type="button" class="tile" data-go="${p.id}"><span class="tile-glyph" aria-hidden="true">${p.glyph}</span><b>${esc(p.title)}</b><small>${esc(p.desc)}</small></button>`).join("")}</div>${NOTE}`;
  }

  /* ================================================================ Chiêm tinh phương Tây ==== */
  function renderWestern() {
    const signRows = SIGNS.map((s) => `<tr><td>${s.glyph}</td><td><b>${esc(s.vi)}</b><br><small class="muted">${esc(s.en)}</small></td><td>${pad(s.start[1])}/${pad(s.start[0])}</td><td>${esc(s.element)}</td><td>${esc(s.modality)}</td><td>${esc(s.ruler)}</td></tr>`).join("");
    $("#tab-western").innerHTML = `${pageHead("♈︎", "Chiêm tinh phương Tây", "Cung hoàng đạo (Mặt Trời) theo ngày sinh, nguyên tố, tính chất và độ tương hợp giữa hai cung.")}
      <form id="w-form" class="card form" novalidate>
        <div class="grid2">
          <div><label for="w-date">Ngày sinh của bạn</label><input id="w-date" type="date" min="1900-01-01"></div>
          <div><label for="w-date2">Ngày sinh người kia <span class="muted">(tùy chọn)</span></label><input id="w-date2" type="date" min="1900-01-01"></div>
        </div>
        <div class="actions"><button type="submit" class="btn primary">Xem cung hoàng đạo</button></div>
        <p id="w-error" class="error" role="alert" hidden></p>
      </form>
      <div id="w-result" aria-live="polite"></div>
      ${kdet("12 cung hoàng đạo", `<div class="table-scroll"><table class="k-table"><thead><tr><th></th><th>Cung</th><th>Từ ngày</th><th>Nguyên tố</th><th>Tính chất</th><th>Chủ tinh</th></tr></thead><tbody>${signRows}</tbody></table></div><p class="hint">Mỗi cung kéo dài khoảng 30 ngày; ngày chuyển cung lệch ±1 ngày tùy năm và giờ sinh.</p>`)}
      ${kdet("4 nguyên tố và 3 tính chất", `<ul class="plain">${Object.entries(ELEMENTS_W).map(([k, v]) => `<li><b>${esc(k)}:</b> ${esc(v)}</li>`).join("")}</ul><ul class="plain">${Object.entries(MODALITIES_W).map(([k, v]) => `<li><b>${esc(k)}:</b> ${esc(v)}</li>`).join("")}</ul>`)}
      ${kdet("Giới hạn của công cụ", `<p>Ứng dụng chỉ tính <b>cung Mặt Trời</b>. Cung Mặt Trăng, cung Mọc (Ascendant), vị trí các hành tinh và lá số đầy đủ cần giờ, nơi sinh và lịch thiên văn, nên chưa được hỗ trợ.</p>`)}
      ${NOTE}`;
    $("#w-form").addEventListener("submit", (e) => { e.preventDefault(); runWestern(); });
  }
  function runWestern() {
    const e = $("#w-error");
    err(e, "");
    const a = parseDateValue($("#w-date").value);
    if (!a) { err(e, "Hãy chọn ngày sinh của bạn."); return; }
    state.birth = a;
    const sa = SIGNS[signIndex(a.m, a.d)];
    let html = `<section class="card"><div class="sign-head"><span class="sign-glyph" aria-hidden="true">${sa.glyph}</span><div><h3>${esc(sa.vi)} <small class="muted">${esc(sa.en)}</small></h3>
      <div class="facts"><span class="badge neutral">${esc(sa.element)}</span><span class="badge neutral">${esc(sa.modality)}</span><span class="badge neutral">${esc(sa.polarity)}</span><span class="badge neutral">Chủ tinh: ${esc(sa.ruler)}</span></div></div></div>
      <div class="remedy" style="margin-top:10px">${row("Điểm mạnh", esc(sa.traits))}${row("Cần lưu ý", esc(sa.watch))}${row("Nguyên tố " + sa.element, esc(ELEMENTS_W[sa.element]))}${row("Tính chất " + sa.modality, esc(MODALITIES_W[sa.modality]))}</div></section>`;
    const b = parseDateValue($("#w-date2").value);
    if (b) {
      const c = compareSigns(signIndex(a.m, a.d), signIndex(b.m, b.d));
      html += `<section class="card"><h3>Tương hợp: ${esc(c.a.vi)} và ${esc(c.b.vi)}</h3><div class="remedy">
        ${row("Góc giữa hai cung", `<b>${esc(c.aspect.name)}</b> – ${esc(c.aspect.note)}`)}
        ${row("Nguyên tố", `${esc(c.a.element)} và ${esc(c.b.element)}: ${esc(c.elementNote)}`)}</div>
        <p class="hint">Chỉ xét cung Mặt Trời; mối quan hệ thực tế phụ thuộc nhiều yếu tố hơn rất nhiều.</p></section>`;
    }
    $("#w-result").innerHTML = html;
  }

  /* ================================================================ Chiêm tinh Trung Quốc ==== */
  function renderChinese() {
    const animalRows = ANIMALS.map((a) => `<tr><td><b>${esc(a.chi)}</b></td><td>${esc(a.vi)}</td><td>${esc(a.hours)}</td><td>${esc(a.element)} · ${esc(a.yin)}</td><td>${esc(a.traits)}</td></tr>`).join("");
    const nap = NAP_AM.map((n, i) => `<span class="chip" style="--sc: var(--gold)"><i class="dot"></i>${esc(n)}</span>`).join("");
    $("#tab-chinese").innerHTML = `${pageHead("子", "Chiêm tinh Trung Quốc", "12 con giáp theo năm âm lịch, Can Chi, nạp âm ngũ hành và quan hệ hợp – xung giữa các tuổi.")}
      <form id="c-form" class="card form" novalidate>
        <div class="grid2">
          <div><label for="c-date">Ngày sinh của bạn</label><input id="c-date" type="date" min="1900-01-01"></div>
          <div><label for="c-date2">Ngày sinh người kia <span class="muted">(tùy chọn)</span></label><input id="c-date2" type="date" min="1900-01-01"></div>
        </div>
        <p class="hint">Con giáp tính theo <b>năm âm lịch</b>: sinh trước Tết thì thuộc năm trước.</p>
        <div class="actions"><button type="submit" class="btn primary">Xem con giáp</button></div>
        <p id="c-error" class="error" role="alert" hidden></p>
      </form>
      <div id="c-result" aria-live="polite"></div>
      ${kdet("12 con giáp", `<div class="table-scroll"><table class="k-table"><thead><tr><th>Chi</th><th>Con giáp</th><th>Giờ</th><th>Hành · Âm dương</th><th>Tính cách tiêu biểu</th></tr></thead><tbody>${animalRows}</tbody></table></div>`)}
      ${kdet("Quan hệ hợp – xung giữa các chi", `<ul class="plain"><li><b>Tam hợp:</b> ${TAM_HOP.map((g) => g.join(" – ")).join(" · ")}</li><li><b>Lục hợp:</b> ${LUC_HOP.map((g) => g.join(" – ")).join(" · ")}</li><li><b>Lục xung:</b> ${LUC_XUNG.map((g) => g.join(" – ")).join(" · ")}</li><li><b>Lục hại:</b> ${LUC_HAI.map((g) => g.join(" – ")).join(" · ")}</li></ul><p class="hint">Khớp với phần “Mười hai địa chi” trong giáo trình Thần số học phương Đông.</p>`)}
      ${kdet("30 nạp âm (mỗi nạp âm ứng với hai năm liền kề)", `<div class="dist-legend">${nap}</div><ul class="plain" style="margin-top:10px">${Object.values(NAP_AM_NOTE).map((v) => `<li>${esc(v)}</li>`).join("")}</ul>`)}
      ${NOTE}`;
    $("#c-form").addEventListener("submit", (e) => { e.preventDefault(); runChinese(); });
  }
  function runChinese() {
    const e = $("#c-error");
    err(e, "");
    const a = parseDateValue($("#c-date").value);
    if (!a) { err(e, "Hãy chọn ngày sinh của bạn."); return; }
    state.birth = a;
    const p = chineseProfile(a.y, a.m, a.d);
    let html = `<section class="card"><h3>${esc(p.animal.vi)} – ${esc(p.canChi)}</h3>
      <p class="hint" style="margin-top:0">Dương lịch ${dmy(a)} → âm lịch ${p.lunar.day}/${p.lunar.month}${p.lunar.leap ? " nhuận" : ""}/${p.lunar.year}.</p>
      <div class="facts"><span class="badge neutral">Chi ${esc(p.animal.chi)} · ${esc(p.animal.element)} · ${esc(p.animal.yin)}</span><span class="badge neutral">Nạp âm: ${esc(p.napAm.name)}</span></div>
      <div class="remedy" style="margin-top:10px">${row("Tính cách tiêu biểu", esc(p.animal.traits))}${row("Nạp âm " + p.napAm.element, esc(NAP_AM_NOTE[p.napAm.element]))}
        ${row("Tam hợp", esc(TAM_HOP.find((g) => g.includes(p.animal.chi)).join(" – ")))}
        ${row("Lục hợp", esc(LUC_HOP.find((g) => g.includes(p.animal.chi)).filter((c) => c !== p.animal.chi)[0]))}
        ${row("Lục xung", esc(LUC_XUNG.find((g) => g.includes(p.animal.chi)).filter((c) => c !== p.animal.chi)[0]))}</div></section>`;
    const b = parseDateValue($("#c-date2").value);
    if (b) {
      const q = chineseProfile(b.y, b.m, b.d);
      const rel = chiRelation(p.animal.chi, q.animal.chi);
      html += `<section class="card"><h3>${esc(p.animal.vi)} (${esc(p.canChi)}) và ${esc(q.animal.vi)} (${esc(q.canChi)})</h3><ul class="flags">${rel.map((r) => `<li class="flag ${r.tone === "bad" ? "bad" : r.tone === "good" ? "good" : r.tone === "warn" ? "warn" : "info"}"><span class="ico" aria-hidden="true">${{ good: "✓", bad: "✕", warn: "!", ok: "i" }[r.tone]}</span><div><b>${esc(r.kind)}</b><p>${esc(r.note)}</p></div></li>`).join("")}</ul>
        <p class="hint">Nạp âm: ${esc(p.napAm.name)} (${esc(p.napAm.element)}) và ${esc(q.napAm.name)} (${esc(q.napAm.element)}). Quan hệ hợp – xung chỉ là một khía cạnh trong truyền thống.</p></section>`;
    }
    $("#c-result").innerHTML = html;
  }

  /* ================================================================ Chòm sao ==== */
  function renderConstellations() {
    const cards = CONSTELLATIONS.map((c) => `<div class="cons"><b>${esc(c.vi)}</b> <small class="muted">${esc(c.key)}</small><p>Sao sáng nhất: <b>${esc(c.brightest)}</b></p><p class="hint">${esc(c.note)}</p></div>`).join("");
    const others = OTHER_CONSTELLATIONS.map((c) => `<li><b>${esc(c.vi)}</b> <small class="muted">${esc(c.en)}</small>: ${esc(c.note)}</li>`).join("");
    $("#tab-constellations").innerHTML = `${pageHead("✦", "Chòm sao", "Chòm sao thật trên bầu trời và Mặt Trời đang nằm ở chòm nào vào ngày sinh.")}
      <form id="k-form" class="card form" novalidate>
        <label for="k-date">Ngày sinh</label><input id="k-date" type="date" min="1900-01-01">
        <div class="actions"><button type="submit" class="btn primary">Xem chòm sao</button></div>
        <p id="k-error" class="error" role="alert" hidden></p>
      </form>
      <div id="k-result" aria-live="polite"></div>
      ${kdet("Cung hoàng đạo khác chòm sao thế nào?", `<p><b>Cung hoàng đạo</b> (chiêm tinh) chia hoàng đạo thành 12 phần bằng nhau, tính từ xuân phân. <b>Chòm sao</b> là các hình thật trên bầu trời có kích thước không đều. Do tuế sai (trục Trái Đất tiến động), vị trí Mặt Trời trong chòm sao đã lệch khoảng một cung so với cung chiêm tinh; Mặt Trời còn đi qua cả chòm <b>Xà Phu</b> (13), và chỉ ở chòm Bọ Cạp khoảng một tuần.</p>`, true)}
      ${kdet("12 chòm hoàng đạo", `<div class="cons-grid">${cards}</div>`)}
      ${kdet("Một số chòm sao nổi tiếng khác", `<ul class="plain">${others}</ul>`)}
      ${NOTE}`;
    $("#k-form").addEventListener("submit", (e) => { e.preventDefault(); runConstellations(); });
  }
  function runConstellations() {
    const e = $("#k-error");
    err(e, "");
    const a = parseDateValue($("#k-date").value);
    if (!a) { err(e, "Hãy chọn ngày sinh."); return; }
    state.birth = a;
    const sign = SIGNS[signIndex(a.m, a.d)];
    const key = sunConstellation(a.m, a.d);
    const c = CONSTELLATIONS.find((x) => x.key === key);
    const same = (key.toLowerCase().startsWith(sign.en.toLowerCase().slice(0, 4)));
    $("#k-result").innerHTML = `<section class="card"><h3>${esc(c.vi)} <small class="muted">${esc(c.key)}</small></h3>
      <div class="remedy">${row("Mặt Trời nằm ở chòm sao (ranh giới IAU)", `<b>${esc(c.vi)}</b>`)}${row("Cung hoàng đạo chiêm tinh", `${sign.glyph} <b>${esc(sign.vi)}</b>${same ? " (trùng với chòm sao)" : " (khác chòm sao)"}`)}
      ${row("Sao sáng nhất của chòm", esc(c.brightest))}${row("Đặc điểm", esc(c.note))}</div>
      <p class="hint">Ngày chuyển chòm xấp xỉ ±1 ngày. Vì Mặt Trời lúc đó nằm ở chòm này nên chòm ấy chìm trong ánh sáng ban ngày, ban đêm bạn không thấy nó.</p></section>`;
  }

  /* ================================================================ Tử vi đẩu số ==== */
  const CELL_POS = { 5: [1, 1], 6: [1, 2], 7: [1, 3], 8: [1, 4], 4: [2, 1], 9: [2, 4], 3: [3, 1], 10: [3, 4], 2: [4, 1], 1: [4, 2], 0: [4, 3], 11: [4, 4] };
  function renderZiwei() {
    $("#tab-ziwei").innerHTML = `${pageHead("紫", "Tử vi đẩu số", "Lập lá số cơ bản theo ngày giờ sinh: cung Mệnh, Thân, Cục, vị trí 14 chính tinh, Tứ hóa, phụ tinh chính và Đại hạn.")}
      <form id="z-form" class="card form" novalidate>
        <div class="grid2">
          <div><label for="z-date">Ngày sinh (dương lịch)</label><input id="z-date" type="date" min="1900-01-01"></div>
          <div><label for="z-hour">Giờ sinh</label><select id="z-hour">${CHI_NAMES.map((n, i) => `<option value="${i}">${n} (${CHI_HOURS[i]})</option>`).join("")}</select></div>
        </div>
        <fieldset class="chips-field"><legend>Giới tính <span class="muted">(cần để tính chiều Đại hạn)</span></legend><div class="radio-chips">
          <label><input type="radio" name="z-gender" value="nam" checked><span>Nam</span></label><label><input type="radio" name="z-gender" value="nu"><span>Nữ</span></label></div></fieldset>
        <div class="actions"><button type="submit" class="btn primary">Lập lá số</button></div>
        <p id="z-error" class="error" role="alert" hidden></p>
        <p class="privacy">🔒 Ngày giờ sinh chỉ được xử lý trên thiết bị của bạn, không gửi đi và không lưu.</p>
      </form>
      <div id="z-result" aria-live="polite"></div>
      ${kdet("Lá số này gồm những gì?", `<ul class="plain"><li><b>Có:</b> cung Mệnh, cung Thân, ngũ hành Cục, 14 chính tinh, Tứ hóa theo Can năm, Tả Phụ, Hữu Bật, Văn Xương, Văn Khúc, Thiên Khôi, Thiên Việt, Lộc Tồn, Kình Dương, Đà La, Địa Không, Địa Kiếp, Thiên Mã, Đại hạn.</li><li><b>Chưa có:</b> miếu/hãm của sao, Hỏa Tinh, Linh Tinh, Tuần/Triệt, Lưu niên và tiểu hạn.</li><li>Kết quả được kiểm chứng với thư viện mã nguồn mở <i>iztro</i> trên hàng nghìn ngày sinh. Giờ Tý tính theo ngày dương đã chọn; tháng nhuận từ ngày 16 trở đi tính sang tháng sau.</li></ul>`)}
      ${kdet("Tứ hóa", `<ul class="plain">${TU_HOA_NAMES.map((n) => `<li><b>${n}:</b> ${esc(TU_HOA_NOTE[n])}</li>`).join("")}</ul>`)}
      ${kdet("14 chính tinh", `<ul class="plain">${Object.entries(STAR_NOTE).map(([k, v]) => `<li><b>${esc(k)}:</b> ${esc(v)}</li>`).join("")}</ul>`)}
      ${NOTE}`;
    $("#z-form").addEventListener("submit", (e) => { e.preventDefault(); runZiwei(); });
  }
  function runZiwei() {
    const e = $("#z-error");
    err(e, "");
    const a = parseDateValue($("#z-date").value);
    if (!a) { err(e, "Hãy chọn ngày sinh."); return; }
    state.birth = a;
    const hourIdx = Number($("#z-hour").value);
    const gender = genderOf("z-gender") || "nam";
    const lun = solarToLunar(a.d, a.m, a.y);
    const c = buildZiwei({ lunar: lun, hourIdx, gender });
    const hua = (h) => (h ? `<i class="hua hua-${h.split(" ")[1]}">${h.split(" ")[1]}</i>` : "");
    const cells = c.palaces.map((p) => {
      const [r, col] = CELL_POS[p.index];
      return `<div class="zw-cell${p.isMenh ? " menh" : ""}${p.isThan ? " than" : ""}" style="grid-row:${r};grid-column:${col}">
        <div class="zw-head"><span class="zw-name">${esc(p.name)}${p.isThan ? " · Thân" : ""}</span><span>${esc(p.stem)} ${esc(p.branch)}</span></div>
        <div>${p.major.map((s) => `<div class="zw-star">${esc(s.name)} ${hua(s.hua)}</div>`).join("")}</div>
        <div class="zw-minor">${p.minor.map((s) => `${esc(s.name)} ${hua(s.hua)}`).join(" · ")}</div>
        <div class="zw-dh">${p.decadal[0]}–${p.decadal[1]}</div></div>`;
    }).join("");
    const center = `<div class="zw-center"><b>Lá số Tử vi</b><span>Dương lịch ${dmy(a)} · giờ ${esc(CHI_NAMES[hourIdx])}</span><span>Âm lịch ${lun.day}/${lun.month}${lun.leap ? " nhuận" : ""}/${lun.year} (${esc(c.year.canChi)})</span><span>${gender === "nam" ? "Nam" : "Nữ"} · ${c.year.yang ? "Dương" : "Âm"}</span><span>${esc(c.napAm)} · ${esc(c.cuc.name)}</span></div>`;
    const thanName = c.palaces[c.than].name;
    const menh = menhSummary(c);
    const huaList = c.palaces.flatMap((p) => [...p.major, ...p.minor].filter((s) => s.hua).map((s) => `<li><b>${esc(s.name)} ${esc(s.hua)}</b> tại cung ${esc(p.name)} (${esc(p.branch)}): ${esc(TU_HOA_NOTE[s.hua])}</li>`));
    $("#z-result").innerHTML = `<section class="card"><div class="zw-wrap"><div class="zw-grid">${cells}${center}</div></div>
      <p class="legend">Số ở cuối mỗi cung là khoảng tuổi Đại hạn. Viền đỏ: cung Mệnh; viền vàng: cung Thân. Chữ nhỏ: phụ tinh.</p></section>
      <section class="card"><h3>Tổng quan</h3><div class="remedy">
        ${row("Cung Mệnh", `<b>${esc(c.palaces[c.menh].branch)}</b> · Mệnh chủ: ${esc(c.menhChu)}`)}
        ${row("Cung Thân", `<b>${esc(c.palaces[c.than].branch)}</b> (cư cung ${esc(thanName)}) · Thân chủ: ${esc(c.thanChu)}`)}
        ${row("Cục", `${esc(c.cuc.name)} (Đại hạn đầu bắt đầu từ ${c.cuc.num} tuổi, đi ${c.decadalForward ? "thuận" : "nghịch"})`)}
        ${row("Vị trí Tử Vi / Thiên Phủ", `${esc(BRANCHES[c.ziwei])} / ${esc(BRANCHES[c.tianfu])}`)}</div></section>
      <section class="card"><h3>Cung Mệnh</h3><ul class="plain">${menh.map((l) => `<li>${esc(l)}</li>`).join("")}</ul></section>
      <section class="card"><h3>Tứ hóa năm sinh (${esc(c.year.stem)})</h3><ul class="plain">${huaList.join("") || "<li>Không có.</li>"}</ul></section>${NOTE}`;
  }

  /* ================================================================ Tử vi cửu tinh ==== */
  function renderNineStars() {
    const rows = NINE_STARS.map((s) => `<tr><td><b>${s.n}</b></td><td>${esc(s.name)}<br><small class="muted">${esc(s.other)}</small></td><td>${esc(s.element)}</td><td>${esc(s.tri)}</td><td>${esc(s.luck)}</td><td>${esc(s.note)}</td></tr>`).join("");
    $("#tab-ninestars").innerHTML = `${pageHead("九", "Tử vi cửu tinh", "Cửu tinh bản mệnh (quái số), cung phi, nhóm Đông/Tây tứ mệnh và tám hướng Bát trạch tốt – xấu.")}
      <form id="n-form" class="card form" novalidate>
        <div class="grid2">
          <div><label for="n-date">Ngày sinh (dương lịch)</label><input id="n-date" type="date" min="1900-01-01"></div>
          <div><label for="n-year">Xem Cửu tinh của năm</label><input id="n-year" class="numinput" type="text" inputmode="numeric" maxlength="4" style="font-size:1.1rem" placeholder="${todayParts().y}"></div>
        </div>
        ${genderField("n-gender")}
        <p class="hint">Giới tính cần để tính quái số (nam và nữ đi ngược chiều nhau). Năm sinh tính theo <b>năm âm lịch</b>.</p>
        <div class="actions"><button type="submit" class="btn primary">Xem Cửu tinh</button></div>
        <p id="n-error" class="error" role="alert" hidden></p>
      </form>
      <div id="n-result" aria-live="polite"></div>
      ${kdet("Chín sao (theo Lạc Thư)", `<div class="table-scroll"><table class="k-table"><thead><tr><th>Số</th><th>Sao</th><th>Hành</th><th>Quẻ</th><th>Tính</th><th>Ý nghĩa</th></tr></thead><tbody>${rows}</tbody></table></div><p class="hint">Sao 5 ở trung cung nên không có quẻ riêng: nam gửi vào Khôn (2), nữ gửi vào Cấn (8).</p>`)}
      ${kdet("Bát trạch: Đông tứ mệnh và Tây tứ mệnh", `<p><b>Đông tứ mệnh:</b> ${DONG_TU_MENH.join(", ")} (hướng Bắc, Nam, Đông, Đông Nam). <b>Tây tứ mệnh:</b> ${TAY_TU_MENH.join(", ")} (hướng Tây Bắc, Tây Nam, Tây, Đông Bắc). Người thuộc nhóm nào hợp với các hướng cùng nhóm.</p><p class="hint">Tám hướng được suy ra từ “biến quẻ” theo khẩu quyết trong giáo trình: thượng nhất biến = Sinh khí, trung hào biến = Tuyệt mệnh, hạ nhất biến = Họa hại, thượng nhị biến = Ngũ quỷ, hạ nhị biến = Thiên y, thượng hạ biến = Lục sát, tam hào biến = Diên niên, bất biến = Phục vị.</p>`)}
      ${NOTE}`;
    $("#n-form").addEventListener("submit", (e) => { e.preventDefault(); runNineStars(); });
  }
  function runNineStars() {
    const e = $("#n-error");
    err(e, "");
    const a = parseDateValue($("#n-date").value);
    const g = genderOf("n-gender");
    const yv = Number(String($("#n-year").value || "").replace(/\D/g, "")) || todayParts().y;
    let html = "";
    if (a) {
      state.birth = a;
      if (!g) { err(e, "Hãy chọn giới tính để tính quái số."); return; }
      const lun = solarToLunar(a.d, a.m, a.y);
      const k = kuaOf(lun.year, g);
      const dirs = directionsOf(k.tri);
      const dirRows = (names, tone) => names.map((n) => `<tr><td><span class="badge ${tone}">${esc(n)}</span></td><td><b>${esc(dirs[n].dir)}</b></td><td>${esc(dirs[n].tri)}</td></tr>`).join("");
      html += `<section class="card"><h3>Cửu tinh bản mệnh: ${esc(k.star.name)} ${esc(k.star.element)} (số ${k.n})</h3>
        <p class="hint" style="margin-top:0">Năm âm lịch ${lun.year} (${esc(canChiOfYear(lun.year))}) · ${g === "nam" ? "Nam" : "Nữ"}.</p>
        <div class="facts"><span class="badge neutral">Cung phi: ${esc(k.tri)} (${esc(k.direction)})</span><span class="badge neutral">${esc(k.group)}</span><span class="badge ${k.star.luck.includes("hung") || k.star.luck === "Hung" ? "warn" : "good"}">Tính sao: ${esc(k.star.luck)}</span></div>
        <div class="remedy" style="margin-top:10px">${row(k.star.name + " (" + k.star.other + ")", esc(k.star.note))}</div></section>
        <section class="card"><h3>Tám hướng Bát trạch của cung ${esc(k.tri)}</h3>
        <h4>Bốn hướng tốt</h4><table class="k-table"><thead><tr><th>Hướng</th><th>Phương</th><th>Quẻ</th></tr></thead><tbody>${dirRows(GOOD_DIRS, "good")}</tbody></table>
        <h4>Bốn hướng xấu</h4><table class="k-table"><thead><tr><th>Hướng</th><th>Phương</th><th>Quẻ</th></tr></thead><tbody>${dirRows(BAD_DIRS, "bad")}</tbody></table>
        <p class="hint">Tên tám hướng trùng với tám từ trường (Bát tinh) trong tab Thần số học: Sinh khí, Thiên y, Diên niên, Phục vị là cát; Tuyệt mệnh, Ngũ quỷ, Lục sát, Họa hại là hung.</p></section>`;
    }
    const cs = yearCenterStar(yv);
    html += `<section class="card"><h3>Cửu tinh của năm ${yv} (${esc(canChiOfYear(yv))})</h3><div class="remedy">
      ${row("Sao ở trung cung", `<b>${esc(cs.name)} ${esc(cs.element)}</b> (số ${cs.n}) – ${esc(cs.note)}`)}</div>
      <p class="hint">Chỉ nêu sao trung cung của năm; bảng phi tinh 9 cung và các luận giải chi tiết chưa được hỗ trợ.</p></section>`;
    $("#n-result").innerHTML = html;
  }

  /* ================================================================ Tử vi Đông phương ==== */
  function renderEastern() {
    const dieu = Object.entries(CUU_DIEU_INFO).map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v.luck)}</td><td>${esc(v.note)}</td></tr>`).join("");
    $("#tab-eastern").innerHTML = `${pageHead("運", "Tử vi Đông phương", "Xem tuổi theo truyền thống Việt – Hoa: Can Chi, nạp âm, tuổi mụ, sao hạn Cửu diệu, hạn Tam tai và Kim lâu.")}
      <form id="e-form" class="card form" novalidate>
        <div class="grid2">
          <div><label for="e-date">Ngày sinh (dương lịch)</label><input id="e-date" type="date" min="1900-01-01"></div>
          <div><label for="e-year">Năm cần xem</label><input id="e-year" class="numinput" type="text" inputmode="numeric" maxlength="4" style="font-size:1.1rem" placeholder="${todayParts().y}"></div>
        </div>
        ${genderField("e-gender")}
        <div class="actions"><button type="submit" class="btn primary">Xem tuổi</button></div>
        <p id="e-error" class="error" role="alert" hidden></p>
        <p class="privacy">🔒 Ngày sinh chỉ được xử lý trên thiết bị của bạn, không gửi đi và không lưu.</p>
      </form>
      <div id="e-result" aria-live="polite"></div>
      ${kdet("Cách tính", `<ul class="plain"><li><b>Tuổi mụ</b> = năm xem − năm sinh âm lịch + 1.</li><li><b>Sao hạn Cửu diệu</b>: lấy tuổi mụ chia 9 lấy số dư (dư 0 tính là 9), tra bảng riêng cho nam và nữ.</li><li><b>Kim lâu</b>: tuổi mụ chia 9 dư 1 (Thân), 3 (Thê), 6 (Tử), 8 (Súc).</li><li><b>Tam tai</b>: tuổi thuộc nhóm tam hợp nào thì gặp ba năm liên tiếp tương ứng.</li></ul>`)}
      ${kdet("Chín sao Cửu diệu", `<div class="table-scroll"><table class="k-table"><thead><tr><th>Sao</th><th>Tính</th><th>Ý nghĩa truyền thống</th></tr></thead><tbody>${dieu}</tbody></table></div>`)}
      ${NOTE}`;
    $("#e-form").addEventListener("submit", (e) => { e.preventDefault(); runEastern(); });
  }
  function runEastern() {
    const e = $("#e-error");
    err(e, "");
    const a = parseDateValue($("#e-date").value);
    if (!a) { err(e, "Hãy chọn ngày sinh."); return; }
    state.birth = a;
    const g = genderOf("e-gender");
    if (!g) { err(e, "Hãy chọn giới tính (sao hạn khác nhau giữa nam và nữ)."); return; }
    const vy = Number(String($("#e-year").value || "").replace(/\D/g, "")) || todayParts().y;
    const p = chineseProfile(a.y, a.m, a.d);
    const age = ageMu(vy, p.year);
    if (age < 1) { err(e, "Năm cần xem phải từ năm sinh trở đi."); return; }
    const sao = saoHan(age, g);
    const kl = kimLau(age);
    const tt = tamTai(p.animal.chi, vy);
    const tone = { "Cát": "good", "Hung": "bad", "Bình": "ok" }[sao.luck] || "ok";
    const nextRows = [0, 1, 2, 3, 4].map((i) => {
      const y = vy + i, ag = age + i, s = saoHan(ag, g), t = tamTai(p.animal.chi, y);
      return `<tr><td>${y}<br><small class="muted">${esc(canChiOfYear(y))}</small></td><td>${ag}</td><td>${esc(s.name)} <small class="muted">${esc(s.luck)}</small></td><td>${esc(kimLau(ag) || "–")}</td><td>${t.current ? `Tam tai (năm ${t.nth})` : "–"}</td></tr>`;
    }).join("");
    $("#e-result").innerHTML = `<section class="card"><h3>${esc(p.animal.vi)} ${esc(p.canChi)} – xem năm ${vy} (${esc(canChiOfYear(vy))})</h3>
      <p class="hint" style="margin-top:0">${g === "nam" ? "Nam" : "Nữ"} · sinh âm lịch ${p.lunar.day}/${p.lunar.month}/${p.lunar.year} · nạp âm ${esc(p.napAm.name)} · <b>${age} tuổi mụ</b>.</p>
      <div class="remedy">
        ${row("Sao hạn", `<span class="badge ${tone}">${esc(sao.name)} · ${esc(sao.luck)}</span> ${esc(sao.note)}`)}
        ${row("Kim lâu", kl ? `<span class="badge warn">${esc(kl)}</span> Năm phạm Kim lâu theo truyền thống, thường tránh việc lớn.` : "Không phạm.")}
        ${row("Tam tai", tt.current ? `<span class="badge warn">Năm thứ ${tt.nth} của hạn Tam tai</span> (${esc(tt.years.join(", "))}).` : `Không phạm (tuổi ${esc(p.animal.chi)} gặp Tam tai vào các năm ${esc(tt.years.join(", "))}).`)}</div></section>
      <section class="card"><h3>5 năm liên tiếp</h3><div class="table-scroll"><table class="k-table"><thead><tr><th>Năm</th><th>Tuổi mụ</th><th>Sao hạn</th><th>Kim lâu</th><th>Tam tai</th></tr></thead><tbody>${nextRows}</tbody></table></div></section>${NOTE}`;
  }

  /* ================================================================ Tứ tượng ==== */
  const lineSvg = (lines, w = 44) => `<svg class="sym" viewBox="0 0 ${w} 30" width="${w}" height="30" aria-hidden="true">${[...lines].reverse().map((v, i) => (v ? `<rect x="0" y="${4 + i * 10}" width="${w}" height="5" rx="1"/>` : `<rect x="0" y="${4 + i * 10}" width="${w * 0.42}" height="5" rx="1"/><rect x="${w * 0.58}" y="${4 + i * 10}" width="${w * 0.42}" height="5" rx="1"/>`)).join("")}</svg>`;
  function renderSymbols() {
    const cards = FOUR_SYMBOLS.map((s) => `<div class="sym-card"><div class="sym-top">${lineSvg(s.lines, 40)}<div><b>${esc(s.name)}</b><br><small class="muted">${esc(s.season)} · ${esc(s.dir)} · ${esc(s.element)}</small></div></div>
      <p><b>${esc(s.beast)}</b> – màu ${esc(s.color.toLowerCase())}.</p><p class="hint">${esc(s.note)}</p><p class="hint">7 tú: ${esc(s.mansions.join(", "))}</p></div>`).join("");
    const tri = EIGHT_TRIGRAMS.map((t) => { const base = FOUR_SYMBOLS.find((s) => s.id === t.base); return `<div class="tri">${lineSvg([...base.lines, t.top], 34)}<b>${esc(t.name)}</b><small class="muted">${esc(base.name)}</small></div>`; }).join("");
    $("#tab-symbols").innerHTML = `${pageHead("☯︎", "Tứ tượng", "Bốn biểu tượng sinh ra từ Lưỡng nghi, ứng với bốn mùa, bốn phương, bốn linh thú và là tầng giữa Thái cực – Bát quái.")}
      <form id="s-form" class="card form" novalidate>
        <label for="s-date">Ngày sinh</label><input id="s-date" type="date" min="1900-01-01">
        <p class="hint">Mùa của Tứ tượng tính theo <b>tháng âm lịch</b>: tháng 1–3 xuân, 4–6 hạ, 7–9 thu, 10–12 đông.</p>
        <div class="actions"><button type="submit" class="btn primary">Xem Tứ tượng của tôi</button></div>
        <p id="s-error" class="error" role="alert" hidden></p>
      </form>
      <div id="s-result" aria-live="polite"></div>
      ${kdet("Từ Thái cực đến Bát quái", `<ol class="steps"><li><b>Thái cực</b> sinh <b>Lưỡng nghi</b>: Dương (vạch liền) và Âm (vạch đứt).</li><li>Lưỡng nghi sinh <b>Tứ tượng</b>: thêm một vạch lên mỗi nghi, ra Thái Dương, Thiếu Âm, Thiếu Dương, Thái Âm.</li><li>Tứ tượng sinh <b>Bát quái</b>: thêm vạch thứ ba, ra 8 quẻ. Cách ghép này khớp phần “Dịch kinh” trong giáo trình.</li></ol>`, true)}
      ${kdet("Bốn tượng", `<div class="sym-grid">${cards}</div>`)}
      ${kdet("Tám quẻ sinh từ Tứ tượng", `<div class="tri-grid">${tri}</div><p class="hint">Vạch vẽ từ dưới lên: vạch dưới và giữa là Tứ tượng, vạch trên cùng là nghi thêm vào.</p>`)}
      ${NOTE}`;
    $("#s-form").addEventListener("submit", (e) => { e.preventDefault(); runSymbols(); });
  }
  function runSymbols() {
    const e = $("#s-error");
    err(e, "");
    const a = parseDateValue($("#s-date").value);
    if (!a) { err(e, "Hãy chọn ngày sinh."); return; }
    state.birth = a;
    const lun = solarToLunar(a.d, a.m, a.y);
    const s = symbolOfLunarMonth(lun.month);
    $("#s-result").innerHTML = `<section class="card"><div class="sym-top">${lineSvg(s.lines, 56)}<div><h3>${esc(s.name)} · ${esc(s.beast)}</h3><p class="hint" style="margin:0">Sinh tháng ${lun.month}${lun.leap ? " (nhuận)" : ""} âm lịch → mùa ${esc(s.season.toLowerCase())}.</p></div></div>
      <div class="remedy" style="margin-top:10px">${row("Phương", esc(s.dir))}${row("Ngũ hành", esc(s.element))}${row("Màu", esc(s.color))}${row("Ý nghĩa", esc(s.note))}${row("Bảy tú trấn giữ phương này", esc(s.mansions.join(", ")))}</div>
      <div class="actions"><button type="button" class="btn ghost small" data-go="mansions">Xem Nhị thập bát tú</button></div></section>`;
  }

  /* ================================================================ Nhị thập bát tú ==== */
  function renderMansions() {
    const quarters = ["Đông", "Nam", "Tây", "Bắc"].map((q) => `<div class="card quarter"><h3>${esc(QUARTER_BEAST[q])} · phương ${esc(q)}</h3><div class="man-grid">${MANSIONS.filter((m) => m.quarter === q).map((m) => `<div class="man ${m.luck === "Cát" ? "good" : "bad"}"><b>${esc(m.vi)}</b> <span class="han">${m.zh}</span><small>${esc(m.day)} · ${esc(m.animal)}</small><small>${esc(m.luck)} tú</small></div>`).join("")}</div></div>`).join("");
    $("#tab-mansions").innerHTML = `${pageHead("宿", "Nhị thập bát tú", "28 chòm sao cổ chia bốn phương (mỗi phương 7 tú). Mỗi ngày có một tú trực, lặp lại theo chu kỳ 28 ngày.")}
      <form id="m-form" class="card form" novalidate>
        <label for="m-date">Ngày cần xem (dương lịch)</label><input id="m-date" type="date" min="1900-01-01">
        <div class="actions"><button type="submit" class="btn primary">Xem sao của ngày</button><button type="button" id="m-today" class="btn ghost">Hôm nay</button></div>
        <p id="m-error" class="error" role="alert" hidden></p>
      </form>
      <div id="m-result" aria-live="polite"></div>
      ${kdet("Cách tính", `<p>Tú của ngày tăng đều 1 mỗi ngày theo vòng 28 tú (Giác → Cang → … → Chẩn). Thất diệu của tú khớp thứ trong tuần: Chủ nhật là Nhật, thứ Hai là Nguyệt, thứ Ba là Hỏa, thứ Tư là Thủy, thứ Năm là Mộc, thứ Sáu là Kim, thứ Bảy là Thổ. Kết quả được kiểm chứng với thư viện lịch mã nguồn mở trên nhiều năm.</p>`)}
      ${kdet("28 tú theo bốn phương", `<div class="quarters">${quarters}</div>`, true)}
      ${NOTE}`;
    $("#m-form").addEventListener("submit", (e) => { e.preventDefault(); runMansions(); });
    $("#m-today").addEventListener("click", () => { $("#m-date").value = toISO(todayParts()); runMansions(); });
  }
  function runMansions() {
    const e = $("#m-error");
    err(e, "");
    const a = parseDateValue($("#m-date").value);
    if (!a) { err(e, "Hãy chọn ngày."); return; }
    state.birth = state.birth || a;
    const m = mansionOfDate(a.y, a.m, a.d);
    const wd = WEEKDAYS[new Date(a.y, a.m - 1, a.d).getDay()];
    const week = [0, 1, 2, 3, 4, 5, 6].map((i) => { const dt = new Date(a.y, a.m - 1, a.d + i); const x = mansionOfDate(dt.getFullYear(), dt.getMonth() + 1, dt.getDate()); return `<tr${i === 0 ? ' class="current"' : ""}><td>${WEEKDAYS[dt.getDay()]}<br><small class="muted">${pad(dt.getDate())}/${pad(dt.getMonth() + 1)}</small></td><td><b>${esc(x.vi)}</b> <span class="han">${x.zh}</span></td><td>${esc(x.day)} · ${esc(x.animal)}</td><td><span class="badge ${x.luck === "Cát" ? "good" : "bad"}">${esc(x.luck)}</span></td></tr>`; }).join("");
    $("#m-result").innerHTML = `<section class="card"><h3>${esc(wd)}, ${dmy(a)}: sao <b>${esc(m.vi)}</b> <span class="han">${m.zh}</span></h3>
      <div class="facts"><span class="badge ${m.luck === "Cát" ? "good" : "bad"}">${esc(m.luck)} tú</span><span class="badge neutral">${esc(m.day)} · ${esc(m.animal)}</span><span class="badge neutral">${esc(QUARTER_BEAST[m.quarter])} · phương ${esc(m.quarter)}</span></div>
      <p class="hint">Sao ${esc(m.vi)} là tú thứ ${m.index + 1} trong 28 tú, thuộc ${esc(QUARTER_BEAST[m.quarter])}.</p></section>
      <section class="card"><h3>7 ngày liên tiếp</h3><div class="table-scroll"><table class="k-table"><thead><tr><th>Ngày</th><th>Tú</th><th>Thất diệu</th><th>Tính</th></tr></thead><tbody>${week}</tbody></table></div></section>`;
  }

  /* ================================================================ Bảng trọng lượng Cân cốt toán ==== */
  function renderBoneTable() {
    const years = Object.entries(YEAR_W).map(([k, v]) => `<span class="chip" style="--sc: var(--gold)"><i class="dot"></i>${esc(k)} <b class="nums">${fmtLuongChi(v)}</b></span>`).join("");
    const t = (label, arr, fmt = (i) => `${i + 1}`) => `<table class="k-table"><thead><tr><th>${label}</th><th>Trọng lượng</th></tr></thead><tbody>${arr.map((v, i) => `<tr><td>${fmt(i)}</td><td>${esc(fmtLuongChi(v))}</td></tr>`).join("")}</tbody></table>`;
    const tiers = TIERS.map((x) => `<tr><td><b>${esc(x.name)}</b><br><small class="muted">${esc(x.range)}</small></td><td>${esc(x.text)}</td></tr>`).join("");
    $("#tab-boneTable").innerHTML = `${pageHead("秤", "Bảng trọng lượng", "Bảng tra trọng lượng cân xương theo năm, tháng, ngày và giờ sinh âm lịch (đơn vị lượng, chỉ).")}
      ${kdet("Năm sinh âm lịch (60 Can Chi)", `<div class="dist-legend">${years}</div><p class="hint">Lấy theo Can Chi của năm âm lịch (sinh trước Tết thì tính năm trước). 10 chỉ = 1 lượng.</p>`, true)}
      ${kdet("Tháng âm lịch", `<div class="table-scroll">${t("Tháng", MONTH_W)}</div>`)}
      ${kdet("Ngày âm lịch", `<div class="table-scroll">${t("Ngày", DAY_W)}</div>`)}
      ${kdet("Giờ sinh", `<div class="table-scroll">${t("Giờ", HOUR_W, (i) => `${CHI_NAMES[i]} (${CHI_HOURS[i]})`)}</div>`)}
      ${kdet("Lời giải theo nhóm mức cân", `<div class="table-scroll"><table class="k-table"><thead><tr><th>Nhóm</th><th>Ý nghĩa</th></tr></thead><tbody>${tiers}</tbody></table></div>`)}
      <div class="actions" style="margin-bottom:14px"><button type="button" class="btn primary" data-go="bone">Đi tới Cân xương</button></div>
      <p class="disclaimer">Nguồn bảng trọng lượng: 华易网, đối chiếu độc lập với bmcx.com. Cân xương là tục dân gian, chỉ mang tính giải trí.</p>`;
  }

  /* ================================================================ Khởi tạo ==== */
  renderHome();
  renderHub();
  renderWestern();
  renderChinese();
  renderConstellations();
  renderZiwei();
  renderNineStars();
  renderEastern();
  renderSymbols();
  renderMansions();
  renderBoneTable();

  const RUNNERS = {
    western: ["#w-date", runWestern], chinese: ["#c-date", runChinese], constellations: ["#k-date", runConstellations], ziwei: ["#z-date", runZiwei],
    ninestars: ["#n-date", runNineStars], eastern: ["#e-date", runEastern], symbols: ["#s-date", runSymbols], mansions: ["#m-date", runMansions],
  };
  // Khi mở một mục: điền sẵn ngày sinh đã nhập ở nơi khác và tự chạy lần đầu.
  return function onShow(tab) {
    if (tab === "home" && state.birth) { const q = $("#quick-date"); if (q && !q.value) q.value = toISO(state.birth); }
    const r = RUNNERS[tab];
    if (!r) return;
    const [sel, run] = r;
    if (tab === "mansions") { const el = $(sel); if (!el.value) el.value = toISO(state.birth || todayParts()); }
    else prefillBirth(sel);
    if (state.gender) for (const n of ["z-gender", "n-gender", "e-gender"]) { const g = document.querySelector(`input[name="${n}"][value="${state.gender}"]`); if (g && !ran[tab]) g.checked = true; }
    if (!ran[tab] && $(sel).value) {
      ran[tab] = true;
      if (tab === "ninestars" || tab === "eastern") { if (genderOf(tab === "ninestars" ? "n-gender" : "e-gender")) run(); } else run();
    }
  };
}

export const ui = { esc, $, pad, parseDateValue, todayParts, toISO, dmy, err, genderField, genderOf, pageHead, NOTE, kdet, row };
