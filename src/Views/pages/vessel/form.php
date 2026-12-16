<!-- Form -->
<div id="form_input"> 
    <div class="row">
        <div class="col-lg-6 col-sm-12 mb-2">
            <div class="row">
                <label class="col-sm-3 col-form-label">Type<span class="text-danger small"> *</span></label>
                <div class="col-sm-9">
                    <select id="type" class="form-control form-control-sm" disabled>
                        <option value="" selected disabled>Choose...</option>
                        <option value="1">Tugboat</option>
                        <option value="2">Barge</option>
                        <option value="3">Cargo</option>
                    </select>
                </div>
            </div>

            <div class="row">
                <label class="col-sm-3 col-form-label">Kode</label>
                <div class="col-sm-9">
                    <input type="text" name="kode" id="kode" class="form-control form-control-sm" required disabled>
                    <span class="popup-text">Kode Kapal</span>
                </div>
            </div>

            <div class="row">
                <label class="col-sm-3 col-form-label">Name<span class="text-danger small"> *</span></label>
                <div class="col-sm-9">
                    <input type="text" name="name" id="name" class="form-control form-control-sm" required disabled>
                    <span class="popup-text">Nama Kapal</span>
                </div>
            </div>

            <!-- BARU: Status Kapal -->
            <div class="row">
                <label class="col-sm-3 col-form-label">Vessel Status<span class="text-danger small"> *</span></label>
                <div class="col-sm-9">
                    <select name="vessel_status" id="vessel_status" class="form-control form-control-sm" required disabled>
                        <option value="" selected disabled>Choose...</option>
                        <option value="active">Active</option>
                        <option value="standby">Standby</option>
                        <option value="docking">Docking</option>
                        <option value="maintenance">Maintenance</option>
                        <option value="sold">Sold</option>
                        <option value="scrapped">Scrapped</option>
                    </select>
                    <span class="popup-text">Status operasional kapal saat ini</span>
                </div>
            </div>

            <!-- BARU: Operational Status -->
            <div class="row">
                <label class="col-sm-3 col-form-label">Operational</label>
                <div class="col-sm-9">
                    <select name="operational_status" id="operational_status" class="form-control form-control-sm" disabled>
                        <option value="" selected disabled>Choose...</option>
                        <option value="ready">Ready</option>
                        <option value="not_ready">Not Ready</option>
                    </select>
                </div>
            </div>
        </div>

        <div class="col-lg-6 col-sm-12">
            <div class="row">
                <label class="col-sm-3 col-form-label">Flag / Registry<span class="text-danger small"> *</span></label>
                <div class="col-sm-9">
                    <input type="text" name="flag_registry" id="flag_registry" class="form-control form-control-sm" required disabled>
                    <span class="popup-text">Bendera negara tempat kapal terdaftar. ex : Indonesia / [Kota Pendaftaran]</span>
                </div>
            </div>

            <div class="row">
                <label class="col-sm-3 col-form-label">Classification<span class="text-danger small"> *</span></label>
                <div class="col-sm-9">
                    <input type="text" name="classification" id="classification" class="form-control form-control-sm" required disabled>
                    <span class="popup-text">Lembaga yang mengaudit kelayakan kapal (contoh: BKI di Indonesia, ABS, atau LR).</span>
                </div>
            </div>

            <div class="row">
                <label class="col-sm-3 col-form-label">Year / Place<span class="text-danger small"> *</span></label>
                <div class="col-sm-9">
                    <input type="text" name="yearBuild_place" id="yearBuild_place" class="form-control form-control-sm" required disabled>
                    <span class="popup-text">Tahun kapal selesai dibangun. ex: [Tahun] / [Nama Galangan]</span>
                </div>
            </div>

            <!-- BARU: IMO Number -->
            <div class="row">
                <label class="col-sm-3 col-form-label">IMO Number</label>
                <div class="col-sm-9">
                    <input type="text" name="imo_number" id="imo_number" class="form-control form-control-sm" maxlength="7" disabled>
                    <span class="popup-text">Nomor IMO 7 digit (unik internasional). Kosongkan jika kapal domestik.</span>
                </div>
            </div>

            <!-- BARU: Call Sign -->
            <div class="row">
                <label class="col-sm-3 col-form-label">Call Sign</label>
                <div class="col-sm-9">
                    <input type="text" name="call_sign" id="call_sign" class="form-control form-control-sm" disabled>
                    <span class="popup-text">Kode radio kapal. ex: YBXXXX</span>
                </div>
            </div>

            <!-- BARU: MMSI -->
            <div class="row">
                <label class="col-sm-3 col-form-label">MMSI</label>
                <div class="col-sm-9">
                    <input type="text" name="mmsi" id="mmsi" class="form-control form-control-sm" maxlength="9" disabled>
                    <span class="popup-text">Maritime Mobile Service Identity (9 digit, untuk AIS)</span>
                </div>
            </div>
        </div>
    </div>

    <!-- BARU: Owner & Management -->
    <div class="row mt-2">
        <div class="col-lg-6 col-sm-12">
            <div class="row">
                <label class="col-sm-3 col-form-label">Owner</label>
                <div class="col-sm-9">
                    <!-- <input type="text" name="owner" id="owner" class="form-control form-control-sm" disabled>
                    <span class="popup-text">Perusahaan pemilik kapal</span> -->
                    <div class="input-group input-group-sm">
                        <input type="text" class="form-control is-data-id" id="owner_id" data-toggle="tooltip" data-placement="top" title="Master Owner" required disabled>
                        <div class="input-group-append">
                            <button class="btn btn-outline-secondary show-left-modal endis btn-endis" id="btn_show_owner" type="button" disabled
                                data-inputid="owner_id" data-modaltitle="Master Data Owner">
                                <i class="fas fa-list-ul"></i>
                            </button>
                            <button class="btn btn-outline-danger ummu-clear-input endis" type="button" data-inputid="owner_id" data-modaltitle="Clear Responsibility" for="owner_id" disabled>
                                <i class="fas fa-backspace"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="col-lg-6 col-sm-12">
            <div class="row">
                <label class="col-sm-3 col-form-label">Operator / Management</label>
                <div class="col-sm-9">
                    <input type="text" name="operator" id="operator" class="form-control form-control-sm" disabled>
                    <span class="popup-text">Perusahaan operator / manajemen kapal</span>
                </div>
            </div>
        </div>
    </div>

    <!-- ============ BARU: Asset & Ownership Classification ============ -->
    <div class="row mt-2">
        <div class="col-12">
            <hr>
            <h6 class="text-primary">Asset & Ownership Classification</h6>
            <hr>
        </div>
    </div>

    <div class="row">
        <div class="col-lg-6 col-sm-12">
            <div class="row">
                <label class="col-sm-3 col-form-label">Asset Ownership<span class="text-danger small"> *</span></label>
                <div class="col-sm-9">
                    <select name="asset_ownership" id="asset_ownership" class="form-control form-control-sm" required disabled>
                        <option value="" selected disabled>Choose...</option>
                        <option value="owned">Owned (Aset Perusahaan)</option>
                        <option value="chartered">Chartered (Sewa)</option>
                        <option value="towed_thirdparty">Towed Third Party (Hanya Ditarik)</option>
                        <option value="leased">Leased (Sewa Guna Usaha)</option>
                    </select>
                    <span class="popup-text">Status kepemilikan kapal. Pilih "Towed Third Party" untuk tongkang yang hanya ditunda, bukan aset perusahaan.</span>
                </div>
            </div>

            <div class="row">
                <label class="col-sm-3 col-form-label">Is Asset</label>
                <div class="col-sm-9">
                    <select name="is_asset" id="is_asset" class="form-control form-control-sm" disabled>
                        <option value="1">Yes (Buat kartu aset & penyusutan)</option>
                        <option value="0">No (Hanya operasional)</option>
                    </select>
                    <span class="popup-text">Jika "No", kapal tidak akan muncul di laporan aset tetap dan tidak dihitung penyusutan.</span>
                </div>
            </div>

            <div class="row">
                <label class="col-sm-3 col-form-label">Is Third Party</label>
                <div class="col-sm-9">
                    <select name="is_third_party" id="is_third_party" class="form-control form-control-sm" disabled>
                        <option value="0">No (Kapal Perusahaan)</option>
                        <option value="1">Yes (Kapal Pihak Ketiga)</option>
                    </select>
                    <span class="popup-text">Tandai "Yes" jika kapal milik pihak lain (towing/charter).</span>
                </div>
            </div>

            <div class="row">
                <label class="col-sm-3 col-form-label">IJO Eligible</label>
                <div class="col-sm-9">
                    <select name="ijo_eligible" id="ijo_eligible" class="form-control form-control-sm" disabled>
                        <option value="1">Yes (Bisa dipilih di IJO)</option>
                        <option value="0">No (Tidak bisa dipilih)</option>
                    </select>
                    <span class="popup-text">Set "No" jika kapal sudah sold/scrapped atau tidak boleh dipakai operasional.</span>
                </div>
            </div>
        </div>

        <div class="col-lg-6 col-sm-12">
            <div class="row">
                <label class="col-sm-3 col-form-label">Third Party Owner</label>
                <div class="col-sm-9">
                    <input type="text" name="third_party_owner_name" id="third_party_owner_name" class="form-control form-control-sm" disabled>
                    <span class="popup-text">Nama pemilik pihak ketiga (jika bukan aset perusahaan)</span>
                </div>
            </div>

            <div class="row">
                <label class="col-sm-3 col-form-label">Contract No</label>
                <div class="col-sm-9">
                    <input type="text" name="contract_no" id="contract_no" class="form-control form-control-sm" disabled>
                    <span class="popup-text">Nomor kontrak sewa/towing/perjanjian</span>
                </div>
            </div>

            <div class="row">
                <label class="col-sm-3 col-form-label">Contract Start</label>
                <div class="col-sm-9">
                    <input type="date" name="contract_start" id="contract_start" class="form-control form-control-sm" disabled>
                </div>
            </div>

            <div class="row">
                <label class="col-sm-3 col-form-label">Contract End</label>
                <div class="col-sm-9">
                    <input type="date" name="contract_end" id="contract_end" class="form-control form-control-sm" disabled>
                </div>
            </div>

            <div class="row">
                <label class="col-sm-3 col-form-label">Hire Rate</label>
                <div class="col-sm-9">
                    <div class="input-group input-group-sm">
                        <input type="text" name="hire_rate" id="hire_rate" class="form-control form-control-sm inputAngka" disabled>
                        <div class="input-group-append">
                            <select name="hire_rate_unit" id="hire_rate_unit" class="form-control form-control-sm" disabled>
                                <option value="day" selected>Per Day</option>
                                <option value="month">Per Month</option>
                                <option value="trip">Per Trip</option>
                            </select>
                        </div>
                    </div>
                    <span class="popup-text">Tarif sewa/hire (jika chartered/leased)</span>
                </div>
            </div>
        </div>
    </div>

    <div class="mt-4">
        <nav class="ummu-nav">
            <div class="nav nav-tabs">
                <button class="nav-link mr-1 py-0 active" id="nav-tab-machinery" data-toggle="tab" data-target="#nav-machinery" type="button" role="tab" aria-selected="true">
                    Machinery & Propulsion
                </button>
                <button class="nav-link mr-1 py-0" id="nav-tab-tank" data-toggle="tab" data-target="#nav-tank" type="button" role="tab" aria-selected="true">
                    Tank Capacity
                </button>
                <button class="nav-link mr-1 py-0" id="nav-tab-dimension" data-toggle="tab" data-target="#nav-dimension" type="button" role="tab" aria-selected="true">
                    Dimension & Capacity
                </button>
                <button class="nav-link mr-1 py-0" id="nav-tab-fuelconsum" data-toggle="tab" data-target="#nav-fuelconsum" type="button" role="tab" aria-selected="true">
                    Fuel Consumption
                </button>
                <button class="nav-link mr-1 py-0" id="nav-tab-speed" data-toggle="tab" data-target="#nav-speed" type="button" role="tab" aria-selected="true">
                    Speed
                </button>
                <!-- BARU -->
                <button class="nav-link mr-1 py-0" id="nav-tab-service" data-toggle="tab" data-target="#nav-service" type="button" role="tab" aria-selected="true">
                    Service & Maintenance
                </button>
                <!-- BARU -->
                <button class="nav-link mr-1 py-0" id="nav-tab-certificate" data-toggle="tab" data-target="#nav-certificate" type="button" role="tab" aria-selected="true">
                    Certificates
                </button>
            </div>
        </nav>
        <div class="section-body">
            <div class="card mb-3 border-top-0 rounded-0 rounded-bottom">
                <div class="card-body pt-2">
                    <div class="tab-content">
                        <div class="tab-pane fade show active" id="nav-machinery" role="tabpanel">
                            <?= $this->include(config('Vh')->ummuView($dir_views . 'form_machinery')) ?>
                        </div>
                        <div class="tab-pane fade" id="nav-tank" role="tabpanel">
                            <?= $this->include(config('Vh')->ummuView($dir_views . 'form_tank')) ?>
                        </div>
                        <div class="tab-pane fade" id="nav-dimension" role="tabpanel">
                            <?= $this->include(config('Vh')->ummuView($dir_views . 'form_dimension')) ?>
                        </div>
                        <div class="tab-pane fade" id="nav-fuelconsum" role="tabpanel">
                            <?= $this->include(config('Vh')->ummuView($dir_views . 'form_fuelconsum')) ?>
                        </div>
                        <div class="tab-pane fade" id="nav-speed" role="tabpanel">
                            <?= $this->include(config('Vh')->ummuView($dir_views . 'form_speed')) ?>
                        </div>
                        <!-- BARU -->
                        <div class="tab-pane fade" id="nav-service" role="tabpanel">
                            <?= $this->include(config('Vh')->ummuView($dir_views . 'form_service')) ?>
                        </div>
                        <!-- BARU -->
                        <div class="tab-pane fade" id="nav-certificate" role="tabpanel">
                            <?= $this->include(config('Vh')->ummuView($dir_views . 'form_certificate')) ?>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>