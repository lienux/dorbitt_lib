<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Vessel Asset & Ownership Registry</title>

    <!-- Bootstrap 4 -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css">
    <!-- Font Awesome -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css">
    <!-- DataTables Bootstrap 4 -->
    <link rel="stylesheet" href="https://cdn.datatables.net/1.13.6/css/dataTables.bootstrap4.min.css">
    <link rel="stylesheet" href="https://cdn.datatables.net/responsive/2.5.0/css/responsive.bootstrap4.min.css">
    <link rel="stylesheet" href="https://cdn.datatables.net/buttons/2.4.1/css/buttons.bootstrap4.min.css">

    <style>
        :root {
            --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            --success-gradient: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
            --warning-gradient: linear-gradient(135deg, #f7971e 0%, #ffd200 100%);
            --danger-gradient: linear-gradient(135deg, #eb3349 0%, #f45c43 100%);
            --info-gradient: linear-gradient(135deg, #2193b0 0%, #6dd5ed 100%);
            --dark-gradient: linear-gradient(135deg, #232526 0%, #414345 100%);
        }

        body {
            background: #f4f6f9;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            color: #2c3e50;
        }

        /* ============ HEADER ============ */
        .registry-header {
            background: var(--primary-gradient);
            color: #fff;
            padding: 2.5rem 2rem;
            border-radius: 0 0 24px 24px;
            box-shadow: 0 10px 30px rgba(102, 126, 234, 0.35);
            margin-bottom: 2rem;
            position: relative;
            overflow: hidden;
        }

        .registry-header::before {
            content: '';
            position: absolute;
            top: -50%;
            right: -10%;
            width: 400px;
            height: 400px;
            background: rgba(255, 255, 255, 0.08);
            border-radius: 50%;
        }

        .registry-header::after {
            content: '';
            position: absolute;
            bottom: -60%;
            left: -5%;
            width: 300px;
            height: 300px;
            background: rgba(255, 255, 255, 0.06);
            border-radius: 50%;
        }

        .registry-header h1 {
            font-weight: 700;
            font-size: 2rem;
            margin-bottom: 0.5rem;
            position: relative;
            z-index: 1;
        }

        .registry-header p {
            opacity: 0.9;
            margin-bottom: 0;
            position: relative;
            z-index: 1;
        }

        .registry-header .badge-viewonly {
            background: rgba(255, 255, 255, 0.25);
            color: #fff;
            font-weight: 600;
            padding: 0.5rem 1rem;
            border-radius: 50px;
            font-size: 0.85rem;
            position: relative;
            z-index: 1;
        }

        /* ============ STAT CARDS ============ */
        .stat-card {
            border: none;
            border-radius: 16px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
            overflow: hidden;
            position: relative;
            color: #fff;
        }

        .stat-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
        }

        .stat-card .card-body {
            padding: 1.5rem;
            position: relative;
            z-index: 1;
        }

        .stat-card .stat-icon {
            position: absolute;
            right: 1rem;
            top: 50%;
            transform: translateY(-50%);
            font-size: 4rem;
            opacity: 0.15;
            z-index: 0;
        }

        .stat-card .stat-value {
            font-size: 2.2rem;
            font-weight: 700;
            line-height: 1;
            margin-bottom: 0.5rem;
        }

        .stat-card .stat-label {
            font-size: 0.85rem;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            opacity: 0.9;
            font-weight: 600;
        }

        .stat-card .stat-sub {
            font-size: 0.8rem;
            opacity: 0.8;
            margin-top: 0.5rem;
        }

        .stat-primary { background: var(--primary-gradient); }
        .stat-success { background: var(--success-gradient); }
        .stat-warning { background: var(--warning-gradient); color: #333 !important; }
        .stat-danger  { background: var(--danger-gradient); }
        .stat-info    { background: var(--info-gradient); }

        /* ============ TABLE CARD ============ */
        .table-card {
            border: none;
            border-radius: 16px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
            overflow: hidden;
        }

        .table-card .card-header {
            background: #fff;
            border-bottom: 1px solid #eef2f7;
            padding: 1.25rem 1.5rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.5rem;
        }

        .table-card .card-header h5 {
            font-weight: 700;
            color: #2c3e50;
            margin-bottom: 0;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }

        .table-card .card-header h5 i {
            color: #667eea;
        }

        /* ============ TABLE ============ */
        #vesselRegistryTable {
            font-size: 0.85rem;
        }

        #vesselRegistryTable thead th {
            background: #f8fafc;
            border-bottom: 2px solid #e2e8f0;
            color: #475569;
            font-weight: 700;
            text-transform: uppercase;
            font-size: 0.72rem;
            letter-spacing: 0.5px;
            padding: 0.9rem 0.75rem;
            white-space: nowrap;
            vertical-align: middle;
        }

        #vesselRegistryTable tbody td {
            vertical-align: middle;
            padding: 0.75rem;
            border-color: #eef2f7;
            color: #334155;
        }

        #vesselRegistryTable tbody tr {
            transition: background 0.15s ease;
        }

        #vesselRegistryTable tbody tr:hover {
            background: #f1f5f9;
        }

        /* ============ BADGES ============ */
        .badge-soft {
            font-weight: 600;
            padding: 0.4rem 0.7rem;
            border-radius: 50px;
            font-size: 0.72rem;
            display: inline-flex;
            align-items: center;
            gap: 0.3rem;
        }

        .badge-soft i {
            font-size: 0.6rem;
        }

        .badge-owned {
            background: #e0e7ff;
            color: #3730a3;
        }

        .badge-chartered {
            background: #fef3c7;
            color: #92400e;
        }

        .badge-towed {
            background: #cffafe;
            color: #155e75;
        }

        .badge-leased {
            background: #fce7f3;
            color: #9d174d;
        }

        .badge-status-active {
            background: #d1fae5;
            color: #065f46;
        }

        .badge-status-standby {
            background: #fef3c7;
            color: #92400e;
        }

        .badge-status-docking {
            background: #dbeafe;
            color: #1e40af;
        }

        .badge-status-maintenance {
            background: #e5e7eb;
            color: #374151;
        }

        .badge-status-sold {
            background: #f3f4f6;
            color: #6b7280;
        }

        .badge-status-scrapped {
            background: #fee2e2;
            color: #991b1b;
        }

        .badge-asset-yes {
            background: #d1fae5;
            color: #065f46;
        }

        .badge-asset-no {
            background: #fee2e2;
            color: #991b1b;
        }

        .badge-ijo-yes {
            background: #dbeafe;
            color: #1e40af;
        }

        .badge-ijo-no {
            background: #fef3c7;
            color: #92400e;
        }

        /* ============ FILTER BAR ============ */
        .filter-bar {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            align-items: center;
        }

        .filter-bar .form-control-sm {
            border-radius: 50px;
            border: 1px solid #e2e8f0;
            padding: 0.4rem 1rem;
            font-size: 0.82rem;
            height: calc(1.5em + 0.75rem + 2px);
        }

        .filter-bar .form-control-sm:focus {
            border-color: #667eea;
            box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.15);
        }

        .filter-bar .btn-filter {
            border-radius: 50px;
            font-size: 0.82rem;
            padding: 0.4rem 1rem;
            font-weight: 600;
        }

        /* ============ DATATABLES OVERRIDE ============ */
        .dataTables_wrapper .dataTables_length select,
        .dataTables_wrapper .dataTables_filter input {
            border-radius: 50px;
            border: 1px solid #e2e8f0;
            padding: 0.4rem 0.9rem;
            font-size: 0.85rem;
        }

        .dataTables_wrapper .dataTables_filter input:focus {
            border-color: #667eea;
            box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.15);
        }

        .page-item.active .page-link {
            background: #667eea;
            border-color: #667eea;
        }

        .page-link {
            color: #667eea;
            border-radius: 8px !important;
            margin: 0 2px;
            border-color: #e2e8f0;
        }

        .page-link:hover {
            background: #eef2ff;
            color: #4c51bf;
        }

        /* ============ FOOTER ============ */
        .registry-footer {
            text-align: center;
            padding: 1.5rem;
            color: #94a3b8;
            font-size: 0.82rem;
        }

        /* ============ EMPTY STATE ============ */
        .empty-state {
            text-align: center;
            padding: 3rem 1rem;
            color: #94a3b8;
        }

        .empty-state i {
            font-size: 4rem;
            opacity: 0.3;
            margin-bottom: 1rem;
        }

        /* ============ RESPONSIVE ============ */
        @media (max-width: 768px) {
            .registry-header {
                padding: 1.5rem 1rem;
                border-radius: 0 0 16px 16px;
            }
            .registry-header h1 {
                font-size: 1.4rem;
            }
            .stat-card .stat-value {
                font-size: 1.6rem;
            }
        }

        /* ============ PRINT ============ */
        @media print {
            .no-print { display: none !important; }
            body { background: #fff; }
            .registry-header { box-shadow: none; }
            .stat-card { box-shadow: none; border: 1px solid #ddd; }
            .table-card { box-shadow: none; }
        }
    </style>
</head>
<body>

<!-- ============ HEADER ============ -->
<div class="registry-header">
    <div class="container-fluid">
        <div class="d-flex justify-content-between align-items-center flex-wrap">
            <div>
                <h1><i class="fas fa-ship mr-2"></i>Vessel Asset &amp; Ownership Registry</h1>
                <p>Daftar kapal perusahaan — termasuk aset tetap, kapal sewa, dan tongkang pihak ketiga (towing)</p>
            </div>
            <div class="mt-2 mt-md-0">
                <span class="badge-viewonly">
                    <i class="fas fa-eye mr-1"></i> View Only
                </span>
            </div>
        </div>
    </div>
</div>

<!-- ============ MAIN CONTENT ============ -->
<div class="container-fluid pb-4">

    <!-- ============ STAT CARDS ============ -->
    <div class="row mb-4">
        <div class="col-lg-3 col-md-6 mb-3">
            <div class="card stat-card stat-primary">
                <div class="card-body">
                    <i class="fas fa-ship stat-icon"></i>
                    <div class="stat-value" id="stat_total">0</div>
                    <div class="stat-label">Total Kapal</div>
                    <div class="stat-sub">Semua tipe &amp; status</div>
                </div>
            </div>
        </div>
        <div class="col-lg-3 col-md-6 mb-3">
            <div class="card stat-card stat-success">
                <div class="card-body">
                    <i class="fas fa-check-circle stat-icon"></i>
                    <div class="stat-value" id="stat_owned">0</div>
                    <div class="stat-label">Aset Perusahaan</div>
                    <div class="stat-sub">Owned — masuk laporan aset</div>
                </div>
            </div>
        </div>
        <div class="col-lg-3 col-md-6 mb-3">
            <div class="card stat-card stat-warning">
                <div class="card-body">
                    <i class="fas fa-handshake stat-icon"></i>
                    <div class="stat-value" id="stat_non_owned">0</div>
                    <div class="stat-label">Non-Aset</div>
                    <div class="stat-sub">Chartered / Towed / Leased</div>
                </div>
            </div>
        </div>
        <div class="col-lg-3 col-md-6 mb-3">
            <div class="card stat-card stat-info">
                <div class="card-body">
                    <i class="fas fa-link stat-icon"></i>
                    <div class="stat-value" id="stat_ijo">0</div>
                    <div class="stat-label">IJO Eligible</div>
                    <div class="stat-sub">Bisa dipilih di IJO</div>
                </div>
            </div>
        </div>
    </div>

    <!-- ============ TABLE CARD ============ -->
    <div class="card table-card">
        <div class="card-header">
            <h5><i class="fas fa-list-alt"></i> Daftar Kapal</h5>
            <div class="filter-bar no-print">
                <select id="filter_ownership" class="form-control form-control-sm">
                    <option value="">Semua Ownership</option>
                    <option value="owned">Owned</option>
                    <option value="chartered">Chartered</option>
                    <option value="towed_thirdparty">Towed Third Party</option>
                    <option value="leased">Leased</option>
                </select>
                <select id="filter_status" class="form-control form-control-sm">
                    <option value="">Semua Status</option>
                    <option value="active">Active</option>
                    <option value="standby">Standby</option>
                    <option value="docking">Docking</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="sold">Sold</option>
                    <option value="scrapped">Scrapped</option>
                </select>
                <select id="filter_asset" class="form-control form-control-sm">
                    <option value="">Semua Asset</option>
                    <option value="1">Aset (Yes)</option>
                    <option value="0">Non-Aset (No)</option>
                </select>
                <button id="btn_reset_filter" class="btn btn-outline-secondary btn-filter">
                    <i class="fas fa-redo mr-1"></i> Reset
                </button>
            </div>
        </div>
        <div class="card-body p-0">
            <div class="table-responsive">
                <table id="vesselRegistryTable" class="table table-hover mb-0" width="100%">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Kode</th>
                            <th>Nama Kapal</th>
                            <th>Tipe</th>
                            <th>Owner</th>
                            <th>Asset Ownership</th>
                            <th>Is Asset</th>
                            <th>IJO Eligible</th>
                            <th>Status</th>
                            <th>Contract No</th>
                            <th>Hire Rate</th>
                            <th>Third Party Owner</th>
                        </tr>
                    </thead>
                    <tbody></tbody>
                </table>
            </div>
        </div>
    </div>

    <!-- ============ FOOTER ============ -->
    <div class="registry-footer">
        <i class="fas fa-lock mr-1"></i>
        Halaman ini bersifat <strong>read-only</strong>. Data tidak dapat diubah dari halaman ini.
        <br>
        &copy; <?= date('Y') ?> — Vessel Registry
    </div>
</div>

<!-- ============ MODAL DETAIL ============ -->
<div class="modal fade" id="vesselDetailModal" tabindex="-1" role="dialog" aria-hidden="true">
    <div class="modal-dialog modal-lg modal-dialog-centered" role="document">
        <div class="modal-content border-0" style="border-radius: 16px; overflow: hidden;">
            <div class="modal-header" style="background: var(--primary-gradient); color: #fff; border: none;">
                <h5 class="modal-title" id="vesselDetailTitle">
                    <i class="fas fa-ship mr-2"></i>Detail Kapal
                </h5>
                <button type="button" class="close text-white" data-dismiss="modal" aria-label="Close">
                    <span aria-hidden="true">&times;</span>
                </button>
            </div>
            <div class="modal-body" id="vesselDetailBody">
                <div class="text-center py-4">
                    <i class="fas fa-spinner fa-spin fa-2x text-muted"></i>
                    <p class="text-muted mt-2 mb-0">Memuat data...</p>
                </div>
            </div>
        </div>
    </div>
</div>

<!-- ============ SCRIPTS ============ -->
<script src="https://cdn.jsdelivr.net/npm/jquery@3.6.0/dist/jquery.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/js/bootstrap.bundle.min.js"></script>
<script src="https://cdn.datatables.net/1.13.6/js/jquery.dataTables.min.js"></script>
<script src="https://cdn.datatables.net/1.13.6/js/dataTables.bootstrap4.min.js"></script>
<script src="https://cdn.datatables.net/responsive/2.5.0/js/dataTables.responsive.min.js"></script>
<script src="https://cdn.datatables.net/responsive/2.5.0/js/responsive.bootstrap4.min.js"></script>

<script>
$(document).ready(function () {

    // =========================================================================
    // BADGE RENDERERS
    // =========================================================================
    function renderOwnership(data) {
        var map = {
            owned:            { cls: 'badge-owned',    icon: 'fa-home',       label: 'Owned' },
            chartered:        { cls: 'badge-chartered',icon: 'fa-file-signature', label: 'Chartered' },
            towed_thirdparty: { cls: 'badge-towed',    icon: 'fa-link',       label: 'Towed 3rd Party' },
            leased:           { cls: 'badge-leased',   icon: 'fa-handshake',  label: 'Leased' }
        };
        var m = map[data] || { cls: 'badge-soft', icon: 'fa-question', label: data || '-' };
        return '<span class="badge-soft ' + m.cls + '"><i class="fas ' + m.icon + '"></i> ' + m.label + '</span>';
    }

    function renderAsset(data) {
        if (data == 1) {
            return '<span class="badge-soft badge-asset-yes"><i class="fas fa-check"></i> Yes</span>';
        }
        return '<span class="badge-soft badge-asset-no"><i class="fas fa-times"></i> No</span>';
    }

    function renderIjo(data) {
        if (data == 1) {
            return '<span class="badge-soft badge-ijo-yes"><i class="fas fa-check"></i> Eligible</span>';
        }
        return '<span class="badge-soft badge-ijo-no"><i class="fas fa-ban"></i> Not Eligible</span>';
    }

    function renderStatus(data) {
        var map = {
            active:      'badge-status-active',
            standby:     'badge-status-standby',
            docking:     'badge-status-docking',
            maintenance: 'badge-status-maintenance',
            sold:        'badge-status-sold',
            scrapped:    'badge-status-scrapped'
        };
        var cls = map[data] || 'badge-status-maintenance';
        var label = data ? data.charAt(0).toUpperCase() + data.slice(1) : '-';
        return '<span class="badge-soft ' + cls + '">' + label + '</span>';
    }

    function renderHireRate(data, type, row) {
        if (!data) return '-';
        var unit = row.hire_rate_unit || 'day';
        var unitLabel = { day: '/hari', month: '/bulan', trip: '/trip' }[unit] || '/' + unit;
        return '<strong>' + Number(data).toLocaleString('id-ID') + '</strong> <small class="text-muted">' + unitLabel + '</small>';
    }

    // =========================================================================
    // DATATABLES
    // =========================================================================
    var table = $('#vesselRegistryTable').DataTable({
        responsive: true,
        processing: true,
        serverSide: false,
        ajax: {
            url: '<?= base_url("api/vessel") ?>',
            type: 'GET',
            dataSrc: function (json) {
                // Sesuaikan dengan format response API Anda
                // Asumsi: { status: true, data: [...] } atau langsung array
                if (json && json.data) return json.data;
                if (Array.isArray(json)) return json;
                return [];
            },
            error: function (xhr, error, thrown) {
                console.error('DataTables AJAX error:', error);
                // Fallback: tampilkan data dummy jika API gagal
                // (untuk demo — hapus di production)
                table.clear().draw();
            }
        },
        columns: [
            {
                data: null,
                orderable: false,
                searchable: false,
                render: function (data, type, row, meta) {
                    return '<span class="badge badge-light">' + (meta.row + 1) + '</span>';
                }
            },
            {
                data: 'kode',
                render: function (data) {
                    return data ? '<code>' + data + '</code>' : '<span class="text-muted">-</span>';
                }
            },
            {
                data: 'name',
                render: function (data, type, row) {
                    return '<a href="javascript:void(0);" class="font-weight-bold text-primary btn-detail" data-id="' + row.id + '">' + (data || '-') + '</a>';
                }
            },
            {
                data: 'type_name',
                render: function (data, type, row) {
                    var map = { 1: 'Tugboat', 2: 'Barge', 3: 'Cargo' };
                    return '<span class="badge badge-light">' + (data || map[row.type_id] || '-') + '</span>';
                }
            },
            {
                data: 'owner_name',
                render: function (data) {
                    return data ? '<i class="fas fa-building text-muted mr-1"></i>' + data : '<span class="text-muted">-</span>';
                }
            },
            {
                data: 'asset_ownership',
                render: renderOwnership
            },
            {
                data: 'is_asset',
                render: renderAsset
            },
            {
                data: 'ijo_eligible',
                render: renderIjo
            },
            {
                data: 'vessel_status',
                render: renderStatus
            },
            {
                data: 'contract_no',
                render: function (data) {
                    return data ? '<small>' + data + '</small>' : '<span class="text-muted">-</span>';
                }
            },
            {
                data: 'hire_rate',
                render: renderHireRate
            },
            {
                data: 'third_party_owner_name',
                render: function (data) {
                    return data ? '<small>' + data + '</small>' : '<span class="text-muted">-</span>';
                }
            }
        ],
        order: [[2, 'asc']],
        pageLength: 25,
        lengthMenu: [[10, 25, 50, 100, -1], [10, 25, 50, 100, 'Semua']],
        language: {
            search: '<i class="fas fa-search"></i>',
            searchPlaceholder: 'Cari kapal...',
            lengthMenu: 'Tampilkan _MENU_ data',
            info: 'Menampilkan _START_–_END_ dari _TOTAL_ kapal',
            infoEmpty: 'Tidak ada data',
            infoFiltered: '(difilter dari _MAX_ total)',
            zeroRecords: 'Tidak ada kapal yang cocok',
            paginate: {
                first: '<i class="fas fa-angle-double-left"></i>',
                last: '<i class="fas fa-angle-double-right"></i>',
                next: '<i class="fas fa-angle-right"></i>',
                previous: '<i class="fas fa-angle-left"></i>'
            }
        },
        drawCallback: function () {
            updateStats();
        }
    });

    // =========================================================================
    // STATS — Hitung dari data yang sudah di-load
    // =========================================================================
    function updateStats() {
        var allData = table.rows().data().toArray();
        var total = allData.length;
        var owned = 0, nonOwned = 0, ijo = 0;

        allData.forEach(function (row) {
            if (row.asset_ownership === 'owned') owned++;
            else if (row.asset_ownership) nonOwned++;

            if (row.ijo_eligible == 1) ijo++;
        });

        $('#stat_total').text(total);
        $('#stat_owned').text(owned);
        $('#stat_non_owned').text(nonOwned);
        $('#stat_ijo').text(ijo);
    }

    // =========================================================================
    // FILTER
    // =========================================================================
    $('#filter_ownership').on('change', function () {
        var val = $(this).val();
        table.column('asset_ownership:name').search(val ? '^' + val + '$' : '', true, false).draw();
    });

    $('#filter_status').on('change', function () {
        var val = $(this).val();
        table.column('vessel_status:name').search(val ? '^' + val + '$' : '', true, false).draw();
    });

    $('#filter_asset').on('change', function () {
        var val = $(this).val();
        table.column('is_asset:name').search(val !== '' ? '^' + val + '$' : '', true, false).draw();
    });

    $('#btn_reset_filter').on('click', function () {
        $('#filter_ownership, #filter_status, #filter_asset').val('');
        table.search('').columns().search('').draw();
    });

    // =========================================================================
    // DETAIL MODAL
    // =========================================================================
    $('#vesselRegistryTable').on('click', '.btn-detail', function () {
        var id = $(this).data('id');
        $('#vesselDetailBody').html(
            '<div class="text-center py-4">' +
            '<i class="fas fa-spinner fa-spin fa-2x text-muted"></i>' +
            '<p class="text-muted mt-2 mb-0">Memuat data...</p>' +
            '</div>'
        );
        $('#vesselDetailModal').modal('show');

        $.ajax({
            url: '<?= base_url("api/vessel/show") ?>/' + id,
            type: 'GET',
            dataType: 'json',
            success: function (res) {
                var d = (res.data && res.data[0]) ? res.data[0] : res;
                renderDetailModal(d);
            },
            error: function () {
                // Fallback: ambil dari DataTable row
                var row = table.rows().data().toArray().find(function (r) { return r.id == id; });
                if (row) renderDetailModal(row);
                else $('#vesselDetailBody').html('<div class="alert alert-danger">Gagal memuat detail.</div>');
            }
        });
    });

    function renderDetailModal(d) {
        var html = '' +
            '<div class="row">' +
                '<div class="col-md-6 mb-3">' +
                    '<label class="text-muted small text-uppercase font-weight-bold">Nama Kapal</label>' +
                    '<div class="font-weight-bold" style="font-size: 1.1rem;">' + (d.name || '-') + '</div>' +
                '</div>' +
                '<div class="col-md-6 mb-3">' +
                    '<label class="text-muted small text-uppercase font-weight-bold">Kode</label>' +
                    '<div><code>' + (d.kode || '-') + '</code></div>' +
                '</div>' +
                '<div class="col-md-6 mb-3">' +
                    '<label class="text-muted small text-uppercase font-weight-bold">Tipe</label>' +
                    '<div>' + (d.type_name || '-') + '</div>' +
                '</div>' +
                '<div class="col-md-6 mb-3">' +
                    '<label class="text-muted small text-uppercase font-weight-bold">Owner</label>' +
                    '<div>' + (d.owner_name || d.owner || '-') + '</div>' +
                '</div>' +
                '<div class="col-md-6 mb-3">' +
                    '<label class="text-muted small text-uppercase font-weight-bold">Asset Ownership</label>' +
                    '<div>' + renderOwnership(d.asset_ownership) + '</div>' +
                '</div>' +
                '<div class="col-md-6 mb-3">' +
                    '<label class="text-muted small text-uppercase font-weight-bold">Is Asset</label>' +
                    '<div>' + renderAsset(d.is_asset) + '</div>' +
                '</div>' +
                '<div class="col-md-6 mb-3">' +
                    '<label class="text-muted small text-uppercase font-weight-bold">IJO Eligible</label>' +
                    '<div>' + renderIjo(d.ijo_eligible) + '</div>' +
                '</div>' +
                '<div class="col-md-6 mb-3">' +
                    '<label class="text-muted small text-uppercase font-weight-bold">Status</label>' +
                    '<div>' + renderStatus(d.vessel_status) + '</div>' +
                '</div>' +
            '</div>';

        // Info kontrak (jika non-owned)
        if (d.asset_ownership && d.asset_ownership !== 'owned') {
            html += '' +
                '<hr>' +
                '<h6 class="text-primary font-weight-bold mb-3"><i class="fas fa-file-contract mr-1"></i>Informasi Kontrak</h6>' +
                '<div class="row">' +
                    '<div class="col-md-6 mb-3">' +
                        '<label class="text-muted small text-uppercase font-weight-bold">Contract No</label>' +
                        '<div>' + (d.contract_no || '-') + '</div>' +
                    '</div>' +
                    '<div class="col-md-6 mb-3">' +
                        '<label class="text-muted small text-uppercase font-weight-bold">Third Party Owner</label>' +
                        '<div>' + (d.third_party_owner_name || '-') + '</div>' +
                    '</div>' +
                    '<div class="col-md-6 mb-3">' +
                        '<label class="text-muted small text-uppercase font-weight-bold">Contract Start</label>' +
                        '<div>' + (d.contract_start || '-') + '</div>' +
                    '</div>' +
                    '<div class="col-md-6 mb-3">' +
                        '<label class="text-muted small text-uppercase font-weight-bold">Contract End</label>' +
                        '<div>' + (d.contract_end || '-') + '</div>' +
                    '</div>' +
                    '<div class="col-md-6 mb-3">' +
                        '<label class="text-muted small text-uppercase font-weight-bold">Hire Rate</label>' +
                        '<div>' + renderHireRate(d.hire_rate, null, d) + '</div>' +
                    '</div>' +
                '</div>';
        }

        $('#vesselDetailBody').html(html);
    }

});
</script>
</body>
</html>