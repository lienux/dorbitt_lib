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
        },
    },

    vars: {
        initTable2: null,
        runing_id: null,
    },

    controllers: {
        index: function() {
            $ummu.dt.controllers.index();
        },

        show: function (params) {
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
            // 
        },

        sbSave: function () {
            var payload = {
                "name": $("#form_input #name").val(),
                "phone_number": $("#form_input #phone").val(),
                "email": $("#form_input #email").val(),
                "address": $("#form_input #address").val(),
                "pic": $("#form_input #pic").val(),
                "status": $("#form_input #status").val(),
                "npwp": $("#form_input #npwp").val(),
                "type": $("#form_input #type").val(),
            };

            const id = $ummu.url.getParam('id');

            if (id) {
                var func = "update/" + id
            }else{
                var func = "create"
            }

            var params = {
                "function": func,
                "method": "POST",
                "data": JSON.stringify(payload),
                "cache": true,
                "contentType": "application/json",
                "dataType": "json",
                "loader": true,
            };

            var ummu = $ummu.ajax.ummu8(params);   
            ummu.done(function(result) {
                $ummu.views.after_sbToolbar_save(result, func, id, payload);
            }).fail(function() {
                // An error occurred
                console.log(ummu)
            });
        },

        sbCancle: function () {
            // 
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
                console.log(result)
                $ummu.views.after_sbToolbar_delete(id, result);
            }).fail(function() {
                // An error occurred
                console.log(ummu)
            });
        },

        on_btn_getData_click: function () {
            $ummu.views.after_sbToolbar_getData();
        },
    },

    views: {
        formParams: function () {
            return $("#name, #address, #email, #phone, #status, #pic, #npwp, #type");
        },

        setRow_toForm: function(row) {
            $("#name").val(row.nama_owner)
            $("#pic").val(row.penanggung_jawab)
            $("#phone").val(row.telepon)
            $("#email").val(row.email)
            $("#address").val(row.alamat)
            $("#status").val(row.status)
            $("#npwp").val(row.npwp)
            $("#type").val(row.tipe_owner)

            $ummu.views.setIdentitiyToForm(row)
            $ummu.button.sbBtn_on_showData()
        },
    },

    dt: {
        init: null,

        config: {
            columns: function () {
                let columns = [
                    { 
                        data: null, 
                        render: DataTable.render.select() 
                    },
                    { 
                        title: "ID",
                        data: "id",
                        render: function (data, type) {
                            return (
                                '<a href="javascript:void(0);">'+
                                    '<div><span>' + data + '</span> <i class="fas fa-external-link-alt ml-2"></i></div>'+
                                '</a>'
                            );
                        }
                    },
                    { 
                        title: "Nama Owner",
                        data: "nama_owner"
                    },
                    { 
                        title: "PIC",
                        data: "penanggung_jawab"
                    },
                    { 
                        title: "Telepon / Email",
                        data: "telepon",
                        render: function(data, type, row) {
                            var html = `<div><i class="fas fa-phone-alt fa-xs mr-1 text-muted"></i> ${data}</div>
                            <small class="text-muted"><i class="fas fa-envelope fa-xs mr-1"></i> ${row.email}</small>`;

                            return html;
                        }
                    },
                    { 
                        title: "Tipe Owner",
                        data: "tipe_owner"
                    },
                    { 
                        title: "NPWP",
                        data: "npwp"
                    },
                    { 
                        title: "Status",
                        data: "status",
                        render: function(data, type, row) {
                            if (data == 'Aktif') {
                                var html = '<span class="badge badge-success">Aktif</span>';
                            }else{
                                var html = '<span class="badge badge-secondary">Non-Aktif</span>';
                            }

                            return html;
                        }
                    },
                    { 
                        title: "Alamat",
                        data: "alamat"
                    },
                ];

                return columns;
            },
        }
    },
};

$(document).ready(function () {
    app.config.autoload()
});