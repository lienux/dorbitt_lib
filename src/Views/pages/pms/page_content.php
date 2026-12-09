<style>
  :root{
    --navy:#0b2545; --navy-2:#13315c; --blue:#1d4e89;
    --accent:#2ec4b6; --amber:#ff9f1c; --red:#e63946;
    --green:#2a9d8f; --purple:#6d28d9;
    --bg:#f4f6f9; --card:#fff; --line:#e2e8f0;
    --text:#1f2937; --muted:#64748b;
  }
  body{background:var(--bg);font-family:'Segoe UI',system-ui,sans-serif;font-size:14px;color:var(--text);}

  /* ===== TOPBAR ===== */
  .app-topbar{
    background:linear-gradient(135deg,var(--navy),var(--blue));
    color:#fff;padding:0 20px;height:56px;
    display:flex;align-items:center;justify-content:space-between;
    box-shadow:0 2px 8px rgba(0,0,0,.15);
    position:sticky;top:0;z-index:1030;
  }
  .app-topbar .brand{display:flex;align-items:center;gap:12px;}
  .app-topbar .logo{
    width:34px;height:34px;border-radius:8px;background:var(--accent);
    color:var(--navy);display:grid;place-items:center;font-weight:800;font-size:16px;
  }
  .app-topbar h1{font-size:15px;font-weight:700;margin:0;}
  .app-topbar small{display:block;font-size:10.5px;opacity:.75;}
  .app-topbar .right{display:flex;align-items:center;gap:10px;font-size:12px;}
  .role-select{
    background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.25);
    color:#fff;padding:6px 12px;border-radius:20px;font-size:12px;
    font-family:inherit;cursor:pointer;
  }
  .role-select option{color:var(--text);}

  /* ===== BREADCRUMB ===== */
  .app-breadcrumb{font-size:11.5px;color:var(--muted);padding:14px 0 0;}
  .app-breadcrumb a{color:var(--blue);text-decoration:none;}
  .app-breadcrumb a:hover{text-decoration:underline;}
  .app-breadcrumb .sep{color:#cbd5e1;margin:0 4px;}
  .app-breadcrumb .current{color:var(--navy);font-weight:600;}

  /* ===== PAGE HEADER ===== */
  .page-title{font-size:20px;font-weight:800;color:var(--navy);margin:0;}
  .page-title small{display:block;font-size:12px;color:var(--muted);font-weight:400;margin-top:3px;}

  /* ===== CARD ===== */
  .card-app{
    background:#fff;border:1px solid var(--line);border-radius:12px;
    box-shadow:0 1px 3px rgba(0,0,0,.04);margin-bottom:14px;
  }
  .card-app .card-header{
    background:#fff;border-bottom:1px solid var(--line);
    padding:14px 18px;display:flex;align-items:center;justify-content:space-between;
    border-radius:12px 12px 0 0 !important;
  }
  .card-app .card-header h3{
    font-size:13.5px;font-weight:700;color:var(--navy);margin:0;
    display:flex;align-items:center;gap:8px;
  }
  .card-app .card-header h3 .step{
    width:22px;height:22px;border-radius:6px;background:var(--accent);
    color:var(--navy);font-size:11px;display:grid;place-items:center;
    font-weight:800;
  }
  .card-app .card-body{padding:18px;}

  /* ===== BADGE ===== */
  .badge-app{padding:4px 10px;border-radius:20px;font-size:11px;font-weight:700;letter-spacing:.3px;}
  .badge-open{background:#fff3d6;color:#b45309;}
  .badge-progress{background:#dbeafe;color:#1d4e89;}
  .badge-done{background:#d1fae5;color:#047857;}
  .badge-overdue{background:#fee2e2;color:#b91c1c;}
  .badge-review{background:#ede9fe;color:#6d28d9;}
  .badge-critical{background:#fee2e2;color:#b91c1c;}
  .badge-high{background:#fff3d6;color:#b45309;}
  .badge-med{background:#dbeafe;color:#1d4e89;}
  .badge-low{background:#e2e8f0;color:#475569;}

  /* ===== KPI ===== */
  .kpi{
    background:#fff;border:1px solid var(--line);border-radius:12px;
    padding:14px 16px;position:relative;overflow:hidden;height:100%;
  }
  .kpi::after{content:'';position:absolute;top:0;left:0;width:100%;height:3px;background:var(--accent);}
  .kpi.warn::after{background:var(--amber);}
  .kpi.danger::after{background:var(--red);}
  .kpi.ok::after{background:var(--green);}
  .kpi.purple::after{background:var(--purple);}
  .kpi .lbl{
    font-size:10.5px;color:var(--muted);font-weight:700;
    text-transform:uppercase;letter-spacing:.5px;
  }
  .kpi .val{font-size:26px;font-weight:800;color:var(--navy);margin:4px 0 2px;line-height:1.1;}
  .kpi .sub{font-size:11px;color:var(--muted);}

  /* ===== FORM ===== */
  .form-group label{
    font-size:11.5px;font-weight:600;color:var(--muted);margin-bottom:4px;
  }
  .form-group label .req{color:var(--red);}
  .form-control{font-size:12.5px;height:auto;padding:8px 11px;border-color:var(--line);}
  .form-control:focus{border-color:var(--blue);box-shadow:0 0 0 3px rgba(29,78,137,.12);}
  .form-control[readonly]{background:#eef2f7;color:var(--muted);}
  textarea.form-control{min-height:64px;}

  /* ===== CHECKLIST ===== */
  .checklist{border:1px solid var(--line);border-radius:8px;overflow:hidden;}
  .chk-row{
    display:grid;grid-template-columns:2fr 1fr 1fr 60px 60px 1.4fr;
    gap:8px;padding:9px 12px;align-items:center;
    border-bottom:1px solid var(--line);font-size:12px;
  }
  .chk-row:last-child{border-bottom:none;}
  .chk-row.head{
    background:#eef2f7;font-weight:700;color:var(--navy);
    font-size:10.5px;text-transform:uppercase;letter-spacing:.4px;
  }
  .chk-row input[type=checkbox]{width:16px;height:16px;accent-color:var(--green);cursor:pointer;}
  .chk-row .item-name{font-weight:600;}
  .chk-row .item-sub{font-size:10.5px;color:var(--muted);display:block;font-weight:400;}
  .chk-row input[type=text]{padding:4px 7px;font-size:11.5px;border:1px solid var(--line);border-radius:5px;width:100%;}

  /* ===== BUTTONS ===== */
  .btn-app-primary{background:var(--blue);border-color:var(--blue);color:#fff;}
  .btn-app-primary:hover{background:var(--navy-2);border-color:var(--navy-2);color:#fff;}
  .btn-app-accent{background:var(--accent);border-color:var(--accent);color:var(--navy);}
  .btn-app-accent:hover{filter:brightness(.92);color:var(--navy);}

  /* ===== TABLE ===== */
  .table-app{margin:0;font-size:12.5px;}
  .table-app thead th{
    background:#eef2f7;color:var(--navy);text-transform:uppercase;
    font-size:10.5px;letter-spacing:.5px;font-weight:700;
    border-bottom:1px solid var(--line);white-space:nowrap;
  }
  .table-app tbody td{vertical-align:middle;border-top:1px solid var(--line);}
  .table-app tbody tr:hover{background:#f8fafc;}

  /* ===== PROGRESS ===== */
  .progress-app{
    height:6px;background:#e2e8f0;border-radius:3px;overflow:hidden;min-width:70px;
  }
  .progress-app .bar{height:100%;background:var(--accent);border-radius:3px;transition:width .3s;}
  .progress-app .bar.warn{background:var(--amber);}
  .progress-app .bar.danger{background:var(--red);}

  /* ===== SUBTABS ===== */
  .subtabs{
    display:flex;gap:2px;border-bottom:1px solid var(--line);margin-bottom:16px;
    overflow-x:auto;
  }
  .subtab{
    padding:9px 16px;font-size:12.5px;font-weight:600;color:var(--muted);
    background:none;border:none;cursor:pointer;white-space:nowrap;
    border-bottom:2px solid transparent;font-family:inherit;
  }
  .subtab:hover{color:var(--blue);}
  .subtab.active{color:var(--blue);border-bottom-color:var(--accent);}

  .tab-pane{display:none;}
  .tab-pane.active{display:block;animation:fade .25s ease;}
  @keyframes fade{from{opacity:0;transform:translateY(4px);}to{opacity:1;transform:none;}}

  /* ===== WORKFLOW STEPPER ===== */
  .workflow{
    display:flex;align-items:center;justify-content:space-between;
    background:#fff;border:1px solid var(--line);border-radius:12px;
    padding:14px 18px;margin-bottom:16px;overflow-x:auto;
  }
  .wf-step{display:flex;align-items:center;gap:9px;flex-shrink:0;}
  .wf-step .num{
    width:26px;height:26px;border-radius:50%;background:#e2e8f0;
    color:var(--muted);display:grid;place-items:center;
    font-size:11.5px;font-weight:800;
  }
  .wf-step.done .num{background:var(--green);color:#fff;}
  .wf-step.active .num{background:var(--accent);color:var(--navy);}
  .wf-step .txt{font-size:11.5px;font-weight:600;color:var(--muted);}
  .wf-step.active .txt{color:var(--navy);}
  .wf-step.done .txt{color:var(--green);}
  .wf-line{flex:1;height:2px;background:var(--line);margin:0 8px;min-width:20px;}
  .wf-line.done{background:var(--green);}

  /* ===== FILTER BAR ===== */
  .filter-bar{
    display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;
    background:#fff;border:1px solid var(--line);border-radius:10px;
    padding:12px 14px;margin-bottom:14px;
  }
  .filter-bar .form-group{margin:0;flex:0 0 auto;min-width:140px;}
  .filter-bar .form-group.grow{flex:1;min-width:200px;}
  .filter-bar .form-control-sm{font-size:12px;padding:7px 10px;}

  /* ===== DRAWER ===== */
  .drawer-overlay{
    position:fixed;inset:0;background:rgba(11,37,69,.45);
    display:none;z-index:1040;backdrop-filter:blur(2px);
  }
  .drawer-overlay.show{display:block;}
  .drawer{
    position:fixed;top:0;right:-540px;width:540px;max-width:94vw;height:100%;
    background:#fff;z-index:1050;transition:right .3s ease;
    display:flex;flex-direction:column;box-shadow:-8px 0 30px rgba(0,0,0,.2);
  }
  .drawer.show{right:0;}
  .drawer-head{
    padding:16px 20px;background:linear-gradient(135deg,var(--navy),var(--blue));
    color:#fff;display:flex;justify-content:space-between;align-items:flex-start;
  }
  .drawer-head h3{font-size:14.5px;margin:0;}
  .drawer-head small{font-size:11.5px;opacity:.85;display:block;margin-top:2px;}
  .drawer-body{padding:18px 20px;overflow-y:auto;flex:1;}
  .drawer .kv{
    display:flex;justify-content:space-between;padding:8px 0;
    border-bottom:1px dashed var(--line);font-size:12.5px;
  }
  .drawer .kv .k{color:var(--muted);font-weight:600;}
  .drawer .kv .v{font-weight:600;color:var(--navy);text-align:right;}

  /* ===== TIMELINE ===== */
  .timeline{position:relative;padding-left:22px;margin-top:10px;}
  .timeline::before{
    content:'';position:absolute;left:6px;top:4px;bottom:4px;
    width:2px;background:var(--line);
  }
  .tl-item{position:relative;padding-bottom:16px;}
  .tl-item::before{
    content:'';position:absolute;left:-22px;top:3px;
    width:12px;height:12px;border-radius:50%;
    background:#fff;border:3px solid var(--accent);
  }
  .tl-item.done::before{background:var(--green);border-color:var(--green);}
  .tl-item.pending::before{background:#fff;border-color:var(--amber);}
  .tl-item .tl-title{font-weight:700;font-size:12.5px;color:var(--navy);}
  .tl-item .tl-time{font-size:10.5px;color:var(--muted);margin-bottom:2px;}
  .tl-item .tl-desc{font-size:12px;color:#475569;}

  /* ===== HINT ===== */
  .hint{
    background:#eff6ff;border-left:3px solid var(--blue);
    padding:10px 14px;border-radius:0 8px 8px 0;font-size:11.5px;
    color:#1e3a5f;margin-top:12px;
  }
  .hint.warn{background:#fffbeb;border-left-color:var(--amber);color:#78350f;}
  .hint.danger{background:#fef2f2;border-left-color:var(--red);color:#7f1d1d;}

  /* ===== TOAST ===== */
  .toast-app{
    position:fixed;bottom:24px;right:24px;background:var(--navy);
    color:#fff;padding:12px 18px;border-radius:9px;font-size:12.5px;
    box-shadow:0 8px 24px rgba(0,0,0,.25);z-index:1060;
    display:flex;align-items:center;gap:8px;
    transform:translateY(120%);transition:transform .3s ease;
  }
  .toast-app.show{transform:none;}
  .toast-app i{color:var(--accent);}

  .empty-state{text-align:center;padding:36px 20px;color:#94a3b8;font-size:12.5px;}
  .empty-state i{font-size:36px;display:block;margin-bottom:10px;opacity:.5;}

  .hidden{display:none !important;}
</style>
</head>
<body>

<div class="" style="">
  <!-- ============================================================ -->
  <!-- PAGE 1: LIST DATA ========================================== -->
  <!-- ============================================================ -->
  <div id="pageList">

    <div class="d-flex justify-content-between align-items-start flex-wrap mt-3 mb-3">
      <div>
        <h2 class="page-title">
          🚢 Planned Maintenance System (PMS)
          <small>Modul: <strong>Maintenance & Asset Management → Vessel Maintenance → PMS</strong> · Alur: KKM Input → HO Verifikasi → Superintendent Approval → Audit ISM</small>
        </h2>
      </div>
      <div class="mt-2 mt-md-0">
        <button class="btn btn-outline-secondary btn-sm mr-1" id="btnExport">
          <i class="fas fa-download"></i> Export
        </button>
        <button class="btn btn-app-primary btn-sm" id="btnNewForm">
          <i class="fas fa-plus"></i> Buat Laporan PMS Baru
        </button>
      </div>
    </div>

    <!-- WORKFLOW STEPPER -->
    <div class="workflow">
      <div class="wf-step done"><div class="num">✓</div><div class="txt">Input KKM</div></div>
      <div class="wf-line done"></div>
      <div class="wf-step active"><div class="num">2</div><div class="txt">Verifikasi HO Teknik</div></div>
      <div class="wf-line"></div>
      <div class="wf-step"><div class="num">3</div><div class="txt">Approval Superintendent</div></div>
      <div class="wf-line"></div>
      <div class="wf-step"><div class="num">4</div><div class="txt">Audit ISM / Class</div></div>
    </div>

    <!-- SUBTABS -->
    <div class="subtabs">
      <button class="subtab active" data-pane="verify">✅ Verifikasi HO Teknik</button>
      <button class="subtab" data-pane="approve">👔 Approval Superintendent</button>
      <button class="subtab" data-pane="history">📜 History & Audit Trail</button>
      <button class="subtab" data-pane="analytics">📊 Analytics (MTBF, MTTR)</button>
    </div>

    <!-- ============================================================ -->
    <!-- PANE: VERIFIKASI HO ======================================== -->
    <!-- ============================================================ -->
    <div class="tab-pane active" id="pane-verify">

      <div class="row mb-3">
        <div class="col-6 col-md-3 mb-2">
          <div class="kpi ok">
            <div class="lbl">Laporan Masuk Bulan Ini</div>
            <div class="val">128</div>
            <div class="sub">↑ 12% dari bulan lalu</div>
          </div>
        </div>
        <div class="col-6 col-md-3 mb-2">
          <div class="kpi warn">
            <div class="lbl">Menunggu Verifikasi HO</div>
            <div class="val">14</div>
            <div class="sub">Perlu ditinjau</div>
          </div>
        </div>
        <div class="col-6 col-md-3 mb-2">
          <div class="kpi danger">
            <div class="lbl">Overdue</div>
            <div class="val">7</div>
            <div class="sub">Perlu eskalasi</div>
          </div>
        </div>
        <div class="col-6 col-md-3 mb-2">
          <div class="kpi purple">
            <div class="lbl">Compliance PMS</div>
            <div class="val">92%</div>
            <div class="sub">Target ≥ 95% (ISM)</div>
          </div>
        </div>
      </div>

      <div class="filter-bar">
        <div class="form-group grow">
          <label>🔍 Cari Kapal / Kode / Peralatan</label>
          <input type="text" class="form-control form-control-sm" id="filterSearch" placeholder="cari...">
        </div>
        <div class="form-group">
          <label>Status</label>
          <select class="form-control form-control-sm" id="filterStatus">
            <option value="">Semua</option>
            <option>Open</option>
            <option>In Progress</option>
            <option>Selesai</option>
            <option>Overdue</option>
          </select>
        </div>
        <div class="form-group">
          <label>Prioritas</label>
          <select class="form-control form-control-sm" id="filterPrioritas">
            <option value="">Semua</option>
            <option>Tinggi</option>
            <option>Kritis</option>
            <option>Sedang</option>
            <option>Rendah</option>
          </select>
        </div>
        <div class="form-group">
          <label>Kapal</label>
          <select class="form-control form-control-sm" id="filterKapal">
            <option value="">Semua Kapal</option>
            <option>MV Samudra Jaya</option>
            <option>MV Bahari Nusantara</option>
            <option>MT Karya Pacific</option>
          </select>
        </div>
        <div class="form-group">
          <button class="btn btn-outline-secondary btn-sm" id="btnResetFilter">
            <i class="fas fa-redo"></i> Reset
          </button>
        </div>
      </div>

      <div class="card-app">
        <div class="card-header">
          <h3><i class="fas fa-list"></i> Daftar Laporan PMS</h3>
          <span class="badge-app badge-info" id="listCount">0 laporan</span>
        </div>
        <div class="table-responsive">
          <table class="table table-app table-hover mb-0">
            <thead>
              <tr>
                <th>Kode</th><th>Kapal</th><th>Peralatan</th><th>Jenis</th>
                <th>Prioritas</th><th>Progress</th><th>Status</th><th>Target</th><th class="text-center">Aksi</th>
              </tr>
            </thead>
            <tbody id="reportBody"></tbody>
          </table>
        </div>
        <div class="card-body pt-2">
          <div class="hint">
            🏢 <strong>Tim Teknik HO</strong> memverifikasi laporan, memberi komentar, menyetujui, atau mengeskalasi ke <em>Superintendent / Fleet Manager</em>. Hasil verifikasi menjadi bagian dari <strong>PMS History & Audit Trail</strong> untuk ISM Code & Class Survey.
          </div>
        </div>
      </div>
    </div>

    <!-- ============================================================ -->
    <!-- PANE: APPROVAL SUPERINTENDENT ============================= -->
    <!-- ============================================================ -->
    <div class="tab-pane" id="pane-approve">
      <div class="card-app">
        <div class="card-header">
          <h3>👔 Approval Superintendent / Fleet Manager</h3>
          <span class="badge-app badge-review">3 Menunggu Approval</span>
        </div>
        <div class="card-body">
          <div class="hint warn">
            ⚠️ Laporan dengan prioritas <strong>Kritis</strong> atau <strong>Overdue</strong> wajib mendapat approval Superintendent sebelum ditutup. Approval ini menjadi bukti kepatuhan <strong>ISM Code Section 10</strong> (Maintenance).
          </div>
          <div class="table-responsive mt-3">
            <table class="table table-app table-hover mb-0">
              <thead>
                <tr>
                  <th>Kode</th><th>Kapal</th><th>Peralatan</th><th>Prioritas</th>
                  <th>Diverifikasi HO</th><th>Status</th><th class="text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>PMS-SJ-2026-0139</strong></td>
                  <td>MV Samudra Jaya</td>
                  <td>ME No.1 — MAN B&W</td>
                  <td><span class="badge-app badge-high">Tinggi</span></td>
                  <td>✓ 2 hari lalu</td>
                  <td><span class="badge-app badge-progress">Menunggu</span></td>
                  <td class="text-center">
                    <button class="btn btn-app-accent btn-sm btn-approve">Approve</button>
                    <button class="btn btn-outline-secondary btn-sm btn-comment">Komentar</button>
                  </td>
                </tr>
                <tr>
                  <td><strong>PMS-BN-2026-0088</strong></td>
                  <td>MV Bahari Nusantara</td>
                  <td>Boiler — Auxiliary</td>
                  <td><span class="badge-app badge-critical">Kritis</span></td>
                  <td>✓ 1 hari lalu</td>
                  <td><span class="badge-app badge-overdue">Overdue</span></td>
                  <td class="text-center">
                    <button class="btn btn-app-accent btn-sm btn-approve">Approve</button>
                    <button class="btn btn-danger btn-sm btn-escalate">Eskalasi</button>
                  </td>
                </tr>
                <tr>
                  <td><strong>PMS-KP-2026-0056</strong></td>
                  <td>MT Karya Pacific</td>
                  <td>Main Engine No.2</td>
                  <td><span class="badge-app badge-critical">Kritis</span></td>
                  <td>✓ 3 hari lalu</td>
                  <td><span class="badge-app badge-overdue">Overdue</span></td>
                  <td class="text-center">
                    <button class="btn btn-app-accent btn-sm btn-approve">Approve</button>
                    <button class="btn btn-danger btn-sm btn-escalate">Eskalasi</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- ============================================================ -->
    <!-- PANE: HISTORY & AUDIT TRAIL =============================== -->
    <!-- ============================================================ -->
    <div class="tab-pane" id="pane-history">
      <div class="card-app">
        <div class="card-header">
          <h3>📜 PMS History & Audit Trail</h3>
          <span class="badge-app badge-done">Audit-Ready</span>
        </div>
        <div class="card-body">
          <div class="hint">
            📋 Semua perubahan status, komentar, dan approval tercatat otomatis. Data ini dapat diekspor sebagai bukti audit <strong>ISM Code</strong>, <strong>Class Survey (CCS/BV/DNV)</strong>, dan <strong>PSC Inspection</strong>.
          </div>
          <div class="timeline mt-3">
            <div class="tl-item done">
              <div class="tl-title">PMS-SJ-2026-0140 · Selesai</div>
              <div class="tl-time">10 Des 2026 · 14:30 WIB</div>
              <div class="tl-desc">Laporan disetujui Superintendent. Aux Engine No.2 selesai PM 500RH.</div>
            </div>
            <div class="tl-item done">
              <div class="tl-title">PMS-SJ-2026-0139 · Verifikasi HO</div>
              <div class="tl-time">09 Des 2026 · 09:40 WIB</div>
              <div class="tl-desc">Tim Teknik HO memverifikasi data. Diteruskan ke Superintendent.</div>
            </div>
            <div class="tl-item done">
              <div class="tl-title">PMS-SJ-2026-0139 · Submit KKM</div>
              <div class="tl-time">08 Des 2026 · 08:15 WIB</div>
              <div class="tl-desc">KKM input checklist harian dan temuan dari kapal.</div>
            </div>
            <div class="tl-item pending">
              <div class="tl-title">PMS-BN-2026-0088 · Menunggu Eskalasi</div>
              <div class="tl-time">—</div>
              <div class="tl-desc">Overdue 4 hari. Perlu keputusan Superintendent.</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ============================================================ -->
    <!-- PANE: ANALYTICS ============================================ -->
    <!-- ============================================================ -->
    <div class="tab-pane" id="pane-analytics">
      <div class="row mb-3">
        <div class="col-6 col-md-3 mb-2">
          <div class="kpi ok">
            <div class="lbl">MTBF</div>
            <div class="val">412h</div>
            <div class="sub">Mean Time Between Failures</div>
          </div>
        </div>
        <div class="col-6 col-md-3 mb-2">
          <div class="kpi warn">
            <div class="lbl">MTTR</div>
            <div class="val">6.8h</div>
            <div class="sub">Mean Time To Repair</div>
          </div>
        </div>
        <div class="col-6 col-md-3 mb-2">
          <div class="kpi purple">
            <div class="lbl">OEE</div>
            <div class="val">87%</div>
            <div class="sub">Overall Equipment Effectiveness</div>
          </div>
        </div>
        <div class="col-6 col-md-3 mb-2">
          <div class="kpi danger">
            <div class="lbl">Downtime Bulan Ini</div>
            <div class="val">42h</div>
            <div class="sub">↓ 8% vs bulan lalu</div>
          </div>
        </div>
      </div>

      <div class="card-app">
        <div class="card-header">
          <h3>📊 Equipment Health Score</h3>
          <span class="badge-app badge-done">Real-time</span>
        </div>
        <div class="table-responsive">
          <table class="table table-app table-hover mb-0">
            <thead>
              <tr><th>Peralatan</th><th>Kapal</th><th>Health Score</th><th>Status</th><th>Last PM</th><th>Next PM</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>ME No.1 — MAN B&W</td><td>MV Samudra Jaya</td>
                <td>
                  <div class="d-flex align-items-center" style="gap:8px;">
                    <div class="progress-app flex-grow-1"><div class="bar" style="width:92%"></div></div>
                    <b>92%</b>
                  </div>
                </td>
                <td><span class="badge-app badge-done">Sehat</span></td>
                <td>08 Des 2026</td><td>15 Des 2026</td>
              </tr>
              <tr>
                <td>Aux Engine No.2</td><td>MV Samudra Jaya</td>
                <td>
                  <div class="d-flex align-items-center" style="gap:8px;">
                    <div class="progress-app flex-grow-1"><div class="bar warn" style="width:78%"></div></div>
                    <b>78%</b>
                  </div>
                </td>
                <td><span class="badge-app badge-progress">Perhatian</span></td>
                <td>10 Des 2026</td><td>20 Des 2026</td>
              </tr>
              <tr>
                <td>Boiler — Auxiliary</td><td>MV Bahari Nusantara</td>
                <td>
                  <div class="d-flex align-items-center" style="gap:8px;">
                    <div class="progress-app flex-grow-1"><div class="bar danger" style="width:45%"></div></div>
                    <b>45%</b>
                  </div>
                </td>
                <td><span class="badge-app badge-overdue">Kritis</span></td>
                <td>01 Des 2026</td><td>05 Des 2026</td>
              </tr>
              <tr>
                <td>Main Engine No.2</td><td>MT Karya Pacific</td>
                <td>
                  <div class="d-flex align-items-center" style="gap:8px;">
                    <div class="progress-app flex-grow-1"><div class="bar danger" style="width:38%"></div></div>
                    <b>38%</b>
                  </div>
                </td>
                <td><span class="badge-app badge-overdue">Kritis</span></td>
                <td>28 Nov 2026</td><td>01 Des 2026</td>
              </tr>
              <tr>
                <td>Purifier No.1</td><td>MV Bahari Nusantara</td>
                <td>
                  <div class="d-flex align-items-center" style="gap:8px;">
                    <div class="progress-app flex-grow-1"><div class="bar warn" style="width:68%"></div></div>
                    <b>68%</b>
                  </div>
                </td>
                <td><span class="badge-app badge-med">Perhatian</span></td>
                <td>05 Des 2026</td><td>20 Des 2026</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="card-body pt-2">
          <div class="hint">
            📊 Analytics ini terhubung ke modul <strong>Maintenance Analytics</strong> (MTBF, MTTR, OEE, Availability, Downtime Analysis, Equipment Health Score) — sub-modul dari <strong>Maintenance & Asset Management</strong>.
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- ============================================================ -->
  <!-- PAGE 2: FORM INPUT (hidden by default) ==================== -->
  <!-- ============================================================ -->
  <div id="pageForm" class="hidden">

    <div class="d-flex justify-content-between align-items-start flex-wrap mt-3 mb-3">
      <div>
        <h2 class="page-title">
          ➕ Buat Laporan PMS Baru
          <small>Isi informasi laporan, data peralatan, checklist pekerjaan, dan temuan</small>
        </h2>
      </div>
      <div class="mt-2 mt-md-0">
        <button class="btn btn-outline-secondary btn-sm" id="btnBatalTop">
          <i class="fas fa-arrow-left"></i> Kembali
        </button>
      </div>
    </div>

    <form id="formPMS" novalidate>

      <!-- SECTION 1 -->
      <div class="card-app">
        <div class="card-header">
          <h3><span class="step">1</span> Informasi Laporan PMS</h3>
          <span class="badge-app badge-progress">Draft</span>
        </div>
        <div class="card-body">
          <div class="row">
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>Kode Laporan <span class="req">*</span></label>
                <input type="text" class="form-control" id="kodeLaporan" readonly>
              </div>
            </div>
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>Nama Kapal <span class="req">*</span></label>
                <select class="form-control" id="pilihKapal" required>
                  <option value="MV Samudra Jaya">MV Samudra Jaya</option>
                  <option value="MV Bahari Nusantara">MV Bahari Nusantara</option>
                  <option value="MT Karya Pacific">MT Karya Pacific</option>
                </select>
              </div>
            </div>
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>Tanggal Laporan <span class="req">*</span></label>
                <input type="date" class="form-control" id="tglLaporan" required>
              </div>
            </div>
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>Voyage / Pelayaran</label>
                <input type="text" class="form-control" id="voyage" placeholder="cth: Jakarta → Surabaya">
              </div>
            </div>
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>KKM (Input By) <span class="req">*</span></label>
                <input type="text" class="form-control" value="Ir. Bambang S., M.Mar.E" readonly>
              </div>
            </div>
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>Posisi</label>
                <input type="text" class="form-control" value="Kepala Kamar Mesin" readonly>
              </div>
            </div>
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>Referensi IJO (jika ada)</label>
                <input type="text" class="form-control" id="ijoRef" placeholder="IJO-2026-XXXX">
              </div>
            </div>
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>Status</label>
                <select class="form-control" id="statusLaporan">
                  <option value="draft">Draft</option>
                  <option value="submitted" selected>Submitted ke HO</option>
                  <option value="review">Dalam Review HO</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 2 -->
      <div class="card-app">
        <div class="card-header">
          <h3><span class="step">2</span> Data Peralatan & Jadwal PM</h3>
        </div>
        <div class="card-body">
          <div class="row">
            <div class="col-md-4 col-sm-6">
              <div class="form-group">
                <label>Kategori Peralatan <span class="req">*</span></label>
                <select class="form-control" id="kategoriAlat">
                  <option>Main Engine</option>
                  <option>Auxiliary Engine / Generator</option>
                  <option>Boiler</option>
                  <option>Pompa & Piping</option>
                  <option>Purifier / Separator</option>
                  <option>Steering Gear</option>
                  <option>Electrical & Automation</option>
                  <option>Deck Machinery</option>
                </select>
              </div>
            </div>
            <div class="col-md-4 col-sm-6">
              <div class="form-group">
                <label>Tag / Nama Peralatan <span class="req">*</span></label>
                <input type="text" class="form-control" id="namaAlat" placeholder="cth: ME No.1 — MAN B&W 6S50MC">
              </div>
            </div>
            <div class="col-md-4 col-sm-6">
              <div class="form-group">
                <label>Running Hours (RH)</label>
                <input type="number" class="form-control" id="rh" placeholder="cth: 12450">
              </div>
            </div>
            <div class="col-md-4 col-sm-6">
              <div class="form-group">
                <label>Jenis Pemeliharaan <span class="req">*</span></label>
                <select class="form-control" id="jenisMaint">
                  <option>Preventive (Terjadwal)</option>
                  <option>Condition-Based</option>
                  <option>Corrective</option>
                  <option>Overhaul / Major Inspection</option>
                </select>
              </div>
            </div>
            <div class="col-md-4 col-sm-6">
              <div class="form-group">
                <label>Interval PM</label>
                <select class="form-control" id="interval">
                  <option>Harian</option>
                  <option>Mingguan</option>
                  <option>Bulanan</option>
                  <option>3 Bulanan</option>
                  <option>6 Bulanan</option>
                  <option>Tahunan</option>
                  <option>Berdasarkan RH</option>
                </select>
              </div>
            </div>
            <div class="col-md-4 col-sm-6">
              <div class="form-group">
                <label>Prioritas</label>
                <select class="form-control" id="prioritas">
                  <option>Rendah</option>
                  <option selected>Sedang</option>
                  <option>Tinggi</option>
                  <option>Kritis</option>
                </select>
              </div>
            </div>
            <div class="col-md-4 col-sm-6">
              <div class="form-group">
                <label>Target Selesai</label>
                <input type="date" class="form-control" id="targetSelesai">
              </div>
            </div>
            <div class="col-md-4 col-sm-6">
              <div class="form-group">
                <label>Template Checklist (dari HO)</label>
                <select class="form-control" id="template">
                  <option>ME-Daily-Check-v3</option>
                  <option>ME-500RH-Service</option>
                  <option>AE-Monthly-Check</option>
                  <option>Boiler-Annual-Overhaul</option>
                </select>
              </div>
            </div>
            <div class="col-md-4 col-sm-6">
              <div class="form-group">
                <label>Technician / Pelaksana</label>
                <input type="text" class="form-control" id="teknisi" placeholder="cth: Masinis II — A. Wijaya">
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 3 -->
      <div class="card-app">
        <div class="card-header">
          <h3><span class="step">3</span> Checklist Pekerjaan (PM Checklist)</h3>
          <button type="button" class="btn btn-outline-secondary btn-sm" id="btnAddItem">
            <i class="fas fa-plus"></i> Item
          </button>
        </div>
        <div class="card-body">
          <div class="checklist">
            <div class="chk-row head">
              <div>Item Pekerjaan</div>
              <div>Standar</div>
              <div>Hasil</div>
              <div>OK</div>
              <div>NOK</div>
              <div>Keterangan</div>
            </div>
            <div class="chk-row">
              <div><span class="item-name">Cek level oli & kebocoran</span><span class="item-sub">ME lub oil system</span></div>
              <div>Min–Max mark</div>
              <div><input type="text" placeholder="Normal"></div>
              <div class="text-center"><input type="checkbox" class="chk-ok"></div>
              <div class="text-center"><input type="checkbox" class="chk-nok"></div>
              <div><input type="text" placeholder="-"></div>
            </div>
            <div class="chk-row">
              <div><span class="item-name">Bersihkan filter udara</span><span class="item-sub">Air intake filter</span></div>
              <div>Visual bersih</div>
              <div><input type="text" placeholder="Bersih"></div>
              <div class="text-center"><input type="checkbox" class="chk-ok"></div>
              <div class="text-center"><input type="checkbox" class="chk-nok"></div>
              <div><input type="text" placeholder="-"></div>
            </div>
            <div class="chk-row">
              <div><span class="item-name">Uji tekanan & suhu kerja</span><span class="item-sub">Operating parameter</span></div>
              <div>Sesuai manual</div>
              <div><input type="text" placeholder="3.2 bar / 78°C"></div>
              <div class="text-center"><input type="checkbox" class="chk-ok"></div>
              <div class="text-center"><input type="checkbox" class="chk-nok"></div>
              <div><input type="text" placeholder="-"></div>
            </div>
            <div class="chk-row">
              <div><span class="item-name">Cek getaran & suara abnormal</span><span class="item-sub">Vibration monitoring</span></div>
              <div>&lt; 4.5 mm/s</div>
              <div><input type="text" placeholder="2.8 mm/s"></div>
              <div class="text-center"><input type="checkbox" class="chk-ok"></div>
              <div class="text-center"><input type="checkbox" class="chk-nok"></div>
              <div><input type="text" placeholder="-"></div>
            </div>
            <div class="chk-row">
              <div><span class="item-name">Oil sampling & analisa</span><span class="item-sub">Lubricant analysis</span></div>
              <div>Sesuai interval</div>
              <div><input type="text" placeholder="Sample dikirim lab"></div>
              <div class="text-center"><input type="checkbox" class="chk-ok"></div>
              <div class="text-center"><input type="checkbox" class="chk-nok"></div>
              <div><input type="text" placeholder="-"></div>
            </div>
          </div>
          <div class="hint">
            💡 Checklist dimuat otomatis dari <strong>Maintenance Master Data → Checklist Template</strong> sesuai Template yang dipilih. Setiap item dapat dilacak untuk audit ISM Code.
          </div>
        </div>
      </div>

      <!-- SECTION 4 -->
      <div class="card-app">
        <div class="card-header">
          <h3><span class="step">4</span> Temuan, Tindakan & Rekomendasi</h3>
        </div>
        <div class="card-body">
          <div class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label>Temuan / Defect</label>
                <textarea class="form-control" id="temuan" placeholder="cth: Ditemukan kebocoran minor pada flange pipa pendingin..."></textarea>
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Tindakan yang Dilakukan</label>
                <textarea class="form-control" id="tindakan" placeholder="cth: Pengencangan baut flange & penggantian gasket..."></textarea>
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Suku Cadang Terpakai (Spare Part)</label>
                <textarea class="form-control" id="sparepart" placeholder="cth: Gasket 2 pcs, O-ring 1 set"></textarea>
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Rekomendasi untuk HO</label>
                <textarea class="form-control" id="rekomendasi" placeholder="cth: Perlu penggantian flange pada docking berikutnya..."></textarea>
              </div>
            </div>
            <div class="col-md-4">
              <div class="form-group">
                <label>Status Pekerjaan</label>
                <select class="form-control" id="statusPekerjaan">
                  <option value="open">Open</option>
                  <option value="progress" selected>In Progress</option>
                  <option value="done">Selesai</option>
                  <option value="overdue">Overdue</option>
                </select>
              </div>
            </div>
            <div class="col-md-4">
              <div class="form-group">
                <label>Lampiran Foto / Dokumen</label>
                <input type="file" class="form-control-file" id="lampiran">
              </div>
            </div>
            <div class="col-md-4">
              <div class="form-group">
                <label>Catatan Tambahan</label>
                <input type="text" class="form-control" placeholder="cth: Perlu verifikasi HO">
              </div>
            </div>
          </div>

          <div class="d-flex justify-content-end mt-3" style="gap:8px;">
            <button type="button" class="btn btn-outline-secondary btn-sm" id="btnBatalBottom">
              Batal
            </button>
            <button type="button" class="btn btn-outline-secondary btn-sm" id="btnDraft">
              <i class="fas fa-save"></i> Simpan Draft
            </button>
            <button type="submit" class="btn btn-app-primary btn-sm">
              <i class="fas fa-paper-plane"></i> Submit ke HO
            </button>
          </div>
        </div>
      </div>
    </form>
  </div>
</div>

<!-- ================= DRAWER ================= -->
<div class="drawer-overlay" id="drawerOverlay"></div>
<div class="drawer" id="drawer">
  <div class="drawer-head">
    <div>
      <h3 id="dTitle">Detail Laporan</h3>
      <small id="dSub">—</small>
    </div>
    <button class="btn btn-sm text-white" style="background:rgba(255,255,255,.15);" id="btnCloseDrawer">
      <i class="fas fa-times"></i>
    </button>
  </div>
  <div class="drawer-body" id="drawerBody"></div>
</div>

<!-- ================= TOAST ================= -->
<div class="toast-app" id="toastApp">
  <i class="fas fa-check-circle"></i>
  <span id="toastMsg">Tersimpan</span>
</div>

<!-- jQuery 3.6 & Bootstrap 4.6 JS -->
<script src="https://code.jquery.com/jquery-3.6.4.min.js"></script>

<script>
$(function() {

  /* ============================================================
     STATE
     ============================================================ */
  let reports = [
    { kode:'PMS-SJ-2026-0139', kapal:'MV Samudra Jaya',     alat:'ME No.1 — MAN B&W 6S50MC',  jenis:'Preventive',      prioritas:'Tinggi', status:'In Progress', progress:65, target:'2026-12-15', teknisi:'Masinis II — A. Wijaya' },
    { kode:'PMS-SJ-2026-0140', kapal:'MV Samudra Jaya',     alat:'Aux Engine No.2',           jenis:'Preventive',      prioritas:'Sedang', status:'Selesai',     progress:100, target:'2026-12-10', teknisi:'Masinis III — R. Santoso' },
    { kode:'PMS-BN-2026-0088', kapal:'MV Bahari Nusantara', alat:'Boiler — Auxiliary',        jenis:'Corrective',      prioritas:'Kritis', status:'Overdue',     progress:35, target:'2026-12-05', teknisi:'Masinis I — D. Pratama' },
    { kode:'PMS-BN-2026-0089', kapal:'MV Bahari Nusantara', alat:'Purifier No.1',             jenis:'Condition-Based', prioritas:'Rendah', status:'Open',        progress:10, target:'2026-12-20', teknisi:'—' },
    { kode:'PMS-KP-2026-0055', kapal:'MT Karya Pacific',    alat:'Steering Gear — Hydraulic', jenis:'Preventive',      prioritas:'Tinggi', status:'In Progress', progress:50, target:'2026-12-18', teknisi:'Masinis II — B. Hartono' },
    { kode:'PMS-KP-2026-0056', kapal:'MT Karya Pacific',    alat:'Main Engine No.2',          jenis:'Overhaul',        prioritas:'Kritis', status:'Overdue',     progress:15, target:'2026-12-01', teknisi:'Masinis I — S. Kurnia' }
  ];

  let toastTimer;

  /* ============================================================
     UTILS
     ============================================================ */
  function showToast(msg) {
    $('#toastMsg').text(msg);
    $('#toastApp').addClass('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $('#toastApp').removeClass('show'), 2800);
  }

  /* ============================================================
     INIT DATE
     ============================================================ */
  $('#tglLaporan').val(new Date().toISOString().split('T')[0]);

  /* ============================================================
     ROLE SWITCH
     ============================================================ */
  $('#roleSelect').on('change', function() {
    const role = $(this).val();
    const names = {
      kkm:   'Ir. Bambang S. (KKM)',
      ho:    'Tim Teknik HO',
      super: 'Superintendent'
    };
    const msgs = {
      kkm:   '👨‍✈️ Mode KKM — Input Laporan Aktif',
      ho:    '🏢 Mode Tim Teknik HO — Verifikasi Aktif',
      super: '👔 Mode Superintendent — Approval Aktif'
    };
    $('#userName').text(names[role]);
    showToast(msgs[role]);
  });

  /* ============================================================
     SUBTABS
     ============================================================ */
  $(document).on('click', '.subtab', function() {
    const pane = $(this).data('pane');
    $('.subtab').removeClass('active');
    $(this).addClass('active');
    $('.tab-pane').removeClass('active');
    $('#pane-' + pane).addClass('active');
  });

  /* ============================================================
     CHECKBOX MUTEX (OK / NOK)
     ============================================================ */
  $(document).on('change', '.chk-ok', function() {
    if ($(this).prop('checked')) {
      $(this).closest('.chk-row').find('.chk-nok').prop('checked', false);
    }
  });
  $(document).on('change', '.chk-nok', function() {
    if ($(this).prop('checked')) {
      $(this).closest('.chk-row').find('.chk-ok').prop('checked', false);
    }
  });

  /* ============================================================
     TOMBOL HEADER
     ============================================================ */
  $('#btnExport').on('click', () => showToast('📥 Export laporan ke Excel'));
  $('#btnAddItem').on('click', () => showToast('➕ Tambah item checklist'));
  $('#btnDraft').on('click', () => showToast('💾 Draft disimpan lokal'));

  /* ============================================================
     OPEN / CLOSE FORM
     ============================================================ */
  function generateKode() {
    const year = new Date().getFullYear();
    const rand = String(Math.floor(Math.random() * 9000) + 1000);
    return 'PMS-SJ-' + year + '-' + rand;
  }

  function openForm() {
    $('#pageList').addClass('hidden');
    $('#pageForm').removeClass('hidden');

    // Reset form
    $('#kodeLaporan').val(generateKode());
    $('#tglLaporan').val(new Date().toISOString().split('T')[0]);
    $('#pilihKapal').val('MV Samudra Jaya');
    $('#voyage').val('');
    $('#ijoRef').val('');
    $('#statusLaporan').val('submitted');
    $('#kategoriAlat').val('Main Engine');
    $('#namaAlat').val('');
    $('#rh').val('');
    $('#jenisMaint').val('Preventive (Terjadwal)');
    $('#interval').val('Harian');
    $('#prioritas').val('Sedang');
    $('#targetSelesai').val('');
    $('#template').val('ME-Daily-Check-v3');
    $('#teknisi').val('');
    $('#temuan').val('');
    $('#tindakan').val('');
    $('#sparepart').val('');
    $('#rekomendasi').val('');
    $('#statusPekerjaan').val('progress');
    $('#lampiran').val('');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeForm() {
    if (!confirm('Yakin ingin membatalkan? Data yang belum disimpan akan hilang.')) return;
    $('#pageForm').addClass('hidden');
    $('#pageList').removeClass('hidden');
  }

  $('#btnNewForm').on('click', openForm);
  $('#btnBatalTop, #btnBatalBottom').on('click', closeForm);

  /* ============================================================
     SUBMIT FORM
     ============================================================ */
  $('#formPMS').on('submit', function(e) {
    e.preventDefault();

    const namaAlat = $('#namaAlat').val().trim();
    if (!namaAlat) { showToast('⚠️ Nama peralatan wajib diisi'); return; }

    const data = {
      kode:      $('#kodeLaporan').val(),
      kapal:     $('#pilihKapal').val(),
      alat:      namaAlat,
      jenis:     $('#jenisMaint').val().split(' ')[0],
      prioritas: $('#prioritas').val(),
      status:    'Open',
      progress:  20,
      target:    $('#targetSelesai').val() || '-',
      teknisi:   $('#teknisi').val() || '—'
    };

    reports.unshift(data);
    renderTable();

    // Kembali ke list + pindah ke tab verify
    $('#pageForm').addClass('hidden');
    $('#pageList').removeClass('hidden');

    $('.subtab').removeClass('active');
    $('.subtab[data-pane="verify"]').addClass('active');
    $('.tab-pane').removeClass('active');
    $('#pane-verify').addClass('active');

    showToast('📤 Laporan dikirim ke HO — menunggu verifikasi');
  });

  /* ============================================================
     RENDER TABLE (VERIFIKASI HO)
     ============================================================ */
  function renderTable() {
    const q  = $('#filterSearch').val().toLowerCase();
    const st = $('#filterStatus').val();
    const pr = $('#filterPrioritas').val();
    const kp = $('#filterKapal').val();

    const filtered = reports.filter(r => {
      const matchQ = !q ||
        r.kapal.toLowerCase().includes(q) ||
        r.kode.toLowerCase().includes(q) ||
        r.alat.toLowerCase().includes(q);
      return matchQ &&
        (!st || r.status === st) &&
        (!pr || r.prioritas === pr) &&
        (!kp || r.kapal === kp);
    });

    $('#listCount').text(filtered.length + ' laporan');

    const $body = $('#reportBody').empty();

    if (filtered.length === 0) {
      $body.append(`
        <tr><td colspan="9">
          <div class="empty-state">
            <i class="fas fa-inbox"></i>
            Tidak ada laporan yang cocok.
          </div>
        </td></tr>
      `);
      return;
    }

    filtered.forEach(r => {
      const badgeCls = {
        'Open':        'badge-open',
        'In Progress': 'badge-progress',
        'Selesai':     'badge-done',
        'Overdue':     'badge-overdue'
      }[r.status] || 'badge-open';

      const prioCls = {
        'Tinggi': 'badge-high',
        'Kritis': 'badge-critical',
        'Sedang': 'badge-med',
        'Rendah': 'badge-low'
      }[r.prioritas] || 'badge-med';

      const barCls = r.progress >= 100 ? '' : r.progress < 40 ? 'danger' : 'warn';
      const idx = reports.indexOf(r);

      $body.append(`
        <tr>
          <td><strong>${r.kode}</strong></td>
          <td>${r.kapal}</td>
          <td>${r.alat}</td>
          <td>${r.jenis}</td>
          <td><span class="badge-app ${prioCls}">${r.prioritas}</span></td>
          <td>
            <div class="d-flex align-items-center" style="gap:8px;">
              <div class="progress-app flex-grow-1"><div class="bar ${barCls}" style="width:${r.progress}%"></div></div>
              <small><b>${r.progress}%</b></small>
            </div>
          </td>
          <td><span class="badge-app ${badgeCls}">${r.status}</span></td>
          <td>${r.target}</td>
          <td class="text-center">
            <button class="btn btn-outline-secondary btn-sm btn-detail" data-idx="${idx}">
              <i class="fas fa-search"></i> Detail
            </button>
          </td>
        </tr>
      `);
    });
  }

  /* ============================================================
     FILTER
     ============================================================ */
  $('#filterSearch, #filterStatus, #filterPrioritas, #filterKapal').on('input change', renderTable);

  $('#btnResetFilter').on('click', function() {
    $('#filterSearch, #filterStatus, #filterPrioritas, #filterKapal').val('');
    renderTable();
  });

  /* ============================================================
     DRAWER DETAIL
     ============================================================ */
  $(document).on('click', '.btn-detail', function() {
    const idx = $(this).data('idx');
    const r = reports[idx];
    if (!r) return;

    $('#dTitle').text(r.kode);
    $('#dSub').text(r.kapal + ' · ' + r.alat);

    $('#drawerBody').html(`
      <div class="kv"><span class="k">Status</span><span class="v">${r.status}</span></div>
      <div class="kv"><span class="k">Prioritas</span><span class="v">${r.prioritas}</span></div>
      <div class="kv"><span class="k">Jenis Pemeliharaan</span><span class="v">${r.jenis}</span></div>
      <div class="kv"><span class="k">Teknisi</span><span class="v">${r.teknisi}</span></div>
      <div class="kv"><span class="k">Target Selesai</span><span class="v">${r.target}</span></div>
      <div class="kv"><span class="k">Progress</span><span class="v">${r.progress}%</span></div>

      <div class="mt-3 mb-2 font-weight-bold" style="color:var(--navy);font-size:13px;">Riwayat Aktivitas (Audit Trail)</div>
      <div class="timeline">
        <div class="tl-item done">
          <div class="tl-title">Laporan dibuat oleh KKM</div>
          <div class="tl-time">2 hari lalu · 08:15 WIB</div>
          <div class="tl-desc">Checklist harian & temuan diinput dari kapal.</div>
        </div>
        <div class="tl-item done">
          <div class="tl-title">Diterima Tim Teknik HO</div>
          <div class="tl-time">2 hari lalu · 09:40 WIB</div>
          <div class="tl-desc">Verifikasi data & penugasan teknisi.</div>
        </div>
        <div class="tl-item pending">
          <div class="tl-title">Menunggu approval Superintendent</div>
          <div class="tl-time">—</div>
          <div class="tl-desc">Perlu persetujuan Fleet Manager.</div>
        </div>
      </div>

      <div class="hint mt-3">
        💬 <strong>Komentar HO:</strong> Mohon lampirkan foto kondisi flange dan vibration reading terbaru.
      </div>

      <div class="d-flex flex-wrap mt-3" style="gap:8px;">
        <button class="btn btn-app-primary btn-sm btn-approve-report" data-idx="${idx}">
          <i class="fas fa-check"></i> Setujui
        </button>
        <button class="btn btn-app-accent btn-sm btn-comment-report">
          <i class="fas fa-comment"></i> Komentar
        </button>
        <button class="btn btn-outline-secondary btn-sm btn-escalate-report">
          <i class="fas fa-exclamation-triangle"></i> Eskalasi
        </button>
      </div>
    `);

    $('#drawerOverlay').addClass('show');
    $('#drawer').addClass('show');
  });

  $(document).on('click', '.btn-approve-report', function() {
    const idx = $(this).data('idx');
    reports[idx].status   = 'Selesai';
    reports[idx].progress = 100;
    renderTable();
    closeDrawer();
    showToast('✅ Laporan disetujui & ditutup');
  });

  $(document).on('click', '.btn-comment-report',  () => showToast('📝 Komentar dikirim ke kapal'));
  $(document).on('click', '.btn-escalate-report', () => showToast('🚨 Eskalasi ke Fleet Manager'));

  function closeDrawer() {
    $('#drawer').removeClass('show');
    $('#drawerOverlay').removeClass('show');
  }

  $('#btnCloseDrawer, #drawerOverlay').on('click', closeDrawer);

  /* ============================================================
     AKSI DI PANE APPROVE
     ============================================================ */
  $(document).on('click', '.btn-approve', function() {
    $(this).closest('tr').find('td:nth-child(6)').html('<span class="badge-app badge-done">Approved</span>');
    showToast('✅ Approved oleh Superintendent');
  });
  $(document).on('click', '.btn-escalate', () => showToast('🚨 Dieskalasi ke Fleet Manager'));
  $(document).on('click', '.btn-comment',  () => showToast('📝 Komentar ditambahkan'));

  /* ============================================================
     INIT
     ============================================================ */
  renderTable();
});
</script>
