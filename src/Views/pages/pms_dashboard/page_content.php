<style>
  :root{
    --navy:#0b2545; --navy-2:#13315c; --blue:#1d4e89;
    --accent:#2ec4b6; --amber:#ff9f1c; --red:#e63946;
    --green:#2a9d8f; --purple:#6d28d9; --cyan:#0891b2;
    --bg:#f4f6f9; --card:#fff; --line:#e2e8f0;
    --text:#1f2937; --muted:#64748b;
  }
  *{box-sizing:border-box;margin:0;padding:0;}
  body{font-family:'Segoe UI',system-ui,sans-serif;background:var(--bg);color:var(--text);font-size:14px;line-height:1.5;}

  /* ===== TOPBAR ===== */
  .topbar{
    height:56px;background:linear-gradient(135deg,var(--navy),var(--blue));
    color:#fff;display:flex;align-items:center;justify-content:space-between;
    padding:0 20px;position:fixed;top:0;left:0;right:0;z-index:100;
    box-shadow:0 2px 8px rgba(0,0,0,.15);
  }
  .topbar-left{display:flex;align-items:center;gap:14px;}
  .logo-box{
    width:34px;height:34px;border-radius:8px;background:var(--accent);
    color:var(--navy);display:grid;place-items:center;font-weight:800;font-size:16px;
  }
  .topbar-left h1{font-size:15px;font-weight:700;}
  .topbar-left small{display:block;font-size:10.5px;opacity:.75;font-weight:400;}
  .topbar-right{display:flex;align-items:center;gap:10px;font-size:12px;}
  .chip{
    background:rgba(255,255,255,.12);padding:5px 12px;border-radius:20px;
    font-size:11.5px;display:flex;align-items:center;gap:6px;
  }
  .chip .dot{width:7px;height:7px;border-radius:50%;background:var(--green);}
  .notif-btn{
    position:relative;background:rgba(255,255,255,.12);border:none;color:#fff;
    width:34px;height:34px;border-radius:50%;cursor:pointer;font-size:15px;
  }
  .notif-btn .dot{
    position:absolute;top:6px;right:7px;width:8px;height:8px;
    background:var(--red);border-radius:50%;border:2px solid var(--navy);
  }
  .avatar{
    width:32px;height:32px;border-radius:50%;background:var(--accent);
    color:var(--navy);display:grid;place-items:center;font-weight:800;font-size:12px;
  }

  /* ===== SIDEBAR ===== */
  .sidebar{
    position:fixed;top:56px;left:0;bottom:0;width:250px;
    background:var(--navy);overflow-y:auto;z-index:90;padding:12px 0 30px;
  }
  .sidebar::-webkit-scrollbar{width:5px;}
  .sidebar::-webkit-scrollbar-thumb{background:#1e3a5f;border-radius:3px;}
  .sb-section{
    padding:10px 18px 6px;font-size:10px;font-weight:700;
    color:#64748b;text-transform:uppercase;letter-spacing:1px;
  }
  .sb-item{
    display:flex;align-items:center;gap:9px;padding:8px 18px;
    color:#cbd5e1;font-size:12.5px;cursor:pointer;
    border-left:3px solid transparent;transition:.15s;
  }
  .sb-item:hover{background:var(--navy-2);color:#fff;}
  .sb-item.active{
    background:rgba(46,196,182,.12);color:var(--accent);
    border-left-color:var(--accent);font-weight:600;
  }
  .sb-item .ico{font-size:14px;width:18px;text-align:center;}
  .sb-item .badge-mini{
    margin-left:auto;background:var(--red);color:#fff;
    font-size:9.5px;font-weight:700;padding:1px 6px;border-radius:8px;
  }

  /* ===== MAIN ===== */
  .main{margin-left:250px;margin-top:56px;padding:20px 24px 60px;min-height:calc(100vh - 56px);}
  .breadcrumb{
    display:flex;align-items:center;gap:6px;flex-wrap:wrap;
    font-size:11.5px;color:var(--muted);margin-bottom:14px;
  }
  .breadcrumb a{color:var(--blue);text-decoration:none;cursor:pointer;}
  .breadcrumb .sep{color:#cbd5e1;}
  .breadcrumb .current{color:var(--navy);font-weight:600;}

  .page-header{
    display:flex;justify-content:space-between;align-items:flex-start;
    gap:14px;flex-wrap:wrap;margin-bottom:18px;
  }
  .page-title{font-size:19px;font-weight:800;color:var(--navy);}
  .page-title small{display:block;font-size:12px;color:var(--muted);font-weight:400;margin-top:3px;}
  .page-actions{display:flex;gap:8px;flex-wrap:wrap;}

  /* ===== KPI ===== */
  .kpi-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin-bottom:16px;}
  @media(max-width:1200px){.kpi-grid{grid-template-columns:repeat(3,1fr);}}
  @media(max-width:760px){.kpi-grid{grid-template-columns:repeat(2,1fr);}}
  .kpi{
    background:#fff;border:1px solid var(--line);border-radius:12px;
    padding:14px 16px;position:relative;overflow:hidden;
  }
  .kpi::after{content:'';position:absolute;top:0;left:0;width:100%;height:3px;background:var(--accent);}
  .kpi.warn::after{background:var(--amber);}
  .kpi.danger::after{background:var(--red);}
  .kpi.ok::after{background:var(--green);}
  .kpi.purple::after{background:var(--purple);}
  .kpi .lbl{font-size:10.5px;color:var(--muted);font-weight:700;text-transform:uppercase;letter-spacing:.5px;}
  .kpi .val{font-size:26px;font-weight:800;color:var(--navy);margin:4px 0 2px;}
  .kpi .sub{font-size:11px;color:var(--muted);}

  /* ===== CARDS ===== */
  .card{
    background:var(--card);border:1px solid var(--line);
    border-radius:12px;padding:18px 20px;
    box-shadow:0 1px 3px rgba(0,0,0,.04);
  }
  .card + .card{margin-top:14px;}
  .card-head{
    display:flex;justify-content:space-between;align-items:center;
    margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid var(--line);
    flex-wrap:wrap;gap:8px;
  }
  .card-head h3{font-size:13.5px;font-weight:700;color:var(--navy);display:flex;align-items:center;gap:8px;}
  .card-head .actions{display:flex;gap:6px;}

  /* ===== GRID LAYOUT ===== */
  .grid-2{display:grid;grid-template-columns:2fr 1fr;gap:14px;}
  .grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;}
  @media(max-width:1000px){.grid-2,.grid-3{grid-template-columns:1fr;}}

  /* ===== BADGES ===== */
  .badge{display:inline-block;padding:3px 10px;border-radius:20px;font-size:11px;font-weight:700;letter-spacing:.3px;}
  .badge-open{background:#fff3d6;color:#b45309;}
  .badge-progress{background:#dbeafe;color:#1d4e89;}
  .badge-done{background:#d1fae5;color:#047857;}
  .badge-overdue{background:#fee2e2;color:#b91c1c;}
  .badge-review{background:#ede9fe;color:#6d28d9;}
  .badge-critical{background:#fee2e2;color:#b91c1c;}
  .badge-high{background:#fff3d6;color:#b45309;}
  .badge-med{background:#dbeafe;color:#1d4e89;}
  .badge-low{background:#e2e8f0;color:#475569;}

  /* ===== BUTTONS ===== */
  .btn{
    padding:7px 14px;border-radius:7px;font-size:12px;font-weight:600;
    border:none;cursor:pointer;transition:.15s;font-family:inherit;
    display:inline-flex;align-items:center;gap:6px;
  }
  .btn-primary{background:var(--blue);color:#fff;}
  .btn-primary:hover{background:var(--navy-2);}
  .btn-accent{background:var(--accent);color:var(--navy);}
  .btn-accent:hover{filter:brightness(.92);}
  .btn-ghost{background:#fff;color:var(--navy);border:1px solid var(--line);}
  .btn-ghost:hover{background:#f1f5f9;}
  .btn-danger{background:var(--red);color:#fff;}
  .btn-danger:hover{filter:brightness(.9);}
  .btn-sm{padding:4px 10px;font-size:11px;}

  /* ===== TABLE ===== */
  .table-wrap{overflow-x:auto;border-radius:8px;border:1px solid var(--line);}
  table{width:100%;border-collapse:collapse;font-size:12px;background:#fff;}
  thead th{
    background:#eef2f7;color:var(--navy);text-align:left;
    padding:10px 12px;font-size:10.5px;text-transform:uppercase;
    letter-spacing:.5px;white-space:nowrap;
  }
  tbody td{padding:10px 12px;border-top:1px solid var(--line);vertical-align:middle;}
  tbody tr:hover{background:#f8fafc;}
  .progress{height:6px;background:#e2e8f0;border-radius:3px;overflow:hidden;min-width:70px;}
  .progress span{display:block;height:100%;background:var(--accent);border-radius:3px;}
  .progress.warn span{background:var(--amber);}
  .progress.danger span{background:var(--red);}

  /* ===== FILTER ===== */
  .filter-bar{
    display:flex;gap:8px;flex-wrap:wrap;align-items:end;
    background:#fff;border:1px solid var(--line);border-radius:10px;
    padding:12px 14px;margin-bottom:14px;
  }
  .field label{display:block;font-size:11px;font-weight:600;color:var(--muted);margin-bottom:4px;}
  .field input,.field select{
    width:100%;padding:7px 10px;font-size:12px;
    border:1px solid var(--line);border-radius:7px;
    background:#fbfcfe;font-family:inherit;
  }
  .field input:focus,.field select:focus{
    outline:none;border-color:var(--blue);box-shadow:0 0 0 3px rgba(29,78,137,.12);background:#fff;
  }
  .filter-bar .field{flex:0 0 auto;min-width:130px;}
  .filter-bar .field.grow{flex:1;min-width:180px;}

  /* ===== FLEET STATUS CARDS ===== */
  .fleet-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px;}
  .fleet-card{
    border:1px solid var(--line);border-radius:10px;padding:12px 14px;
    background:#fff;position:relative;transition:.15s;
  }
  .fleet-card:hover{border-color:var(--blue);box-shadow:0 2px 8px rgba(0,0,0,.06);}
  .fleet-card .fname{font-weight:700;font-size:12.5px;color:var(--navy);margin-bottom:6px;}
  .fleet-card .frow{display:flex;justify-content:space-between;font-size:11px;color:var(--muted);margin-bottom:3px;}
  .fleet-card .frow b{color:var(--text);font-weight:600;}
  .fleet-card .fstatus{
    position:absolute;top:10px;right:10px;width:8px;height:8px;border-radius:50%;
  }
  .dot-ok{background:var(--green);}
  .dot-warn{background:var(--amber);}
  .dot-danger{background:var(--red);}

  /* ===== TIMELINE ===== */
  .timeline{position:relative;padding-left:22px;}
  .timeline::before{content:'';position:absolute;left:6px;top:4px;bottom:4px;width:2px;background:var(--line);}
  .tl-item{position:relative;padding-bottom:14px;}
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
  .hint.ok{background:#ecfdf5;border-left-color:var(--green);color:#065f46;}

  /* ===== CHART BARS (CSS) ===== */
  .bar-chart{display:flex;align-items:flex-end;gap:8px;height:140px;padding:0 4px;margin-top:8px;}
  .bar-wrap{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;}
  .bar{
    width:100%;background:linear-gradient(180deg,var(--accent),var(--blue));
    border-radius:5px 5px 0 0;min-height:6px;position:relative;transition:.3s;
  }
  .bar:hover{filter:brightness(1.1);}
  .bar .tip{
    position:absolute;top:-22px;left:50%;transform:translateX(-50%);
    background:var(--navy);color:#fff;font-size:10px;padding:2px 6px;
    border-radius:4px;white-space:nowrap;opacity:0;transition:.15s;
  }
  .bar:hover .tip{opacity:1;}
  .bar-label{font-size:10px;color:var(--muted);font-weight:600;}

  /* ===== DONUT (CSS Conic) ===== */
  .donut-wrap{display:flex;align-items:center;gap:16px;}
  .donut{
    width:110px;height:110px;border-radius:50%;
    display:grid;place-items:center;position:relative;flex-shrink:0;
  }
  .donut::before{
    content:'';position:absolute;inset:12px;background:#fff;border-radius:50%;
  }
  .donut-center{position:relative;text-align:center;z-index:2;}
  .donut-center .v{font-size:20px;font-weight:800;color:var(--navy);}
  .donut-center .l{font-size:9.5px;color:var(--muted);font-weight:700;text-transform:uppercase;}
  .legend{flex:1;display:flex;flex-direction:column;gap:7px;}
  .legend-row{display:flex;align-items:center;gap:8px;font-size:11.5px;}
  .legend-row .dot{width:9px;height:9px;border-radius:3px;flex-shrink:0;}
  .legend-row .lbl{flex:1;color:var(--muted);}
  .legend-row .val{font-weight:700;color:var(--navy);}

  /* ===== DRAWER ===== */
  .drawer-overlay{position:fixed;inset:0;background:rgba(11,37,69,.45);display:none;z-index:200;backdrop-filter:blur(2px);}
  .drawer-overlay.open{display:block;}
  .drawer{
    position:fixed;top:0;right:-560px;width:560px;max-width:94vw;height:100%;
    background:#fff;z-index:210;transition:right .3s ease;
    display:flex;flex-direction:column;box-shadow:-8px 0 30px rgba(0,0,0,.2);
  }
  .drawer.open{right:0;}
  .drawer-head{
    padding:16px 20px;background:linear-gradient(135deg,var(--navy),var(--blue));
    color:#fff;display:flex;justify-content:space-between;align-items:start;
  }
  .drawer-head h3{font-size:14.5px;}
  .drawer-head small{font-size:11.5px;opacity:.85;display:block;margin-top:2px;}
  .drawer-close{background:rgba(255,255,255,.15);border:none;color:#fff;width:28px;height:28px;border-radius:7px;cursor:pointer;font-size:15px;}
  .drawer-body{padding:18px 20px;overflow-y:auto;flex:1;}
  .drawer-tabs{display:flex;gap:2px;border-bottom:1px solid var(--line);margin-bottom:14px;}
  .drawer-tab{padding:7px 14px;font-size:12px;font-weight:600;color:var(--muted);background:none;border:none;cursor:pointer;border-bottom:2px solid transparent;font-family:inherit;}
  .drawer-tab.active{color:var(--blue);border-bottom-color:var(--accent);}
  .kv{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px dashed var(--line);font-size:12.5px;}
  .kv .k{color:var(--muted);font-weight:600;}
  .kv .v{font-weight:600;color:var(--navy);text-align:right;}

  /* ===== TOAST ===== */
  .toast{
    position:fixed;bottom:24px;right:24px;background:var(--navy);
    color:#fff;padding:12px 18px;border-radius:9px;font-size:12.5px;
    box-shadow:0 8px 24px rgba(0,0,0,.25);z-index:300;
    display:flex;align-items:center;gap:8px;
    transform:translateY(120%);transition:transform .3s ease;
  }
  .toast.show{transform:none;}
  .toast .tick{color:var(--accent);font-weight:800;}
  .empty{text-align:center;padding:30px 20px;color:var(--muted);font-size:12.5px;}
</style>

<div class="mt-4">
  <!-- PAGE HEADER -->
  <div class="page-header">
    <div>
      <div class="page-title">🏢 PMS Dashboard — Tim Teknik HO
        <small>Monitoring, verifikasi, dan analitik PMS seluruh armada · Data per 09 Des 2026, 14:30 WIB</small>
      </div>
    </div>
    <div class="page-actions">
      <button class="btn btn-ghost" onclick="showToast('📥 Export Excel / PDF')">📥 Export</button>
      <button class="btn btn-ghost" onclick="showToast('🔄 Refresh data dari kapal')">🔄 Refresh</button>
      <button class="btn btn-primary" onclick="showToast('📤 Broadcast reminder ke KKM')">📤 Broadcast KKM</button>
    </div>
  </div>

  <!-- KPI ROW -->
  <div class="kpi-grid">
    <div class="kpi ok">
      <div class="lbl">Total Laporan Bulan Ini</div>
      <div class="val">128</div>
      <div class="sub">↑ 12% vs Nov 2026</div>
    </div>
    <div class="kpi warn">
      <div class="lbl">Menunggu Verifikasi</div>
      <div class="val">14</div>
      <div class="sub">Perlu ditinjau HO</div>
    </div>
    <div class="kpi purple">
      <div class="lbl">Menunggu Approval</div>
      <div class="val">3</div>
      <div class="sub">Superintendent queue</div>
    </div>
    <div class="kpi danger">
      <div class="lbl">Overdue</div>
      <div class="val">7</div>
      <div class="sub">Melewati target PM</div>
    </div>
    <div class="kpi">
      <div class="lbl">Compliance PMS</div>
      <div class="val">92%</div>
      <div class="sub">Target ≥ 95% (ISM)</div>
    </div>
  </div>

  <!-- CHART ROW -->
  <div class="grid-2">
    <div class="card">
      <div class="card-head">
        <h3>📊 Tren Laporan PMS 6 Bulan Terakhir</h3>
        <div class="actions">
          <button class="btn btn-ghost btn-sm">Bulanan</button>
          <button class="btn btn-accent btn-sm">Mingguan</button>
        </div>
      </div>
      <div class="bar-chart" id="barChart"></div>
      <div class="hint">
        📈 Tren laporan naik konsisten. Puncak di Nov 2026 (142 laporan) — sejalan dengan program <strong>Zero Overdue</strong> yang diluncurkan HO.
      </div>
    </div>

    <div class="card">
      <div class="card-head">
        <h3>🎯 Distribusi Status PMS</h3>
      </div>
      <div class="donut-wrap" style="margin-top:14px;">
        <div class="donut" style="background:conic-gradient(var(--green) 0% 62%, var(--blue) 62% 78%, var(--amber) 78% 91%, var(--red) 91% 100%);">
          <div class="donut-center">
            <div class="v">128</div>
            <div class="l">Total</div>
          </div>
        </div>
        <div class="legend">
          <div class="legend-row"><span class="dot" style="background:var(--green);"></span><span class="lbl">Selesai</span><span class="val">62% (79)</span></div>
          <div class="legend-row"><span class="dot" style="background:var(--blue);"></span><span class="lbl">In Progress</span><span class="val">16% (21)</span></div>
          <div class="legend-row"><span class="dot" style="background:var(--amber);"></span><span class="lbl">Open</span><span class="val">13% (16)</span></div>
          <div class="legend-row"><span class="dot" style="background:var(--red);"></span><span class="lbl">Overdue</span><span class="val">9% (12)</span></div>
        </div>
      </div>
    </div>
  </div>

  <!-- FLEET MONITORING -->
  <div class="card">
    <div class="card-head">
      <h3>🚢 Fleet Status Board — Real-time</h3>
      <div class="actions">
        <button class="btn btn-ghost btn-sm" onclick="showToast('🔄 Sinkronisasi telemetry')">🔄 Sync</button>
        <button class="btn btn-ghost btn-sm">Lihat Semua →</button>
      </div>
    </div>
    <div class="fleet-grid">
      <div class="fleet-card">
        <span class="fstatus dot-ok"></span>
        <div class="fname">MV Samudra Jaya</div>
        <div class="frow"><span>Compliance</span><b>96%</b></div>
        <div class="frow"><span>Laporan Aktif</span><b>3</b></div>
        <div class="frow"><span>Overdue</span><b style="color:var(--green);">0</b></div>
        <div class="frow"><span>Health Score</span><b>92%</b></div>
      </div>
      <div class="fleet-card">
        <span class="fstatus dot-ok"></span>
        <div class="fname">MV Bahari Nusantara</div>
        <div class="frow"><span>Compliance</span><b>88%</b></div>
        <div class="frow"><span>Laporan Aktif</span><b>5</b></div>
        <div class="frow"><span>Overdue</span><b style="color:var(--amber);">2</b></div>
        <div class="frow"><span>Health Score</span><b>74%</b></div>
      </div>
      <div class="fleet-card">
        <span class="fstatus dot-danger"></span>
        <div class="fname">MT Karya Pacific</div>
        <div class="frow"><span>Compliance</span><b>81%</b></div>
        <div class="frow"><span>Laporan Aktif</span><b>4</b></div>
        <div class="frow"><span>Overdue</span><b style="color:var(--red);">3</b></div>
        <div class="frow"><span>Health Score</span><b>61%</b></div>
      </div>
      <div class="fleet-card">
        <span class="fstatus dot-ok"></span>
        <div class="fname">MV Nusantara Indah</div>
        <div class="frow"><span>Compliance</span><b>97%</b></div>
        <div class="frow"><span>Laporan Aktif</span><b>1</b></div>
        <div class="frow"><span>Overdue</span><b style="color:var(--green);">0</b></div>
        <div class="frow"><span>Health Score</span><b>95%</b></div>
      </div>
      <div class="fleet-card">
        <span class="fstatus dot-warn"></span>
        <div class="fname">MT Samudra Energi</div>
        <div class="frow"><span>Compliance</span><b>90%</b></div>
        <div class="frow"><span>Laporan Aktif</span><b>2</b></div>
        <div class="frow"><span>Overdue</span><b style="color:var(--amber);">1</b></div>
        <div class="frow"><span>Health Score</span><b>85%</b></div>
      </div>
      <div class="fleet-card">
        <span class="fstatus dot-ok"></span>
        <div class="fname">MV Cakra Bahari</div>
        <div class="frow"><span>Compliance</span><b>94%</b></div>
        <div class="frow"><span>Laporan Aktif</span><b>2</b></div>
        <div class="frow"><span>Overdue</span><b style="color:var(--green);">0</b></div>
        <div class="frow"><span>Health Score</span><b>89%</b></div>
      </div>
    </div>
  </div>

  <!-- VERIFIKASI TABLE -->
  <div class="card">
    <div class="card-head">
      <h3>✅ Verifikasi Laporan dari Kapal</h3>
      <div class="actions">
        <span class="badge badge-review">14 menunggu</span>
      </div>
    </div>

    <div class="filter-bar">
      <div class="field grow">
        <label>Cari Kapal / Kode / Peralatan</label>
        <input type="text" id="filterSearch" placeholder="🔍 ketik untuk mencari...">
      </div>
      <div class="field">
        <label>Status</label>
        <select id="filterStatus">
          <option value="">Semua</option>
          <option>Open</option>
          <option>In Progress</option>
          <option>Selesai</option>
          <option>Overdue</option>
        </select>
      </div>
      <div class="field">
        <label>Prioritas</label>
        <select id="filterPrioritas">
          <option value="">Semua</option>
          <option>Tinggi</option>
          <option>Kritis</option>
          <option>Sedang</option>
          <option>Rendah</option>
        </select>
      </div>
      <div class="field">
        <label>Kapal</label>
        <select id="filterKapal">
          <option value="">Semua Kapal</option>
          <option>MV Samudra Jaya</option>
          <option>MV Bahari Nusantara</option>
          <option>MT Karya Pacific</option>
          <option>MV Nusantara Indah</option>
          <option>MT Samudra Energi</option>
        </select>
      </div>
      <button class="btn btn-ghost" onclick="resetFilter()">Reset</button>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Kode</th><th>Kapal</th><th>Peralatan</th><th>Jenis</th>
            <th>Prioritas</th><th>Progress</th><th>Status</th><th>Target</th><th>Aksi</th>
          </tr>
        </thead>
        <tbody id="reportBody"></tbody>
      </table>
    </div>

    <div class="hint" style="margin-top:12px;">
      🏢 <strong>Tim Teknik HO</strong> dapat memverifikasi, memberi komentar, menyetujui, atau mengeskalasi laporan. Setiap aksi tercatat di <strong>Audit Trail</strong> untuk kepatuhan ISM Code & Class Survey.
    </div>
  </div>

  <!-- BOTTOM GRID: ACTIVITY & ALERT -->
  <div class="grid-2" style="margin-top:14px;">
    <div class="card">
      <div class="card-head">
        <h3>📜 Aktivitas Terbaru (Audit Trail)</h3>
        <button class="btn btn-ghost btn-sm">Lihat Semua →</button>
      </div>
      <div class="timeline">
        <div class="tl-item done">
          <div class="tl-title">PMS-SJ-2026-0140 · Selesai</div>
          <div class="tl-time">10 Des 2026 · 14:30 WIB</div>
          <div class="tl-desc">Disetujui Superintendent. Aux Engine No.2 selesai PM 500RH.</div>
        </div>
        <div class="tl-item done">
          <div class="tl-title">PMS-SJ-2026-0139 · Verifikasi HO</div>
          <div class="tl-time">09 Des 2026 · 09:40 WIB</div>
          <div class="tl-desc">Tim Teknik HO verifikasi data. Diteruskan ke Superintendent.</div>
        </div>
        <div class="tl-item done">
          <div class="tl-title">PMS-SJ-2026-0139 · Submit KKM</div>
          <div class="tl-time">08 Des 2026 · 08:15 WIB</div>
          <div class="tl-desc">KKM input checklist harian & temuan dari kapal.</div>
        </div>
        <div class="tl-item pending">
          <div class="tl-title">PMS-BN-2026-0088 · Menunggu Eskalasi</div>
          <div class="tl-time">—</div>
          <div class="tl-desc">Overdue 4 hari. Perlu keputusan Superintendent.</div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-head">
        <h3>🚨 Alert & Notifikasi Kritis</h3>
        <span class="badge badge-critical">3 Kritis</span>
      </div>
      <div class="hint danger">
        <strong>MT Karya Pacific — Main Engine No.2</strong><br>
        Overdue PM overhaul 8 hari. Health Score 38%. <strong>Risiko: engine failure.</strong>
      </div>
      <div class="hint warn">
        <strong>MV Bahari Nusantara — Boiler</strong><br>
        Overdue 4 hari. Suhu kerja di atas standar. Perlu inspeksi HO.
      </div>
      <div class="hint warn">
        <strong>PMS Compliance Fleet</strong><br>
        Turun ke 92% (target ≥ 95%). 3 kapal di bawah target.
      </div>
      <div class="hint ok">
        <strong>MV Samudra Jaya & MV Nusantara Indah</strong><br>
        Compliance ≥ 96% — <em>Zero Overdue</em> bulan ini. 🎉
      </div>
    </div>
  </div>

</div>

<!-- ================= DRAWER ================= -->
<div class="drawer-overlay" id="drawerOverlay" onclick="closeDrawer()"></div>
<div class="drawer" id="drawer">
  <div class="drawer-head">
    <div>
      <h3 id="dTitle">Detail Laporan</h3>
      <small id="dSub">—</small>
    </div>
    <button class="drawer-close" onclick="closeDrawer()">✕</button>
  </div>
  <div class="drawer-body">
    <div class="drawer-tabs">
      <button class="drawer-tab active" onclick="switchDrawerTab('info',this)">Info</button>
      <button class="drawer-tab" onclick="switchDrawerTab('checklist',this)">Checklist</button>
      <button class="drawer-tab" onclick="switchDrawerTab('history',this)">Audit Trail</button>
    </div>
    <div id="drawerContent"></div>
  </div>
</div>

<!-- ================= TOAST ================= -->
<div class="toast" id="toast"><span class="tick">✔</span><span id="toastMsg">Tersimpan</span></div>

<script>
    /* ========== DATA ========== */
    const reports = [
      {kode:'PMS-SJ-2026-0139',kapal:'MV Samudra Jaya',alat:'ME No.1 — MAN B&W 6S50MC',jenis:'Preventive',prioritas:'Tinggi',status:'In Progress',progress:65,target:'2026-12-15',teknisi:'Masinis II — A. Wijaya'},
      {kode:'PMS-SJ-2026-0140',kapal:'MV Samudra Jaya',alat:'Aux Engine No.2',jenis:'Preventive',prioritas:'Sedang',status:'Selesai',progress:100,target:'2026-12-10',teknisi:'Masinis III — R. Santoso'},
      {kode:'PMS-BN-2026-0088',kapal:'MV Bahari Nusantara',alat:'Boiler — Auxiliary',jenis:'Corrective',prioritas:'Kritis',status:'Overdue',progress:35,target:'2026-12-05',teknisi:'Masinis I — D. Pratama'},
      {kode:'PMS-BN-2026-0089',kapal:'MV Bahari Nusantara',alat:'Purifier No.1',jenis:'Condition-Based',prioritas:'Rendah',status:'Open',progress:10,target:'2026-12-20',teknisi:'—'},
      {kode:'PMS-KP-2026-0055',kapal:'MT Karya Pacific',alat:'Steering Gear — Hydraulic',jenis:'Preventive',prioritas:'Tinggi',status:'In Progress',progress:50,target:'2026-12-18',teknisi:'Masinis II — B. Hartono'},
      {kode:'PMS-KP-2026-0056',kapal:'MT Karya Pacific',alat:'Main Engine No.2',jenis:'Overhaul',prioritas:'Kritis',status:'Overdue',progress:15,target:'2026-12-01',teknisi:'Masinis I — S. Kurnia'},
      {kode:'PMS-NI-2026-0031',kapal:'MV Nusantara Indah',alat:'Pompa Ballast No.1',jenis:'Preventive',prioritas:'Sedang',status:'Selesai',progress:100,target:'2026-12-08',teknisi:'Masinis III — F. Hidayat'},
      {kode:'PMS-SE-2026-0017',kapal:'MT Samudra Energi',alat:'Boiler Feed Pump',jenis:'Corrective',prioritas:'Tinggi',status:'In Progress',progress:60,target:'2026-12-14',teknisi:'Masinis II — Y. Setiawan'},
      {kode:'PMS-SJ-2026-0141',kapal:'MV Samudra Jaya',alat:'Steering Gear',jenis:'Preventive',prioritas:'Sedang',status:'Open',progress:5,target:'2026-12-25',teknisi:'—'},
    ];

    /* ========== BAR CHART ========== */
    const chartData = [
      {m:'Jul', v:98}, {m:'Agu', v:105}, {m:'Sep', v:112},
      {m:'Okt', v:118}, {m:'Nov', v:142}, {m:'Des', v:128}
    ];
    const maxV = Math.max(...chartData.map(d=>d.v));
    document.getElementById('barChart').innerHTML = chartData.map(d=>{
      const h = Math.round((d.v/maxV)*100);
      return `<div class="bar-wrap">
        <div class="bar" style="height:${h}%;"><span class="tip">${d.v}</span></div>
        <div class="bar-label">${d.m}</div>
      </div>`;
    }).join('');

    /* ========== RENDER TABLE ========== */
    function renderTable(){
      const q = document.getElementById('filterSearch').value.toLowerCase();
      const st = document.getElementById('filterStatus').value;
      const pr = document.getElementById('filterPrioritas').value;
      const kp = document.getElementById('filterKapal').value;

      const filtered = reports.filter(r=>{
        const matchQ = !q || r.kapal.toLowerCase().includes(q) || r.kode.toLowerCase().includes(q) || r.alat.toLowerCase().includes(q);
        return matchQ && (!st || r.status===st) && (!pr || r.prioritas===pr) && (!kp || r.kapal===kp);
      });

      document.getElementById('reportBody').innerHTML = filtered.map(r=>{
        const badgeClass = {'Open':'badge-open','In Progress':'badge-progress','Selesai':'badge-done','Overdue':'badge-overdue'}[r.status]||'badge-open';
        const prioClass = {'Tinggi':'badge-high','Kritis':'badge-critical','Sedang':'badge-med','Rendah':'badge-low'}[r.prioritas]||'badge-med';
        const progClass = r.progress>=100?'':r.progress<40?'danger':'warn';
        const idx = reports.indexOf(r);
        return `<tr>
          <td><strong>${r.kode}</strong></td>
          <td>${r.kapal}</td>
          <td>${r.alat}</td>
          <td>${r.jenis}</td>
          <td><span class="badge ${prioClass}">${r.prioritas}</span></td>
          <td><div class="progress ${progClass}"><span style="width:${r.progress}%"></span></div><small>${r.progress}%</small></td>
          <td><span class="badge ${badgeClass}">${r.status}</span></td>
          <td>${r.target}</td>
          <td>
            <button class="btn btn-ghost btn-sm" onclick="openDetail(${idx})">Detail</button>
          </td>
        </tr>`;
      }).join('') || '<tr><td colspan="9" class="empty">Tidak ada laporan yang cocok.</td></tr>';
    }

    /* ========== DRAWER ========== */
    let currentReport = null;
    function openDetail(idx){
      const r = reports[idx];
      if(!r) return;
      currentReport = r;
      document.getElementById('dTitle').textContent = r.kode;
      document.getElementById('dSub').textContent = r.kapal + ' · ' + r.alat;
      switchDrawerTab('info', document.querySelector('.drawer-tab'));
      document.getElementById('drawer').classList.add('open');
      document.getElementById('drawerOverlay').classList.add('open');
    }

    function switchDrawerTab(tab, btn){
      document.querySelectorAll('.drawer-tab').forEach(t=>t.classList.remove('active'));
      btn.classList.add('active');
      const r = currentReport;
      const c = document.getElementById('drawerContent');
      if(!r){ c.innerHTML=''; return; }

      if(tab==='info'){
        c.innerHTML = `
          <div class="kv"><span class="k">Kapal</span><span class="v">${r.kapal}</span></div>
          <div class="kv"><span class="k">Peralatan</span><span class="v">${r.alat}</span></div>
          <div class="kv"><span class="k">Jenis Pemeliharaan</span><span class="v">${r.jenis}</span></div>
          <div class="kv"><span class="k">Prioritas</span><span class="v">${r.prioritas}</span></div>
          <div class="kv"><span class="k">Teknisi</span><span class="v">${r.teknisi}</span></div>
          <div class="kv"><span class="k">Target Selesai</span><span class="v">${r.target}</span></div>
          <div class="kv"><span class="k">Progress</span><span class="v">${r.progress}%</span></div>
          <div class="kv"><span class="k">Status</span><span class="v">${r.status}</span></div>

          <div style="margin-top:16px;font-weight:700;color:var(--navy);font-size:13px;">Temuan & Rekomendasi</div>
          <div class="hint" style="margin-top:8px;">
            <strong>Temuan:</strong> Ditemukan keausan minor pada komponen. Perlu monitoring intensif.<br><br>
            <strong>Tindakan:</strong> Dilakukan adjustment & penggantian part minor.<br><br>
            <strong>Rekomendasi HO:</strong> Jadwalkan inspeksi lanjutan pada docking berikutnya.
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px;">
            <button class="btn btn-primary" onclick="approveReport()">✔️ Setujui</button>
            <button class="btn btn-accent" onclick="showToast('📝 Komentar dikirim ke kapal')">💬 Komentar</button>
            <button class="btn btn-danger" onclick="showToast('🚨 Dieskalasi ke Superintendent')">🚨 Eskalasi</button>
          </div>
        `;
      } else if(tab==='checklist'){
        c.innerHTML = `
          <div style="font-weight:700;color:var(--navy);font-size:13px;margin-bottom:10px;">Checklist Pekerjaan (dari KKM)</div>
          <div style="border:1px solid var(--line);border-radius:8px;overflow:hidden;">
            ${[
              ['Cek level oli & kebocoran','Normal','✓ OK'],
              ['Bersihkan filter udara','Bersih','✓ OK'],
              ['Uji tekanan & suhu kerja','3.2 bar / 78°C','✓ OK'],
              ['Cek getaran & suara abnormal','2.8 mm/s','✓ OK'],
              ['Oil sampling & analisa','Sample dikirim','✓ OK']
            ].map(row=>`
              <div style="display:grid;grid-template-columns:2fr 1fr 1fr;padding:8px 12px;border-bottom:1px solid var(--line);font-size:12px;align-items:center;">
                <div style="font-weight:600;">${row[0]}</div>
                <div style="color:var(--muted);">${row[1]}</div>
                <div style="color:var(--green);font-weight:700;">${row[2]}</div>
              </div>
            `).join('')}
          </div>
          <div class="hint ok" style="margin-top:12px;">✅ Semua item checklist terpenuhi. Verifikasi HO: <strong>LAYAK</strong>.</div>
        `;
      } else {
        c.innerHTML = `
          <div class="timeline">
            <div class="tl-item done"><div class="tl-title">Laporan dibuat oleh KKM</div><div class="tl-time">2 hari lalu · 08:15 WIB</div><div class="tl-desc">Checklist harian & temuan diinput dari kapal.</div></div>
            <div class="tl-item done"><div class="tl-title">Diterima Tim Teknik HO</div><div class="tl-time">2 hari lalu · 09:40 WIB</div><div class="tl-desc">Verifikasi data & penugasan teknisi.</div></div>
            <div class="tl-item pending"><div class="tl-title">Menunggu approval Superintendent</div><div class="tl-time">—</div><div class="tl-desc">Perlu persetujuan Fleet Manager.</div></div>
          </div>
          <div class="hint" style="margin-top:12px;">📋 Semua perubahan status tercatat otomatis untuk audit ISM Code & Class Survey.</div>
        `;
      }
    }

    function approveReport(){
      if(!currentReport) return;
      currentReport.status='Selesai';
      currentReport.progress=100;
      renderTable();
      closeDrawer();
      showToast('✅ Laporan disetujui & ditutup');
    }

    function closeDrawer(){
      document.getElementById('drawer').classList.remove('open');
      document.getElementById('drawerOverlay').classList.remove('open');
    }

    /* ========== FILTER ========== */
    ['filterSearch','filterStatus','filterPrioritas','filterKapal'].forEach(id=>{
      const el = document.getElementById(id);
      el.addEventListener('input', renderTable);
      el.addEventListener('change', renderTable);
    });
    function resetFilter(){
      ['filterSearch','filterStatus','filterPrioritas','filterKapal'].forEach(id=>document.getElementById(id).value='');
      renderTable();
    }

    /* ========== TOAST ========== */
    let toastTimer;
    function showToast(msg){
      const t = document.getElementById('toast');
      document.getElementById('toastMsg').textContent = msg;
      t.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(()=>t.classList.remove('show'), 2800);
    }

    /* ========== INIT ========== */
    renderTable();
</script>
