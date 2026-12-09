<style>
  :root{
    --navy:#0b2545; --navy-2:#13315c; --blue:#1d4e89;
    --accent:#2ec4b6; --amber:#ff9f1c; --red:#e63946;
    --green:#2a9d8f; --bg:#f4f6f9; --line:#e2e8f0;
  }
  body{background:var(--bg);font-family:'Segoe UI',system-ui,sans-serif;font-size:14px;color:#1f2937;}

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
    color:var(--navy);display:grid;place-items:center;
    font-weight:800;font-size:16px;
  }
  .app-topbar h1{font-size:15px;font-weight:700;margin:0;}
  .app-topbar small{display:block;font-size:10.5px;opacity:.75;}
  .app-topbar .right{display:flex;align-items:center;gap:10px;font-size:12px;}
  .app-topbar .chip{
    background:rgba(255,255,255,.12);padding:5px 12px;border-radius:20px;
    font-size:11.5px;
  }
  .app-topbar .chip .dot{
    display:inline-block;width:7px;height:7px;border-radius:50%;
    background:#4ade80;margin-right:5px;
  }

  /* ===== BREADCRUMB ===== */
  .app-breadcrumb{
    font-size:11.5px;color:#64748b;padding:14px 0 0;
  }
  .app-breadcrumb a{color:var(--blue);text-decoration:none;}
  .app-breadcrumb .sep{color:#cbd5e1;margin:0 4px;}
  .app-breadcrumb .current{color:var(--navy);font-weight:600;}

  /* ===== PAGE HEADER ===== */
  .page-title{font-size:20px;font-weight:800;color:var(--navy);margin:0;}
  .page-title small{display:block;font-size:12px;color:#64748b;font-weight:400;margin-top:3px;}

  /* ===== CARDS ===== */
  .card-app{
    background:#fff;border:1px solid var(--line);border-radius:12px;
    box-shadow:0 1px 3px rgba(0,0,0,.04);margin-bottom:16px;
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

  /* ===== KPI MINI ===== */
  .kpi-mini{
    background:#fff;border:1px solid var(--line);border-radius:10px;
    padding:12px 14px;position:relative;overflow:hidden;height:100%;
  }
  .kpi-mini::before{
    content:'';position:absolute;top:0;left:0;width:100%;height:3px;background:var(--accent);
  }
  .kpi-mini.kpi-ok::before{background:var(--green);}
  .kpi-mini.kpi-warn::before{background:var(--amber);}
  .kpi-mini.kpi-danger::before{background:var(--red);}
  .kpi-mini .lbl{
    font-size:10.5px;color:#64748b;font-weight:700;
    text-transform:uppercase;letter-spacing:.5px;
  }
  .kpi-mini .val{font-size:24px;font-weight:800;color:var(--navy);margin:4px 0 2px;line-height:1;}
  .kpi-mini .sub{font-size:11px;color:#64748b;}

  /* ===== BADGE ===== */
  .badge-app{padding:4px 10px;border-radius:20px;font-size:11px;font-weight:700;}
  .badge-ok{background:#d1fae5;color:#047857;}
  .badge-warn{background:#fff3d6;color:#b45309;}
  .badge-danger{background:#fee2e2;color:#b91c1c;}
  .badge-info{background:#dbeafe;color:#1d4e89;}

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
    height:6px;background:#e2e8f0;border-radius:3px;overflow:hidden;
    min-width:70px;
  }
  .progress-app .bar{height:100%;background:var(--green);border-radius:3px;transition:width .3s;}
  .progress-app .bar.warn{background:var(--amber);}
  .progress-app .bar.danger{background:var(--red);}

  /* ===== AE CARD ===== */
  .ae-card{
    border:2px solid var(--line);border-radius:10px;padding:14px;
    background:#fff;cursor:pointer;transition:.15s;height:100%;
  }
  .ae-card:hover{border-color:var(--blue);}
  .ae-card.selected{border-color:var(--accent);background:#f0fdfa;}
  .ae-card .ae-head{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;}
  .ae-card .ae-name{font-weight:800;font-size:13.5px;color:var(--navy);}
  .ae-card .ae-type{font-size:10.5px;color:#64748b;}
  .ae-card .status-dot{width:10px;height:10px;border-radius:50%;flex-shrink:0;}
  .dot-ok{background:var(--green);}
  .dot-warn{background:var(--amber);}
  .dot-danger{background:var(--red);}
  .ae-card .rh-display{font-size:24px;font-weight:800;color:var(--navy);margin:6px 0 2px;line-height:1;}
  .ae-card .rh-label{font-size:10px;color:#64748b;text-transform:uppercase;letter-spacing:.4px;}
  .ae-card .next-service{margin-top:10px;padding-top:10px;border-top:1px dashed var(--line);font-size:11px;}
  .ae-card .next-service .row-line{display:flex;justify-content:space-between;margin-bottom:3px;}
  .ae-card .next-service .k{color:#64748b;}
  .ae-card .next-service .v{font-weight:700;color:var(--navy);}

  /* ===== CALC BOX ===== */
  .calc-box{
    background:linear-gradient(135deg,#f0fdfa,#ecfdf5);
    border:1px solid #99f6e4;border-radius:10px;padding:14px 16px;
  }
  .calc-box .ct{font-size:12px;font-weight:700;color:var(--navy);margin-bottom:10px;}
  .calc-box .ci{background:#fff;border-radius:8px;padding:8px 10px;border:1px solid #ccfbf1;height:100%;}
  .calc-box .ci .l{font-size:9.5px;color:#64748b;font-weight:700;text-transform:uppercase;letter-spacing:.3px;}
  .calc-box .ci .v{font-size:16px;font-weight:800;color:var(--navy);margin-top:2px;}
  .calc-box .ci .v.danger{color:var(--red);}
  .calc-box .ci .v.warn{color:var(--amber);}
  .calc-box .ci .v.ok{color:var(--green);}

  /* ===== ALERT BOX ===== */
  .alert-app{
    border-radius:10px;padding:12px 16px;margin-bottom:10px;
    display:flex;gap:12px;align-items:flex-start;font-size:12.5px;
  }
  .alert-app.ok{background:#ecfdf5;border-left:4px solid var(--green);color:#065f46;}
  .alert-app.warn{background:#fffbeb;border-left:4px solid var(--amber);color:#78350f;}
  .alert-app.danger{background:#fef2f2;border-left:4px solid var(--red);color:#7f1d1d;}
  .alert-app .ico{font-size:18px;flex-shrink:0;}
  .alert-app b{display:block;margin-bottom:2px;}

  /* ===== HINT ===== */
  .hint-app{
    background:#eff6ff;border-left:3px solid var(--blue);
    padding:10px 14px;border-radius:0 8px 8px 0;font-size:11.5px;
    color:#1e3a5f;
  }

  /* ===== BUTTON ===== */
  .btn-app-primary{background:var(--blue);border-color:var(--blue);color:#fff;}
  .btn-app-primary:hover{background:var(--navy-2);border-color:var(--navy-2);color:#fff;}
  .btn-app-accent{background:var(--accent);border-color:var(--accent);color:var(--navy);}
  .btn-app-accent:hover{filter:brightness(.92);color:var(--navy);}

  /* ===== DRAWER DETAIL ===== */
  .drawer-overlay{
    position:fixed;inset:0;background:rgba(11,37,69,.45);
    z-index:1040;display:none;backdrop-filter:blur(2px);
  }
  .drawer-overlay.show{display:block;}
  .drawer{
    position:fixed;top:0;right:-520px;width:520px;max-width:94vw;height:100%;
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
  .drawer .kv .k{color:#64748b;font-weight:600;}
  .drawer .kv .v{font-weight:600;color:var(--navy);text-align:right;}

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

  .empty-state{text-align:center;padding:40px 20px;color:#94a3b8;}
  .empty-state i{font-size:36px;display:block;margin-bottom:10px;opacity:.5;}

  .hidden{display:none !important;}

  /* ===== FORM LABEL ===== */
  .form-group label{
    font-size:11.5px;font-weight:600;color:#64748b;margin-bottom:4px;
  }
  .form-group label .req{color:var(--red);}
  .form-control{font-size:12.5px;height:auto;padding:8px 11px;border-color:var(--line);}
  .form-control:focus{border-color:var(--blue);box-shadow:0 0 0 3px rgba(29,78,137,.12);}
  .form-control[readonly]{background:#eef2f7;color:#64748b;}
  .form-control-sm{font-size:11.5px;padding:6px 10px;}
  .hint-text{font-size:10.5px;color:#94a3b8;margin-top:3px;}
</style>

<div class="">

  <!-- ============================================================ -->
  <!-- PAGE 1: LIST DATA ========================================== -->
  <!-- ============================================================ -->
  <div id="pageList">

    <div class="d-flex justify-content-between align-items-start flex-wrap mt-3 mb-3">
      <div>
        <h2 class="page-title">
          ⏲️ Auxiliary Engine Usage Log
          <small>Riwayat pemakaian AE per kapal — dasar penentuan jadwal service</small>
        </h2>
      </div>
      <div class="mt-2 mt-md-0">
        <button class="btn btn-outline-secondary btn-sm mr-1" id="btnExport">
          <i class="fas fa-download"></i> Export
        </button>
        <button class="btn btn-app-primary btn-sm" id="btnTambahBaru">
          <i class="fas fa-plus"></i> Tambah Laporan Baru
        </button>
      </div>
    </div>

    <!-- KPI MINI -->
    <div class="row mb-3" id="kpiRow">
      <div class="col-6 col-md-3 mb-2">
        <div class="kpi-mini kpi-ok">
          <div class="lbl">Total Laporan</div>
          <div class="val" id="kpiTotal">0</div>
          <div class="sub">Bulan ini</div>
        </div>
      </div>
      <div class="col-6 col-md-3 mb-2">
        <div class="kpi-mini">
          <div class="lbl">AE Aktif</div>
          <div class="val" id="kpiAE">0</div>
          <div class="sub">Semua kapal</div>
        </div>
      </div>
      <div class="col-6 col-md-3 mb-2">
        <div class="kpi-mini kpi-warn">
          <div class="lbl">Mendekati Service</div>
          <div class="val" id="kpiWarn">0</div>
          <div class="sub">Sisa &lt; 100 RH</div>
        </div>
      </div>
      <div class="col-6 col-md-3 mb-2">
        <div class="kpi-mini kpi-danger">
          <div class="lbl">Overdue Service</div>
          <div class="val" id="kpiDanger">0</div>
          <div class="sub">Perlu segera</div>
        </div>
      </div>
    </div>

    <!-- FILTER -->
    <div class="card-app">
      <div class="card-body py-3">
        <div class="row">
          <div class="col-md-3 col-sm-6 mb-2">
            <div class="form-group mb-0">
              <label>🔍 Cari</label>
              <input type="text" class="form-control form-control-sm" id="filterSearch"
                     placeholder="Kode / AE / kapal...">
            </div>
          </div>
          <div class="col-md-2 col-sm-6 mb-2">
            <div class="form-group mb-0">
              <label>Kapal</label>
              <select class="form-control form-control-sm" id="filterKapal">
                <option value="">Semua Kapal</option>
                <option value="SJ">MV Samudra Jaya</option>
                <option value="BN">MV Bahari Nusantara</option>
                <option value="KP">MT Karya Pacific</option>
              </select>
            </div>
          </div>
          <div class="col-md-2 col-sm-6 mb-2">
            <div class="form-group mb-0">
              <label>AE</label>
              <select class="form-control form-control-sm" id="filterAE">
                <option value="">Semua AE</option>
                <option value="AE No.1">AE No.1</option>
                <option value="AE No.2">AE No.2</option>
                <option value="AE No.3">AE No.3</option>
              </select>
            </div>
          </div>
          <div class="col-md-2 col-sm-6 mb-2">
            <div class="form-group mb-0">
              <label>Status</label>
              <select class="form-control form-control-sm" id="filterStatus">
                <option value="">Semua</option>
                <option value="ok">Aman</option>
                <option value="warn">Mendekati</option>
                <option value="danger">Overdue</option>
              </select>
            </div>
          </div>
          <div class="col-md-2 col-sm-6 mb-2">
            <div class="form-group mb-0">
              <label>Tanggal</label>
              <input type="date" class="form-control form-control-sm" id="filterTanggal">
            </div>
          </div>
          <div class="col-md-1 col-sm-6 mb-2 d-flex align-items-end">
            <button class="btn btn-outline-secondary btn-sm btn-block" id="btnResetFilter">
              <i class="fas fa-redo"></i>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- TABLE LIST -->
    <div class="card-app">
      <div class="card-header">
        <h3><i class="fas fa-list"></i> Daftar Laporan Penggunaan AE</h3>
        <span class="badge-app badge-info" id="listCount">0 laporan</span>
      </div>
      <div class="table-responsive">
        <table class="table table-app table-hover mb-0">
          <thead>
            <tr>
              <th>Kode</th>
              <th>Tanggal</th>
              <th>Kapal</th>
              <th>AE</th>
              <th class="text-right">RH Awal</th>
              <th class="text-right">RH Akhir</th>
              <th class="text-right">Total RH</th>
              <th class="text-right">Target</th>
              <th class="text-right">Sisa</th>
              <th>Status</th>
              <th class="text-center">Aksi</th>
            </tr>
          </thead>
          <tbody id="listBody"></tbody>
        </table>
      </div>
      <div class="card-body pt-2">
        <div class="hint-app">
          🔗 Data ini terhubung ke modul:
          <strong>⏲️ Hour Meter</strong> ·
          <strong>📅 PM Schedule</strong> ·
          <strong>📋 Work Order</strong> ·
          <strong>📊 PM Compliance</strong> ·
          <strong>📜 PM History</strong>
        </div>
      </div>
    </div>
  </div>

  <!-- ============================================================ -->
  <!-- PAGE 2: FORM INPUT ========================================= -->
  <!-- ============================================================ -->
  <div id="pageForm" class="hidden">

    <div class="d-flex justify-content-between align-items-start flex-wrap mt-3 mb-3">
      <div>
        <h2 class="page-title">
          ➕ Tambah Laporan Penggunaan AE
          <small>Isi data kapal & AE terlebih dahulu, lalu input running hours</small>
        </h2>
      </div>
      <div class="mt-2 mt-md-0">
        <button class="btn btn-outline-secondary btn-sm" id="btnBatalTop">
          <i class="fas fa-times"></i> Batal
        </button>
      </div>
    </div>

    <form id="formAE" novalidate>

      <!-- SECTION 1: HEADER -->
      <div class="card-app">
        <div class="card-header">
          <h3><span class="step">1</span> Informasi Laporan & Kapal</h3>
          <span class="badge-app badge-info">Draft</span>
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
                <label>Tanggal Laporan <span class="req">*</span></label>
                <input type="date" class="form-control" id="tglLaporan" required>
              </div>
            </div>
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>Kapal <span class="req">*</span></label>
                <select class="form-control" id="pilihKapal" required>
                  <option value="">-- Pilih Kapal --</option>
                  <option value="SJ">MV Samudra Jaya</option>
                  <option value="BN">MV Bahari Nusantara</option>
                  <option value="KP">MT Karya Pacific</option>
                </select>
                <div class="hint-text">AE akan terfilter sesuai kapal</div>
              </div>
            </div>
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>KKM <span class="req">*</span></label>
                <input type="text" class="form-control" value="Ir. Bambang S., M.Mar.E" readonly>
              </div>
            </div>
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>Shift / Waktu Jaga</label>
                <select class="form-control" id="shift">
                  <option>Shift 1 (08:00–16:00)</option>
                  <option>Shift 2 (16:00–00:00)</option>
                  <option>Shift 3 (00:00–08:00)</option>
                  <option>Full Day (24 jam)</option>
                </select>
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
                <label>Kondisi Cuaca</label>
                <select class="form-control" id="cuaca">
                  <option>Baik</option>
                  <option>Sedang</option>
                  <option>Buruk</option>
                </select>
              </div>
            </div>
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>Status Laporan</label>
                <select class="form-control" id="statusLaporan">
                  <option value="draft">Draft</option>
                  <option value="submitted" selected>Submitted</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 2: PILIH AE -->
      <div class="card-app">
        <div class="card-header">
          <h3><span class="step">2</span> Pilih AE & Update Running Hours</h3>
          <span class="badge-app badge-info" id="aeCount">Pilih kapal dulu</span>
        </div>
        <div class="card-body">
          <div id="aeEmpty" class="alert-app warn">
            <i class="fas fa-info-circle ico"></i>
            <div>
              <b>Silakan pilih Kapal terlebih dahulu</b>
              Daftar AE akan muncul otomatis sesuai kapal yang dipilih.
            </div>
          </div>
          <div class="row hidden" id="aeGrid"></div>
          <div class="hint-app mt-3" id="aeHint" style="display:none;">
            💡 Klik kartu AE untuk memilih. Status:
            <strong>🟢 Aman</strong> (&gt;100 RH) ·
            <strong>🟡 Mendekati</strong> (≤100 RH) ·
            <strong>🔴 Overdue</strong> (≤0 RH).
          </div>
        </div>
      </div>

      <!-- SECTION 3: FORM INPUT RH -->
      <div class="card-app hidden" id="formInput">
        <div class="card-header">
          <h3>
            <span class="step">3</span> Input Running Hours —
            <span id="activeAE" style="color:var(--accent);">—</span>
          </h3>
        </div>
        <div class="card-body">
          <div class="row">
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>RH Awal <span class="req">*</span></label>
                <input type="number" class="form-control" id="rhAwal" readonly>
                <div class="hint-text">RH saat mulai jaga</div>
              </div>
            </div>
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>RH Akhir <span class="req">*</span></label>
                <input type="number" class="form-control" id="rhAkhir" placeholder="cth: 12468">
                <div class="hint-text">RH saat selesai jaga</div>
              </div>
            </div>
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>Total RH</label>
                <input type="text" class="form-control" id="totalRH" readonly placeholder="otomatis">
                <div class="hint-text">RH akhir − RH awal</div>
              </div>
            </div>
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>Beban Rata-rata (%)</label>
                <input type="number" class="form-control" id="beban" min="0" max="100" placeholder="cth: 75">
              </div>
            </div>
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>Konsumsi BBM (Liter)</label>
                <input type="number" class="form-control" id="bbm" placeholder="cth: 280">
              </div>
            </div>
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>Tekanan Oli (bar)</label>
                <input type="text" class="form-control" id="tekananOli" placeholder="cth: 4.2">
              </div>
            </div>
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>Suhu Air Pendingin (°C)</label>
                <input type="text" class="form-control" id="suhuAir" placeholder="cth: 78">
              </div>
            </div>
            <div class="col-md-3 col-sm-6">
              <div class="form-group">
                <label>Suhu Oli (°C)</label>
                <input type="text" class="form-control" id="suhuOli" placeholder="cth: 82">
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Kondisi / Temuan</label>
                <textarea class="form-control" id="temuan" rows="2"
                          placeholder="cth: Suara abnormal saat start..."></textarea>
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Tindakan / Catatan KKM</label>
                <textarea class="form-control" id="tindakan" rows="2"
                          placeholder="cth: Dilakukan pengecekan filter..."></textarea>
              </div>
            </div>
          </div>

          <!-- KALKULASI OTOMATIS -->
          <div class="calc-box mt-2">
            <div class="ct"><i class="fas fa-calculator"></i> Kalkulasi Service Berikutnya (Otomatis)</div>
            <div class="row">
              <div class="col-md-3 col-6 mb-2">
                <div class="ci">
                  <div class="l">RH Saat Ini</div>
                  <div class="v" id="calcRH">—</div>
                </div>
              </div>
              <div class="col-md-3 col-6 mb-2">
                <div class="ci">
                  <div class="l">Target Service</div>
                  <div class="v" id="calcTarget">—</div>
                </div>
              </div>
              <div class="col-md-3 col-6 mb-2">
                <div class="ci">
                  <div class="l">Sisa ke Service</div>
                  <div class="v" id="calcSisa">—</div>
                </div>
              </div>
              <div class="col-md-3 col-6 mb-2">
                <div class="ci">
                  <div class="l">Status Service</div>
                  <div class="v" id="calcStatus">—</div>
                </div>
              </div>
            </div>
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

<!-- ================= DRAWER DETAIL ================= -->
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
     MASTER DATA
     ============================================================ */
  const vessels = {
    SJ: { name: 'MV Samudra Jaya' },
    BN: { name: 'MV Bahari Nusantara' },
    KP: { name: 'MT Karya Pacific' }
  };

  const aeMaster = {
    SJ: [
      { id: 'SJ-AE1', name: 'AE No.1', type: 'Caterpillar 3512 · 1200 kVA', rh: 12450, interval: 500 },
      { id: 'SJ-AE2', name: 'AE No.2', type: 'Caterpillar 3512 · 1200 kVA', rh: 8920,  interval: 500 },
      { id: 'SJ-AE3', name: 'AE No.3', type: 'Caterpillar 3512 · 1200 kVA', rh: 6780,  interval: 500 }
    ],
    BN: [
      { id: 'BN-AE1', name: 'AE No.1', type: 'Yanmar 6EY22 · 800 kVA', rh: 15200, interval: 250 },
      { id: 'BN-AE2', name: 'AE No.2', type: 'Yanmar 6EY22 · 800 kVA', rh: 14750, interval: 250 },
      { id: 'BN-AE3', name: 'AE No.3', type: 'Yanmar 6EY22 · 800 kVA', rh: 14980, interval: 250 }
    ],
    KP: [
      { id: 'KP-AE1', name: 'AE No.1', type: 'Wärtsilä 20 · 1000 kVA', rh: 22500, interval: 500 },
      { id: 'KP-AE2', name: 'AE No.2', type: 'Wärtsilä 20 · 1000 kVA', rh: 22120, interval: 500 },
      { id: 'KP-AE3', name: 'AE No.3', type: 'Wärtsilä 20 · 1000 kVA', rh: 22980, interval: 500 }
    ]
  };

  /* ============================================================
     DATA LIST (dummy)
     ============================================================ */
  let reports = [
    {kode:'AE-RH-2026-0142', tanggal:'2026-12-09', kapal:'SJ', aeName:'AE No.1', rhAwal:12450, rhAkhir:12468, total:18, interval:500, beban:75, bbm:280, shift:'Shift 1', voyage:'Jakarta → Surabaya', cuaca:'Baik', temuan:'Normal', tindakan:'-'},
    {kode:'AE-RH-2026-0141', tanggal:'2026-12-08', kapal:'SJ', aeName:'AE No.2', rhAwal:8902, rhAkhir:8920, total:18, interval:500, beban:68, bbm:265, shift:'Shift 2', voyage:'Surabaya → Makassar', cuaca:'Sedang', temuan:'Getaran ringan', tindakan:'Monitoring'},
    {kode:'AE-RH-2026-0140', tanggal:'2026-12-07', kapal:'SJ', aeName:'AE No.3', rhAwal:6762, rhAkhir:6780, total:18, interval:500, beban:70, bbm:270, shift:'Shift 1', voyage:'Makassar → Balikpapan', cuaca:'Baik', temuan:'Normal', tindakan:'-'},
    {kode:'AE-RH-2026-0139', tanggal:'2026-12-06', kapal:'BN', aeName:'AE No.1', rhAwal:15182, rhAkhir:15200, total:18, interval:250, beban:65, bbm:240, shift:'Shift 3', voyage:'Jakarta → Semarang', cuaca:'Baik', temuan:'Normal', tindakan:'-'},
    {kode:'AE-RH-2026-0138', tanggal:'2026-12-05', kapal:'BN', aeName:'AE No.2', rhAwal:14732, rhAkhir:14750, total:18, interval:250, beban:70, bbm:255, shift:'Shift 1', voyage:'Semarang → Surabaya', cuaca:'Buruk', temuan:'Suhu naik', tindakan:'Cek cooling'},
    {kode:'AE-RH-2026-0137', tanggal:'2026-12-04', kapal:'KP', aeName:'AE No.1', rhAwal:22482, rhAkhir:22500, total:18, interval:500, beban:80, bbm:320, shift:'Shift 2', voyage:'Balikpapan → Surabaya', cuaca:'Sedang', temuan:'Normal', tindakan:'-'},
    {kode:'AE-RH-2026-0136', tanggal:'2026-12-03', kapal:'KP', aeName:'AE No.2', rhAwal:22102, rhAkhir:22120, total:18, interval:500, beban:75, bbm:310, shift:'Shift 1', voyage:'Surabaya → Makassar', cuaca:'Baik', temuan:'Normal', tindakan:'-'},
    {kode:'AE-RH-2026-0135', tanggal:'2026-12-02', kapal:'KP', aeName:'AE No.3', rhAwal:22960, rhAkhir:22980, total:20, interval:500, beban:78, bbm:330, shift:'Shift 3', voyage:'Makassar → Balikpapan', cuaca:'Buruk', temuan:'Overheat', tindakan:'Shutdown'},
    {kode:'AE-RH-2026-0134', tanggal:'2026-12-01', kapal:'SJ', aeName:'AE No.1', rhAwal:12432, rhAkhir:12450, total:18, interval:500, beban:72, bbm:275, shift:'Shift 1', voyage:'Jakarta → Surabaya', cuaca:'Baik', temuan:'Normal', tindakan:'-'}
  ];

  /* ============================================================
     STATE
     ============================================================ */
  let activeKapal = null;
  let activeAEId  = null;
  let currentReportIdx = null;

  /* ============================================================
     UTILS
     ============================================================ */
  function getStatus(rh, interval) {
    const target = Math.ceil(rh / interval) * interval;
    const sisa = target - rh;
    if (sisa <= 0)   return { target, sisa, status: 'danger', label: 'Overdue',  badge: 'badge-danger' };
    if (sisa <= 100) return { target, sisa, status: 'warn',   label: 'Mendekati',badge: 'badge-warn' };
    return               { target, sisa, status: 'ok',     label: 'Aman',     badge: 'badge-ok' };
  }

  function formatDate(d) {
    const dt = new Date(d);
    return dt.toLocaleDateString('id-ID', { day:'2-digit', month:'short', year:'numeric' });
  }

  function fmtNum(n) { return Number(n).toLocaleString('id-ID'); }

  let toastTimer;
  function showToast(msg) {
    $('#toastMsg').text(msg);
    $('#toastApp').addClass('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $('#toastApp').removeClass('show'), 2800);
  }

  /* ============================================================
     RENDER LIST
     ============================================================ */
  function renderList() {
    const q  = $('#filterSearch').val().toLowerCase();
    const kp = $('#filterKapal').val();
    const ae = $('#filterAE').val();
    const st = $('#filterStatus').val();
    const tg = $('#filterTanggal').val();

    const filtered = reports.filter(r => {
      const vesselName = vessels[r.kapal].name;
      const s = getStatus(r.rhAkhir, r.interval);
      return (
        (!q  || r.kode.toLowerCase().includes(q) || r.aeName.toLowerCase().includes(q) || vesselName.toLowerCase().includes(q)) &&
        (!kp || r.kapal === kp) &&
        (!ae || r.aeName === ae) &&
        (!st || s.status === st) &&
        (!tg || r.tanggal === tg)
      );
    });

    // KPI
    $('#kpiTotal').text(filtered.length);
    $('#kpiAE').text(new Set(filtered.map(r => r.aeName)).size);
    $('#kpiWarn').text(filtered.filter(r => getStatus(r.rhAkhir, r.interval).status === 'warn').length);
    $('#kpiDanger').text(filtered.filter(r => getStatus(r.rhAkhir, r.interval).status === 'danger').length);
    $('#listCount').text(filtered.length + ' laporan');

    // Rows
    const $body = $('#listBody').empty();

    if (filtered.length === 0) {
      $body.append(`
        <tr><td colspan="11">
          <div class="empty-state">
            <i class="fas fa-inbox"></i>
            Tidak ada laporan yang cocok dengan filter.
          </div>
        </td></tr>
      `);
      return;
    }

    filtered.forEach(r => {
      const s = getStatus(r.rhAkhir, r.interval);
      const idx = reports.indexOf(r);
      const sisaColor = s.status === 'ok' ? 'var(--green)' : s.status === 'warn' ? 'var(--amber)' : 'var(--red)';
      $body.append(`
        <tr>
          <td><strong>${r.kode}</strong></td>
          <td>${formatDate(r.tanggal)}</td>
          <td>${vessels[r.kapal].name}</td>
          <td><strong>${r.aeName}</strong></td>
          <td class="text-right">${fmtNum(r.rhAwal)}</td>
          <td class="text-right">${fmtNum(r.rhAkhir)}</td>
          <td class="text-right"><b style="color:var(--blue);">+${r.total} RH</b></td>
          <td class="text-right">${fmtNum(s.target)}</td>
          <td class="text-right"><b style="color:${sisaColor};">${s.sisa} RH</b></td>
          <td><span class="badge-app ${s.badge}">${s.label}</span></td>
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
     FILTER EVENTS
     ============================================================ */
  $('#filterSearch, #filterKapal, #filterAE, #filterStatus, #filterTanggal')
    .on('input change', renderList);

  $('#btnResetFilter').on('click', function() {
    $('#filterSearch, #filterKapal, #filterAE, #filterStatus, #filterTanggal').val('');
    renderList();
  });

  $('#btnExport').on('click', () => showToast('📥 Export ke Excel (demo)'));

  /* ============================================================
     OPEN / CLOSE FORM
     ============================================================ */
  function generateKode() {
    const year = new Date().getFullYear();
    const rand = String(Math.floor(Math.random() * 9000) + 1000);
    return `AE-RH-${year}-${rand}`;
  }

  function openForm() {
    $('#pageList').addClass('hidden');
    $('#pageForm').removeClass('hidden');

    // reset
    $('#kodeLaporan').val(generateKode());
    $('#tglLaporan').val(new Date().toISOString().split('T')[0]);
    $('#pilihKapal').val('');
    $('#voyage').val('');
    $('#shift').val('Shift 1 (08:00–16:00)');
    $('#cuaca').val('Baik');
    $('#statusLaporan').val('submitted');

    $('#aeGrid').addClass('hidden').empty();
    $('#aeEmpty').removeClass('hidden');
    $('#aeHint').hide();
    $('#aeCount').text('Pilih kapal dulu');
    $('#formInput').addClass('hidden');

    activeKapal = null;
    activeAEId  = null;

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeForm() {
    if (!confirm('Yakin ingin membatalkan? Data yang belum disimpan akan hilang.')) return;
    $('#pageForm').addClass('hidden');
    $('#pageList').removeClass('hidden');
  }

  $('#btnTambahBaru').on('click', openForm);
  $('#btnBatalTop, #btnBatalBottom').on('click', closeForm);

  /* ============================================================
     ON KAPAL CHANGE — render AE cards
     ============================================================ */
  $('#pilihKapal').on('change', function() {
    activeKapal = $(this).val();
    activeAEId  = null;
    $('#formInput').addClass('hidden');

    if (!activeKapal) {
      $('#aeGrid').addClass('hidden').empty();
      $('#aeEmpty').removeClass('hidden');
      $('#aeHint').hide();
      $('#aeCount').text('Pilih kapal dulu');
      return;
    }

    $('#aeEmpty').addClass('hidden');
    $('#aeGrid').removeClass('hidden');
    $('#aeHint').show();

    const list = aeMaster[activeKapal] || [];
    $('#aeCount').text(list.length + ' AE — ' + vessels[activeKapal].name);

    const $grid = $('#aeGrid').empty();
    list.forEach(ae => {
      const s = getStatus(ae.rh, ae.interval);
      const pct = Math.min(100, Math.round((ae.rh / s.target) * 100));
      const barCls = s.status === 'ok' ? '' : s.status === 'warn' ? 'warn' : 'danger';

      $grid.append(`
        <div class="col-md-4 col-sm-6 mb-3">
          <div class="ae-card" data-aid="${ae.id}">
            <div class="ae-head">
              <div>
                <div class="ae-name">${ae.name}</div>
                <div class="ae-type">${ae.type}</div>
              </div>
              <span class="status-dot dot-${s.status}"></span>
            </div>
            <div class="rh-display">${fmtNum(ae.rh)}</div>
            <div class="rh-label">Running Hours (RH)</div>
            <div class="next-service">
              <div class="row-line">
                <span class="k">Next Service ${ae.interval}RH</span>
                <span class="v">${fmtNum(s.target)} RH</span>
              </div>
              <div class="row-line">
                <span class="k">Sisa</span>
                <span class="v">${s.sisa} RH</span>
              </div>
              <div class="progress-app">
                <div class="bar ${barCls}" style="width:${pct}%;"></div>
              </div>
            </div>
          </div>
        </div>
      `);
    });
  });

  /* ============================================================
     SELECT AE
     ============================================================ */
  $(document).on('click', '.ae-card', function() {
    activeAEId = $(this).data('aid');
    const ae = aeMaster[activeKapal].find(a => a.id === activeAEId);
    if (!ae) return;

    $('.ae-card').removeClass('selected');
    $(this).addClass('selected');

    $('#formInput').removeClass('hidden');
    $('#activeAE').text(ae.name + ' — ' + vessels[activeKapal].name);
    $('#rhAwal').val(ae.rh);
    $('#rhAkhir, #beban, #bbm, #tekananOli, #suhuAir, #suhuOli, #temuan, #tindakan').val('');
    $('#totalRH').val('');

    $('#calcRH, #calcTarget, #calcSisa').text('—');
    $('#calcStatus').text('—').removeClass('ok warn danger');

    $('html, body').animate({
      scrollTop: $('#formInput').offset().top - 70
    }, 300);
  });

  /* ============================================================
     HITUNG RH — otomatis
     ============================================================ */
  $(document).on('input', '#rhAkhir', function() {
    const awal = parseFloat($('#rhAwal').val()) || 0;
    const akhir = parseFloat($(this).val()) || 0;
    const total = Math.max(0, akhir - awal);
    $('#totalRH').val(total > 0 ? total : '');

    if (akhir > 0 && activeAEId) {
      const ae = aeMaster[activeKapal].find(a => a.id === activeAEId);
      const s = getStatus(akhir, ae.interval);

      $('#calcRH').text(fmtNum(akhir));
      $('#calcTarget').text(fmtNum(s.target));
      $('#calcSisa').text(s.sisa + ' RH');
      $('#calcStatus').text(s.label).removeClass('ok warn danger').addClass(s.status);
    }
  });

  /* ============================================================
     SUBMIT FORM
     ============================================================ */
  $('#formAE').on('submit', function(e) {
    e.preventDefault();

    if (!activeKapal) { showToast('⚠️ Pilih kapal terlebih dahulu'); return; }
    if (!activeAEId)  { showToast('⚠️ Pilih AE terlebih dahulu'); return; }

    const awal  = parseFloat($('#rhAwal').val());
    const akhir = parseFloat($('#rhAkhir').val());

    if (!akhir || akhir <= awal) {
      showToast('⚠️ RH akhir harus lebih besar dari RH awal');
      return;
    }

    const ae = aeMaster[activeKapal].find(a => a.id === activeAEId);
    const total = akhir - awal;

    const newReport = {
      kode:      $('#kodeLaporan').val(),
      tanggal:   $('#tglLaporan').val(),
      kapal:     activeKapal,
      aeName:    ae.name,
      rhAwal:    awal,
      rhAkhir:   akhir,
      total:     total,
      interval:  ae.interval,
      beban:     parseFloat($('#beban').val()) || 0,
      bbm:       parseFloat($('#bbm').val()) || 0,
      shift:     $('#shift').val(),
      voyage:    $('#voyage').val() || '-',
      cuaca:     $('#cuaca').val(),
      temuan:    $('#temuan').val() || '-',
      tindakan:  $('#tindakan').val() || '-'
    };

    // update master RH
    ae.rh = akhir;

    // prepend ke list
    reports.unshift(newReport);

    // balik ke list
    $('#pageForm').addClass('hidden');
    $('#pageList').removeClass('hidden');
    renderList();

    showToast('📤 Laporan ' + ae.name + ' (' + vessels[activeKapal].name + ') dikirim ke HO');
  });

  $('#btnDraft').on('click', () => showToast('💾 Draft disimpan'));

  /* ============================================================
     DETAIL DRAWER
     ============================================================ */
  $(document).on('click', '.btn-detail', function() {
    const idx = $(this).data('idx');
    const r = reports[idx];
    if (!r) return;
    currentReportIdx = idx;
    const s = getStatus(r.rhAkhir, r.interval);
    const sisaColor = s.status === 'ok' ? 'var(--green)' : s.status === 'warn' ? 'var(--amber)' : 'var(--red)';

    $('#dTitle').text(r.kode);
    $('#dSub').text(vessels[r.kapal].name + ' · ' + r.aeName);

    $('#drawerBody').html(`
      <div class="font-weight-bold mb-2" style="color:var(--navy);font-size:13px;">Informasi Laporan</div>
      <div class="kv"><span class="k">Tanggal</span><span class="v">${formatDate(r.tanggal)}</span></div>
      <div class="kv"><span class="k">Kapal</span><span class="v">${vessels[r.kapal].name}</span></div>
      <div class="kv"><span class="k">AE</span><span class="v">${r.aeName}</span></div>
      <div class="kv"><span class="k">Shift</span><span class="v">${r.shift}</span></div>
      <div class="kv"><span class="k">Voyage</span><span class="v">${r.voyage}</span></div>
      <div class="kv"><span class="k">Cuaca</span><span class="v">${r.cuaca}</span></div>

      <div class="font-weight-bold mt-3 mb-2" style="color:var(--navy);font-size:13px;">Running Hours</div>
      <div class="kv"><span class="k">RH Awal</span><span class="v">${fmtNum(r.rhAwal)}</span></div>
      <div class="kv"><span class="k">RH Akhir</span><span class="v">${fmtNum(r.rhAkhir)}</span></div>
      <div class="kv"><span class="k">Total RH</span><span class="v" style="color:var(--blue);">+${r.total} RH</span></div>
      <div class="kv"><span class="k">Beban</span><span class="v">${r.beban}%</span></div>
      <div class="kv"><span class="k">BBM</span><span class="v">${r.bbm} L</span></div>

      <div class="font-weight-bold mt-3 mb-2" style="color:var(--navy);font-size:13px;">Status Service</div>
      <div class="kv"><span class="k">Target Service</span><span class="v">${fmtNum(s.target)} RH</span></div>
      <div class="kv"><span class="k">Sisa RH</span><span class="v" style="color:${sisaColor};">${s.sisa} RH</span></div>
      <div class="kv"><span class="k">Status</span><span class="v"><span class="badge-app ${s.badge}">${s.label}</span></span></div>

      <div class="font-weight-bold mt-3 mb-2" style="color:var(--navy);font-size:13px;">Temuan & Tindakan</div>
      <div class="alert-app ${r.temuan === 'Normal' ? 'ok' : 'warn'} mb-2">
        <i class="fas ${r.temuan === 'Normal' ? 'fa-check-circle' : 'fa-exclamation-triangle'} ico"></i>
        <div><b>Temuan:</b> ${r.temuan}</div>
      </div>
      <div class="alert-app ok">
        <i class="fas fa-wrench ico"></i>
        <div><b>Tindakan:</b> ${r.tindakan}</div>
      </div>

      ${s.status !== 'ok' ? `
        <button class="btn btn-app-accent btn-block mt-3 btn-create-wo" data-idx="${idx}">
          <i class="fas fa-tools"></i> Buat Work Order untuk ${r.aeName}
        </button>
      ` : ''}
    `);

    $('#drawerOverlay').addClass('show');
    $('#drawer').addClass('show');
  });

  $(document).on('click', '.btn-create-wo', function() {
    const idx = $(this).data('idx');
    const r = reports[idx];
    showToast('🔧 Work Order dibuat untuk ' + r.aeName);
    closeDrawer();
  });

  function closeDrawer() {
    $('#drawer').removeClass('show');
    $('#drawerOverlay').removeClass('show');
  }

  $('#btnCloseDrawer, #drawerOverlay').on('click', closeDrawer);

  /* ============================================================
     INIT
     ============================================================ */
  renderList();
});
</script>
<!-- </body> -->
<!-- </html> -->