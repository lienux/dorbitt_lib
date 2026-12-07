<div class="row" id="form_fuelConsumsion">
    <label class="col-sm-3 col-form-label">Laden River</label>
    <div class="col-sm-3 input-container-unit">
        <input type="text" name="fuelConsumtion_laden_river" id="fuelConsumtion_laden_river" class="form-control form-control-sm fuelcons" required disabled>
        <span class="unit">Liters/hour</span>
    </div>

    <label class="col-sm-3 col-form-label">Laden Sea</label>
    <div class="col-sm-3 input-container-unit">
        <input type="text" name="fuelConsumtion_laden_sea" id="fuelConsumtion_laden_sea" class="form-control form-control-sm fuelcons" required disabled>
        <span class="unit">Liters/hour</span>
    </div>

    <label class="col-sm-3 col-form-label">Ballast River</label>
    <div class="col-sm-3 input-container-unit">
        <input type="text" name="fuelConsumtion_ballast_river" id="fuelConsumtion_ballast_river" class="form-control form-control-sm fuelcons" required disabled>
        <span class="unit">Liters/hour</span>
    </div>

    <label class="col-sm-3 col-form-label">Ballast Sea</label>
    <div class="col-sm-3 input-container-unit">
        <input type="text" name="fuelConsumtion_ballast_sea" id="fuelConsumtion_ballast_sea" class="form-control form-control-sm fuelcons" required disabled>
        <span class="unit">Liters/hour</span>
    </div>

    <label class="col-sm-3 col-form-label">Runningfree</label>
    <div class="col-sm-3 input-container-unit">
        <input type="text" name="fuelConsumtion_runningfree" id="fuelConsumtion_runningfree" class="form-control form-control-sm fuelcons" required disabled>
        <span class="unit">Liters/hour</span>
    </div>

    <label class="col-sm-3 col-form-label">Standby</label>
    <div class="col-sm-3 input-container-unit">
        <input type="text" name="fuelConsumtion_standby" id="fuelConsumtion_standby" class="form-control form-control-sm fuelcons" required disabled>
        <span class="popup-text">Jumlah penggunaan fuel saat standby</span>
        <span class="unit">Liters/hour</span>
    </div>

    <!-- ================= BARU ================= -->

    <label class="col-sm-3 col-form-label">Lube Oil Consumtion</label>
    <div class="col-sm-3 input-container-unit">
        <input type="text" name="lube_oil_consumption" id="lube_oil_consumption" class="form-control form-control-sm" disabled>
        <span class="popup-text">Konsumsi minyak pelumas per jam</span>
        <span class="unit">Liters/hour</span>
    </div>

    <label class="col-sm-3 col-form-label">Fuel Consumption Unit</label>
    <div class="col-sm-3 input-container-unit">
        <select name="fuel_consumption_unit" id="fuel_consumption_unit" class="form-control form-control-sm" disabled>
            <option value="liter_hour" selected>Liters / Hour</option>
            <option value="liter_day">Liters / Day</option>
            <option value="ton_day">Ton / Day</option>
        </select>
        <span class="popup-text">Satuan konsumsi BBM standar</span>
    </div>
</div>