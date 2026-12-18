<!-- <!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Vessel Table — Semua Kontrol Diam Saat Scroll</title> -->

    <!-- <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css"> -->
    <link rel="stylesheet" href="https://cdn.datatables.net/1.13.6/css/dataTables.bootstrap4.min.css">

    <style>
        /*body {
            background: #f4f6f9;
            padding: 2rem;
            font-family: 'Segoe UI', Tahoma, sans-serif;
        }*/

        .table-card {
            background: #fff;
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.08);
            overflow: hidden;
        }

        .table-card-header {
            padding: 1rem 1.25rem;
            border-bottom: 1px solid #eef2f7;
            font-weight: 700;
            color: #2c3e50;
        }

        /* ============ TOP BAR DI LUAR AREA SCROLL ============ */
        #dt_external_topbar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            padding: 0.75rem 1rem;
            border-bottom: 1px solid #eef2f7;
            background: #fff;
            font-size: 0.85rem;
            gap: 0.5rem;
        }

        #dt_external_topbar .dataTables_length,
        #dt_external_topbar .dataTables_filter {
            padding: 0;
            margin: 0;
        }

        #dt_external_topbar .dataTables_filter input {
            margin-left: 0.5rem;
        }

        /* ============ AREA SCROLL HORIZONTAL + VERTIKAL ============ */
        #vessel_table_scroll {
            overflow: auto;
            max-height: calc(100vh - 260px);
            width: 100%;
            position: relative;
            -webkit-overflow-scrolling: touch;
        }

        #vessel_table_scroll .dataTables_wrapper {
            overflow: visible !important;
        }

        #vessel_table_scroll table {
            min-width: 2200px;
        }

        /* ============ FOOTER DI LUAR AREA SCROLL ============ */
        #dt_external_footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            padding: 0.75rem 1rem;
            border-top: 1px solid #eef2f7;
            background: #fff;
            font-size: 0.85rem;
        }

        #dt_external_footer .dataTables_info {
            padding-top: 0 !important;
            color: #64748b;
        }

        #dt_external_footer .dataTables_paginate {
            padding-top: 0 !important;
        }

        /* Sembunyikan kontrol asli yang masih di dalam wrapper scroll */
        #vessel_table_scroll .dataTables_info,
        #vessel_table_scroll .dataTables_paginate,
        #vessel_table_scroll .dataTables_length,
        #vessel_table_scroll .dataTables_filter {
            display: none !important;
        }

        /* ============ STICKY HEADER ============ */
        #vv_dataTable thead th {
            background: #1e7e34;
            color: #fff;
            font-size: 0.72rem;
            text-transform: uppercase;
            white-space: nowrap;
            vertical-align: middle;
            position: sticky;
            top: 0;
            z-index: 3;
        }

        #vv_dataTable thead {
            position: sticky;
            top: 0;
            z-index: 3;
        }

        #vv_dataTable tbody td {
            font-size: 0.82rem;
            white-space: nowrap;
            vertical-align: middle;
        }
    </style>
<!-- </head> -->
<!-- <body> -->

<!-- <div class="container-fluid"> -->
    <div class="table-card">

        <!-- <div class="table-card-header">
            <i class="fas fa-ship mr-1"></i> Vessel Data
        </div> -->

        <!-- ============ TOP BAR: length menu + search (DI LUAR SCROLL) ============ -->
        <div id="dt_external_topbar"></div>

        <!-- ============ AREA SCROLL ============ -->
        <div id="vessel_table_scroll">
            <table id="vv_dataTable" class="table table-sm table-striped table-bordered table-hover" width="100%">
                <thead>
                    <tr>
                        <th rowspan="2"></th>
                        <th rowspan="2">ID</th>
                        <th rowspan="2">Owner Name</th>
                        <th rowspan="2">Type</th>
                        <th rowspan="2">Kode</th>
                        <th rowspan="2">Name</th>
                        <th rowspan="2">Flag / Registry</th>
                        <th rowspan="2">Classification</th>
                        <th rowspan="2">Year Build / Place</th>

                        <th colspan="6">General Identity</th>
                        <th colspan="11">Machinery &amp; Propulsion</th>
                        <th colspan="2">Tank Capacity</th>
                        <th colspan="9">Dimension &amp; Capacity</th>
                        <th colspan="6">Fuel Consumption</th>
                        <th colspan="5">Speed</th>
                        <th colspan="5">Service &amp; Maintenance</th>
                        <th colspan="4">Certificates</th>
                        <th colspan="3">Last Position</th>
                    </tr>
                    <tr>
                        <th>Vessel Status</th>
                        <th>IMO Number</th>
                        <th>Call Sign</th>
                        <th>Asset Ownership</th>
                        <th>Is Asset</th>
                        <th>IJO Eligible</th>
                        <th>Number of Main Engines</th>
                        <th>Brand of Main Engines</th>
                        <th>Number of Auxiliary Engines</th>
                        <th>Brand of Auxiliary Engines</th>
                        <th>Horse Power</th>
                        <th>Lightship</th>
                        <th>Propulsion</th>
                        <th>Service Speed</th>
                        <th>ME Running Hours</th>
                        <th>AE Running Hours</th>
                        <th>Generator Running Hours</th>
                        <th>Fuel Oil Tank (FOT)</th>
                        <th>Fresh Water Tank (FWT)</th>
                        <th>LOA</th>
                        <th>Breadth</th>
                        <th>Depth</th>
                        <th>Max Draft</th>
                        <th>Sideboard</th>
                        <th>Gross Tonnage</th>
                        <th>Deadweight</th>
                        <th>Deck Strength</th>
                        <th>Net Tonnage</th>
                        <th>Laden River</th>
                        <th>Laden Sea</th>
                        <th>Ballast River</th>
                        <th>Ballast Sea</th>
                        <th>Runningfree</th>
                        <th>Standby</th>
                        <th>Laden River</th>
                        <th>Laden Sea</th>
                        <th>Ballast River</th>
                        <th>Ballast Sea</th>
                        <th>Runningfree</th>
                        <th>ME Next Service</th>
                        <th>ME Next Service RH</th>
                        <th>AE Next Service</th>
                        <th>Next Dry Docking</th>
                        <th>Next Oil Change</th>
                        <th>Class Expiry</th>
                        <th>Safety Cert Expiry</th>
                        <th>Next Special Survey</th>
                        <th>Insurance Expiry</th>
                        <th>Date</th>
                        <th>Coordinat</th>
                        <th>Location Name</th>
                    </tr>
                </thead>
                <tbody></tbody>
            </table>
        </div>

        <!-- ============ FOOTER: info + paging (DI LUAR SCROLL) ============ -->
        <div id="dt_external_footer"></div>

    </div>
<!-- </div> -->

<script src="https://cdn.jsdelivr.net/npm/jquery@3.6.0/dist/jquery.min.js"></script>
<!-- <script src="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/js/bootstrap.bundle.min.js"></script> -->
<!-- <script src="https://cdn.datatables.net/1.13.6/js/jquery.dataTables.min.js"></script> -->
<script src="https://cdn.datatables.net/1.13.6/js/dataTables.bootstrap4.min.js"></script>

<script>
    $(document).ready(function () {

        var dummyData = [];
        for (var i = 1; i <= 100; i++) {
            dummyData.push({
                id: i,
                owner_name: 'PT. Owner ' + i,
                type_name: (i % 3 === 0) ? 'Barge' : ((i % 3 === 1) ? 'Tugboat' : 'Cargo'),
                kode: 'VSL-' + String(i).padStart(3, '0'),
                name: 'Vessel ' + i,
                flag_registry: 'Indonesia / Batam',
                classification: 'BKI',
                yearBuild_place: '2010 / Batam',
                vessel_status: ['active', 'standby', 'docking', 'maintenance'][i % 4],
                imo_number: '90000' + String(i).padStart(2, '0'),
                call_sign: 'YB' + String(i).padStart(4, '0'),
                asset_ownership: ['owned', 'chartered', 'towed_thirdparty', 'leased'][i % 4],
                is_asset: (i % 4 === 0) ? 1 : 0,
                ijo_eligible: (i % 5 === 0) ? 0 : 1,
                MainEngines: 2, BrandMainEngines: 'Caterpillar',
                AuxiliaryEngines: 2, BrandAuxiliaryEngines: 'Yanmar',
                HorsePower: 2400, lightship: 500,
                propulsion: 'Twin Screw', ServiceSpeed: 10,
                me_running_hours: 12000 + i * 10,
                ae_running_hours: 8000 + i * 5,
                generator_running_hours: 6000 + i * 3,
                fot: 50000, fwt: 10000,
                loa: 60 + (i % 10), breadth: 15, depth: 5, MaxDraft: 4.5,
                Sideboard: 2, GrossTonnage: 1200, Deadweight: 2500,
                DeckStrength: 5, NetTonnage: 800,
                fuelConsumtion_laden_river: 45, fuelConsumtion_laden_sea: 60,
                fuelConsumtion_ballast_river: 30, fuelConsumtion_ballast_sea: 40,
                fuelConsumtion_runningfree: 25, fuelConsumtion_standby: 10,
                speed_laden_river: 7, speed_laden_sea: 9,
                speed_ballast_river: 8, speed_ballast_sea: 10,
                speed_runningfree: 11,
                me_next_service_date: '2027-01-' + String((i % 28) + 1).padStart(2, '0'),
                me_next_service_rh: 13000,
                ae_next_service_date: '2027-02-' + String((i % 28) + 1).padStart(2, '0'),
                next_dry_docking_date: '2027-06-15',
                next_oil_change_date: '2026-12-30',
                class_expiry_date: '2027-08-01',
                safety_cert_expiry: '2027-09-01',
                next_special_survey: '2027-10-01',
                insurance_expiry: '2027-12-31',
                last_location_date: '2026-12-16',
                last_lat: -6.1, last_lng: 106.8,
                last_location_name: 'Laut Jawa'
            });
        }

        var table = $('#vv_dataTable').DataTable({
            data: dummyData,
            dom: '<"row mb-2"<"col-md-6"l><"col-md-6"f>>' +
                 '<"row"<"col-12"tr>>' +
                 '<"row"<"col-12"ip>>',
            columns: [
                { data: null, orderable: false, searchable: false,
                  render: function (data, type, row) {
                      return '<input type="checkbox" class="dt-checkbox" value="' + row.id + '">';
                  }
                },
                { data: "id" },
                { data: "owner_name" },
                { data: "type_name" },
                { data: "kode" },
                { data: "name" },
                { data: "flag_registry" },
                { data: "classification" },
                { data: "yearBuild_place" },
                { data: "vessel_status", render: function (d) {
                    var map = {
                        active: '<span class="badge badge-success">Active</span>',
                        standby: '<span class="badge badge-warning">Standby</span>',
                        docking: '<span class="badge badge-info">Docking</span>',
                        maintenance: '<span class="badge badge-secondary">Maintenance</span>'
                    };
                    return map[d] || d;
                }},
                { data: "imo_number" },
                { data: "call_sign" },
                { data: "asset_ownership", render: function (d) {
                    var map = {
                        owned: '<span class="badge badge-primary">Owned</span>',
                        chartered: '<span class="badge badge-warning">Chartered</span>',
                        towed_thirdparty: '<span class="badge badge-info">Towed 3rd Party</span>',
                        leased: '<span class="badge badge-secondary">Leased</span>'
                    };
                    return map[d] || d;
                }},
                { data: "is_asset", render: function (d) {
                    return d == 1
                        ? '<span class="badge badge-success">Yes</span>'
                        : '<span class="badge badge-danger">No</span>';
                }},
                { data: "ijo_eligible", render: function (d) {
                    return d == 1
                        ? '<span class="badge badge-success">Eligible</span>'
                        : '<span class="badge badge-danger">Not Eligible</span>';
                }},
                { data: "MainEngines" },
                { data: "BrandMainEngines" },
                { data: "AuxiliaryEngines" },
                { data: "BrandAuxiliaryEngines" },
                { data: "HorsePower" },
                { data: "lightship" },
                { data: "propulsion" },
                { data: "ServiceSpeed" },
                { data: "me_running_hours" },
                { data: "ae_running_hours" },
                { data: "generator_running_hours" },
                { data: "fot" },
                { data: "fwt" },
                { data: "loa" },
                { data: "breadth" },
                { data: "depth" },
                { data: "MaxDraft" },
                { data: "Sideboard" },
                { data: "GrossTonnage" },
                { data: "Deadweight" },
                { data: "DeckStrength" },
                { data: "NetTonnage" },
                { data: "fuelConsumtion_laden_river" },
                { data: "fuelConsumtion_laden_sea" },
                { data: "fuelConsumtion_ballast_river" },
                { data: "fuelConsumtion_ballast_sea" },
                { data: "fuelConsumtion_runningfree" },
                { data: "fuelConsumtion_standby" },
                { data: "speed_laden_river" },
                { data: "speed_laden_sea" },
                { data: "speed_ballast_river" },
                { data: "speed_ballast_sea" },
                { data: "speed_runningfree" },
                { data: "me_next_service_date" },
                { data: "me_next_service_rh" },
                { data: "ae_next_service_date" },
                { data: "next_dry_docking_date" },
                { data: "next_oil_change_date" },
                { data: "class_expiry_date" },
                { data: "safety_cert_expiry" },
                { data: "next_special_survey" },
                { data: "insurance_expiry" },
                { data: "last_location_date" },
                { data: null, render: function (data, type, row) {
                    return row.last_lat + ', ' + row.last_lng;
                }},
                { data: "last_location_name" }
            ],
            order: [[1, 'asc']],
            pageLength: 25,
            lengthMenu: [[10, 25, 50, 100, -1], [10, 25, 50, 100, 'Semua']],
            language: {
                search: 'Cari:',
                searchPlaceholder: 'Kata kunci...',
                lengthMenu: 'Tampilkan _MENU_ data',
                info: 'Menampilkan _START_–_END_ dari _TOTAL_ kapal',
                infoEmpty: 'Tidak ada data',
                infoFiltered: '(difilter dari _MAX_ total)',
                zeroRecords: 'Tidak ada kapal yang cocok',
                paginate: { first: '<<', last: '>>', next: '>', previous: '<' }
            },
            initComplete: function () { moveControls(); },
            drawCallback: function () { moveControls(); }
        });

        // =========================================================================
        // Pindahkan length, filter, info, paginate ke luar area scroll
        // =========================================================================
        function moveControls() {
            var $topbar = $('#dt_external_topbar');
            var $footer = $('#dt_external_footer');
            var $wrapper = $('#vv_dataTable_wrapper');
            if ($wrapper.length === 0) return;

            // --- Ke topbar (di atas tabel) ---
            var $length = $wrapper.find('.dataTables_length');
            var $filter = $wrapper.find('.dataTables_filter');

            if ($topbar.length) {
                if ($length.length && !$.contains($topbar[0], $length[0])) {
                    $length.detach().appendTo($topbar);
                }
                if ($filter.length && !$.contains($topbar[0], $filter[0])) {
                    $filter.detach().appendTo($topbar);
                }
            }

            // --- Ke footer (di bawah tabel) ---
            var $info     = $wrapper.find('.dataTables_info');
            var $paginate = $wrapper.find('.dataTables_paginate');

            if ($footer.length) {
                if ($info.length && !$.contains($footer[0], $info[0])) {
                    $info.detach().appendTo($footer);
                }
                if ($paginate.length && !$.contains($footer[0], $paginate[0])) {
                    $paginate.detach().appendTo($footer);
                }
            }
        }

        setTimeout(moveControls, 100);
        setTimeout(moveControls, 300);
        setTimeout(moveControls, 1000);

    });
</script>

<!-- </body>
</html> -->