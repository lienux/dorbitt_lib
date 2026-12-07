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