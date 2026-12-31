<?= (isset($page_content_title)) ? $page_content_title : '' ?>

<style>
    body { background: #f4f6f9; }
    .card-header { background: #fff; border-bottom: 1px solid #e9ecef; }
    .table thead th {
      background: #f8f9fa;
      font-size: .78rem;
      text-transform: uppercase;
      letter-spacing: .3px;
      color: #6c757d;
      white-space: nowrap;
    }
    .table td { vertical-align: middle; font-size: .875rem; }
    .badge-fc { background: #0d6efd; color: #fff; }
    .badge-tc { background: #6f42c1; color: #fff; }
    .btn-timesheet[disabled] { opacity: .55; cursor: not-allowed; }
    #loadingOverlay {
      position: fixed; inset: 0; background: rgba(255,255,255,.75);
      display: flex; align-items: center; justify-content: center; z-index: 1050;
    }
    .filter-label { font-size: .75rem; color: #6c757d; margin-bottom: .25rem; }
</style>

<!-- Filter -->
<div class="card mb-2">
    <div class="card-body py-2">
        <div class="form-row align-items-end">

            <div class="col-md-3 mb-2">
              <div class="filter-label">Cari (No. IJO / Client / Remark / Rute)</div>
              <input type="text" id="searchInput" class="form-control form-control-sm"
                     placeholder="Ketik untuk mencari...">
            </div>

            <div class="col-md-2 mb-2">
              <div class="filter-label">Type</div>
              <select id="typeFilter" class="form-control form-control-sm">
                <option value="">Semua</option>
                <option value="fc">FC</option>
                <option value="tc">TC</option>
              </select>
            </div>

            <div class="col-md-2 mb-2">
              <div class="filter-label">Status</div>
              <select id="releaseFilter" class="form-control form-control-sm">
                <option value="">Semua</option>
                <option value="0">Draft</option>
                <option value="1">Release</option>
                <!-- <option value="2">Approve</option> -->
                <option value="3">Progress</option>
                <!-- <option value="4">Reject</option> -->
                <option value="5">Close</option>
              </select>
            </div>

            <div class="col-md-2 mb-2">
              <div class="filter-label">Tugboat / Vessel</div>
              <select id="tugboatFilter" class="form-control form-control-sm">
                <option value="">Semua Tugboat</option>
              </select>
            </div>

            <div class="col-md-1 mb-2">
                <div class="filter-label">&nbsp;</div>
                    <button class="btn btn-outline-secondary btn-sm btn-block" id="btnResetFilter" title="Reset semua filter">
                    <i class="bi bi-x-circle"></i> Reset
                </button>
            </div>
            <div class="col-md-1 mb-2">
                <button class="btn btn-outline-secondary btn-sm" id="btnReload">
                    <i class="bi bi-arrow-clockwise"></i> Reload
                </button>
            </div>

        </div>
    </div>
</div>

<!-- Tabel -->
<div class="card">
    <div class="card-header d-flex justify-content-between align-items-center">
        <span class="font-weight-bold">Pilih IJO untuk membuka Timesheet</span>
        <span class="text-muted small" id="countInfo">-</span>
    </div>
    <div class="table-responsive">
        <table class="table table-hover mb-0">
            <thead>
              <tr>
                <th style="width:40px">#</th>
                <th>No. IJO</th>
                <th>Tanggal</th>
                <th>Type</th>
                <th>Client</th>
                <th>Tugboat /<br> Barge</th>
                <th>
                    <i class="fas fa-map-pin text-success"></i> POL /<br> 
                    <i class="fas fa-map-marker-alt text-danger"></i> POD /<br> 
                    <i class="fas fa-map-marked-alt text-info"></i> RUTE</th>
                <th>
                    Last Activity,<br> 
                    <i class="fas fa-clock"></i> Last Time,<br> 
                    <i class="fas fa-location"></i> Last Location)</th>
                <th>ETA Loading</th>
                <th>Status</th>
                <th class="text-center" style="width:120px">Aksi</th>
              </tr>
            </thead>
            <tbody id="ijoTableBody">
              <tr>
                <td colspan="11" class="text-center py-4 text-muted">
                  <span class="spinner-border spinner-border-sm mr-2"></span> Memuat data...
                </td>
              </tr>
            </tbody>
        </table>
    </div>

    <!-- PAGINATION -->
    <div class="card-footer d-flex justify-content-between align-items-center flex-wrap">
        <div class="d-flex align-items-center mb-2 mb-sm-0">
            <span class="small text-muted mr-2">Tampilkan</span>
            <select id="perPageSelect" class="form-control form-control-sm" style="width:auto">
                <option value="10" selected>10</option>
                <option value="25">25</option>
                <option value="50">50</option>
                <option value="100">100</option>
            </select>
            <span class="small text-muted ml-2">baris</span>
            <span class="small text-muted ml-3" id="pagingInfo">-</span>
        </div>
        <nav aria-label="Pagination IJO">
            <ul class="pagination pagination-sm mb-0" id="pagination"></ul>
        </nav>
    </div>
</div>

<!-- Overlay saat navigasi ke Timesheet -->
<div id="loadingOverlay" class="d-none">
    <div class="text-center">
        <div class="spinner-border text-primary mb-2"></div>
        <div class="small text-muted">Membuka Timesheet...</div>
    </div>
</div>