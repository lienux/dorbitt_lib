<style>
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
    #v_dataTable thead th {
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

    #v_dataTable thead {
        position: sticky;
        top: 0;
        z-index: 3;
    }

    #v_dataTable tbody td {
        font-size: 0.82rem;
        white-space: nowrap;
        vertical-align: middle;
    }
</style>

<div class="vessel-table-container">

    <!-- ============ TOP BAR: length menu + search (DI LUAR SCROLL) ============ -->
    <div id="dt_external_topbar"></div>

    <!-- ============ AREA SCROLL ============ -->
    <div id="vessel_table_scroll">
        <table class="table table-sm table-striped table-bordered text-sm text-nowrap table-hover dataTable" id="v_dataTable"
            width="100%" cellspacing="0">
            <thead class="bg-success text-light">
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