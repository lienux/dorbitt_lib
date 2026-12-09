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

  /* ===== PAGE TITLE ===== */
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
  .badge-info{background:#dbeafe;color:#1d4e89;}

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

  /* ===== BUTTONS ===== */
  .btn-app-primary{background:var(--blue);border-color:var(--blue);color:#fff;}
  .btn-app-primary:hover{background:var(--navy-2);border-color:var(--navy-2);color:#fff;}
  .btn-app-accent{background:var(--accent);border-color:var(--accent);color:var(--navy);}
  .btn-app-accent:hover{filter:brightness(.92);color:var(--navy);}
  .btn-app-danger{background:var(--red);border-color:var(--red);color:#fff;}
  .btn-app-danger:hover{filter:brightness(.9);color:#fff;}

  /* ===== TABLE ===== */
  .table-app{margin:0;font-size:12.5px;}
  .table-app thead th{
    background:#eef2f7;color:var(--navy);text-transform:uppercase;
    font-size:10.5px;letter-spacing:.5px;font-weight:700;
    border-bottom:1px solid var(--line);white-space:nowrap;
  }
  .table-app tbody td{vertical-align:middle;border-top:1px solid var(--line);}
  .table-app tbody tr:hover{background:#f8fafc;}

  /* ===== SEVERITY PILL ===== */
  .sev-pill{
    display:inline-block;padding:4px 10px;border-radius:20px;
    font-size:11px;font-weight:700;
  }
  .sev-critical{background:#fee2e2;color:#b91c1c;}
  .sev-major{background:#fff3d6;color:#b45309;}
  .sev-minor{background:#dbeafe;color:#1d4e89;}
  .sev-cosmetic{background:#e2e8f0;color:#475569;}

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
    position:fixed;top:0;right:-600px;width:600px;max-width:94vw;height:100%;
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
  .tl-item.critical::before{background:var(--red);border-color:var(--red);}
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

  /* ===== PHOTO UPLOAD ===== */
  .photo-upload{
    border:2px dashed var(--line);border-radius:10px;
    padding:24px;text-align:center;cursor:pointer;
    transition:.15s;background:#fbfcfe;
  }
  .photo-upload:hover{border-color:var(--blue);background:#eff6ff;}
  .photo-upload i{font-size:28px;color:var(--muted);margin-bottom:8px;display:block;}
  .photo-upload .ptxt{font-size:12px;color:var(--muted);}
  .photo-preview{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;}
  .photo-preview .thumb{
    width:80px;height:80px;border-radius:8px;background:#e2e8f0;
    display:grid;place-items:center;color:var(--muted);font-size:11px;
    border:1px solid var(--line);position:relative;
  }
  .photo-preview .thumb .del{
    position:absolute;top:-6px;right:-6px;width:20px;height:20px;
    background:var(--red);color:#fff;border-radius:50%;border:none;
    font-size:10px;cursor:pointer;line-height:1;
  }
</style>

<div class="" style="">

  <!-- ============================================================ -->
  <!-- PAGE 1: LIST DATA ========================================== -->
  <!-- ============================================================ -->
  <div id="pageList">

    <div class="d-flex justify-content-between align-items-start flex-wrap mt-3 mb-3">
      <div>
        <h2 class="page-title">
          🔧 Breakdown & Damage Report
          <small>Laporan kerusakan dari KKM → HO Teknik → Superintendent → Work Order / Repair</small>
        </h2>
      </div>
      <div class="mt-2 mt-md-0">
        <button class="btn btn-outline-secondary btn-sm mr-1" id="btnExport">
          <i class="fas fa-download"></i> Export
        </button>
        <button class="btn btn-app-primary btn-sm" id="btnNewForm">
          <i class="fas fa-plus"></i> Buat Laporan Kerusakan
        </button>
      </div>
    </div>

    <!-- KPI -->
    <div class="row mb-3">
      <div class="col-6 col-md-3 mb-2">
        <div class="kpi ok">
          <div class="lbl">Total Laporan Bulan Ini</div>
          <div class="val" id="kpiTotal">0</div>
          <div class="sub">Semua kapal</div>
        </div>
      </div>
      <div class="col-6 col-md-3 mb-2">
        <div class="kpi warn">
          <div class="lbl">Menunggu Verifikasi</div>
          <div class="val" id="kpiReview">0</div>
          <div class="sub">Perlu ditinjau HO</div>
        </div>
      </div>
      <div class="col-6 col-md-3 mb-2">
        <div class="kpi danger">
          <div class="lbl">Kritis / Major</div>
          <div class="val" id="kpiCritical">0</div>
          <div class="sub">Perlu penanganan segera</div>
        </div>
      </div>
      <div class="col-6 col-md-3 mb-2">
        <div class="kpi purple">
          <div class="lbl">Dalam Perbaikan</div>
          <div class="val" id="kpiProgress">0</div>
          <div class="sub">Work Order aktif</div>
        </div>
      </div>
    </div>

    <!-- FILTER -->
    <div class="filter-bar">
      <div class="form-group grow">
        <label>🔍 Cari Kode / Kapal / Peralatan</label>
        <input type="text" class="form-control form-control-sm" id="filterSearch" placeholder="cari...">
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
        <label>Severity</label>
        <select class="form-control form-control-sm" id="filterSeverity">
          <option value="">Semua</option>
          <option>Critical</option>
          <option>Major</option>
          <option>Minor</option>
          <option>Cosmetic</option>
        </select>
      </div>
      <div class="form-group">
        <label>Status</label>
        <select class="form-control form-control-sm" id="filterStatus">
          <option value="">Semua</option>
          <option>Open</option>
          <option>Review</option>
          <option>In Progress</option>
          <option>Selesai</option>
          <option>Closed</option>
        </select>
      </div>
      <div class="form-group">
        <label>Tanggal</label>
        <input type="date" class="form-control form-control-sm" id="filterTanggal">
      </div>
      <div class="form-group">
        <button class="btn btn-outline-secondary btn-sm" id="btnResetFilter">
          <i class="fas fa-redo"></i> Reset
        </button>
      </div>
    </div>

    <!-- TABLE -->
    <div class="card-app">
      <div class="card-header">
        <h3><i class="fas fa-list"></i> Daftar Laporan Kerusakan</h3>
        <span class="badge-app badge-info" id="listCount">0 laporan</span>
      </div>
      <div class="table-responsive">
        <table class="table table-app table-hover mb-0">
          <thead>
            <tr>
              <th>Kode</th>
              <th>Tanggal</th>
              <th>Kapal</th>
              <th>Peralatan</th>
              <th>Kerusakan</th>
              <th>Severity</th>
              <th>Status</th>
              <th class="text-center">Aksi</th>
            </tr>
          </thead>
          <tbody id="reportBody"></tbody>
        </table>
      </div>
      <div class="card-body pt-2">
        <div class="hint">
          🔗 Data ini terhubung ke modul:
          <strong>🔧 Corrective Maintenance → Repair Request</strong> ·
          <strong>📋 Work Order Management</strong> ·
          <strong>📦 Spare Part Request</strong> ·
          <strong>🔬 Root Cause Analysis</strong> ·
          <strong>📜 CM History</strong>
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
          ➕ Buat Laporan Kerusakan Baru
          <small>Isi detail kerusakan, dampak operasional, dan tindakan sementara yang sudah dilakukan</small>
        </h2>
      </div>
      <div class="mt-2 mt-md-0">
        <button class="btn btn-outline-secondary btn-sm" id="btnBatalTop">
          <i class="fas fa-arrow-left"></i> Kembali
        </button>
      </div>
    </div>

    <form id="formBreakdown" novalidate>

      <!-- SECTION 1: HEADER LAPORAN -->
      <div class="card-app">
        <div class="card-header">
          <h3><span class="step">1</span> Informasi Laporan</h3>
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
                <label>Tanggal Kejadian <span class="req">*</span></label>
                <input type="date" class="form-control" id="tglKejadian" required>
              </div>
            </div>
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>Waktu Kejadian <span class="req">*</span></label>
                <input type="time" class="form-control" id="jamKejadian" required>
              </div>
            </div>
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>Kapal <span class="req">*</span></label>
                <select class="form-control" id="pilihKapal" required>
                  <option value="">-- Pilih Kapal --</option>
                  <option>MV Samudra Jaya</option>
                  <option>MV Bahari Nusantara</option>
                  <option>MT Karya Pacific</option>
                </select>
              </div>
            </div>
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>KKM / Pelapor <span class="req">*</span></label>
                <input type="text" class="form-control" value="Ir. Bambang S., M.Mar.E" readonly>
              </div>
            </div>
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>Posisi / Jabatan</label>
                <input type="text" class="form-control" value="Kepala Kamar Mesin" readonly>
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
                <label>Lokasi Kejadian</label>
                <input type="text" class="form-control" id="lokasi" placeholder="cth: Kamar Mesin, Deck 2, Tanki Ballast">
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 2: DATA PERALATAN & KERUSAKAN -->
      <div class="card-app">
        <div class="card-header">
          <h3><span class="step">2</span> Data Peralatan & Kerusakan</h3>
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
                  <option>Hull & Structure</option>
                </select>
              </div>
            </div>
            <div class="col-md-4 col-sm-6">
              <div class="form-group">
                <label>Tag / Nama Peralatan <span class="req">*</span></label>
                <input type="text" class="form-control" id="namaAlat" placeholder="cth: AE No.1 — CAT 3512">
              </div>
            </div>
            <div class="col-md-4 col-sm-6">
              <div class="form-group">
                <label>Running Hours (RH) saat Kejadian</label>
                <input type="number" class="form-control" id="rh" placeholder="cth: 12450">
              </div>
            </div>
            <div class="col-md-4 col-sm-6">
              <div class="form-group">
                <label>Jenis Kerusakan <span class="req">*</span></label>
                <select class="form-control" id="jenisKerusakan">
                  <option>Mechanical Failure</option>
                  <option>Electrical Failure</option>
                  <option>Structural Damage</option>
                  <option>Corrosion / Wear</option>
                  <option>Leakage / Kebocoran</option>
                  <option>Vibration / Overheat</option>
                  <option>Human Error</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            <div class="col-md-4 col-sm-6">
              <div class="form-group">
                <label>Severity <span class="req">*</span></label>
                <select class="form-control" id="severity">
                  <option value="Minor">Minor — tidak mengganggu operasi</option>
                  <option value="Major">Major — mengganggu sebagian operasi</option>
                  <option value="Critical">Critical — kapal tidak bisa beroperasi</option>
                  <option value="Cosmetic">Cosmetic — hanya estetika</option>
                </select>
              </div>
            </div>
            <div class="col-md-4 col-sm-6">
              <div class="form-group">
                <label>Dampak Operasional</label>
                <select class="form-control" id="dampak">
                  <option>No Impact — Operasi normal</option>
                  <option>Reduced Capacity — Operasi terbatas</option>
                  <option>Downtime — Mesin mati</option>
                  <option>Safety Risk — Bahaya keselamatan</option>
                  <option>Environmental Risk — Risiko lingkungan</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 3: DESKRIPSI KERUSAKAN -->
      <div class="card-app">
        <div class="card-header">
          <h3><span class="step">3</span> Deskripsi Kerusakan & Tindakan</h3>
        </div>
        <div class="card-body">
          <div class="row">
            <div class="col-md-12">
              <div class="form-group">
                <label>Deskripsi Kerusakan <span class="req">*</span></label>
                <textarea class="form-control" id="deskripsi" rows="3"
                          placeholder="cth: Ditemukan kebocoran oli pada seal crankshaft, oli menetes ke lantai kamar mesin..."></textarea>
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Penyebab Sementara (dugaan)</label>
                <textarea class="form-control" id="penyebab" rows="2"
                          placeholder="cth: Seal sudah aus karena usia pakai..."></textarea>
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Tindakan Sementara yang Dilakukan</label>
                <textarea class="form-control" id="tindakanSementara" rows="2"
                          placeholder="cth: Ditampung dengan drip pan, monitoring level oli tiap 4 jam..."></textarea>
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Suku Cadang yang Dibutuhkan</label>
                <textarea class="form-control" id="sparePart" rows="2"
                          placeholder="cth: Crankshaft seal 1 set, oli SAE 40 20L..."></textarea>
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Rekomendasi untuk HO</label>
                <textarea class="form-control" id="rekomendasi" rows="2"
                          placeholder="cth: Perlu penggantian seal pada port berikutnya..."></textarea>
              </div>
            </div>
          </div>

          <!-- FOTO -->
          <div class="form-group mt-2">
            <label>Foto / Dokumentasi Kerusakan</label>
            <div class="photo-upload" id="photoUpload">
              <i class="fas fa-cloud-upload-alt"></i>
              <div class="ptxt">Klik untuk upload foto kerusakan (JPG, PNG, max 5MB per foto)</div>
              <input type="file" id="fileInput" accept="image/*" multiple style="display:none;">
            </div>
            <div class="photo-preview" id="photoPreview"></div>
          </div>
        </div>
      </div>

      <!-- SECTION 4: TARGET & STATUS -->
      <div class="card-app">
        <div class="card-header">
          <h3><span class="step">4</span> Target Penyelesaian & Status</h3>
        </div>
        <div class="card-body">
          <div class="row">
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>Prioritas Penanganan <span class="req">*</span></label>
                <select class="form-control" id="prioritas">
                  <option>Rendah</option>
                  <option selected>Sedang</option>
                  <option>Tinggi</option>
                  <option>Kritis</option>
                </select>
              </div>
            </div>
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>Target Perbaikan</label>
                <input type="date" class="form-control" id="targetPerbaikan">
              </div>
            </div>
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>Perlu Spare Part dari HO?</label>
                <select class="form-control" id="perluSpare">
                  <option value="no">Tidak</option>
                  <option value="yes">Ya — perlu pengiriman</option>
                </select>
              </div>
            </div>
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>Status Laporan</label>
                <select class="form-control" id="statusLaporan">
                  <option value="draft">Draft</option>
                  <option value="submitted" selected>Submitted ke HO</option>
                </select>
              </div>
            </div>
          </div>

          <div class="hint warn">
            ⚠️ Laporan dengan severity <strong>Critical</strong> akan otomatis mengirim notifikasi ke HO & Superintendent, dan membuat <strong>Work Order</strong> dengan prioritas tinggi.
          </div>

          <div class="d-flex justify-content-end mt-3" style="gap:8px;">
            <button type="button" class="btn btn-outline-secondary btn-sm" id="btnBatalBottom">Batal</button>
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

<script src="https://code.jquery.com/jquery-3.6.4.min.js"></script>

<script>
$(function() {

  /* ============================================================
     STATE
     ============================================================ */
  let reports = [
    { kode:'BDR-2026-0042', tanggal:'2026-12-09', jam:'14:30', kapal:'MV Samudra Jaya',     alat:'AE No.1 — CAT 3512',      jenis:'Mechanical Failure', severity:'Critical', status:'Review',      prioritas:'Kritis',  deskripsi:'Kebocoran oli pada seal crankshaft, oli menetes ke lantai kamar mesin', dampak:'Downtime', target:'2026-12-10' },
    { kode:'BDR-2026-0041', tanggal:'2026-12-08', jam:'09:15', kapal:'MV Bahari Nusantara', alat:'Boiler — Auxiliary',      jenis:'Overheat',           severity:'Major',    status:'In Progress', prioritas:'Tinggi',  deskripsi:'Suhu boiler melebihi batas normal, alarm overheat aktif', dampak:'Reduced Capacity', target:'2026-12-12' },
    { kode:'BDR-2026-0040', tanggal:'2026-12-07', jam:'22:45', kapal:'MT Karya Pacific',    alat:'ME No.2 — MAN B&W',      jenis:'Vibration / Overheat',severity:'Critical', status:'Open',        prioritas:'Kritis',  deskripsi:'Getaran abnormal pada main engine, suhu oli naik drastis', dampak:'Downtime', target:'2026-12-09' },
    { kode:'BDR-2026-0039', tanggal:'2026-12-06', jam:'11:20', kapal:'MV Samudra Jaya',     alat:'Pompa Ballast No.1',      jenis:'Leakage / Kebocoran', severity:'Minor',    status:'Selesai',     prioritas:'Sedang',  deskripsi:'Kebocoran minor pada flange pipa discharge pompa ballast', dampak:'No Impact', target:'2026-12-08' },
    { kode:'BDR-2026-0038', tanggal:'2026-12-05', jam:'16:00', kapal:'MV Bahari Nusantara', alat:'Steering Gear — Hydraulic',jenis:'Electrical Failure', severity:'Major',    status:'Closed',      prioritas:'Tinggi',  deskripsi:'Motor hydraulic steering gear tidak merespon, breaker trip', dampak:'Reduced Capacity', target:'2026-12-07' },
    { kode:'BDR-2026-0037', tanggal:'2026-12-04', jam:'08:30', kapal:'MT Karya Pacific',    alat:'Hull — Starboard Side',  jenis:'Corrosion / Wear',   severity:'Minor',    status:'Selesai',     prioritas:'Rendah',  deskripsi:'Korosi permukaan pada hull starboard side area waterline', dampak:'No Impact', target:'2026-12-15' },
    { kode:'BDR-2026-0036', tanggal:'2026-12-03', jam:'19:45', kapal:'MV Samudra Jaya',     alat:'Purifier No.1',           jenis:'Mechanical Failure', severity:'Minor',    status:'Closed',      prioritas:'Rendah',  deskripsi:'Purifier tidak berputar normal, suara abnormal', dampak:'No Impact', target:'2026-12-05' }
  ];

  let currentReportIdx = null;
  let toastTimer;
  let uploadedPhotos = [];

  /* ============================================================
     UTILS
     ============================================================ */
  function showToast(msg) {
    $('#toastMsg').text(msg);
    $('#toastApp').addClass('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $('#toastApp').removeClass('show'), 2800);
  }

  function formatDate(d) {
    if (!d) return '-';
    const dt = new Date(d);
    return dt.toLocaleDateString('id-ID', { day:'2-digit', month:'short', year:'numeric' });
  }

  function generateKode() {
    const year = new Date().getFullYear();
    const rand = String(Math.floor(Math.random() * 9000) + 1000);
    return 'BDR-' + year + '-' + rand;
  }

  /* ============================================================
     INIT DATE
     ============================================================ */
  $('#tglKejadian').val(new Date().toISOString().split('T')[0]);
  $('#jamKejadian').val(new Date().toTimeString().slice(0, 5));

  /* ============================================================
     ROLE SWITCH
     ============================================================ */
  $('#roleSelect').on('change', function() {
    const role = $(this).val();
    const names = { kkm: 'Ir. Bambang S. (KKM)', ho: 'Tim Teknik HO', super: 'Superintendent' };
    const msgs = {
      kkm:   '👨‍✈️ Mode KKM — Input Laporan Aktif',
      ho:    '🏢 Mode Tim Teknik HO — Verifikasi Aktif',
      super: '👔 Mode Superintendent — Approval Aktif'
    };
    $('#userName').text(names[role]);
    showToast(msgs[role]);
  });

  /* ============================================================
     OPEN / CLOSE FORM
     ============================================================ */
  function openForm() {
    $('#pageList').addClass('hidden');
    $('#pageForm').removeClass('hidden');

    // Reset form
    $('#kodeLaporan').val(generateKode());
    $('#tglKejadian').val(new Date().toISOString().split('T')[0]);
    $('#jamKejadian').val(new Date().toTimeString().slice(0, 5));
    $('#pilihKapal').val('');
    $('#voyage').val('');
    $('#lokasi').val('');
    $('#kategoriAlat').val('Main Engine');
    $('#namaAlat').val('');
    $('#rh').val('');
    $('#jenisKerusakan').val('Mechanical Failure');
    $('#severity').val('Minor');
    $('#dampak').val('No Impact — Operasi normal');
    $('#deskripsi').val('');
    $('#penyebab').val('');
    $('#tindakanSementara').val('');
    $('#sparePart').val('');
    $('#rekomendasi').val('');
    $('#prioritas').val('Sedang');
    $('#targetPerbaikan').val('');
    $('#perluSpare').val('no');
    $('#statusLaporan').val('submitted');
    uploadedPhotos = [];
    renderPhotoPreview();

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeForm() {
    if (!confirm('Yakin ingin membatalkan? Data yang belum disimpan akan hilang.')) return;
    $('#pageForm').addClass('hidden');
    $('#pageList').removeClass('hidden');
  }

  $('#btnNewForm').on('click', openForm);
  $('#btnBatalTop, #btnBatalBottom').on('click', closeForm);
  $('#btnExport').on('click', () => showToast('📥 Export laporan ke Excel'));
  $('#btnDraft').on('click', () => showToast('💾 Draft disimpan lokal'));

  /* ============================================================
     PHOTO UPLOAD
     ============================================================ */
  $('#photoUpload').on('click', () => $('#fileInput').click());

  $('#fileInput').on('change', function() {
    const files = this.files;
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (file.size > 5 * 1024 * 1024) {
        showToast('⚠️ File ' + file.name + ' melebihi 5MB');
        continue;
      }
      uploadedPhotos.push({ name: file.name, size: file.size });
    }
    renderPhotoPreview();
    $(this).val('');
  });

  function renderPhotoPreview() {
    const $preview = $('#photoPreview').empty();
    uploadedPhotos.forEach((p, i) => {
      $preview.append(`
        <div class="thumb">
          <i class="fas fa-image"></i>
          <button type="button" class="del" data-idx="${i}">×</button>
        </div>
      `);
    });
  }

  $(document).on('click', '.photo-preview .del', function(e) {
    e.stopPropagation();
    const idx = $(this).data('idx');
    uploadedPhotos.splice(idx, 1);
    renderPhotoPreview();
  });

  /* ============================================================
     SUBMIT FORM
     ============================================================ */
  $('#formBreakdown').on('submit', function(e) {
    e.preventDefault();

    if (!$('#pilihKapal').val())  { showToast('⚠️ Pilih kapal terlebih dahulu'); return; }
    if (!$('#namaAlat').val().trim()) { showToast('⚠️ Nama peralatan wajib diisi'); return; }
    if (!$('#deskripsi').val().trim()) { showToast('⚠️ Deskripsi kerusakan wajib diisi'); return; }

    const data = {
      kode:      $('#kodeLaporan').val(),
      tanggal:   $('#tglKejadian').val(),
      jam:       $('#jamKejadian').val(),
      kapal:     $('#pilihKapal').val(),
      alat:      $('#namaAlat').val().trim(),
      jenis:     $('#jenisKerusakan').val(),
      severity:  $('#severity').val(),
      status:    'Review',
      prioritas: $('#prioritas').val(),
      deskripsi: $('#deskripsi').val().trim(),
      dampak:    $('#dampak').val().split(' — ')[0],
      target:    $('#targetPerbaikan').val() || '-'
    };

    reports.unshift(data);
    renderTable();

    // Kembali ke list
    $('#pageForm').addClass('hidden');
    $('#pageList').removeClass('hidden');

    showToast('📤 Laporan kerusakan dikirim ke HO — menunggu verifikasi');
  });

  /* ============================================================
     RENDER TABLE
     ============================================================ */
  function renderTable() {
    const q  = $('#filterSearch').val().toLowerCase();
    const kp = $('#filterKapal').val();
    const sv = $('#filterSeverity').val();
    const st = $('#filterStatus').val();
    const tg = $('#filterTanggal').val();

    const filtered = reports.filter(r => {
      const matchQ = !q ||
        r.kode.toLowerCase().includes(q) ||
        r.kapal.toLowerCase().includes(q) ||
        r.alat.toLowerCase().includes(q) ||
        r.deskripsi.toLowerCase().includes(q);
      return matchQ &&
        (!kp || r.kapal === kp) &&
        (!sv || r.severity === sv) &&
        (!st || r.status === st) &&
        (!tg || r.tanggal === tg);
    });

    // KPI
    $('#kpiTotal').text(filtered.length);
    $('#kpiReview').text(filtered.filter(r => r.status === 'Review' || r.status === 'Open').length);
    $('#kpiCritical').text(filtered.filter(r => r.severity === 'Critical' || r.severity === 'Major').length);
    $('#kpiProgress').text(filtered.filter(r => r.status === 'In Progress').length);
    $('#listCount').text(filtered.length + ' laporan');

    const $body = $('#reportBody').empty();

    if (filtered.length === 0) {
      $body.append(`
        <tr><td colspan="8">
          <div class="empty-state">
            <i class="fas fa-inbox"></i>
            Tidak ada laporan kerusakan yang cocok.
          </div>
        </td></tr>
      `);
      return;
    }

    filtered.forEach(r => {
      const sevCls = {
        'Critical': 'sev-critical',
        'Major':    'sev-major',
        'Minor':    'sev-minor',
        'Cosmetic': 'sev-cosmetic'
      }[r.severity] || 'sev-minor';

      const badgeCls = {
        'Open':        'badge-open',
        'Review':      'badge-review',
        'In Progress': 'badge-progress',
        'Selesai':     'badge-done',
        'Closed':      'badge-done'
      }[r.status] || 'badge-open';

      const idx = reports.indexOf(r);

      $body.append(`
        <tr>
          <td><strong>${r.kode}</strong></td>
          <td>${formatDate(r.tanggal)} <small class="text-muted">${r.jam || ''}</small></td>
          <td>${r.kapal}</td>
          <td>${r.alat}</td>
          <td style="max-width:200px;">
            <span class="d-inline-block text-truncate" style="max-width:190px;" title="${r.deskripsi}">${r.deskripsi}</span>
          </td>
          <td><span class="sev-pill ${sevCls}">${r.severity}</span></td>
          <td><span class="badge-app ${badgeCls}">${r.status}</span></td>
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
  $('#filterSearch, #filterKapal, #filterSeverity, #filterStatus, #filterTanggal')
    .on('input change', renderTable);

  $('#btnResetFilter').on('click', function() {
    $('#filterSearch, #filterKapal, #filterSeverity, #filterStatus, #filterTanggal').val('');
    renderTable();
  });

  /* ============================================================
     DRAWER DETAIL
     ============================================================ */
  $(document).on('click', '.btn-detail', function() {
    const idx = $(this).data('idx');
    const r = reports[idx];
    if (!r) return;
    currentReportIdx = idx;

    const sevCls = {
      'Critical': 'sev-critical',
      'Major':    'sev-major',
      'Minor':    'sev-minor',
      'Cosmetic': 'sev-cosmetic'
    }[r.severity] || 'sev-minor';

    $('#dTitle').text(r.kode);
    $('#dSub').text(r.kapal + ' · ' + r.alat);

    $('#drawerBody').html(`
      <div class="kv"><span class="k">Tanggal Kejadian</span><span class="v">${formatDate(r.tanggal)} · ${r.jam || '-'}</span></div>
      <div class="kv"><span class="k">Kapal</span><span class="v">${r.kapal}</span></div>
      <div class="kv"><span class="k">Peralatan</span><span class="v">${r.alat}</span></div>
      <div class="kv"><span class="k">Jenis Kerusakan</span><span class="v">${r.jenis}</span></div>
      <div class="kv"><span class="k">Severity</span><span class="v"><span class="sev-pill ${sevCls}">${r.severity}</span></span></div>
      <div class="kv"><span class="k">Prioritas</span><span class="v">${r.prioritas}</span></div>
      <div class="kv"><span class="k">Dampak Operasional</span><span class="v">${r.dampak}</span></div>
      <div class="kv"><span class="k">Status</span><span class="v">${r.status}</span></div>
      <div class="kv"><span class="k">Target Perbaikan</span><span class="v">${r.target || '-'}</span></div>

      <div class="mt-3 mb-2 font-weight-bold" style="color:var(--navy);font-size:13px;">Deskripsi Kerusakan</div>
      <div class="alert-app ${r.severity === 'Critical' ? 'danger' : 'warn'}" style="border-radius:8px;padding:10px 14px;background:${r.severity === 'Critical' ? '#fef2f2' : '#fffbeb'};border-left:3px solid ${r.severity === 'Critical' ? 'var(--red)' : 'var(--amber)'};font-size:12.5px;">
        ${r.deskripsi}
      </div>

      <div class="mt-3 mb-2 font-weight-bold" style="color:var(--navy);font-size:13px;">Riwayat Penanganan</div>
      <div class="timeline">
        <div class="tl-item ${r.severity === 'Critical' ? 'critical' : 'done'}">
          <div class="tl-title">Laporan dibuat oleh KKM</div>
          <div class="tl-time">${formatDate(r.tanggal)} · ${r.jam || '-'} WIB</div>
          <div class="tl-desc">Kerusakan dilaporkan dari kapal.</div>
        </div>
        <div class="tl-item done">
          <div class="tl-title">Diterima Tim Teknik HO</div>
          <div class="tl-time">+30 menit</div>
          <div class="tl-desc">Verifikasi data & penugasan teknisi.</div>
        </div>
        ${r.status === 'Selesai' || r.status === 'Closed' ? `
          <div class="tl-item done">
            <div class="tl-title">Perbaikan selesai</div>
            <div class="tl-time">${r.target}</div>
            <div class="tl-desc">Kerusakan berhasil diperbaiki.</div>
          </div>
        ` : `
          <div class="tl-item pending">
            <div class="tl-title">Menunggu perbaikan</div>
            <div class="tl-time">—</div>
            <div class="tl-desc">Target: ${r.target || '-'}</div>
          </div>
        `}
      </div>

      <div class="hint mt-3">
        💬 <strong>Komentar HO:</strong> Mohon lampirkan foto detail dan update status perbaikan setiap 4 jam.
      </div>

      <div class="d-flex flex-wrap mt-3" style="gap:8px;">
        ${r.severity === 'Critical' ? `
          <button class="btn btn-app-danger btn-sm btn-create-wo" data-idx="${idx}">
            <i class="fas fa-tools"></i> Buat Work Order (Kritis)
          </button>
        ` : `
          <button class="btn btn-app-primary btn-sm btn-create-wo" data-idx="${idx}">
            <i class="fas fa-tools"></i> Buat Work Order
          </button>
        `}
        <button class="btn btn-app-accent btn-sm btn-comment-report">
          <i class="fas fa-comment"></i> Komentar
        </button>
        <button class="btn btn-outline-secondary btn-sm btn-request-part">
          <i class="fas fa-box"></i> Request Spare Part
        </button>
      </div>
    `);

    $('#drawerOverlay').addClass('show');
    $('#drawer').addClass('show');
  });

  $(document).on('click', '.btn-create-wo', function() {
    const idx = $(this).data('idx');
    const r = reports[idx];
    r.status = 'In Progress';
    renderTable();
    closeDrawer();
    showToast('🔧 Work Order dibuat untuk ' + r.alat);
  });

  $(document).on('click', '.btn-comment-report',  () => showToast('📝 Komentar dikirim ke kapal'));
  $(document).on('click', '.btn-request-part',    () => showToast('📦 Request spare part dibuat'));

  function closeDrawer() {
    $('#drawer').removeClass('show');
    $('#drawerOverlay').removeClass('show');
  }

  $('#btnCloseDrawer, #drawerOverlay').on('click', closeDrawer);

  /* ============================================================
     INIT
     ============================================================ */
  renderTable();
});
</script>
