// Giao diện Phong thủy: tổng quan, Dương trạch (nhà ở), Âm trạch (mồ mả).
import { ui } from "./astro_ui.js";
import { solarToLunar } from "./lunar.js";
import { FOUR_SYMBOLS } from "./astro_data.js";
import { DIRECTIONS, TRUNG_TANG, trungTang, duongTrach, verdictDuongTrach, buildYearCheck, amTrach, HOANG_OC } from "./fengshui.js";
import { GOOD_DIRS, BAD_DIRS, canChiOfYear } from "./astro.js";

const { esc, $, parseDateValue, todayParts, toISO, err, genderField, genderOf, pageHead, kdet, row } = ui;
const ICON = { good: "✓", bad: "✕", warn: "!", ok: "i" };
const NOTE = '<p class="disclaimer">Phong thủy là tín ngưỡng và kinh nghiệm dân gian, <b>không có cơ sở khoa học về dự đoán</b>. Hãy ưu tiên an toàn, pháp luật, quy hoạch, sức khỏe và hoàn cảnh thực tế của gia đình; đừng dùng làm căn cứ cho quyết định tài chính lớn.</p>';
export const FS_PAGES = [
  { id: "duongtrach", title: "Dương trạch", glyph: "宅", desc: "Nhà ở: hướng nhà, bố trí cửa, bếp, bàn thờ, tuổi làm nhà" },
  { id: "amtrach", title: "Âm trạch", glyph: "陰", desc: "Mồ mả: nguyên tắc chọn đất, hướng mộ, tuổi tu tạo" },
];
const yearOptions = (sel) => { const y = todayParts().y; return Array.from({ length: 6 }, (_, i) => `<option value="${y + i}"${y + i === sel ? " selected" : ""}>${y + i} (${canChiOfYear(y + i)})</option>`).join(""); };
const dirSelect = (id, sel = "Nam") => `<select id="${id}">${DIRECTIONS.map((d) => `<option${d === sel ? " selected" : ""}>${d}</option>`).join("")}</select>`;
const flags = (list) => `<ul class="flags">${list.map((v) => `<li class="flag ${v.tone}"><span class="ico" aria-hidden="true">${ICON[v.tone]}</span><div><p>${v.text}</p></div></li>`).join("")}</ul>`;

export function initFengshui({ state }) {
  const ran = {};

  function renderOverview() {
    $("#tab-fs").innerHTML = `${pageHead("風", "Phong thủy", "Phong thủy ứng dụng cho hai lĩnh vực: nơi ở của người sống (Dương trạch) và nơi an nghỉ của người mất (Âm trạch).")}
      <div class="tiles">${FS_PAGES.map((p) => `<button type="button" class="tile" data-go="${p.id}"><span class="tile-glyph" aria-hidden="true">${p.glyph}</span><b>${esc(p.title)}</b><small>${esc(p.desc)}</small></button>`).join("")}</div>
      ${kdet("Nguyên lý chung", `<ul class="plain"><li><b>Khí:</b> phong thủy là phép “tàng phong tụ khí”: chọn nơi kín gió, đón khí lành, tránh khí dữ.</li><li><b>Bát trạch:</b> mỗi người có một quẻ (cung phi) từ năm sinh âm lịch và giới tính, chia <b>Đông tứ mệnh</b> và <b>Tây tứ mệnh</b>, mỗi nhóm có 4 hướng tốt và 4 hướng xấu (xem “Tử vi cửu tinh”).</li><li><b>Tứ tượng:</b> thế đất lý tưởng có Huyền Vũ phía sau, Chu Tước phía trước, Thanh Long bên trái, Bạch Hổ bên phải (xem “Tứ tượng”).</li><li><b>Tuổi làm việc lớn:</b> Kim lâu, Hoang ốc, Tam tai là ba hạn thường xét khi làm nhà, tu tạo.</li></ul>`, true)}
      ${NOTE}`;
  }

  function renderDuong() {
    const ho = HOANG_OC.slice(1).map((h, i) => `<tr><td><b>${i + 1}</b></td><td>${esc(h.name)}</td><td><span class="badge ${h.good ? "good" : "bad"}">${h.good ? "Cát" : "Hung"}</span></td><td>${esc(h.note)}</td></tr>`).join("");
    $("#tab-duongtrach").innerHTML = `${pageHead("宅", "Dương trạch", "Phong thủy nhà ở theo Bát trạch: hướng nhà hợp hay không, cách bố trí cửa chính, phòng ngủ, bếp, bàn thờ và xem tuổi làm nhà.")}
      <form id="d-form" class="card form" novalidate>
        <div class="grid2">
          <div><label for="d-date">Ngày sinh chủ nhà (dương lịch)</label><input id="d-date" type="date" min="1900-01-01"></div>
          <div><label for="d-year">Năm dự định làm nhà</label><select id="d-year">${yearOptions(todayParts().y)}</select></div>
        </div>
        ${genderField("d-gender")}
        <label for="d-facing">Hướng nhà (hướng mặt tiền, cửa chính nhìn ra)</label>${dirSelect("d-facing")}
        <p class="hint">Hướng nhà là hướng bạn đứng ở cửa chính nhìn ra ngoài; “tọa” là phía lưng nhà, đối diện hướng nhà. Đo bằng la bàn hoặc ứng dụng la bàn trên điện thoại.</p>
        <div class="actions"><button type="submit" class="btn primary">Xem Dương trạch</button></div>
        <p id="d-error" class="error" role="alert" hidden></p>
        <p class="privacy">🔒 Thông tin chỉ được xử lý trên thiết bị của bạn, không gửi đi và không lưu.</p>
      </form>
      <div id="d-result" aria-live="polite"></div>
      ${kdet("Cách xét", `<ul class="plain"><li>Từ năm sinh âm lịch và giới tính tính <b>quái số</b> (cung phi) của chủ nhà, từ đó suy ra 8 hướng: Sinh khí, Thiên y, Diên niên, Phục vị (tốt) và Tuyệt mệnh, Ngũ quỷ, Lục sát, Họa hại (xấu).</li><li>Nhà có <b>Đông trạch</b> (tọa Bắc, Nam, Đông, Đông Nam) hoặc <b>Tây trạch</b> (tọa Tây, Tây Bắc, Tây Nam, Đông Bắc). Chủ nhà hợp khi cùng nhóm.</li><li>Khi chủ nhà và nhà khác nhóm, nhiều thầy khuyên chú trọng đặt cửa phòng ngủ và bếp theo hướng tốt của chủ nhà.</li></ul>`)}
      ${kdet("Hoang ốc", `<p>Cộng các chữ số của tuổi mụ rồi chia 6: dư 1 đến 5 tương ứng 5 cung đầu, dư 0 là Lục Hoang Ốc. Các nguồn dân gian khác nhau đôi chút về cách tính và mức hung của từng cung.</p><p class="hint">Chưa truy được nguồn cổ thư Trung Quốc xác nhận cách tính này; coi là tục dân gian Việt Nam.</p><div class="table-scroll"><table class="k-table"><thead><tr><th>Dư</th><th>Cung</th><th>Tính</th><th>Ý nghĩa</th></tr></thead><tbody>${ho}</tbody></table></div>`)}
      ${kdet("Kim lâu và Tam tai", `<p><b>Kim lâu:</b> tuổi mụ chia 9 dư 1, 3, 6, 8 (Thân, Thê, Tử, Súc). <b>Tam tai:</b> mỗi tuổi gặp ba năm liên tiếp theo nhóm tam hợp. Truyền thống khuyên tránh làm nhà, động thổ khi phạm; nếu buộc phải làm thì có tục “mượn tuổi” người không phạm.</p><p class="hint">Nguồn gốc cổ thư Trung Quốc của Kim lâu cũng chưa được xác minh trong ứng dụng.</p>`)}
      ${NOTE}`;
    $("#d-form").addEventListener("submit", (e) => { e.preventDefault(); runDuong(); });
  }
  function runDuong() {
    const e = $("#d-error");
    err(e, "");
    const b = parseDateValue($("#d-date").value);
    if (!b) { err(e, "Hãy chọn ngày sinh của chủ nhà."); return; }
    const g = genderOf("d-gender");
    if (!g) { err(e, "Hãy chọn giới tính (quái số khác nhau giữa nam và nữ)."); return; }
    state.birth = b;
    state.gender = g;
    const lun = solarToLunar(b.d, b.m, b.y);
    const facing = $("#d-facing").value;
    const buildYear = Number($("#d-year").value);
    const r = duongTrach({ birthLunarYear: lun.year, gender: g, facing, buildYear });
    const tone = (n) => (GOOD_DIRS.includes(n) ? "good" : "bad");
    const dirCards = [...GOOD_DIRS, ...BAD_DIRS].map((n) => `<tr><td><span class="badge ${tone(n)}">${esc(n)}</span></td><td><b>${esc(r.dirs[n].dir)}</b></td><td>${esc(r.dirs[n].tri)}</td></tr>`).join("");
    const years = [0, 1, 2, 3, 4, 5].map((i) => buildYearCheck(lun.year, todayParts().y + i)).map((c) => `<tr${c.year === buildYear ? ' class="current"' : ""}><td>${c.year}<br><small class="muted">${esc(c.canChi)}</small></td><td>${c.age}</td><td>${c.kimLau ? "Phạm" : "–"}</td><td>${esc(c.hoangOc.name)}</td><td>${c.tamTai.current ? "Phạm" : "–"}</td><td><span class="badge ${c.ok ? "good" : "warn"}">${c.ok ? "Tốt" : "Có hạn"}</span></td></tr>`).join("");
    $("#d-result").innerHTML = `<section class="card"><h3>Chủ nhà: cung ${esc(r.kua.tri)} · ${esc(r.kua.group)}</h3>
        <p class="hint" style="margin-top:0">Sinh năm âm lịch ${lun.year} (${esc(canChiOfYear(lun.year))}) · ${g === "nam" ? "Nam" : "Nữ"} · quái số ${r.kua.n}. Nhà hướng ${esc(facing)}, tọa ${esc(r.sitting)}.</p>
        ${flags(verdictDuongTrach(r))}</section>
      <section class="card"><h3>Tám hướng của chủ nhà</h3><div class="table-scroll"><table class="k-table"><thead><tr><th>Hướng</th><th>Phương</th><th>Quẻ</th></tr></thead><tbody>${dirCards}</tbody></table></div></section>
      <section class="card"><h3>Gợi ý bố trí</h3><div class="remedy">${r.layout.map((l) => row(l.room, esc(l.advice))).join("")}</div></section>
      <section class="card"><h3>Tuổi làm nhà các năm tới</h3><div class="table-scroll"><table class="k-table"><thead><tr><th>Năm</th><th>Tuổi mụ</th><th>Kim lâu</th><th>Hoang ốc</th><th>Tam tai</th><th></th></tr></thead><tbody>${years}</tbody></table></div>
        <p class="hint">Năm đã chọn được tô nền. Cần chọn thêm ngày giờ động thổ, nhập trạch theo lịch; ứng dụng chưa tính phần này.</p></section>`;
  }

  function renderAm() {
    const four = FOUR_SYMBOLS.map((s) => `<li><b>${esc(s.beast)}</b> (phương ${esc(s.dir)}): ${esc(s.note)}</li>`).join("");
    const checks = [
      "Đất cao ráo, không ngập úng mùa mưa, không có mạch nước ngầm lộ ra.", "Phía sau có thế tựa (đồi, gò hoặc địa hình cao dần), tượng trưng Huyền Vũ.",
      "Hai bên có thế ôm nhẹ, trái là Thanh Long, phải là Bạch Hổ, không bị đường lớn hay khe nước xối thẳng vào.", "Phía trước thoáng, có minh đường rộng, nhìn ra khoảng không (Chu Tước).",
      "Đất tơi, chắc, màu sắc tươi, không có đá lớn, hang mối, rễ cây lớn.", "Không ở gần lò gạch, bãi rác, nhà máy, đường cao tốc, dòng nước chảy xiết.",
      "Giao thông thuận tiện cho con cháu thăm viếng, chăm sóc lâu dài.", "Đúng quy hoạch nghĩa trang và quy định của địa phương, được gia đình đồng thuận.",
    ].map((t, i) => `<label class="check-row"><input type="checkbox" class="am-chk" data-i="${i}"> <span>${esc(t)}</span></label>`).join("");
    $("#tab-amtrach").innerHTML = `${pageHead("陰", "Âm trạch", "Phong thủy mồ mả: nguyên tắc chọn đất, bảng kiểm tra nhanh, hướng đặt mộ theo mệnh người mất và tuổi người đứng ra tu tạo, cải táng.")}
      <section class="card form"><h3>Bảng kiểm tra nhanh nơi đặt mộ</h3><div id="am-checks">${checks}</div><div id="am-score" class="remedy" style="margin-top:10px" aria-live="polite">Đã đạt 0/8 tiêu chí.</div></section>
      <form id="a-form" class="card form" novalidate>
        <h3>Hướng mộ và tuổi tu tạo</h3>
        <div class="grid2">
          <div><label for="a-owner">Ngày sinh người đứng ra làm lễ (dương lịch)</label><input id="a-owner" type="date" min="1900-01-01"></div>
          <div><label for="a-year">Năm dự định tu tạo, cải táng</label><select id="a-year">${yearOptions(todayParts().y)}</select></div>
        </div>
        <div class="grid2">
          <div><label for="a-dec">Năm sinh dương lịch của người mất <span class="muted">(tùy chọn)</span></label><input id="a-dec" class="numinput" type="text" inputmode="numeric" maxlength="4" style="font-size:1.1rem" placeholder="vd. 1940"></div>
          <div><fieldset class="chips-field"><legend>Giới tính người mất</legend><div class="radio-chips"><label><input type="radio" name="a-gender" value="nam" checked><span>Nam</span></label><label><input type="radio" name="a-gender" value="nu"><span>Nữ</span></label></div></fieldset></div>
        </div>
        <p class="hint">Năm sinh của người mất lấy theo năm dương lịch rồi quy về năm âm lịch ở mức xấp xỉ (không biết ngày sinh thì bỏ qua sai lệch đầu năm).</p>
        <div class="actions"><button type="submit" class="btn primary">Xem Âm trạch</button></div>
        <p id="a-error" class="error" role="alert" hidden></p>
      </form>
      <div id="a-result" aria-live="polite"></div>
      <form id="t-form" class="card form" novalidate>
        <h3>Kiểm tra Trùng tang</h3>
        <div class="grid2">
          <div><label for="t-death">Ngày mất</label><input id="t-death" type="date" min="1900-01-01"></div>
          <div><label for="t-burial">Ngày dự kiến an táng, cải táng</label><input id="t-burial" type="date" min="1900-01-01"></div>
        </div>
        <p class="hint">Nhập một hoặc cả hai ngày (dương lịch). Cổ thư xét cả ngày mất lẫn ngày đưa tang, an táng.</p>
        <div class="actions"><button type="submit" class="btn primary">Kiểm tra</button></div>
        <p id="t-error" class="error" role="alert" hidden></p>
        <div id="t-result" aria-live="polite"></div>
      </form>
      ${kdet("Nguyên tắc chọn đất (Tứ tượng)", `<ul class="plain">${four}</ul><p class="hint">Mô hình “tứ linh sa” bao quanh huyệt được dùng cho cả Dương trạch và Âm trạch.</p>`, true)}
      ${kdet("Nguồn gốc Trùng tang (đối chiếu nguồn Trung Quốc)", `<p><b>Khẩu quyết (重丧日):</b> “正七连庚甲, 二八乙辛当, 五冬丁癸是, 四十丙壬方, 三六九腊月, 戊己是重丧.” Nghĩa là tháng 1 và 7 kỵ ngày Giáp, Canh; tháng 2 và 8 kỵ Ất, Tân; tháng 5 và 11 kỵ Đinh, Quý; tháng 4 và 10 kỵ Bính, Nhâm; tháng 3, 6, 9, 12 kỵ Mậu, Kỷ.</p><p><b>Tam tang (三丧日):</b> “春龙滚滚夏羊肥, 秋犬冬牛主事亏”: xuân ngày Thìn, hạ ngày Mùi, thu ngày Tuất, đông ngày Sửu. <b>Thiên địa trùng tang:</b> ngày Tỵ và Hợi mỗi tháng.</p><ul class="plain"><li>Nguồn: bài tổng hợp trên Sohu trích 《天师通书》, 《阴宅秘旨》, 《地理新书》; một bài khác trích 《协纪辨方书》 (tháng 1 và 7 là Giáp, Canh; tháng 4 và 10 là Bính, Nhâm). Các nguồn nhất quán về nhóm tháng và can ngày.</li><li><b>Khác biệt giữa các nguồn:</b> một số bản liệt kê “tháng 1 ngày Giáp, tháng 7 ngày Canh” (tách thành trùng và phục), bản khác gộp cả hai; ứng dụng dùng bản gộp (cả Giáp lẫn Canh) cho thận trọng. Cổ thư tính theo nguyệt kiến (tháng tiết khí), còn ứng dụng dùng tháng âm lịch nên có thể lệch quanh đầu tháng. Các bảng “ngày mùng 7, 19…” lưu hành ở Việt Nam là hệ khác (“ám trùng”) và không dùng ở đây.</li><li>Tài liệu Trung Quốc xếp Trùng tang, Tam tang vào tục “tuyển nhật” dân gian, không có cơ sở khoa học.</li></ul>`)}
      ${kdet("Những điều cần lưu ý", `<ul class="plain"><li><b>Hướng mộ:</b> các trường phái khác nhau; có nơi theo mệnh người mất, có nơi theo mệnh con trưởng hoặc theo thế đất thực tế. Ứng dụng đưa ra tham khảo theo Bát trạch của người mất.</li><li><b>Trùng tang:</b> tính theo khẩu quyết cổ (xem “Nguồn gốc”); đây là quan niệm dân gian, chỉ để tham khảo. Giờ kỵ và hóa giải chưa có trong ứng dụng.</li><li><b>Tuổi người đứng ra:</b> nhiều gia đình tránh tu tạo, cải táng khi người chủ sự phạm Kim lâu, Hoang ốc, Tam tai, hoặc tuổi xung với người mất.</li><li><b>Pháp luật:</b> việc chôn cất, cải táng, di dời phải theo quy định của địa phương về vệ sinh môi trường và quy hoạch nghĩa trang.</li></ul>`)}
      ${NOTE}`;
    $("#am-checks").addEventListener("change", () => {
      const n = document.querySelectorAll(".am-chk:checked").length;
      $("#am-score").textContent = `Đã đạt ${n}/8 tiêu chí. ${n >= 7 ? "Địa thế khá thuận lợi theo các tiêu chí này." : n >= 4 ? "Mức trung bình, nên cân nhắc thêm hoặc hỏi người am hiểu." : "Còn nhiều điểm chưa thuận, nên tìm vị trí khác hoặc xử lý trước."}`;
    });
    $("#a-form").addEventListener("submit", (e) => { e.preventDefault(); runAm(); });
    $("#t-form").addEventListener("submit", (e) => { e.preventDefault(); runTrung(); });
  }
  function runTrung() {
    const e = $("#t-error");
    err(e, "");
    const items = [["Ngày mất", $("#t-death").value], ["Ngày an táng", $("#t-burial").value]].map(([n, v]) => [n, parseDateValue(v)]).filter(([, d]) => d);
    if (!items.length) { err(e, "Hãy chọn ít nhất một ngày."); return; }
    $("#t-result").innerHTML = items.map(([n, d]) => {
      const lun = solarToLunar(d.d, d.m, d.y);
      const r = trungTang(d.d, d.m, d.y, lun.month);
      const list = r.ok ? [{ tone: "good", text: "Không phạm Trùng tang, Tam tang, Thiên địa trùng tang theo khẩu quyết." }] : r.flags.map((f) => ({ tone: "bad", text: `<b>${esc(f.kind)}:</b> ${esc(f.note)}` }));
      return `<h4>${esc(n)}: ${ui.dmy(d)} (ngày ${esc(r.dayCanChi)}, âm lịch ${lun.day}/${lun.month}${lun.leap ? " nhuận" : ""}/${lun.year})</h4>${flags(list)}`;
    }).join("");
  }

  function runAm() {
    const e = $("#a-error");
    err(e, "");
    const b = parseDateValue($("#a-owner").value);
    if (!b) { err(e, "Hãy chọn ngày sinh người đứng ra làm lễ."); return; }
    state.birth = b;
    const lun = solarToLunar(b.d, b.m, b.y);
    const dy = Number(String($("#a-dec").value || "").replace(/\D/g, "")) || null;
    if (dy && (dy < 1850 || dy > todayParts().y)) { err(e, "Năm sinh người mất không hợp lệ."); return; }
    const r = amTrach({ ownerLunarYear: lun.year, deceasedLunarYear: dy, deceasedGender: genderOf("a-gender") || "nam", viewYear: Number($("#a-year").value) });
    const o = r.owner;
    let html = `<section class="card"><h3>Người đứng ra: ${esc(canChiOfYear(lun.year))}, ${o.age} tuổi mụ năm ${o.year}</h3>${flags([{ tone: o.ok ? "good" : "warn", text: o.ok ? "Không phạm Kim lâu, Hoang ốc, Tam tai trong năm này." : `Phạm ${esc(o.bad.join(", "))} (theo tín ngưỡng nên cân nhắc hoặc nhờ người cùng huyết thống không phạm đứng ra).` }])}</section>`;
    if (r.deceased) {
      const d = r.deceased;
      const rel = d.relation.map((x) => ({ tone: { good: "good", bad: "bad", warn: "warn", ok: "ok" }[x.tone] || "ok", text: `<b>${esc(x.kind)}</b> giữa tuổi ${esc(d.ownerChi)} (người đứng ra) và ${esc(d.decChi)} (người mất): ${esc(x.note)}` }));
      html += `<section class="card"><h3>Người mất: ${esc(d.canChi)} · cung ${esc(d.kua.tri)} (${esc(d.kua.group)})</h3>${flags(rel)}
        <h4>Hướng tham khảo cho mộ (theo Bát trạch của người mất)</h4>
        <div class="remedy">${row("Hướng tốt", d.good.map((x) => `<span class="badge good">${esc(x.name)} · ${esc(x.dir)}</span>`).join(" "))}${row("Hướng nên tránh", d.bad.map((x) => `<span class="badge bad">${esc(x.name)} · ${esc(x.dir)}</span>`).join(" "))}</div>
        <p class="hint">Hướng mộ cần cân nhắc cùng thế đất thực tế; xem mục “Những điều cần lưu ý”.</p></section>`;
    }
    $("#a-result").innerHTML = html;
  }

  renderOverview();
  renderDuong();
  renderAm();

  return function onShow(tab) {
    if (tab !== "duongtrach" && tab !== "amtrach") return;
    const sel = tab === "duongtrach" ? "#d-date" : "#a-owner";
    const el = $(sel);
    if (!el.value && state.birth) el.value = toISO(state.birth);
    if (tab === "duongtrach" && state.gender && !ran[tab]) { const g = document.querySelector(`input[name="d-gender"][value="${state.gender}"]`); if (g) g.checked = true; }
    ran[tab] = true;
  };
}
