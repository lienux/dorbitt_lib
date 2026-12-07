<div class="row" id="form_service">
    <div class="col-12 mb-2">
        <div class="alert alert-info py-2 mb-2 small">
            <i class="fas fa-info-circle"></i>
            Pengaturan interval service & running hours untuk mendukung module <strong>Work Order / Preventive Maintenance</strong>.
        </div>
    </div>

    <!-- ============ MAIN ENGINE SERVICE ============ -->
    <div class="col-12"><hr><h6 class="text-primary">Main Engine (ME) Service</h6><hr></div>

    <label class="col-sm-3 col-form-label">ME Service Interval</label>
    <div class="col-sm-3">
        <input type="text" name="me_service_interval" id="me_service_interval" class="form-control form-control-sm inputAngka" disabled>
        <span class="popup-text">Interval service berdasarkan running hours</span>
        <span class="unit">Hours</span>
    </div>

    <label class="col-sm-3 col-form-label">ME Service Interval (Bulan)</label>
    <div class="col-sm-3">
        <input type="text" name="me_service_interval_month" id="me_service_interval_month" class="form-control form-control-sm inputAngka" disabled>
        <span class="popup-text">Interval service berdasarkan waktu (opsional)</span>
        <span class="unit">Month</span>
    </div>

    <label class="col-sm-3 col-form-label">ME Last Service Date</label>
    <div class="col-sm-3">
        <input type="date" name="me_last_service_date" id="me_last_service_date" class="form-control form-control-sm" disabled>
    </div>

    <label class="col-sm-3 col-form-label">ME Last Service RH</label>
    <div class="col-sm-3">
        <input type="text" name="me_last_service_rh" id="me_last_service_rh" class="form-control form-control-sm inputAngka" disabled>
        <span class="unit">Hours</span>
    </div>

    <label class="col-sm-3 col-form-label">ME Next Service Due</label>
    <div class="col-sm-3">
        <input type="date" name="me_next_service_date" id="me_next_service_date" class="form-control form-control-sm" disabled>
    </div>

    <label class="col-sm-3 col-form-label">ME Next Service RH</label>
    <div class="col-sm-3">
        <input type="text" name="me_next_service_rh" id="me_next_service_rh" class="form-control form-control-sm inputAngka" disabled>
        <span class="unit">Hours</span>
    </div>

    <label class="col-sm-3 col-form-label">ME Overhaul Interval</label>
    <div class="col-sm-3">
        <input type="text" name="me_overhaul_interval" id="me_overhaul_interval" class="form-control form-control-sm inputAngka" disabled>
        <span class="popup-text">Interval overhaul mesin utama</span>
        <span class="unit">Hours</span>
    </div>

    <!-- ============ AUXILIARY ENGINE SERVICE ============ -->
    <div class="col-12"><hr><h6 class="text-primary">Auxiliary Engine (AE) Service</h6><hr></div>

    <label class="col-sm-3 col-form-label">AE Service Interval</label>
    <div class="col-sm-3">
        <input type="text" name="ae_service_interval" id="ae_service_interval" class="form-control form-control-sm inputAngka" disabled>
        <span class="unit">Hours</span>
    </div>

    <label class="col-sm-3 col-form-label">AE Service Interval (Bulan)</label>
    <div class="col-sm-3">
        <input type="text" name="ae_service_interval_month" id="ae_service_interval_month" class="form-control form-control-sm inputAngka" disabled>
        <span class="unit">Month</span>
    </div>

    <label class="col-sm-3 col-form-label">AE Last Service Date</label>
    <div class="col-sm-3">
        <input type="date" name="ae_last_service_date" id="ae_last_service_date" class="form-control form-control-sm" disabled>
    </div>

    <label class="col-sm-3 col-form-label">AE Last Service RH</label>
    <div class="col-sm-3">
        <input type="text" name="ae_last_service_rh" id="ae_last_service_rh" class="form-control form-control-sm inputAngka" disabled>
        <span class="unit">Hours</span>
    </div>

    <label class="col-sm-3 col-form-label">AE Next Service Due</label>
    <div class="col-sm-3">
        <input type="date" name="ae_next_service_date" id="ae_next_service_date" class="form-control form-control-sm" disabled>
    </div>

    <label class="col-sm-3 col-form-label">AE Next Service RH</label>
    <div class="col-sm-3">
        <input type="text" name="ae_next_service_rh" id="ae_next_service_rh" class="form-control form-control-sm inputAngka" disabled>
        <span class="unit">Hours</span>
    </div>

    <!-- ============ OIL CHANGE ============ -->
    <div class="col-12"><hr><h6 class="text-primary">Oil Change & Lube</h6><hr></div>

    <label class="col-sm-3 col-form-label">Oil Change Interval</label>
    <div class="col-sm-3">
        <input type="text" name="oil_change_interval" id="oil_change_interval" class="form-control form-control-sm inputAngka" disabled>
        <span class="unit">Hours</span>
    </div>

    <label class="col-sm-3 col-form-label">Last Oil Change Date</label>
    <div class="col-sm-3">
        <input type="date" name="last_oil_change_date" id="last_oil_change_date" class="form-control form-control-sm" disabled>
    </div>

    <label class="col-sm-3 col-form-label">Next Oil Change Due</label>
    <div class="col-sm-3">
        <input type="date" name="next_oil_change_date" id="next_oil_change_date" class="form-control form-control-sm" disabled>
    </div>

    <label class="col-sm-3 col-form-label">Lube Oil Type</label>
    <div class="col-sm-3">
        <input type="text" name="lube_oil_type" id="lube_oil_type" class="form-control form-control-sm" disabled>
        <span class="popup-text">ex: SAE 40, Shell Rimula</span>
    </div>

    <!-- ============ DRY DOCKING ============ -->
    <div class="col-12"><hr><h6 class="text-primary">Dry Docking</h6><hr></div>

    <label class="col-sm-3 col-form-label">Last Dry Docking Date</label>
    <div class="col-sm-3">
        <input type="date" name="last_dry_docking_date" id="last_dry_docking_date" class="form-control form-control-sm" disabled>
    </div>

    <label class="col-sm-3 col-form-label">Last Dry Docking Place</label>
    <div class="col-sm-3">
        <input type="text" name="last_dry_docking_place" id="last_dry_docking_place" class="form-control form-control-sm" disabled>
        <span class="popup-text">Nama galangan docking terakhir</span>
    </div>

    <label class="col-sm-3 col-form-label">Next Dry Docking Due</label>
    <div class="col-sm-3">
        <input type="date" name="next_dry_docking_date" id="next_dry_docking_date" class="form-control form-control-sm" disabled>
        <span class="popup-text">Biasanya 2.5 / 5 tahun dari docking terakhir</span>
    </div>

    <label class="col-sm-3 col-form-label">Dry Docking Interval</label>
    <div class="col-sm-3">
        <input type="text" name="dry_docking_interval_month" id="dry_docking_interval_month" class="form-control form-control-sm inputAngka" disabled>
        <span class="unit">Month</span>
    </div>
</div>