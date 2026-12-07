<div class="row" id="form_dimension">
    <label class="col-sm-3 col-form-label">LOA</label>
    <div class="col-sm-3">
        <input type="text" name="loa" id="loa" class="form-control form-control-sm meterKoma" required disabled>
        <span class="popup-text">Length Overall (LOA) / Panjang Keseluruhan</span>
        <span class="unit">Meter</span>
    </div>

    <label class="col-sm-3 col-form-label">Breadth</label>
    <div class="col-sm-3">
        <input type="text" name="breadth" id="breadth" class="form-control form-control-sm meterKoma" required disabled>
        <span class="popup-text">Breadth (Width) / Lebar</span>
        <span class="unit">Meter</span>
    </div>

    <label class="col-sm-3 col-form-label">Depth</label>
    <div class="col-sm-3">
        <input type="text" name="depth" id="depth" class="form-control form-control-sm meterKoma" required disabled>
        <span class="popup-text">Depth (Height) / Kedalaman</span>
        <span class="unit">Meter</span>
    </div>

    <label class="col-sm-3 col-form-label">Max Draft</label>
    <div class="col-sm-3">
        <input type="text" name="MaxDraft" id="MaxDraft" class="form-control form-control-sm meterKoma" required disabled>
        <span class="popup-text">Draft Maksimum (Saat muatan penuh)</span>
        <span class="unit">Meter</span>
    </div>

    <label class="col-sm-3 col-form-label">Sideboard</label>
    <div class="col-sm-3">
        <input type="text" name="Sideboard" id="Sideboard" class="form-control form-control-sm meterKoma" required disabled>
        <span class="popup-text">Sideboard Height / Tinggi Dinding</span>
        <span class="unit">Meter</span>
    </div>

    <label class="col-sm-3 col-form-label">Gross Tonnage</label>
    <div class="col-sm-3">
        <input type="text" name="GrossTonnage" id="GrossTonnage" class="form-control form-control-sm" required disabled>
        <span class="popup-text">Tonase Kotor / Gross Tonnage (GT)</span>
        <span class="unit">GT</span>
    </div>

    <label class="col-sm-3 col-form-label">Deadweight</label>
    <div class="col-sm-3">
        <input type="text" name="Deadweight" id="Deadweight" class="form-control form-control-sm" required disabled>
        <span class="popup-text">Deadweight Tonnage (DWT) / Kapasitas Muat</span>
        <span class="unit">MT</span>
    </div>

    <label class="col-sm-3 col-form-label">Deck Strength</label>
    <div class="col-sm-3">
        <input type="text" name="DeckStrength" id="DeckStrength" class="form-control form-control-sm" required disabled>
        <span class="popup-text">Kekuatan lantai geladak (biasanya dalam $Ton/m^2$), penting jika membawa alat berat.</span>
        <span class="unit">Ton/m²</span>
    </div>

    <label class="col-sm-3 col-form-label">Net Tonnage</label>
    <div class="col-sm-3">
        <input type="text" name="NetTonnage" id="NetTonnage" class="form-control form-control-sm" required disabled>
        <span class="popup-text">[Sesuai Dokumen Ukur]</span>
        <span class="unit">NT</span>
    </div>

    <!-- ================= BARU ================= -->

    <label class="col-sm-3 col-form-label">Air Draft</label>
    <div class="col-sm-3">
        <input type="text" name="air_draft" id="air_draft" class="form-control form-control-sm meterKoma" disabled>
        <span class="popup-text">Tinggi dari waterline ke titik tertinggi kapal (penting untuk navigasi & docking)</span>
        <span class="unit">Meter</span>
    </div>

    <label class="col-sm-3 col-form-label">Light Displacement</label>
    <div class="col-sm-3">
        <input type="text" name="light_displacement" id="light_displacement" class="form-control form-control-sm" disabled>
        <span class="popup-text">Berat kapal kosong (untuk perhitungan biaya docking)</span>
        <span class="unit">Ton</span>
    </div>

    <label class="col-sm-3 col-form-label">Crew Capacity</label>
    <div class="col-sm-3">
        <input type="text" name="crew_capacity" id="crew_capacity" class="form-control form-control-sm inputAngka" disabled>
        <span class="popup-text">Kapasitas maksimum ABK</span>
        <span class="unit">Person</span>
    </div>

    <label class="col-sm-3 col-form-label">Hull Number</label>
    <div class="col-sm-3">
        <input type="text" name="hull_number" id="hull_number" class="form-control form-control-sm" disabled>
        <span class="popup-text">Nomor hull dari galangan</span>
    </div>
</div>