$ummu.vars.page_url = $base_url + 'admin/' + PHP_VARS.moduleKode + '/';
var $crud = ["new","edit","delete"]
var $localStrgKey = PHP_VARS.moduleKode;

var app = {
    register: function () {
        app.config.autoload()
    },

    config: {
        autoload: function () {
            $ummu.func.location_hash()
            $ummu.button.sbToolbar()
            localStorage.setItem(`${$ummu.vars.module_kode}_isDtServerSide`, false)
            $ummu.config.dataTables()
            app.controllers.index();

            // ============ Formatter existing ============
            $ummu.formatter.number2($("#form_input .meterKoma"), 2);
            $ummu.formatter.number($("#form_input #lightship"), 4);
            $ummu.formatter.number($("#form_input .speed"), 1);
            $ummu.formatter.number($("#form_input .fuelcons"), 3);
            $ummu.formatter.number($("#form_input #MainEngines, #form_input #AuxiliaryEngines"), 1);

            // ============ BARU: Formatter untuk field baru ============
            $ummu.formatter.number($("#form_input #me_running_hours"), 9);
            $ummu.formatter.number($("#form_input #ae_running_hours"), 9);
            $ummu.formatter.number($("#form_input #generator_running_hours"), 9);
            $ummu.formatter.number($("#form_input #me_service_interval"), 9);
            $ummu.formatter.number($("#form_input #me_service_interval_month"), 9);
            $ummu.formatter.number($("#form_input #ae_service_interval"), 9);
            $ummu.formatter.number($("#form_input #ae_service_interval_month"), 9);
            $ummu.formatter.number($("#form_input #me_overhaul_interval"), 9);
            $ummu.formatter.number($("#form_input #oil_change_interval"), 9);
            $ummu.formatter.number($("#form_input #dry_docking_interval_month"), 9);
            $ummu.formatter.number($("#form_input #me_last_service_rh"), 9);
            $ummu.formatter.number($("#form_input #me_next_service_rh"), 9);
            $ummu.formatter.number($("#form_input #ae_last_service_rh"), 9);
            $ummu.formatter.number($("#form_input #ae_next_service_rh"), 9);
            $ummu.formatter.number($("#form_input #crew_capacity"), 9);
            $ummu.formatter.number($("#form_input #bow_thruster_hp"), 9);

            // ============ BARU: Formatter hire rate ============
            $ummu.formatter.number2($("#form_input #hire_rate"), 2);

            // ============ BARU: Init datepicker ============
            $ummu.config.datepicker();

            // ============ BARU: Handler asset_ownership ============
            $('#asset_ownership').on('change', function() {
                var val = $(this).val();

                if (val === 'owned') {
                    $('#is_asset').val('1');
                    $('#is_third_party').val('0');
                    $('#contract_no, #contract_start, #contract_end, #hire_rate, #hire_rate_unit, #third_party_owner_name, #third_party_owner_ref')
                        .closest('.row').slideUp();
                    $('#contract_no, #contract_start, #contract_end, #hire_rate, #third_party_owner_name, #third_party_owner_ref').val('');
                } else if (val === 'towed_thirdparty' || val === 'chartered' || val === 'leased') {
                    $('#is_asset').val('0');
                    $('#is_third_party').val('1');
                    $('#contract_no, #contract_start, #contract_end, #hire_rate, #hire_rate_unit, #third_party_owner_name, #third_party_owner_ref')
                        .closest('.row').slideDown();

                    if (val === 'towed_thirdparty') {
                        $('#third_party_owner_name, #third_party_owner_ref').closest('.row').slideDown();
                    } else {
                        $('#third_party_owner_name, #third_party_owner_ref').closest('.row').slideUp();
                    }
                }
            });

            // ============ BARU: Handler is_third_party ============
            $('#is_third_party').on('change', function() {
                var val = $(this).val();
                if (val === '1') {
                    $('#third_party_owner_name, #third_party_owner_ref').closest('.row').slideDown();
                } else {
                    $('#third_party_owner_name, #third_party_owner_ref').closest('.row').slideUp();
                    $('#third_party_owner_name, #third_party_owner_ref').val('');
                }
            });

            // ============ BARU: Handler ijo_eligible ============
            $('#ijo_eligible').on('change', function() {
                var val = $(this).val();
                if (val === '0') {
                    console.warn('Kapal ini tidak akan muncul di pilihan IJO');
                }
            });

            $ummu.dt.modal_list.register("owner_id", {
                url: "show_owner",
                inputId: "owner_id",
                inputValueField: "nama_owner",
                columns: [
                    {
                        title: "ID",
                        data: "id",
                        render: function (data, type, row) {
                            return (
                                '<a href="javascript:void(0);"><div><span class="">' +
                                data +
                                '</span> <i class="fas fa-external-link-alt ml-2"></i></div></a>'
                            );
                        },
                    },
                    { title: "Nama Owner", data: "nama_owner" },
                ],
                onSelect: function (row) {
                    console.log("owner_id dipilih:", row);
                }
            });
        },
    },

    vars: {
        initTable2: null,
        runing_id: null,
        init: null,
    },

    controllers: {
        index: function() {
            $ummu.dt.controllers.index();
        },

        restoreNavTab: function() {
            var lastTab = localStorage.getItem("nav_tab_id");
            if (lastTab) {
                var $btn = $("#" + lastTab);
                if ($btn.length && !$btn.prop('disabled')) {
                    $btn.tab('show');
                }
            }
        },

        on_navTab_click: function(nav_tab_id) {
            console.log('Tab clicked:', nav_tab_id);

            if (nav_tab_id === 'nav-tab-service') {
                app.controllers.checkServiceDue();
            }
        },

        checkServiceDue: function() {
            var me_next = $("#form_input #me_next_service_date").val();
            var next_dock = $("#form_input #next_dry_docking_date").val();
            var today = new Date().toISOString().slice(0, 10);

            if (me_next && me_next < today) {
                console.warn('ME Service OVERDUE:', me_next);
            }
            if (next_dock && next_dock < today) {
                console.warn('Dry Docking OVERDUE:', next_dock);
            }
        },

        show: function () {
            $ummu.dt.controllers.reload()

            $ummu.dt.init.on('xhr.dt', function (e, settings, json, xhr) {
                if (json && json.status === true) {
                    if (localStorage.getItem('isDataLocalStorage') == 'true') {
                        localStorage.setItem($ummu.vars.module_kode, JSON.stringify(json));
                    }else{
                        localStorage.removeItem($ummu.vars.module_kode);
                    }
                } else {
                    console.warn("Status response false atau JSON tidak valid");
                }
            });
        },

        on_btn_getData_click: function () {
            $(".card-footer #created_at, .card-footer #created_by, .card-footer #updated_at, .card-footer #updated_by").html("")
            $ummu.views.after_sbToolbar_getData();
        },

        show_data: function() {
            var payload = {};

            var params = {
                function: "show_data",
                type: "get",
                action: "get",
                data: payload,
                cache: true,
                contentType: "application/json",
                dataType: "json",
                loader: true,
            };

            var ali = $ummu.ajax.ummu4(params);
            ali
                .done(function (result) {
                    console.log(result)
                })
                .fail(function () {
                    // An error occurred
                });
        },

        sbNew: function () {
        },

        sbSave: function () {
            var type_id = $("#form_input #type").val();
            var id = $ummu.url.getParam('id');

            if (id) {
                var func = "update/" + id
            }else{
                var func = "create"
            }

            if (type_id ) {
                var payload = app.controllers.payload();

                var params = {
                    "function": func,
                    "method": "POST",
                    "data": JSON.stringify(payload),
                    "cache": true,
                    "contentType": "application/json",
                    "dataType": "json",
                    "loader": true,
                };

                if (app.validation.save().length > 0) {
                    $("#ummu_modal_message").modal('show')
                }else{
                    var ummu = $ummu.ajax.ummu8(params);   
                    ummu.done(function(result) {
                        $ummu.views.after_sbToolbar_save(result, func, id, payload);
                    }).fail(function() {
                        console.log(ummu)
                    });
                }
            }else{
                alert("Type Vessel is required.");
            }
        },

        sbCancle: function () {
            if ($ummu.url.getParam('id')) {
                //
            }else{
                //
            }
        },

        sbEdit: function () {
            // 
        },

        sbDelete: function(id) {
            var params = {
                "function": "delete/" + id,
                "method": "POST",
                "data": [],
                "cache": true,
                "contentType": "application/json",
                "dataType": "json",
                "loader": true,
            };

            var ummu = $ummu.ajax.ummu8(params);   
            ummu.done(function(result) {
                $ummu.views.after_sbToolbar_delete(id, result);

            }).fail(function() {
                console.log(ummu)
            });
        },

        sbClear: function() {
        },

        payload: function() {
            return {
                // ============ GENERAL ============
                "type_id": $("#form_input #type").val(),
                "kode": $("#form_input #kode").val(),
                "name": $("#form_input #name").val(),
                "flag_registry": $("#form_input #flag_registry").val(),
                "classification": $("#form_input #classification").val(),
                "yearBuild_place": $("#form_input #yearBuild_place").val(),
                // BARU
                "vessel_status": $("#form_input #vessel_status").val(),
                "operational_status": $("#form_input #operational_status").val(),
                "imo_number": $("#form_input #imo_number").val(),
                "call_sign": $("#form_input #call_sign").val(),
                "mmsi": $("#form_input #mmsi").val(),
                "owner": $("#form_input #owner_id").val(),
                "owner_id": $("#form_input #owner_id").attr('data-id'),
                "operator": $("#form_input #operator").val(),

                // ============ BARU: ASSET & OWNERSHIP CLASSIFICATION ============
                "asset_ownership": $("#form_input #asset_ownership").val(),
                "is_asset": $("#form_input #is_asset").val(),
                "is_third_party": $("#form_input #is_third_party").val(),
                "ijo_eligible": $("#form_input #ijo_eligible").val(),
                "contract_no": $("#form_input #contract_no").val(),
                "contract_start": $("#form_input #contract_start").val() || null,
                "contract_end": $("#form_input #contract_end").val() || null,
                "hire_rate": $("#form_input #hire_rate").val() || null,
                "hire_rate_unit": $("#form_input #hire_rate_unit").val() || 'day',
                "third_party_owner_name": $("#form_input #third_party_owner_name").val(),
                "third_party_owner_ref": $("#form_input #third_party_owner_ref").val(),

                // ============ MACHINERY ============
                "MainEngines": $("#form_input #MainEngines").val(),
                "BrandMainEngines": $("#form_input #BrandMainEngines").val(),
                "AuxiliaryEngines": $("#form_input #AuxiliaryEngines").val(),
                "BrandAuxiliaryEngines": $("#form_input #BrandAuxiliaryEngines").val(),
                "HorsePower": $("#form_input #HorsePower").val(),
                "lightship": $("#form_input #lightship").val(),
                "propulsion": $("#form_input #propulsion").val(),
                "ServiceSpeed": $("#form_input #ServiceSpeed").val(),
                // BARU
                "me_serial_number": $("#form_input #me_serial_number").val(),
                "ae_serial_number": $("#form_input #ae_serial_number").val(),
                "me_running_hours": $("#form_input #me_running_hours").val(),
                "ae_running_hours": $("#form_input #ae_running_hours").val(),
                "generator_running_hours": $("#form_input #generator_running_hours").val(),
                "last_rh_update": $("#form_input #last_rh_update").val(),
                "propeller_type": $("#form_input #propeller_type").val(),
                "propeller_diameter": $("#form_input #propeller_diameter").val(),
                "bow_thruster": $("#form_input #bow_thruster").val(),
                "bow_thruster_hp": $("#form_input #bow_thruster_hp").val(),

                // ============ TANK ============
                "fot": $("#form_input #fot").val(),
                "fwt": $("#form_input #fwt").val(),
                // BARU
                "lot": $("#form_input #lot").val(),
                "ballast_tank_capacity": $("#form_input #ballast_tank_capacity").val(),
                "fuel_type": $("#form_input #fuel_type").val(),

                // ============ DIMENSION ============
                "loa": $("#form_input #loa").val(),
                "breadth": $("#form_input #breadth").val(),
                "depth": $("#form_input #depth").val(),
                "MaxDraft": $("#form_input #MaxDraft").val(),
                "Sideboard": $("#form_input #Sideboard").val(),
                "GrossTonnage": $("#form_input #GrossTonnage").val(),
                "Deadweight": $("#form_input #Deadweight").val(),
                "DeckStrength": $("#form_input #DeckStrength").val(),
                "NetTonnage": $("#form_input #NetTonnage").val(),
                // BARU
                "air_draft": $("#form_input #air_draft").val(),
                "light_displacement": $("#form_input #light_displacement").val(),
                "crew_capacity": $("#form_input #crew_capacity").val(),
                "hull_number": $("#form_input #hull_number").val(),

                // ============ FUEL ============
                "fuelConsumtion_laden_river": $("#form_input #fuelConsumtion_laden_river").val(),
                "fuelConsumtion_laden_sea": $("#form_input #fuelConsumtion_laden_sea").val(),
                "fuelConsumtion_ballast_river": $("#form_input #fuelConsumtion_ballast_river").val(),
                "fuelConsumtion_ballast_sea": $("#form_input #fuelConsumtion_ballast_sea").val(),
                "fuelConsumtion_runningfree": $("#form_input #fuelConsumtion_runningfree").val(),
                "fuelConsumtion_standby": $("#form_input #fuelConsumtion_standby").val(),
                // BARU
                "lube_oil_consumption": $("#form_input #lube_oil_consumption").val(),
                "fuel_consumption_unit": $("#form_input #fuel_consumption_unit").val(),

                // ============ SPEED ============
                "speed_laden_river": $("#form_input #speed_laden_river").val(),
                "speed_laden_sea": $("#form_input #speed_laden_sea").val(),
                "speed_ballast_river": $("#form_input #speed_ballast_river").val(),
                "speed_ballast_sea": $("#form_input #speed_ballast_sea").val(),
                "speed_runningfree": $("#form_input #speed_runningfree").val(),

                // ============ SERVICE & MAINTENANCE ============
                "me_service_interval": $("#form_input #me_service_interval").val(),
                "me_service_interval_month": $("#form_input #me_service_interval_month").val(),
                "me_last_service_date": $("#form_input #me_last_service_date").val(),
                "me_last_service_rh": $("#form_input #me_last_service_rh").val(),
                "me_next_service_date": $("#form_input #me_next_service_date").val(),
                "me_next_service_rh": $("#form_input #me_next_service_rh").val(),
                "me_overhaul_interval": $("#form_input #me_overhaul_interval").val(),
                "ae_service_interval": $("#form_input #ae_service_interval").val(),
                "ae_service_interval_month": $("#form_input #ae_service_interval_month").val(),
                "ae_last_service_date": $("#form_input #ae_last_service_date").val(),
                "ae_last_service_rh": $("#form_input #ae_last_service_rh").val(),
                "ae_next_service_date": $("#form_input #ae_next_service_date").val(),
                "ae_next_service_rh": $("#form_input #ae_next_service_rh").val(),
                "oil_change_interval": $("#form_input #oil_change_interval").val(),
                "last_oil_change_date": $("#form_input #last_oil_change_date").val(),
                "next_oil_change_date": $("#form_input #next_oil_change_date").val(),
                "lube_oil_type": $("#form_input #lube_oil_type").val(),
                "last_dry_docking_date": $("#form_input #last_dry_docking_date").val(),
                "last_dry_docking_place": $("#form_input #last_dry_docking_place").val(),
                "next_dry_docking_date": $("#form_input #next_dry_docking_date").val(),
                "dry_docking_interval_month": $("#form_input #dry_docking_interval_month").val(),

                // ============ CERTIFICATE ============
                "class_cert_number": $("#form_input #class_cert_number").val(),
                "class_issue_date": $("#form_input #class_issue_date").val(),
                "class_expiry_date": $("#form_input #class_expiry_date").val(),
                "class_surveyor": $("#form_input #class_surveyor").val(),
                "safety_cert_expiry": $("#form_input #safety_cert_expiry").val(),
                "loadline_cert_expiry": $("#form_input #loadline_cert_expiry").val(),
                "tonnage_cert_expiry": $("#form_input #tonnage_cert_expiry").val(),
                "iopp_cert_expiry": $("#form_input #iopp_cert_expiry").val(),
                "last_special_survey": $("#form_input #last_special_survey").val(),
                "next_special_survey": $("#form_input #next_special_survey").val(),
                "last_annual_survey": $("#form_input #last_annual_survey").val(),
                "next_annual_survey": $("#form_input #next_annual_survey").val(),
                "insurance_company": $("#form_input #insurance_company").val(),
                "insurance_policy_no": $("#form_input #insurance_policy_no").val(),
                "insurance_expiry": $("#form_input #insurance_expiry").val(),
            }
        },

        on_showLeftModal: function(id) {
            console.log(id)
            if (id == 'owner_id') {
                $ummu.dt.modal_list.show("owner_id");
            }
        },

        on_click_tbody_trtd_child_ms_owner: function(row) {
            $("#owner_id").val(row.name).attr('data-id', row.id);
        },
    },

    validation: {
        save: function() {
            $("#ummu_modal_message #alert").empty();
            var name = $("#form_input #name").val();
            var flag_registry = $("#form_input #flag_registry").val();
            var classification = $("#form_input #classification").val();
            var yearBuild_place = $("#form_input #yearBuild_place").val();
            var type_id = $("#form_input #type").val();
            var vessel_status = $("#form_input #vessel_status").val();

            var $var = [];

            if (name == '' || name == null || name == 'undefined') {
                $("#ummu_modal_message #alert").append(
                    '<div class="alert alert-danger alert-dismissible fade show" role="alert">'+
                        '<i class="bi bi-exclamation-octagon me-1"></i> The name field is required.'+
                    '</div>'
                )
                $var.push('name');
            }

            if (flag_registry == '' || flag_registry == null || flag_registry == 'undefined') {
                $("#ummu_modal_message #alert").append(
                    '<div class="alert alert-danger alert-dismissible fade show" role="alert">'+
                        '<i class="bi bi-exclamation-octagon me-1"></i> The flag_registry field is required.'+
                    '</div>'
                )
                $var.push('flag_registry');
            }

            if (classification == '' || classification == null || classification == 'undefined') {
                $("#ummu_modal_message #alert").append(
                    '<div class="alert alert-danger alert-dismissible fade show" role="alert">'+
                        '<i class="bi bi-exclamation-octagon me-1"></i> The classification field is required.'+
                    '</div>'
                )
                $var.push('classification');
            }

            if (yearBuild_place == '' || yearBuild_place == null || yearBuild_place == 'undefined') {
                $("#ummu_modal_message #alert").append(
                    '<div class="alert alert-danger alert-dismissible fade show" role="alert">'+
                        '<i class="bi bi-exclamation-octagon me-1"></i> The yearBuild_place field is required.'+
                    '</div>'
                )
                $var.push('yearBuild_place');
            }

            if (vessel_status == '' || vessel_status == null || vessel_status == 'undefined') {
                $("#ummu_modal_message #alert").append(
                    '<div class="alert alert-danger alert-dismissible fade show" role="alert">'+
                        '<i class="bi bi-exclamation-octagon me-1"></i> The Vessel Status field is required.'+
                    '</div>'
                )
                $var.push('vessel_status');
            }

            var imo_number = $("#form_input #imo_number").val();
            if (imo_number && !/^\d{7}$/.test(imo_number)) {
                $("#ummu_modal_message #alert").append(
                    '<div class="alert alert-danger alert-dismissible fade show" role="alert">'+
                        '<i class="bi bi-exclamation-octagon me-1"></i> IMO Number must be exactly 7 digits.'+
                    '</div>'
                )
                $var.push('imo_number');
            }

            var mmsi = $("#form_input #mmsi").val();
            if (mmsi && !/^\d{9}$/.test(mmsi)) {
                $("#ummu_modal_message #alert").append(
                    '<div class="alert alert-danger alert-dismissible fade show" role="alert">'+
                        '<i class="bi bi-exclamation-octagon me-1"></i> MMSI must be exactly 9 digits.'+
                    '</div>'
                )
                $var.push('mmsi');
            }

            var me_last = $("#form_input #me_last_service_date").val();
            var me_next = $("#form_input #me_next_service_date").val();
            if (me_last && me_next && me_next < me_last) {
                $("#ummu_modal_message #alert").append(
                    '<div class="alert alert-danger alert-dismissible fade show" role="alert">'+
                        '<i class="bi bi-exclamation-octagon me-1"></i> ME Next Service Date cannot be earlier than Last Service Date.'+
                    '</div>'
                )
                $var.push('me_next_service_date');
            }

            var ae_last = $("#form_input #ae_last_service_date").val();
            var ae_next = $("#form_input #ae_next_service_date").val();
            if (ae_last && ae_next && ae_next < ae_last) {
                $("#ummu_modal_message #alert").append(
                    '<div class="alert alert-danger alert-dismissible fade show" role="alert">'+
                        '<i class="bi bi-exclamation-octagon me-1"></i> AE Next Service Date cannot be earlier than Last Service Date.'+
                    '</div>'
                )
                $var.push('ae_next_service_date');
            }

            var me_last_rh = parseFloat($("#form_input #me_last_service_rh").val()) || 0;
            var me_next_rh = parseFloat($("#form_input #me_next_service_rh").val()) || 0;
            if (me_last_rh && me_next_rh && me_next_rh <= me_last_rh) {
                $("#ummu_modal_message #alert").append(
                    '<div class="alert alert-danger alert-dismissible fade show" role="alert">'+
                        '<i class="bi bi-exclamation-octagon me-1"></i> ME Next Service RH must be greater than Last Service RH.'+
                    '</div>'
                )
                $var.push('me_next_service_rh');
            }

            // ============ BARU: Validasi Asset Ownership ============
            var asset_ownership = $("#form_input #asset_ownership").val();
            if (asset_ownership == '' || asset_ownership == null || asset_ownership == 'undefined') {
                $("#ummu_modal_message #alert").append(
                    '<div class="alert alert-danger alert-dismissible fade show" role="alert">'+
                        '<i class="bi bi-exclamation-octagon me-1"></i> The Asset Ownership field is required.'+
                    '</div>'
                )
                $var.push('asset_ownership');
            }

            if (asset_ownership && asset_ownership !== 'owned') {
                var contract_no = $("#form_input #contract_no").val();
                if (contract_no == '' || contract_no == null) {
                    $("#ummu_modal_message #alert").append(
                        '<div class="alert alert-danger alert-dismissible fade show" role="alert">'+
                            '<i class="bi bi-exclamation-octagon me-1"></i> Contract No is required for non-owned vessels.'+
                        '</div>'
                    )
                    $var.push('contract_no');
                }

                var contract_start = $("#form_input #contract_start").val();
                var contract_end = $("#form_input #contract_end").val();
                if (contract_start && contract_end && contract_end < contract_start) {
                    $("#ummu_modal_message #alert").append(
                        '<div class="alert alert-danger alert-dismissible fade show" role="alert">'+
                            '<i class="bi bi-exclamation-octagon me-1"></i> Contract End Date cannot be earlier than Contract Start Date.'+
                        '</div>'
                    )
                    $var.push('contract_end');
                }

                var is_third_party = $("#form_input #is_third_party").val();
                if (is_third_party == '1') {
                    var third_party_owner_name = $("#form_input #third_party_owner_name").val();
                    if (third_party_owner_name == '' || third_party_owner_name == null) {
                        $("#ummu_modal_message #alert").append(
                            '<div class="alert alert-danger alert-dismissible fade show" role="alert">'+
                                '<i class="bi bi-exclamation-octagon me-1"></i> Third Party Owner Name is required when Is Third Party = Yes.'+
                            '</div>'
                        )
                        $var.push('third_party_owner_name');
                    }
                }

                if (asset_ownership === 'chartered' || asset_ownership === 'leased') {
                    var hire_rate = $("#form_input #hire_rate").val();
                    if (hire_rate == '' || hire_rate == null) {
                        $("#ummu_modal_message #alert").append(
                            '<div class="alert alert-danger alert-dismissible fade show" role="alert">'+
                                '<i class="bi bi-exclamation-octagon me-1"></i> Hire Rate is required for chartered/leased vessels.'+
                            '</div>'
                        )
                        $var.push('hire_rate');
                    }
                }
            }

            return $var;
        },
    },

    views: {
        formParams: function() {
            return $("#form_input input, #form_input select, .endis");
        },

        setRow_toForm: function(row) {
            // ============ GENERAL ============
            $("#type").val(row.type_id).change()
            $("#kode").val(row.kode)
            $("#name").val(row.name)
            $("#flag_registry").val(row.flag_registry)
            $("#classification").val(row.classification)
            $("#yearBuild_place").val(row.yearBuild_place)
            // BARU
            $("#vessel_status").val(row.vessel_status)
            $("#operational_status").val(row.operational_status)
            $("#imo_number").val(row.imo_number)
            $("#call_sign").val(row.call_sign)
            $("#mmsi").val(row.mmsi)
            $("#owner").val(row.owner)
            $("#owner_id").val(row.owner_name).attr('data-id', row.owner_id)
            $("#operator").val(row.operator)

            // ============ BARU: ASSET & OWNERSHIP CLASSIFICATION ============
            $("#asset_ownership").val(row.asset_ownership || 'owned');
            $("#is_asset").val(row.is_asset != null ? String(row.is_asset) : '1');
            $("#is_third_party").val(row.is_third_party != null ? String(row.is_third_party) : '0');
            $("#ijo_eligible").val(row.ijo_eligible != null ? String(row.ijo_eligible) : '1');
            $("#contract_no").val(row.contract_no);
            $("#contract_start").val(row.contract_start);
            $("#contract_end").val(row.contract_end);
            $("#hire_rate").val(row.hire_rate);
            $("#hire_rate_unit").val(row.hire_rate_unit || 'day');
            $("#third_party_owner_name").val(row.third_party_owner_name);
            $("#third_party_owner_ref").val(row.third_party_owner_ref);
            $("#asset_ownership").trigger('change');

            // ============ MACHINERY ============
            $("#MainEngines").val(row.MainEngines)
            $("#BrandMainEngines").val(row.BrandMainEngines)
            $("#AuxiliaryEngines").val(row.AuxiliaryEngines)
            $("#BrandAuxiliaryEngines").val(row.BrandAuxiliaryEngines)
            $("#HorsePower").val(row.HorsePower)
            $("#lightship").val(row.lightship)
            $("#propulsion").val(row.propulsion)
            $("#ServiceSpeed").val(row.ServiceSpeed)
            // BARU
            $("#me_serial_number").val(row.me_serial_number)
            $("#ae_serial_number").val(row.ae_serial_number)
            $("#me_running_hours").val(row.me_running_hours)
            $("#ae_running_hours").val(row.ae_running_hours)
            $("#generator_running_hours").val(row.generator_running_hours)
            $("#last_rh_update").val(row.last_rh_update)
            $("#propeller_type").val(row.propeller_type)
            $("#propeller_diameter").val(row.propeller_diameter)
            $("#bow_thruster").val(row.bow_thruster)
            $("#bow_thruster_hp").val(row.bow_thruster_hp)

            // ============ TANK ============
            $("#fot").val(row.fot)
            $("#fwt").val(row.fwt)
            // BARU
            $("#lot").val(row.lot)
            $("#ballast_tank_capacity").val(row.ballast_tank_capacity)
            $("#fuel_type").val(row.fuel_type)

            // ============ DIMENSION ============
            $("#loa").val(row.loa)
            $("#breadth").val(row.breadth)
            $("#depth").val(row.depth)
            $("#MaxDraft").val(row.MaxDraft)
            $("#Sideboard").val(row.Sideboard)
            $("#GrossTonnage").val(row.GrossTonnage)
            $("#Deadweight").val(row.Deadweight)
            $("#DeckStrength").val(row.DeckStrength)
            $("#NetTonnage").val(row.NetTonnage)
            // BARU
            $("#air_draft").val(row.air_draft)
            $("#light_displacement").val(row.light_displacement)
            $("#crew_capacity").val(row.crew_capacity)
            $("#hull_number").val(row.hull_number)

            // ============ FUEL ============
            $("#fuelConsumtion_laden_river").val(row.fuelConsumtion_laden_river)
            $("#fuelConsumtion_laden_sea").val(row.fuelConsumtion_laden_sea)
            $("#fuelConsumtion_ballast_river").val(row.fuelConsumtion_ballast_river)
            $("#fuelConsumtion_ballast_sea").val(row.fuelConsumtion_ballast_sea)
            $("#fuelConsumtion_runningfree").val(row.fuelConsumtion_runningfree)
            $("#fuelConsumtion_standby").val(row.fuelConsumtion_standby)
            // BARU
            $("#lube_oil_consumption").val(row.lube_oil_consumption)
            $("#fuel_consumption_unit").val(row.fuel_consumption_unit)

            // ============ SPEED ============
            $("#speed_laden_river").val(row.speed_laden_river)
            $("#speed_laden_sea").val(row.speed_laden_sea)
            $("#speed_ballast_river").val(row.speed_ballast_river)
            $("#speed_ballast_sea").val(row.speed_ballast_sea)
            $("#speed_runningfree").val(row.speed_runningfree)

            // ============ SERVICE ============
            $("#me_service_interval").val(row.me_service_interval)
            $("#me_service_interval_month").val(row.me_service_interval_month)
            $("#me_last_service_date").val(row.me_last_service_date)
            $("#me_last_service_rh").val(row.me_last_service_rh)
            $("#me_next_service_date").val(row.me_next_service_date)
            $("#me_next_service_rh").val(row.me_next_service_rh)
            $("#me_overhaul_interval").val(row.me_overhaul_interval)
            $("#ae_service_interval").val(row.ae_service_interval)
            $("#ae_service_interval_month").val(row.ae_service_interval_month)
            $("#ae_last_service_date").val(row.ae_last_service_date)
            $("#ae_last_service_rh").val(row.ae_last_service_rh)
            $("#ae_next_service_date").val(row.ae_next_service_date)
            $("#ae_next_service_rh").val(row.ae_next_service_rh)
            $("#oil_change_interval").val(row.oil_change_interval)
            $("#last_oil_change_date").val(row.last_oil_change_date)
            $("#next_oil_change_date").val(row.next_oil_change_date)
            $("#lube_oil_type").val(row.lube_oil_type)
            $("#last_dry_docking_date").val(row.last_dry_docking_date)
            $("#last_dry_docking_place").val(row.last_dry_docking_place)
            $("#next_dry_docking_date").val(row.next_dry_docking_date)
            $("#dry_docking_interval_month").val(row.dry_docking_interval_month)

            // ============ CERTIFICATE ============
            $("#class_cert_number").val(row.class_cert_number)
            $("#class_issue_date").val(row.class_issue_date)
            $("#class_expiry_date").val(row.class_expiry_date)
            $("#class_surveyor").val(row.class_surveyor)
            $("#safety_cert_expiry").val(row.safety_cert_expiry)
            $("#loadline_cert_expiry").val(row.loadline_cert_expiry)
            $("#tonnage_cert_expiry").val(row.tonnage_cert_expiry)
            $("#iopp_cert_expiry").val(row.iopp_cert_expiry)
            $("#last_special_survey").val(row.last_special_survey)
            $("#next_special_survey").val(row.next_special_survey)
            $("#last_annual_survey").val(row.last_annual_survey)
            $("#next_annual_survey").val(row.next_annual_survey)
            $("#insurance_company").val(row.insurance_company)
            $("#insurance_policy_no").val(row.insurance_policy_no)
            $("#insurance_expiry").val(row.insurance_expiry)

            $ummu.views.setIdentitiyToForm(row)
            $ummu.button.sbBtn_on_showData()
        },

        showHide_form: function(type_id)
        {
        },
    },

    dt: {
        config: { 
            columns: function () {
                let columns = [
                    { data: null, render: DataTable.render.select() },
                    { data: "id", render: function (data, type) {
                        return '<a href="javascript:void(0);"><div><span>' + data + '</span> <i class="fas fa-external-link-alt ml-2"></i></div></a>';
                    }},
                    { data: "owner_name"},
                    { data: "type_name"},
                    { data: "kode"},
                    { data: "name"},
                    { data: "flag_registry"},
                    { data: "classification"},
                    { data: "yearBuild_place"},

                    // ============ BARU: General Identity ============
                    { data: "vessel_status", render: function(data) {
                        var map = {
                            active: '<span class="badge badge-success">Active</span>',
                            standby: '<span class="badge badge-warning">Standby</span>',
                            docking: '<span class="badge badge-info">Docking</span>',
                            maintenance: '<span class="badge badge-secondary">Maintenance</span>',
                            sold: '<span class="badge badge-dark">Sold</span>',
                            scrapped: '<span class="badge badge-danger">Scrapped</span>',
                        };
                        return map[data] || data || '-';
                    }},
                    { data: "imo_number", render: function(data) { return data || '-'; }},
                    { data: "call_sign",  render: function(data) { return data || '-'; }},

                    // ============ BARU: Asset & Ownership ============
                    { data: "asset_ownership", render: function(data) {
                        var map = {
                            owned:            '<span class="badge badge-primary">Owned</span>',
                            chartered:        '<span class="badge badge-warning">Chartered</span>',
                            towed_thirdparty: '<span class="badge badge-info">Towed 3rd Party</span>',
                            leased:           '<span class="badge badge-secondary">Leased</span>',
                        };
                        return map[data] || data || '-';
                    }},
                    { data: "is_asset", render: function(data) {
                        return data == 1
                            ? '<span class="badge badge-success">Yes</span>'
                            : '<span class="badge badge-danger">No</span>';
                    }},
                    { data: "ijo_eligible", render: function(data) {
                        return data == 1
                            ? '<span class="badge badge-success">Eligible</span>'
                            : '<span class="badge badge-danger">Not Eligible</span>';
                    }},

                    // ============ Machinery ============
                    { data: "MainEngines"},
                    { data: "BrandMainEngines"},
                    { data: "AuxiliaryEngines"},
                    { data: "BrandAuxiliaryEngines"},
                    { data: "HorsePower", render: function (data) {
                        return data ? '<a href="javascript:void(0);">'+ data + ' BHP</a>' : '';
                    }},
                    { data: "lightship"},
                    { data: "propulsion"},
                    { data: "ServiceSpeed", render: function (data) {
                        return data ? '<a href="javascript:void(0);">'+ data + ' Knots</a>' : '';
                    }},

                    // ============ BARU: Running Hours ============
                    { data: "me_running_hours", render: function(data) {
                        return data ? $ummu.helpers.currency.us_dig(data, 0) + ' Hrs' : '-';
                    }},
                    { data: "ae_running_hours", render: function(data) {
                        return data ? $ummu.helpers.currency.us_dig(data, 0) + ' Hrs' : '-';
                    }},
                    { data: "generator_running_hours", render: function(data) {
                        return data ? $ummu.helpers.currency.us_dig(data, 0) + ' Hrs' : '-';
                    }},

                    // ============ Tank ============
                    { data: "fot"},
                    { data: "fwt"},

                    // ============ Dimension ============
                    { data: "loa"},
                    { data: "breadth"},
                    { data: "depth"},
                    { data: "MaxDraft"},
                    { data: "Sideboard"},
                    { data: "GrossTonnage"},
                    { data: "Deadweight"},
                    { data: "DeckStrength"},
                    { data: "NetTonnage"},

                    // ============ Fuel ============
                    { data: "fuelConsumtion_laden_river"},
                    { data: "fuelConsumtion_laden_sea"},
                    { data: "fuelConsumtion_ballast_river"},
                    { data: "fuelConsumtion_ballast_sea"},
                    { data: "fuelConsumtion_runningfree"},
                    { data: "fuelConsumtion_standby"},

                    // ============ Speed ============
                    { data: "speed_laden_river"},
                    { data: "speed_laden_sea"},
                    { data: "speed_ballast_river"},
                    { data: "speed_ballast_sea"},
                    { data: "speed_runningfree"},

                    // ============ BARU: Service & Maintenance ============
                    { data: "me_next_service_date", render: function(data) {
                        if (!data) return '-';
                        var isOverdue = new Date(data) < new Date();
                        return isOverdue
                            ? '<span class="text-danger font-weight-bold">' + data + ' <i class="fas fa-exclamation-triangle"></i></span>'
                            : data;
                    }},
                    { data: "me_next_service_rh", render: function(data) {
                        return data ? $ummu.helpers.currency.us_dig(data, 0) + ' Hrs' : '-';
                    }},
                    { data: "ae_next_service_date", render: function(data) {
                        if (!data) return '-';
                        var isOverdue = new Date(data) < new Date();
                        return isOverdue
                            ? '<span class="text-danger font-weight-bold">' + data + ' <i class="fas fa-exclamation-triangle"></i></span>'
                            : data;
                    }},
                    { data: "next_dry_docking_date", render: function(data) {
                        if (!data) return '-';
                        var isOverdue = new Date(data) < new Date();
                        return isOverdue
                            ? '<span class="text-danger font-weight-bold">' + data + ' <i class="fas fa-exclamation-triangle"></i></span>'
                            : data;
                    }},
                    { data: "next_oil_change_date"},

                    // ============ BARU: Certificate ============
                    { data: "class_expiry_date", render: function(data) {
                        if (!data) return '-';
                        var isOverdue = new Date(data) < new Date();
                        return isOverdue
                            ? '<span class="text-danger font-weight-bold">' + data + '</span>'
                            : data;
                    }},
                    { data: "safety_cert_expiry"},
                    { data: "next_special_survey"},
                    { data: "insurance_expiry"},

                    // ============ Location ============
                    { data: "last_location_date"},
                    { data: null, render: function (data, type, row) {
                        if (row.last_lat == null || row.last_lng == null) return '-';
                        return '<a href="#" class="btn-map" data-lat="' + row.last_lat + '" data-lng="' + row.last_lng + '">'
                             + row.last_lat + ', ' + row.last_lng + '</a>';
                    }},
                    { data: "last_location_name"},
                ];

                return columns;
            },
        },
    },
};

$(document).ready(function () {
    app.config.autoload()
});