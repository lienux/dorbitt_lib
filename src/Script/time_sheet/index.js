// ==========================================================
// KONFIGURASI
// ==========================================================
var API_URL       = $ummu.vars.page_url + 'ijo';
var TIMESHEET_URL = $ummu.vars.page_url + 'new'; // Halaman list Timesheet Anda

// ==========================================================
// STATE
// ==========================================================
var ijoData       = [];
var isDataLoaded  = false; // kunci: tombol Timesheet baru aktif setelah ini true
var filteredData  = [];    // hasil filter sebelum paging
var currentPage   = 1;
var perPage       = 10;

// ==========================================================
// DOM (jQuery)
// ==========================================================
var $tbody         = $('#ijoTableBody');
var $countInfo     = $('#countInfo');
var $searchInput   = $('#searchInput');
var $typeFilter    = $('#typeFilter');
var $releaseFilter = $('#releaseFilter');
var $tugboatFilter = $('#tugboatFilter');
var $btnReload     = $('#btnReload');
var $btnReset      = $('#btnResetFilter');
var $loadingOverlay= $('#loadingOverlay');
var $pagination    = $('#pagination');
var $pagingInfo    = $('#pagingInfo');
var $perPageSelect = $('#perPageSelect');

function formatDate(val) {
    if (!val || val === '0000-00-00') return '-';
    var d = new Date(val);
    if (isNaN(d.getTime())) return $ummu.views.escapeHtml(val);
    return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
}

// ==========================================================
// LOAD DATA
// ==========================================================
function loadIJO() {
    isDataLoaded = false;

    $tbody.html(
        '<tr><td colspan="11" class="text-center py-4 text-muted">' +
        '<span class="spinner-border spinner-border-sm mr-2"></span> Memuat data...' +
        '</td></tr>'
    );
    $countInfo.text('-');
    $pagingInfo.text('-');
    $pagination.html('');

    $.ajax({
        url: API_URL,
        type: 'GET',
        dataType: 'json'
    })
    .done(function (json) {
        if (!json || !json.status) {
            onLoadError((json && json.message) || 'Gagal memuat data');
            return;
        }

        ijoData = json.rows || [];
        isDataLoaded = true;      // data siap → tombol Timesheet boleh aktif

        populateTugboatFilter();  // isi opsi tugboat dinamis
        populateBargeFilter();    // isi opsi barge dinamis
        renderTable();
    })
    .fail(function (xhr) {
        onLoadError('Terjadi kesalahan saat mengambil data.');
    });
}

function onLoadError(message) {
    isDataLoaded = false;
    $tbody.html(
        '<tr><td colspan="11" class="text-center py-4 text-danger">' +
        '<i class="bi bi-exclamation-triangle mr-1"></i> ' + $ummu.views.escapeHtml(message) +
        '</td></tr>'
    );
    $pagingInfo.text('-');
    $pagination.html('');
}

// ==========================================================
// POPULATE FILTER TUGBOAT
// ==========================================================
function populateTugboatFilter() {
    var seen = {};
    var names = [];

    $.each(ijoData, function (_, row) {
        var name = (row.tugboat_name || '').trim();
        if (name && !seen[name]) {
            seen[name] = true;
            names.push(name);
        }
    });

    names.sort(function (a, b) { return a.localeCompare(b, 'id'); });

    var current = $tugboatFilter.val();
    var options = '<option value="">Semua Tugboat</option>';
    $.each(names, function (_, name) {
        options += '<option value="' + $ummu.views.escapeHtml(name) + '">' + $ummu.views.escapeHtml(name) + '</option>';
    });
    $tugboatFilter.html(options);

    if (current && names.indexOf(current) !== -1) {
        $tugboatFilter.val(current);
    }
}

// ==========================================================
// POPULATE FILTER BARGE (belum aktif)
// ==========================================================
function populateBargeFilter() {
    // var seen = {};
    // var names = [];

    // $.each(ijoData, function (_, row) {
    //   var name = (row.barge_name || '').trim();
    //   if (name && !seen[name]) {
    //     seen[name] = true;
    //     names.push(name);
    //   }
    // });

    // names.sort(function (a, b) { return a.localeCompare(b, 'id'); });

    // var current = $bargeFilter.val();
    // var options = '<option value="">Semua Barge</option>';
    // $.each(names, function (_, name) {
    //   options += '<option value="' + escapeHtml(name) + '">' + escapeHtml(name) + '</option>';
    // });
    // $bargeFilter.html(options);

    // if (current && names.indexOf(current) !== -1) {
    //   $bargeFilter.val(current);
    // }
}

// ==========================================================
// FILTER DATA + RESET PAGE
// ==========================================================
function renderTable() {
    var keyword    = $searchInput.val().trim().toLowerCase();
    var typeVal    = $typeFilter.val();
    var releaseVal = $releaseFilter.val();
    var tugboatVal = $tugboatFilter.val().toLowerCase();

    filteredData = ijoData.filter(function (row) {
        var matchKeyword =
            !keyword ||
            (row.number || '').toLowerCase().indexOf(keyword) !== -1 ||
            (row.client_name || '').toLowerCase().indexOf(keyword) !== -1 ||
            (row.remark || '').toLowerCase().indexOf(keyword) !== -1 ||
            (row.rute_perjalanan || '').toLowerCase().indexOf(keyword) !== -1;

        var matchType    = !typeVal || row.type === typeVal;
        var matchRelease = releaseVal === '' || String(row.is_release) === releaseVal;

        var matchTugboat = !tugboatVal ||
            (row.tugboat_name || '').trim().toLowerCase() === tugboatVal;

        return matchKeyword && matchType && matchRelease && matchTugboat;
    });

    $countInfo.text('Menampilkan ' + filteredData.length + ' dari ' + ijoData.length + ' data');

    currentPage = 1; // reset ke halaman 1 setiap filter berubah
    renderPage();
}

// ==========================================================
// RENDER HALAMAN AKTIF
// ==========================================================
function renderPage() {
    var totalRows  = filteredData.length;
    var totalPages = Math.ceil(totalRows / perPage) || 1;

    if (currentPage > totalPages) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;

    renderPagination(totalRows);

    if (totalRows === 0) {
        $tbody.html(
            '<tr><td colspan="11" class="text-center py-4 text-muted">' +
            '<i class="bi bi-inbox mr-1"></i> Tidak ada data yang cocok' +
            '</td></tr>'
        );
        return;
    }

    var startIdx = (currentPage - 1) * perPage;
    var pageRows = filteredData.slice(startIdx, startIdx + perPage);

    var rowsHtml = '';
    $.each(pageRows, function (i, row) {
        var idx = startIdx + i; // nomor urut global

        var typeBadge = row.type === 'fc'
            ? '<span class="badge badge-fc">FC</span>'
            : '<span class="badge badge-tc">TC</span>';

        var statusBadge;
        if (String(row.is_release) === '1') {
            statusBadge = '<span class="badge badge-info">Release</span>';
        } else if (String(row.is_release) === '2') {
            statusBadge = '<span class="badge badge-primary">Approve</span>';
        } else if (String(row.is_release) === '3') {
            statusBadge = '<span class="badge badge-warning">Progress</span>';
        } else if (String(row.is_release) === '4') {
            statusBadge = '<span class="badge badge-danger">Reject</span>';
        } else if (String(row.is_release) === '5') {
            statusBadge = '<span class="badge badge-success">Close</span>';
        } else {
            statusBadge = '<span class="badge badge-secondary">Draft</span>';
        }

        var number;
        if ([0, 4, 5].includes(Number(row.is_release))) {
            number = '<span class="text-muted">' + $ummu.views.escapeHtml(row.number) + '</span>';
        } else {
            number = $ummu.views.escapeHtml(row.number);
        }

        var tugboat = row.tugboat_name || '-';
        var barge   = row.barge_name || '-';

        var last_location = '';
        var last_datetime = '';
        if (row.last_location) {
            last_location = '<i class="fas fa-location"></i> ' + row.last_location;
            last_datetime = '<i class="fas fa-clock"></i> ' + row.last_activity_date + ' ' + row.last_activity_time;
        }

        var loading_port = row.loading_port
            ? '<i class="fas fa-map-pin text-success"></i> ' + row.loading_port
            : '-';

        var discharge_port = row.discharge_port
            ? '<i class="fas fa-map-marker-alt text-danger"></i> ' + row.discharge_port
            : '-';

        var rute_perjalanan = row.rute_perjalanan
            ? '<i class="fas fa-map-marked-alt text-info"></i> ' + row.rute_perjalanan
            : '-';

        var disabledAttr = isDataLoaded ? '' : 'disabled';

        rowsHtml +=
        '<tr>' +
            '<td class="text-muted">' + (idx + 1) + '</td>' +
            '<td>' +
                '<div class="font-weight-bold">' + number + '</div>' +
                '<small class="text-muted">' + $ummu.views.escapeHtml(row.referensi_doc || '') + '</small>' +
            '</td>' +
            '<td>' + formatDate(row.tgl) + '</td>' +
            '<td>' + typeBadge + '</td>' +
            '<td>' + $ummu.views.escapeHtml(row.client_name || '-') + '</td>' +
            '<td>' +
                '<div>' + $ummu.views.escapeHtml(tugboat) + '</div>' +
                '<small class="text-muted">' + $ummu.views.escapeHtml(barge) + '</small>' +
            '</td>' +
            '<td>' +
                '<div class="small">' + loading_port + '</div>' +
                '<div class="small">' + discharge_port + '</div>' +
                '<div class="text-muted small">' + rute_perjalanan + '</div>' +
            '</td>' +
            '<td>' +
                '<div class="">' + $ummu.views.escapeHtml(row.last_activity_name || '-') + '</div>' +
                '<div class="text-muted small">' + last_datetime + '</div>' +
                '<div class="text-muted small">' + last_location + '</div>' +
            '</td>' +
            '<td>' + formatDate(row.eta_loading_port) + '</td>' +
            '<td>' + statusBadge + '</td>' +
            '<td class="text-center">' +
                '<button type="button" class="btn btn-sm btn-primary btn-timesheet" ' +
                    'data-id="' + $ummu.views.escapeHtml(row.id) + '" ' +
                    'data-number="' + $ummu.views.escapeHtml(row.number || '') + '" ' +
                    'data-type="' + $ummu.views.escapeHtml(row.type || '') + '" ' +
                    'data-clientid="' + $ummu.views.escapeHtml(row.client_id || '') + '" ' +
                    'data-client="' + $ummu.views.escapeHtml(row.client_name || '') + '" ' +
                    'data-tugboatid="' + $ummu.views.escapeHtml(row.tugboat_id) + '" ' +
                    'data-tugboat="' + $ummu.views.escapeHtml(row.tugboat_name || '') + '" ' +
                    'data-bargeid="' + $ummu.views.escapeHtml(row.barge_id) + '" ' +
                    'data-barge="' + $ummu.views.escapeHtml(row.barge_name || '') + '" ' +
                    'data-rute="' + $ummu.views.escapeHtml(row.rute_perjalanan || '') + '" ' +
                    'data-release="' + $ummu.views.escapeHtml(row.is_release) + '" ' +
                    disabledAttr + '>' +
                    '<i class="bi bi-clock-history mr-1"></i> Timesheet' +
                '</button>' +
            '</td>' +
        '</tr>';
    });

    $tbody.html(rowsHtml);
}

// ==========================================================
// RENDER PAGINATION
// ==========================================================
function renderPagination(totalRows) {
    var totalPages = Math.ceil(totalRows / perPage) || 1;

    if (currentPage > totalPages) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;

    var start = totalRows === 0 ? 0 : (currentPage - 1) * perPage + 1;
    var end   = Math.min(currentPage * perPage, totalRows);

    $pagingInfo.text(
        totalRows === 0
            ? 'Tidak ada data'
            : 'Menampilkan ' + start + '–' + end + ' dari ' + totalRows + ' data'
    );

    var html = '';

    // Tombol Prev
    html += '<li class="page-item' + (currentPage === 1 ? ' disabled' : '') + '">' +
            '<a class="page-link" href="#" data-page="' + (currentPage - 1) + '">&laquo;</a></li>';

    // Nomor halaman (dengan ellipsis jika banyak)
    var pages = [];
    var maxVisible = 5;
    var half = Math.floor(maxVisible / 2);

    if (totalPages <= maxVisible + 2) {
        for (var i = 1; i <= totalPages; i++) pages.push(i);
    } else {
        pages.push(1);
        if (currentPage - half > 2) pages.push('...');

        var startPage = Math.max(2, currentPage - half);
        var endPage   = Math.min(totalPages - 1, currentPage + half);
        for (var j = startPage; j <= endPage; j++) pages.push(j);

        if (currentPage + half < totalPages - 1) pages.push('...');
        pages.push(totalPages);
    }

    $.each(pages, function (_, p) {
        if (p === '...') {
            html += '<li class="page-item disabled"><span class="page-link">…</span></li>';
        } else {
            html += '<li class="page-item' + (p === currentPage ? ' active' : '') + '">' +
                    '<a class="page-link" href="#" data-page="' + p + '">' + p + '</a></li>';
        }
    });

    // Tombol Next
    html += '<li class="page-item' + (currentPage === totalPages ? ' disabled' : '') + '">' +
            '<a class="page-link" href="#" data-page="' + (currentPage + 1) + '">&raquo;</a></li>';

    $pagination.html(html);
}

// ==========================================================
// AKSI: KLIK TIMESHEET (event delegation)
// ==========================================================
$(document).on('click', '.btn-timesheet', function () {
    if (!isDataLoaded) return; // pengaman ganda

    var $btn       = $(this);
    var ijoId      = $btn.data('id');
    var ijoNumber  = $btn.data('number');
    var clientName = $btn.data('client');
    var release    = String($btn.data('release')); // ambil dari data-attribute

    // Cek draft (is_release = 0)
    if (release === '0') {
        if (typeof Swal !== 'undefined') {
            Swal.fire({
                icon: 'warning',
                title: 'IJO masih Draft',
                text: 'IJO masih draft, silahkan request Release ke Marketing Admin.'
            });
        } else {
            alert('IJO masih draft, silahkan request Release ke Marketing Admin.');
        }
        return; // batalkan proses berikutnya
    }

    $loadingOverlay.removeClass('d-none');

    var url = TIMESHEET_URL +
        '?ijo_id=' + encodeURIComponent(ijoId) +
        '&ijo_number=' + encodeURIComponent(ijoNumber) +
        '&type=' + encodeURIComponent($btn.data('type')) +
        '&client_id=' + encodeURIComponent($btn.data('clientid')) +
        '&client_name=' + encodeURIComponent(clientName) +
        '&tugboat_id=' + encodeURIComponent($btn.data('tugboatid')) +
        '&tugboat_name=' + encodeURIComponent($btn.data('tugboat')) +
        '&barge_id=' + encodeURIComponent($btn.data('bargeid')) +
        '&barge_name=' + encodeURIComponent($btn.data('barge')) +
        '&rute_perjalanan=' + encodeURIComponent($btn.data('rute')) +
        '&is_release=' + encodeURIComponent($btn.data('release'))
    ;

    setTimeout(function () {
        window.location.href = url;
    }, 300);
});

// ==========================================================
// EVENT FILTER
// ==========================================================
$searchInput.on('input', renderTable);
$typeFilter.on('change', renderTable);
$releaseFilter.on('change', renderTable);
$tugboatFilter.on('change', renderTable);

$btnReset.on('click', function () {
    $searchInput.val('');
    $typeFilter.val('');
    $releaseFilter.val('');
    $tugboatFilter.val('');
    renderTable();
});

$btnReload.on('click', loadIJO);

// ==========================================================
// EVENT PAGINATION
// ==========================================================
$pagination.on('click', '.page-link', function (e) {
    e.preventDefault();
    var $li = $(this).closest('.page-item');
    if ($li.hasClass('disabled') || $li.hasClass('active')) return;

    var page = parseInt($(this).data('page'), 10);
    if (isNaN(page) || page < 1) return;

    currentPage = page;
    renderPage();
});

// ==========================================================
// EVENT PER PAGE
// ==========================================================
$perPageSelect.on('change', function () {
    perPage = parseInt($(this).val(), 10) || 10;
    currentPage = 1;
    renderPage();
});

// ==========================================================
// INIT
// ==========================================================
$(document).ready(function () {
    loadIJO();
});