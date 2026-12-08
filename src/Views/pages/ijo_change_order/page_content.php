<!-- <!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<title>IJO Change Order</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css">
<link rel="stylesheet" href="https://cdn.datatables.net/1.13.6/css/dataTables.bootstrap4.min.css"> -->
<style>
  .table td, .table th { vertical-align: middle; }
  .badge-draft   { background:#6c757d; }
  .badge-pending { background:#ffc107; color:#000; }
  .badge-approved{ background:#28a745; }
  .badge-rejected{ background:#dc3545; }
</style>
<!-- </head> -->
<!-- <body> -->
<div class="container-fluid mt-4">

  <div class="d-flex justify-content-between mb-3">
    <h4>IJO Change Order</h4>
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
</div>

<!-- MODAL FORM -->
<div class="modal fade" id="modalCO" tabindex="-1">
  <div class="modal-dialog modal-lg">
    <div class="modal-content">
      <form id="formCO">
        <div class="modal-header">
          <h5 class="modal-title" id="modalTitle">Buat Change Order</h5>
          <button type="button" class="close" data-dismiss="modal">&times;</button>
        </div>
        <div class="modal-body">
          <input type="hidden" id="co_id" name="id">

          <div class="form-row">
            <div class="form-group col-md-6">
              <label>No IJO <span class="text-danger">*</span></label>
              <select class="form-control" id="ijo_id" name="ijo_id" required>
                <option value="">-- Pilih IJO --</option>
                <!-- diisi via AJAX -->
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
              <label>Kapal Lama</label>
              <select class="form-control" id="old_vessel_id" name="old_vessel_id">
                <option value="">-- Pilih --</option>
              </select>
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
              <label>Diminta Oleh (opsional)</label>
              <select class="form-control" id="initiated_by" name="initiated_by">
                <option value="">-- Sama dengan pembuat --</option>
              </select>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group col-md-6">
              <label>Tanggal Efektif</label>
              <input type="date" class="form-control" id="effective_date" name="effective_date">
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
          <button type="button" class="btn btn-secondary" data-dismiss="modal">Batal</button>
          <button type="submit" class="btn btn-primary">Simpan</button>
        </div>
      </form>
    </div>
  </div>
</div>

<!-- <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script> -->
<!-- <script src="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/js/bootstrap.bundle.min.js"></script> -->
<!-- <script src="https://cdn.datatables.net/1.13.6/js/jquery.dataTables.min.js"></script> -->
<!-- <script src="https://cdn.datatables.net/1.13.6/js/dataTables.bootstrap4.min.js"></script> -->

<script>
const API = '/api/ijo-change-orders';
let dt;

$(function () {
    loadSelectOptions();
    initTable();

    $('#btnAdd').on('click', function () {
        $('#formCO')[0].reset();
        $('#co_id').val('');
        $('#modalTitle').text('Buat Change Order');
        $('#modalCO').modal('show');
    });

    $('#formCO').on('submit', function (e) {
        e.preventDefault();
        const id = $('#co_id').val();
        const payload = {
            ijo_id:         $('#ijo_id').val(),
            change_type:    $('#change_type').val(),
            old_vessel_id:  $('#old_vessel_id').val() || null,
            new_vessel_id:  $('#new_vessel_id').val(),
            request_source: $('#request_source').val(),
            initiated_by:   $('#initiated_by').val() || null,
            effective_date: $('#effective_date').val() || null,
            status:         $('#status').val(),
            reason:         $('#reason').val(),
        };

        const url    = id ? `${API}/${id}` : API;
        const method = id ? 'PUT' : 'POST';

        $.ajax({
            url: url,
            method: method,
            contentType: 'application/json',
            data: JSON.stringify(payload),
            success: function (res) {
                $('#modalCO').modal('hide');
                dt.ajax.reload(null, false);
                toast(res.message || 'Berhasil', 'success');
            },
            error: function (xhr) {
                toast(xhr.responseJSON?.messages?.error || 'Gagal menyimpan', 'danger');
            }
        });
    });
});

function initTable() {
    dt = $('#tblCO').DataTable({
        ajax: { url: API, dataSrc: 'data' },
        columns: [
            { data: null, render: (d, t, r, m) => m.row + 1 },
            { data: 'no_ijo' },
            { data: 'customer_name' },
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

    $('#tblCO').on('click', '.btn-edit', function () {
        const id = $(this).data('id');
        $.get(`${API}/${id}`, function (res) {
            const d = res.data;
            $('#co_id').val(d.id);
            $('#ijo_id').val(d.ijo_id);
            $('#change_type').val(d.change_type);
            $('#old_vessel_id').val(d.old_vessel_id);
            $('#new_vessel_id').val(d.new_vessel_id);
            $('#request_source').val(d.request_source);
            $('#initiated_by').val(d.initiated_by);
            $('#effective_date').val(d.effective_date);
            $('#status').val(d.status);
            $('#reason').val(d.reason);
            $('#modalTitle').text('Edit Change Order');
            $('#modalCO').modal('show');
        });
    });

    $('#tblCO').on('click', '.btn-del', function () {
        if (!confirm('Hapus Change Order ini?')) return;
        const id = $(this).data('id');
        $.ajax({
            url: `${API}/${id}`,
            method: 'DELETE',
            success: function (res) {
                dt.ajax.reload(null, false);
                toast(res.message || 'Dihapus', 'success');
            },
            error: () => toast('Gagal menghapus', 'danger')
        });
    });
}

function loadSelectOptions() {
    // Contoh endpoint pendukung — sesuaikan dengan API Anda
    $.get('/api/ijo-list', res => {
        res.data.forEach(i => $('#ijo_id').append(`<option value="${i.id}">${i.no_ijo} - ${i.customer_name}</option>`));
    });
    $.get('/api/vessels', res => {
        res.data.forEach(v => {
            $('#old_vessel_id').append(`<option value="${v.id}">${v.nama_kapal}</option>`);
            $('#new_vessel_id').append(`<option value="${v.id}">${v.nama_kapal}</option>`);
        });
    });
    $.get('/api/users', res => {
        res.data.forEach(u => $('#initiated_by').append(`<option value="${u.id}">${u.nama}</option>`));
    });
}

function toast(msg, type) {
    const el = $(`<div class="alert alert-${type} position-fixed" style="top:20px;right:20px;z-index:9999">${msg}</div>`);
    $('body').append(el);
    setTimeout(() => el.fadeOut(300, () => el.remove()), 2500);
}
</script>
<!-- </body>
</html> -->