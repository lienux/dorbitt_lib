var $dataTable_tr_sign_on_off = $('#dataTable_tr_sign_on_off');

var app = {
    register: function () {
        app.config.autoload()
    },

    config: {
        autoload: function () {
            $ummu.func.location_hash();
            $ummu.config.datepicker()
            $ummu.button.sbToolbar()
            localStorage.setItem(`${$ummu.vars.module_kode}_isDtServerSide`, false);
            $ummu.config.dataTables()
            // if (localStorage.getItem('isDataLocalStorage') == false) {
            //     // Ini adalah config dataTable dalam mengambil data, serverSide menggunakan pagging dll ataukah tidak.
            //     $ummu.dt.config.serverSide = true;

            //     // Untuk menentukan apakah ketika setelah page loading, rows pada dataTable otomatis dimunculkan dengan cara Get Data?
            //     $ummu.dt.config.autoGetData = false;
            // }
            app.controllers.index();
            // $ummu.button.sbBtnToolbar.addRemove_btnNew('rm')
            $('#toolbar_buttons #btn_new, #toolbar_buttons #btn_delete').remove()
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

        // Digunakan untuk mengambil data dari database / API, dan terdapat pengaturannya setelah proses xhr selesai.
        show: function () {
            $ummu.dt.controllers.reload()

            $ummu.dt.init.on('xhr.dt', function (e, settings, json, xhr) {
                // Gunakan parameter 'json' langsung, bukan .ajax.json()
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

        sbNew: function () {
            app.views.forClear()
            // $('#fixed_cost, #variable_cost').prop('disabled', false);
            // $("#status").html('<span class="badge badge-secondary">Draft</span>')
            // $("#from_dept").val($ummu.vars.employee.department).attr('data-id', $ummu.vars.employee.department_id)
            $('#toolbar_buttons #btn_new, #toolbar_buttons #btn_delete').remove()
        },

        sbSave: function () {
            // Personal
            const phone_number = $("#phone_number").val();
            const password = $("#password").val();
            const employeeId = $ummu.url.getParam('employee_id');

            // =============================================================
            $ummu.vars.formData = new FormData();
            $ummu.vars.formData.append("employee_id", employeeId);
            $ummu.vars.formData.append("phone_number", phone_number);
            $ummu.vars.formData.append("password", password);

            var payload = {
                "employee_id": employeeId,
                "phone_number": phone_number,
                "password": password,
            };

            const id = $ummu.url.getParam('id');

            if (id) {
                var func = "update/" + id
            }else{
                var func = "create"
            }

            var params = {
                "function": func,
                "data": $ummu.vars.formData,
                "loader": true,
            };

            // validasi dulu
            if (typeof validateCrewForm === 'function' && !validateCrewForm()) {
                // otomatis pindah ke tab yang error
                return;
            }

            // const validation = app.validation.save();
            const validation = '';

            if (validation.length > 0) {
                $ummu.views.errors_msg(validation)
                $(".btn-endis").removeClass('btn-outline-secondary').addClass('btn-primary')
            }else{
                var ummu = $ummu.ajax.ummu7(params);   
                ummu.done(function(result) {
                    const response = JSON.parse(result);
                    $ummu.views.after_sbToolbar_save(response, func, id, payload);
                    // if (response.status == true) {
                    // //     $("#file_url").attr("href", response.data.fileUrl)
                    // //     let is_release = response.data.is_release;
                    // //     if (is_release == null || is_release == '' || is_release == 0) {
                    // //         $ummu.button.sbBtnToolbar.addRemove_btnRelease('add');
                    // //     }else{
                    // //         $ummu.button.sbBtnToolbar.addRemove_btnRelease('rm');
                    // //     }
                    // }else{
                    // //     $(".btn-endis").removeClass('btn-outline-secondary').addClass('btn-primary')
                    // }
                }).fail(function() {
                    // An error occurred
                    console.log(ummu)
                });
            }

            // console.log(payload)
        },

        sbCancle: function () {
            // $('#fixed_cost, #variable_cost').prop('disabled', false);

            if ($ummu.url.getParam('id')) {
                // $('input[name="behavior"]').prop('disabled', true);
                $('#password').val('')
            }else{
                app.views.forClear()
            }
            $('#toolbar_buttons #btn_new, #toolbar_buttons #btn_delete').remove()
        },

        sbEdit: function () {
            // 
            // $('#fixed_cost, #variable_cost').prop('disabled', false);
            /*if ($('#tugboat').val()) {
                $('#btn_show_vessel').attr('disabled', true).addClass('btn-outline-secondary').removeClass('btn-primary');
            }

            if ($('#crew_ranks').val()) {
                $('#btn_show_ranks').attr('disabled', true).addClass('btn-outline-secondary').removeClass('btn-primary');
            }

            if ($('#basic_salary').val()) {
                $('#basic_salary').attr('disabled', true);
            }*/
            $('#toolbar_buttons #btn_new, #toolbar_buttons #btn_delete').remove()
        },

        sbDelete: function(id) {
            /*$("#modalDeleteConfirm").modal('hide')
            var params = {
                "function": "delete/" + id,
                "method": "DELETE",
                "data": [],
                "cache": true,
                "contentType": "application/json",
                "dataType": "json",
                "loader": true,
                "textLoader": "Delete on progress..."
            };

            var ummu = $ummu.ajax.ummu8(params);   
            ummu.done(function(result) {
                $ummu.views.after_sbToolbar_delete(id, result);
                app.views.forClear()
                $('#fixed_cost, #variable_cost').prop('disabled', true);
            }).fail(function() {
                // An error occurred
                console.log(ummu)
            });*/
        },

        sbClear: function() {
            app.views.forClear()
            // $('#fixed_cost, #variable_cost').prop('disabled', true);
            $('#toolbar_buttons #btn_new, #toolbar_buttons #btn_delete').remove()
        },

        on_btn_getData_click: function () {
            $ummu.views.after_sbToolbar_getData();
            app.views.forClear()
        },

        on_showLeftModal: function(id) {
            console.log(id)
            // $ummu.controllers.show_data_link(id)
            if (id == 'crew_ranks') {
                $ummu.controllers.show_crew_ranks(id);
            }else if (id == 'tugboat') {
                $ummu.controllers.show_tugboat(id);
            }else if (id == 'vessel_id') {
                $ummu.dt.modal_list.show("vessel_id");
            }else if (id == 'rank_id') {
                $ummu.dt.modal_list.show("rank_id");
            }
        },

        on_click_tbody_trtd_child: function() {
            // ijo: function(row) {
            //     $("#ijo").val(row.number).attr('data-id', row.id)
            // },
            // ms_port: function(row) {
            //     $("#ms_port").val(row.name).attr('data-id', row.id)
            // },
            // ms_cost: function(row) {
            //     $("#ms_cost").val(row.name).attr('data-id', row.id)
            // },
        },
    },

    validation: {
        save: function() {
            var list = [];
            var behavior = $("#behavior").val();
            var category = $("#category").val();

            list = $ummu.validation.inputValidate3();

            if (category == null) {
                list.category = "Category field is required."
            }

            return list;
        }
    },

    views: {
        formParams: function() {
            return $("#form_input .endis")
                // .not('#fixed_cost, #variable_cost')
        },

        setRow_toForm: function(row) {
            console.log(row);

            $ummu.vars.row = row;
            $("#vessel_name").html(`<label class="badge badge-secondary">${row.vessel_name}</label>`)
            $("#name").html(`<label class="badge badge-secondary">${row.name}</label> <span class="text-muted small">${row.i_phone_number}</span>`);
            $("#phone_number").val(row.phone_number);

            $('#header_tr_perubahan_data').html(`#${row.name}`)

            $ummu.views.setIdentitiyToForm(row)
            $ummu.button.sbBtn_on_showData()
        },

        forClear: function() {
            $ummu.views.clearForm();
            $("#form_input input")
            // .not('#fixed_cost, #variable_cost')
            .val('');
            $(".ummu-label-value").html('')
            resetCrewFormValidation({ resetTab: true, resetFields: false });
        },
    },

    dt: {
        init: {
            // 
        },

        config: {
            columns: function () {
                let columns = [
                    { 
                        data: null,
                        orderable: false,
                        render: DataTable.render.select()
                    },
                    { 
                        title: "ID",
                        data: "id",
                        className: 'align-middle',
                        render: function (data, type) {
                            return (
                                '<a href="javascript:void(0);">'+
                                    '<div><span>' + data + '</span> <i class="fas fa-external-link-alt ml-2"></i></div>'+
                                '</a>'
                            );
                        }
                    },
                    { 
                        title: "Vessel",
                        data: "vessel_name",
                        className: 'align-middle',
                    },
                    { 
                        title: "Nama Kapten",
                        data: "name",
                        className: 'align-middle',
                        render: function(data, type, row) {
                            var html = `<div class="">${data}</div>
                                        <div class="small text-muted">${row.i_phone_number}</div>`;

                            return html;
                        }
                    },
                    { 
                        title: "Phone Number Login",
                        data: "phone_number",
                        className: 'align-middle',
                    },
                    { 
                        title: "Status User Login",
                        data: "account_status",
                        className: 'align-middle',
                        render: function(data, type, row) {
                            if (data == 'Sudah aktif') {
                                var html = `<label class="badge badge-success">${data}</label>`;
                            }else{
                                var html = `<label class="badge badge-danger">${data}</label>`;
                            }

                            return html;
                        }
                    },
                    { 
                        title: "Jabatan (Rank)",
                        data: null,
                        className: 'align-middle',
                        render: function(data, type, row) {
                            var html = `${row.rank_name_id}`;
                            // var html = `<div class="small text-muted">(${row.rank_code}) ${row.rank_name_id}</div>`;

                            return html;
                        }
                    },
                ];
        
                return columns;
            },

            serverSide: function() {
                return false;
            },

            onClick_nthChild_2: function(row) {
                app.views.forClear()
                // console.log(row)
                // const row_for_urlParams = row;
                // const queryString = $.param(row);
                // console.log(queryString)
                // $ummu.url.setParamFromRow(row);
                $ummu.url.setParamFromObject(row);
                app.views.setRow_toForm(row);

                // console.log(ummu)
            },

            columnDefs: function() {
                return [
                    {
                        targets: 0,
                        orderable: false,
                        width: '40px',
                        render: DataTable.render.select(),
                    },
                    {
                        targets: 1,
                        orderable: true,
                        width: '50px',
                        class: 'text-center',
                    }
                    // { 
                    //     targets: [26,27], 
                    //     visible: false 
                    // },
                ];
            },

            /*on_reload_params: function (d) {
                // // filter wajib
                // d.date_from = $("#date_from").val() || "";
                // d.date_to   = $("#date_to").val()   || "";

                // filter opsional
                var vessel_id = $("#form_filter #vessel_id").data('id');
                if (vessel_id) d.vessel_id = vessel_id;

                var rank_id = $("#form_filter #rank_id").data('id');
                if (rank_id) d.rank_id = rank_id;

                // // filter dari modal_filter (via localStorage)
                // var lcFrom = localStorage.getItem("date_from");
                // var lcTo   = localStorage.getItem("date_to");
                // if (lcFrom) d.date_from = lcFrom;
                // if (lcTo)   d.date_to   = lcTo;
            },*/
        },
    },
};

$(document).ready(function () {
    app.config.autoload()
});