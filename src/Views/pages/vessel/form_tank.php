<div class="row" id="form_tank">
    <label class="col-sm-5 col-form-label">Fuel Oil Tank (FOT)<span class="text-danger small"> *</span></label>
    <div class="col-sm-7">
        <input type="text" name="fot" id="fot" class="form-control form-control-sm" required disabled>
        <span class="unit">Liters</span>
    </div>

    <label class="col-sm-5 col-form-label">Fresh Water Tank (FWT)</label>
    <div class="col-sm-7">
        <input type="text" name="fwt" id="fwt" class="form-control form-control-sm" required disabled>
        <span class="unit">Liters</span>
    </div>

    <!-- BARU: Lube Oil Tank -->
    <label class="col-sm-5 col-form-label">Lube Oil Tank (LOT)</label>
    <div class="col-sm-7">
        <input type="text" name="lot" id="lot" class="form-control form-control-sm" disabled>
        <span class="popup-text">Kapasitas tangki minyak pelumas</span>
        <span class="unit">Liters</span>
    </div>

    <!-- BARU: Ballast Tank -->
    <label class="col-sm-5 col-form-label">Ballast Tank Capacity</label>
    <div class="col-sm-7">
        <input type="text" name="ballast_tank_capacity" id="ballast_tank_capacity" class="form-control form-control-sm" disabled>
        <span class="popup-text">Kapasitas total tangki ballast (untuk barge/tugboat)</span>
        <span class="unit">Liters</span>
    </div>

    <!-- BARU: Fuel Type -->
    <label class="col-sm-5 col-form-label">Fuel Type</label>
    <div class="col-sm-7">
        <select name="fuel_type" id="fuel_type" class="form-control form-control-sm" disabled>
            <option value="" selected disabled>Choose...</option>
            <option value="MDO">MDO (Marine Diesel Oil)</option>
            <option value="HFO">HFO (Heavy Fuel Oil)</option>
            <option value="MFO">MFO (Marine Fuel Oil)</option>
            <option value="LNG">LNG</option>
        </select>
    </div>
</div>