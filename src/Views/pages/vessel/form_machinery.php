<div class="row" id="form_machinery">
    <label class="col-sm-3 col-form-label">Main Engines<span class="text-danger small"> *</span></label>
    <div class="col-sm-3">
        <input type="text" name="MainEngines" id="MainEngines" class="form-control form-control-sm" required disabled>
        <span class="popup-text">Number of Main Engines / Jumlah Mesin Utama</span>
    </div>

    <label class="col-sm-3 col-form-label">Brand of M.E</label>
    <div class="col-sm-3">
        <input type="text" name="BrandOfMainEngines" id="BrandMainEngines" class="form-control form-control-sm" required disabled>
        <span class="popup-text">Brand of Main Engines. ex: Caterpillar</span>
    </div>

    <label class="col-sm-3 col-form-label">Auxiliary Engine</label>
    <div class="col-sm-3">
        <input type="text" name="AuxiliaryEngines" id="AuxiliaryEngines" class="form-control form-control-sm" required disabled>
        <span class="popup-text">Number of Auxiliary Engine (A.E) / Jumlah Mesin Bantu</span>
    </div>

    <label class="col-sm-3 col-form-label">Brand of A.E</label>
    <div class="col-sm-3">
        <input type="text" name="BrandAuxiliaryEngines" id="BrandAuxiliaryEngines" class="form-control form-control-sm" required disabled>
        <span class="popup-text">ex: Yanmar 4TNE98 (30 kW / 37.5 kVA)</span>
    </div>

    <label class="col-sm-3 col-form-label">Horse Power</label>
    <div class="col-sm-3">
        <input type="text" name="HorsePower" id="HorsePower" class="form-control form-control-sm" required disabled>
        <span class="popup-text">[Contoh: 2 x 1.200 BHP (Total 2.400 BHP)]</span>
        <span class="unit">BHP</span>
    </div>

    <label class="col-sm-3 col-form-label">Lightship</label>
    <div class="col-sm-3">
        <input type="text" name="lightship" id="lightship" class="form-control form-control-sm us-dig-2" required disabled>
        <span class="unit">Ton</span>
    </div>

    <label class="col-sm-3 col-form-label">Propulsion</label>
    <div class="col-sm-3">
        <input type="text" name="propulsion" id="propulsion" class="form-control form-control-sm inputAngka" required disabled>
        <span class="popup-text">Twin Screw (Dua Baling-baling)</span>
    </div>

    <label class="col-sm-3 col-form-label">Service Speed</label>
    <div class="col-sm-3">
        <input type="text" name="ServiceSpeed" id="ServiceSpeed" class="form-control form-control-sm inputAngka" required disabled>
        <span class="popup-text">[Contoh: 8 - 10 Knots]</span>
        <span class="unit">Knots</span>
    </div>

    <!-- ================= BARU: Serial Number & Running Hours ================= -->

    <label class="col-sm-3 col-form-label">ME Serial Number</label>
    <div class="col-sm-3">
        <input type="text" name="me_serial_number" id="me_serial_number" class="form-control form-control-sm" disabled>
        <span class="popup-text">Serial number mesin utama (untuk referensi spare part)</span>
    </div>

    <label class="col-sm-3 col-form-label">AE Serial Number</label>
    <div class="col-sm-3">
        <input type="text" name="ae_serial_number" id="ae_serial_number" class="form-control form-control-sm" disabled>
        <span class="popup-text">Serial number mesin bantu</span>
    </div>

    <label class="col-sm-3 col-form-label">ME Running Hours</label>
    <div class="col-sm-3">
        <input type="text" name="me_running_hours" id="me_running_hours" class="form-control form-control-sm inputAngka" disabled>
        <span class="popup-text">Total running hours mesin utama saat ini</span>
        <span class="unit">Hours</span>
    </div>

    <label class="col-sm-3 col-form-label">AE Running Hours</label>
    <div class="col-sm-3">
        <input type="text" name="ae_running_hours" id="ae_running_hours" class="form-control form-control-sm inputAngka" disabled>
        <span class="popup-text">Total running hours mesin bantu saat ini</span>
        <span class="unit">Hours</span>
    </div>

    <label class="col-sm-3 col-form-label">Generator Running Hours</label>
    <div class="col-sm-3">
        <input type="text" name="generator_running_hours" id="generator_running_hours" class="form-control form-control-sm inputAngka" disabled>
        <span class="popup-text">Total running hours genset</span>
        <span class="unit">Hours</span>
    </div>

    <label class="col-sm-3 col-form-label">Last RH Update</label>
    <div class="col-sm-3">
        <input type="date" name="last_rh_update" id="last_rh_update" class="form-control form-control-sm" disabled>
        <span class="popup-text">Tanggal terakhir running hours diupdate</span>
    </div>

    <label class="col-sm-3 col-form-label">Propeller Type</label>
    <div class="col-sm-3">
        <input type="text" name="propeller_type" id="propeller_type" class="form-control form-control-sm" disabled>
        <span class="popup-text">ex: Fixed Pitch, Controllable Pitch</span>
    </div>

    <label class="col-sm-3 col-form-label">Propeller Diameter</label>
    <div class="col-sm-3">
        <input type="text" name="propeller_diameter" id="propeller_diameter" class="form-control form-control-sm meterKoma" disabled>
        <span class="unit">Meter</span>
    </div>

    <label class="col-sm-3 col-form-label">Bow Thruster</label>
    <div class="col-sm-3">
        <select name="bow_thruster" id="bow_thruster" class="form-control form-control-sm" disabled>
            <option value="" selected disabled>Choose...</option>
            <option value="1">Yes</option>
            <option value="0">No</option>
        </select>
    </div>

    <label class="col-sm-3 col-form-label">Bow Thruster HP</label>
    <div class="col-sm-3">
        <input type="text" name="bow_thruster_hp" id="bow_thruster_hp" class="form-control form-control-sm inputAngka" disabled>
        <span class="unit">HP</span>
    </div>
</div>