<div class="d-flex justify-content-between mb-3">
    <h4>IJO Change Order</h4>
    <small>Transaksi perubahan kapal pada IJO</small>
    <button class="btn btn-primary" id="btnAdd">+ Buat Change Order</button>
</div>

<div class="card">
    <div class="card-body">
        <table id="tblCO" class="table table-bordered table-striped w-100">
            <thead>
                <tr>
                    <th>#</th>
                    <th>No IJO</th>
                    <th>Customer</th>
                    <th>Tipe</th>
                    <th>Kapal Lama</th>
                    <th>Kapal Baru</th>
                    <th>Sumber</th>
                    <th>Status</th>
                    <th>Dibuat Oleh</th>
                    <th>Aksi</th>
                </tr>
            </thead>
        </table>
    </div>
</div>

<!-- MODAL FORM -->
<div class="modal fade" id="modalCO" tabindex="-1">
    <div class="modal-dialog modal-lg">
        <div class="modal-content" style="position:relative;">

            <!-- LOADER KHUSUS MODAL -->
            <div id="modalCOLoader" style="
                display:none;
                position:absolute;
                top:0; right:0; bottom:0; left:0;
                background:rgba(255,255,255,.75);
                z-index:10;
                align-items:center;
                justify-content:center;
            ">
                <div class="text-center">
                    <div class="spinner-border text-primary" role="status" style="width:2.5rem;height:2.5rem;"></div>
                    <div class="mt-2 text-muted small">Memuat data...</div>
                </div>
            </div>

            <form id="formCO">
                <div class="modal-header">
                    <h5 class="modal-title" id="modalTitle">Buat Change Order</h5>
                    <button type="button" class="close ummu-close-modal" for="modalCO" data-dismiss="modal">&times;</button>
                </div>
                <div class="modal-body">
                    <input type="hidden" id="co_id" name="id">

                    <div class="form-row">
                        <div class="form-group col-md-6">
                            <label>No IJO <span class="text-danger">*</span></label>
                            <select class="form-control" id="ijo_id" name="ijo_id" required>
                                <option value="">-- Pilih IJO --</option>
                            </select>
                        </div>
                        <div class="form-group col-md-6">
                            <label>Tipe Perubahan <span class="text-danger">*</span></label>
                            <select class="form-control" id="change_type" name="change_type" required>
                                <option value="VESSEL_CHANGE">Ganti Kapal</option>
                                <option value="SCHEDULE_CHANGE">Ubah Jadwal</option>
                                <option value="SCOPE_CHANGE">Ubah Scope</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group col-md-6">
                            <label>Kapal Lama <small class="text-muted">(otomatis dari IJO)</small></label>
                            <input type="text" class="form-control" id="old_vessel_name" readonly placeholder="-- pilih IJO dulu --">
                            <input type="hidden" id="old_vessel_id" name="old_vessel_id">
                        </div>
                        <div class="form-group col-md-6">
                            <label>Kapal Baru <span class="text-danger">*</span></label>
                            <select class="form-control" id="new_vessel_id" name="new_vessel_id" required>
                                <option value="">-- Pilih --</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group col-md-6">
                            <label>Sumber Permintaan <span class="text-danger">*</span></label>
                            <select class="form-control" id="request_source" name="request_source" required>
                                <option value="MARKETING">Marketing</option>
                                <option value="OPERATIONAL">Operasional</option>
                                <option value="CLIENT">Klien</option>
                                <option value="MANAGEMENT">Manajemen</option>
                            </select>
                        </div>
                        <div class="form-group col-md-6">
                            <label>Status</label>
                            <select class="form-control" id="status" name="status">
                                <option value="DRAFT">Draft</option>
                                <option value="PENDING">Pending</option>
                                <option value="APPROVED">Approved</option>
                                <option value="REJECTED">Rejected</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-group">
                        <label>Alasan Perubahan</label>
                        <textarea class="form-control" id="reason" name="reason" rows="3"></textarea>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary ummu-close-modal" for="modalCO" data-dismiss="modal">Batal</button>
                    <button type="submit" class="btn btn-primary" id="btnSubmitCO">
                        <span class="spinner-border spinner-border-sm mr-1" id="btnSubmitSpinner" style="display:none"></span>
                        <span id="btnSubmitText">Simpan</span>
                    </button>
                </div>
            </form>
        </div>
    </div>
</div>

<!-- LOADER OVERLAY GLOBAL -->
<div id="ummuLoader" style="
    display:none !important;
    position:fixed !important;
    top:0; right:0; bottom:0; left:0;
    background:rgba(0,0,0,.35);
    z-index:99999;
    align-items:center;
    justify-content:center;
">
    <div class="text-center bg-white p-4 rounded shadow">
        <div class="spinner-border text-primary" role="status" style="width:3rem;height:3rem;"></div>
        <div class="mt-2 text-muted">Memuat data...</div>
    </div>
</div>

<style>
    #ummuLoader.is-active { display: flex !important; }

    /* Loader khusus modal */
    #modalCOLoader.is-active { display: flex !important; }

    /* Pastikan modal & overlay z-index benar */
    .modal-backdrop { z-index: 1040 !important; }
    #ummuLoader    { z-index: 20000 !important; }
</style>

<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>

<script>
    let dt;
    let ijoMap = {};
    let activeRequests = 0;

    // ================================================================
    // Loader global (counter-based)
    // ================================================================
    function showLoader() {
        activeRequests++;
        $('#ummuLoader').addClass('is-active');
    }

    function hideLoader() {
        activeRequests = Math.max(0, activeRequests - 1);
        if (activeRequests === 0) {
            $('#ummuLoader').removeClass('is-active');
        }
    }

    // ================================================================
    // Loader khusus modal
    // ================================================================
    function showModalLoader() {
        $('#modalCOLoader').addClass('is-active');
    }

    function hideModalLoader() {
        $('#modalCOLoader').removeClass('is-active');
    }

    // ================================================================
    // Hook global — berlaku untuk $.ajax, $.get, $.post, dll
    // ================================================================
    $(document).ajaxSend(function (event, xhr, settings) {
        if (!settings.ummuSilent) {
            showLoader();
        }
    });

    $(document).ajaxComplete(function (event, xhr, settings) {
        if (!settings.ummuSilent) {
            hideLoader();
        }
    });

    $(function () {
        loadSelectOptions();
        initTable();

        // ------------------------------------------------------------
        // Saat pilih IJO → auto-fill Kapal Lama
        // ------------------------------------------------------------
        $('#ijo_id').on('change', function () {
            const id  = $(this).val();
            const ijo = ijoMap[id];

            if (ijo && ijo.active_tugboat_id && ijo.active_tugboat_id !== '0') {
                $('#old_vessel_id').val(ijo.active_tugboat_id);
                $('#old_vessel_name').val(ijo.active_tugboat_name);
            } else {
                $('#old_vessel_id').val('');
                $('#old_vessel_name').val('');
            }

            $('#new_vessel_id').val('');
        });

        // ------------------------------------------------------------
        // Tombol Buat CO
        // ------------------------------------------------------------
        $('#btnAdd').on('click', function () {
            $('#formCO')[0].reset();
            $('#co_id').val('');
            $('#old_vessel_id').val('');
            $('#old_vessel_name').val('');
            $('#modalTitle').text('Buat Change Order');

            reloadIjoOptions();
            $('#modalCO').modal('show');
        });

        // ------------------------------------------------------------
        // Submit form (create / update)
        // ------------------------------------------------------------
        $('#formCO').on('submit', function (e) {
            e.preventDefault();
            const id = $('#co_id').val();
            const oldVesselId = $('#old_vessel_id').val();

            if (!oldVesselId) {
                toast('Pilih IJO terlebih dahulu agar Kapal Lama terisi', 'warning');
                return;
            }
            if (!$('#new_vessel_id').val()) {
                toast('Pilih Kapal Baru', 'warning');
                return;
            }

            const payload = {
                ijo_id:         $('#ijo_id').val(),
                change_type:    $('#change_type').val(),
                old_vessel_id:  oldVesselId,
                new_vessel_id:  $('#new_vessel_id').val(),
                request_source: $('#request_source').val(),
                initiated_by:   $('#initiated_by').val() || null,
                effective_date: $('#effective_date').val() || null,
                status:         $('#status').val(),
                reason:         $('#reason').val(),
            };

            const url    = id ? `${$ummu.url.base_page}/update/${id}` : `${$ummu.url.base_page}/create`;
            const method = id ? 'PUT' : 'POST';

            // Loader di tombol submit
            $('#btnSubmitSpinner').show();
            $('#btnSubmitText').text('Menyimpan...');
            $('#btnSubmitCO').prop('disabled', true);

            $.ajax({
                url: url,
                method: method,
                contentType: 'application/json',
                data: JSON.stringify(payload),
                success: function (res) {
                    $('#modalCO').modal('hide');
                    dt.ajax.reload(null, false);
                    reloadIjoOptions();
                    toast(res.message || 'Berhasil', 'success');
                },
                error: function (xhr) {
                    toast(xhr.responseJSON?.messages?.error || 'Gagal menyimpan', 'danger');
                },
                complete: function () {
                    $('#btnSubmitSpinner').hide();
                    $('#btnSubmitText').text('Simpan');
                    $('#btnSubmitCO').prop('disabled', false);
                }
            });
        });
    });

    // ================================================================
    // DataTable
    // ================================================================
    function initTable() {
        dt = $('#tblCO').DataTable({
            ajax: {
                url: `${$ummu.url.base_page}/show`,
                dataSrc: 'rows',
                beforeSend: function (xhr, settings) {
                    settings.ummuSilent = true;
                }
            },
            columns: [
                { data: 'id' },
                { data: 'ijo_number' },
                { data: 'client_name' },
                { data: 'change_type' },
                { data: 'old_vessel_name', defaultContent: '-' },
                { data: 'new_vessel_name', defaultContent: '-' },
                { data: 'request_source' },
                {
                    data: 'status',
                    render: s => {
                        const map = { DRAFT:'badge-draft', PENDING:'badge-pending', APPROVED:'badge-approved', REJECTED:'badge-rejected' };
                        return `<span class="badge ${map[s]||'badge-secondary'}">${s}</span>`;
                    }
                },
                { data: 'created_by_name', defaultContent: '-' },
                {
                    data: 'id',
                    orderable: false,
                    render: id => `
                        <button class="btn btn-sm btn-info btn-edit" data-id="${id}">Edit</button>
                        <button class="btn btn-sm btn-danger btn-del" data-id="${id}">Hapus</button>`
                }
            ]
        });

        // ------------------------------------------------------------
        // Edit CO — pakai loader modal
        // ------------------------------------------------------------
        $('#tblCO').on('click', '.btn-edit', function () {
            const id = $(this).data('id');

            // Reset form + set judul
            $('#formCO')[0].reset();
            $('#co_id').val('');
            $('#old_vessel_id').val('');
            $('#old_vessel_name').val('');
            $('#modalTitle').text('Edit Change Order');

            // Tampilkan modal + loader
            $('#modalCO').modal('show');
            showModalLoader();

            // Request detail CO (silent → tidak memicu overlay global)
            $.ajax({
                url: `${$ummu.url.base_page}/show/${id}`,
                method: 'GET',
                ummuSilent: true,   // ditandai agar tidak muncul overlay global
                success: function (res) {
                    const d = res.rows[0];

                    $('#co_id').val(d.id);
                    $('#ijo_id').val(d.ijo_id);
                    $('#change_type').val(d.change_type);

                    if (d.old_vessel_id) {
                        $('#old_vessel_id').val(d.old_vessel_id);
                        $('#old_vessel_name').val(d.old_vessel_name || '');
                    } else {
                        const ijo = ijoMap[d.ijo_id];
                        $('#old_vessel_id').val(ijo?.active_tugboat_id || '');
                        $('#old_vessel_name').val(ijo?.active_tugboat_name || '');
                    }

                    $('#new_vessel_id').val(d.new_vessel_id);
                    $('#request_source').val(d.request_source);
                    $('#initiated_by').val(d.initiated_by);
                    $('#effective_date').val(d.effective_date);
                    $('#status').val(d.status);
                    $('#reason').val(d.reason);
                },
                error: function () {
                    toast('Gagal memuat data Change Order', 'danger');
                    $('#modalCO').modal('hide');
                },
                complete: function () {
                    hideModalLoader();
                }
            });
        });

        // ------------------------------------------------------------
        // Hapus CO
        // ------------------------------------------------------------
        $('#tblCO').on('click', '.btn-del', function () {
            if (!confirm('Hapus Change Order ini?')) return;
            const id = $(this).data('id');
            $.ajax({
                url: `${$ummu.url.base_page}/delete/${id}`,
                method: 'DELETE',
                success: function (res) {
                    dt.ajax.reload(null, false);
                    reloadIjoOptions();
                    toast(res.message || 'Dihapus', 'success');
                },
                error: () => toast('Gagal menghapus', 'danger')
            });
        });
    }

    // ================================================================
    // Load opsi dropdown
    // ================================================================
    function loadSelectOptions() {
        reloadIjoOptions();

        $.get(`${$ummu.url.base_page}/show_vessel`, res => {
            res.forEach(v => {
                $('#new_vessel_id').append(`<option value="${v.id}">${v.name}</option>`);
            });
        });
    }

    function reloadIjoOptions() {
        $.get(`${$ummu.url.base_page}/show_ijo`, res => {
            ijoMap = {};
            $('#ijo_id').empty().append('<option value="">-- Pilih IJO --</option>');

            res.forEach(i => {
                ijoMap[i.id] = {
                    active_tugboat_id:   i.active_tugboat_id,
                    active_tugboat_name: i.active_tugboat_name,
                    number:              i.number,
                    client_name:         i.client_name,
                };
                $('#ijo_id').append(
                    `<option value="${i.id}">${i.number} - ${i.client_name} (${i.active_tugboat_name})</option>`
                );
            });
        });
    }

    // ================================================================
    // Toast helper
    // ================================================================
    function toast(msg, type) {
        const el = $(`<div class="alert alert-${type} position-fixed" style="top:20px;right:20px;z-index:9999">${msg}</div>`);
        $('body').append(el);
        setTimeout(() => el.fadeOut(300, () => el.remove()), 2500);
    }
</script>