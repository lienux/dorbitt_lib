var $referensi = localStorage.getItem("referensi")
var $ref = JSON.parse($referensi)
var $listdata_tableID = $("#modal_list_datatable #tb_list_data")
var $tbListDataID = $("#modal_listData #modalLeft_table_ListData")
var $modalLeft_table_ListData = $('#modalLeft_table_ListData')
var $table = $('#v_dataTable')
var table = $table;
var $remove = $('#remove')
var selections = []

var $ummu = {
    register: function () {
        $ummu.config.autoload();
    },

    config: {
        autoload: function () {
            $ummu.url.load()
            $ummu.formatter.load()
            $ummu.events.onClick.dorbittButton()
            $ummu.events.onChange.dorbittCheckBox()
            $ummu.events.onChange.dorbittRadio()
            $ummu.events.onChange.selectOption()
            $ummu.events.onChangeFileGalleryUpload()
            $ummu.events.onChange.inputFile_onChange_fileUpload()

            $("#modal_filter").on("shown.bs.modal", function () {
                let date_from = localStorage.getItem("date_from");
                let time_from = localStorage.getItem("time_from");

                let date_to = localStorage.getItem("date_to");
                let time_to = localStorage.getItem("time_to");

                $("#date_from").val(date_from);
                $("#time_from").val(time_from);

                $("#date_to").val(date_to);
                $("#time_to").val(time_to);
            });

            $("#modal_filter #btn_save_filter").on("click", function () {
                var date_from = $("#date_from").val();
                var time_from = $("#time_from").val();
                var date_to = $("#date_to").val();
                var time_to = $("#time_to").val();
                var site_project_kode = $("#site_project_kode").val();

                localStorage.setItem("date_from", date_from);
                localStorage.setItem("time_from", time_from);
                localStorage.setItem("date_to", date_to);
                localStorage.setItem("time_to", time_to);
                localStorage.setItem("site_project_kode", site_project_kode);

                $("#modal_filter").modal("hide");

                table.ajax.reload();
            });

            $("#nav_tab_doc_status_2 #nav_open_tab").on("click", function () {
                console.log('nav open tab on openapi2 lib');
                if (typeof app.controllers.navtab2 !== "undefined" && typeof app.controllers.navtab2.show_by_status_open !== "undefined") {
                    console.log('function app.controllers.navtab2.show_by_status_open is OK.');
                    app.controllers.navtab2.show_by_status_open();
                } else {
                    console.log('plese create function app.controllers.navtab2.show_by_status_open.');
                }
            });

            $("#nav_tab_doc_status_2 #nav_pending_tab").on("click", function () {
                console.log('nav pending tab on openapi2 lib')
                if (typeof app.controllers.navtab2 !== "undefined" && typeof app.controllers.navtab2.show_by_status_pending !== "undefined") {
                    console.log('function app.controllers.navtab2.show_by_status_pending is OK.');
                    app.controllers.navtab2.show_by_status_pending();
                } else {
                    console.log('plese create function app.controllers.navtab2.show_by_status_pending.');
                }
            });

            $("#nav_tab_doc_status_2 #nav_onprogress_tab").on("click", function () {
                console.log('nav onprogress tab on openapi2 lib')
                if (typeof app.controllers.navtab2 !== "undefined" && typeof app.controllers.navtab2.show_by_status_onprogress !== "undefined") {
                    console.log('function app.controllers.navtab2.show_by_status_onprogress is OK.');
                    app.controllers.navtab2.show_by_status_onprogress();
                } else {
                    console.log('plese create function app.controllers.navtab2.show_by_status_onprogress.');
                }
            });

            $("#nav_tab_doc_status_2 #nav_close_tab").on("click", function () {
                console.log('nav close tab on openapi2 lib')
                if (typeof app.controllers.navtab2 !== "undefined" && typeof app.controllers.navtab2.show_by_status_close !== "undefined") {
                    console.log('function app.controllers.navtab2.show_by_status_close is OK.');
                    app.controllers.navtab2.show_by_status_close();
                } else {
                    console.log('plese create function app.controllers.navtab2.show_by_status_close.');
                }
            });

            $("input[data-type='currency']").on({
                keyup: function () {
                    $ummu.func.formatCurrency($(this));
                },
                blur: function () {
                    $ummu.func.formatCurrency($(this), "blur");
                }
            })

            $("#config_settings").on('click', function () {
                $('#modal_form_settings').modal('show');
                if (localStorage.getItem('isDataLocalStorage') == 'true') {
                    $('#is_localstorage').prop('checked', true)
                }else{
                    $('#is_localstorage').prop('checked', false)
                }

                if (localStorage.getItem('isAutoGetDataonTable') == 'true') {
                    $('#dt_autoGetData').prop('checked', true)
                }else{
                    $('#dt_autoGetData').prop('checked', false)
                }

                if (localStorage.getItem(`${$ummu.vars.module_kode}_isDtServerSide`) == 'true') {
                    $('#is_dtServerSide').prop('checked', true)
                }else{
                    $('#is_dtServerSide').prop('checked', false)
                }
            })

            $("#QQ_btnToLoginModule button").on('click', function () {
                if ($(this).attr('id') == 'btnApp_herp') {
                    window.location.href = $base_url + 'auth/login_herp';
                }
                if ($(this).attr('id') == 'btnApp_iescm') {
                    window.location.href = $base_url + 'auth/login/phone';
                }
                if ($(this).attr('id') == 'btnApp_mcpr') {
                    window.location.href = $base_url + 'auth/login_mcp';
                }
            })

            $("#ummu_modal_delete_confirm #modal_btn_delete").on('click', function () {
                var ids = $(this).data('ids')
                var $table_id = $(this).data('tableid')
                $ummu.routes.toPage.delete2($table_id, ids)
            })

            $("#btn_update_sidebar_module").on("click", function () {
                $ummu.controllers.config.show_hierarchy_modules();
            })

            if ($ummu.vars.login_module == 'herp') {
                $('#QQ_btnToLoginModule #btnApp_herp').removeClass('btn-primary').prop('disabled', true)
                $('#QQ_btnToLoginModule #btnApp_iescm').addClass('btn-primary').prop('disabled', false)
                $('#QQ_btnToLoginModule #btnApp_mcpr').addClass('btn-primary').prop('disabled', false)
            } else if ($ummu.vars.login_module == 'iescm') {
                $('#btnApp_herp').addClass('btn-primary').prop('disabled', false)
                $('#btnApp_iescm').removeClass('btn-primary').prop('disabled', true)
                $('#btnApp_mcpr').addClass('btn-primary').prop('disabled', false)
            } else if ($ummu.vars.login_module == 'mcp') {
                $('#btnApp_herp').addClass('btn-primary').prop('disabled', false)
                $('#btnApp_iescm').addClass('btn-primary').prop('disabled', false)
                $('#btnApp_mcpr').removeClass('btn-primary').prop('disabled', true)
            } else {
                $('#btnApp_herp').addClass('btn-primary').prop('disabled', false)
                $('#btnApp_iescm').addClass('btn-primary').prop('disabled', false)
                $('#btnApp_mcpr').addClass('btn-primary').prop('disabled', false)
            }

            $(".btn-max").on("click", function () {
                var modalid = $(this).data("modalid");
                console.log(modalid);
                if (modalid == undefined) {
                    $ummu.views.modal.fullscreen("#modal_form #modal_dialog");
                } else {
                    $ummu.views.modal.fullscreen("#" + modalid + " #modal_dialog");
                }
            })

            $(".ummu-nav .nav-tabs .nav-link").on("click", function () {
                var nav_tab_id = $(this).attr("id");
                localStorage.setItem("nav_tab_id", nav_tab_id);
                $ummu.vars.nav_tab_id = nav_tab_id;

                console.log('nav-tabs ' + nav_tab_id + ' click');
                if (typeof app.controllers.on_navTab_click !== "undefined") {
                    console.log('function app.controllers.on_navTab_click is OK.');
                    app.controllers.on_navTab_click(nav_tab_id);
                } else {
                    console.log('plese create function app.controllers.on_navTab_click.');
                }
            })

            $(".ummu-nav-child .nav-tabs .nav-link").on("click", function () {
                var nav_child_tab_id = $(this).attr("id");
                localStorage.setItem("nav_child_tab_id", nav_child_tab_id);
                $ummu.vars.nav_child_tab_id = nav_child_tab_id;

                console.log('nav-child-tabs click');
                if (typeof app.controllers.on_navTab_click !== "undefined") {
                    console.log('function app.controllers.on_navTab_click is OK.');
                    app.controllers.on_navTab_click(nav_child_tab_id);
                } else {
                    console.log('plese create function app.controllers.on_navTab_click.');
                }
            })

            $(".btn-add-to-list").on("click", function () {
                if ($ummu.vars.index == null) {
                    $ummu.vars.index = 0;
                } else {
                    $ummu.vars.index = $ummu.vars.index + 1;
                }

                var dataInputID = $(this).attr("data-inputid");
                $ummu.vars.element_id = dataInputID + "_list";
                var tVal = $("#" + dataInputID).val();
                var text =
                    '<li class="list-group-item d-flex justify-content-between align-items-center" style="padding:0px 0px 0px 10px;" id="index' +
                    $ummu.vars.index +
                    '">' +
                    '<span class="list-group-item-text">' +
                    tVal +
                    "</span>" +
                    '<button type="button" class="btn btn-sm btn-outline-danger" onclick="$ummu.func.remove_element_by_index(' +
                    $ummu.vars.index +
                    ');"><i class="fas fa-trash-alt"></i></button>' +
                    "</li>";
                if (tVal) {
                    $("#" + dataInputID + "_list").append(text);
                }
                $("#" + dataInputID).val("");

                // console.log(text)
            })

            $(".ummubtn-showmodal-listdata").on("click", function () {
                app.controllers.on_show_modal($(this).attr("id"));

                // call to dorbitt_lib/src/Gviews/partials/modal/list_data.php
                $("#modal_list_datatable").modal("show");
            })

            $(".ummu-page #btn_generate_password").on("click", function () {
                $ummu.encrypter.generatePassword($(this).data('inputid'));
            })

            $(".show-left-modal").on('click', function () {
                var modalTitle = $(this).data('modaltitle');
                var inputId = $(this).data('inputid');
                $("#modal_listData .modal-title span").html(modalTitle);
                $("#modal_listData").modal("show");

                if (typeof app.controllers.on_showLeftModal !== "undefined") {
                    console.log('function app.controllers.on_showLeftModal is OK.');
                    app.controllers.on_showLeftModal(inputId);
                } else {
                    console.log('plese create function app.controllers.on_showLeftModal.');
                }
            })

            $('.custom-file-input').on('change', function() {
                // Ambil nama file saja dari path lengkap
                let fileName = $(this).val().split('\\').pop();
                
                // Ubah teks pada label di sebelahnya
                $(this).next('.custom-file-label').addClass("selected").html(fileName);
            })

            // $(".canvasjs-chart-credit").html('canvas.omdoo.id')
            // var _0x4d12=["\x2E\x75\x6D\x6D\x75\x2D\x61\x75\x74\x68\x20\x2E\x66\x6F\x6F\x74\x65\x72\x2D\x74\x65\x78\x74\x20\x73\x70\x61\x6E","","\x68\x74\x6D\x6C","\x41\x6C\x69\x73\x61\x74\x75\x20\x44\x67\x69\x74\x69\x61\x6C\x20\x54\x65\x6B\x6E\x6F\x6C\x6F\x67\x69\x2E\x20\x41\x6C\x6C\x20\x52\x69\x67\x68\x74\x73\x20\x52\x65\x73\x65\x72\x76\x65\x64\x2E"];$(_0x4d12[0])[_0x4d12[2]](_0x4d12[1])[_0x4d12[2]](_0x4d12[3]);
            $(".ummu-auth .footer-text span").html('').html('Alisatu Dgitial Teknologi. All Rights Reserved.')

            $('[data-toggle="tooltip"]').tooltip()

            if (typeof bsCustomFileInput !== 'undefined' && bsCustomFileInput == 'textpage') {
                bsCustomFileInput.init();
            }

            // $(document).on('click', '.ummu-clear-input', function() {
            //     const id = $(this).attr('for');
            //     if (!id) return;
            //     const $el = $('#' + id);
            //     if ($el.is('input, textarea')) $el.val('');
            //     else if ($el.is('select')) $el.prop('selectedIndex', 0);
            //     else $el.empty();
            //     $el.trigger('change').trigger('input');
            // });

            $('#form_filter #btn_clear_filter').on('click', function() {
                $ummu.views.clearFilter();

                console.log('clearFilter click');
                if (typeof app.controllers.clearFilter !== "undefined") {
                    console.log('function app.controllers.clearFilter is OK.');
                    app.controllers.clearFilter();
                } else {
                    console.log('plese create function app.controllers.clearFilter.');
                }
            })

            $('.ummu-close-modal').on('click', function(){
                var elId = $(this).attr('for');

                $(`#${elId}`).modal('hide');
            })

            $(document).on('click', '.ummu-clear-input', function() {
                const targetId = $(this).attr('for');
                if (!targetId) return;

                const $el = $('#' + targetId);
                if (!$el.length) return;

                $el.attr('data-id', '')
                    .data('id', '')
                    .removeData('id')
                    .removeAttr('data-id');

                // Kosongkan value-nya juga (opsional, tergantung kebutuhan)
                if ($el.is('input, textarea')) {
                    $el.val('');
                } else if ($el.is('select')) {
                    $el.prop('selectedIndex', 0);
                } else {
                    $el.empty();
                }

                // Trigger event
                $el.trigger('change').trigger('input');
            });
            
            $(document).on("click", ".btn-in-modal", function () {
                var id = $(this).attr("id");

                if (id == "modal_btn_save") {
                    if (typeof app.controllers.create !== "undefined") {
                        console.log('function app.controllers.create is OK.');
                        app.controllers.create();
                    } else {
                        console.log('plese create function app.controllers.create.');
                    }
                }

                if (id == "modal_btn_update") {
                    if (typeof app.controllers.update !== "undefined") {
                        console.log('function app.controllers.update is OK.');
                        app.controllers.update();
                    } else {
                        console.log('plese update function app.controllers.update.');
                    }
                }

                if (id == "modal_btn_save_and_next") {
                    if (typeof app.controllers.save_and_next !== "undefined") {
                        console.log('function app.controllers.save_and_next is OK.');
                        app.controllers.save_and_next();
                    } else {
                        console.log('plese save_and_next function app.controllers.save_and_next.');
                    }
                }

                if (id == "modal_btn_back") {
                    if (typeof app.controllers.back !== "undefined") {
                        console.log('function app.controllers.back is OK.');
                        app.controllers.back();
                    } else {
                        console.log('plese back function app.controllers.back.');
                    }
                }

                if (id == "modal_btn_delete") {
                    if (typeof app.controllers.delete !== "undefined") {
                        console.log('function app.controllers.delete is OK.');
                        app.controllers.delete();
                    } else {
                        console.log('plese delete function app.controllers.delete.');
                    }
                }

                $(".canvasjs-chart-credit").html('canvas.omdoo.id')
            });

            $(document).on('click', '.btn-toggle-password', function () {
                var $input = $(`#${$(this).attr('for-input')}`);
                var $icon = $(`#${$(this).attr('for-icon')}`);
                var isPwd = $input.attr('type') === 'password';

                $input.attr('type', isPwd ? 'text' : 'password');
                $icon.toggleClass('fa-eye', !isPwd).toggleClass('fa-eye-slash', isPwd);
                $(this).attr('title', isPwd ? 'Sembunyikan password' : 'Tampilkan password');
            });
        },

        datepicker: function() {
            if (typeof jQuery.fn.datepicker !== "undefined") {
                $(".datepicker000").datepicker({
                    changeMonth: true, // Enables the month dropdown
                    changeYear: true, // Enables the year dropdown
                    dateFormat: "yy-mm-dd",
                    uiLibrary: "bootstrap4",
                    modal: true,
                    header: true,
                    footer: true,
                    showButtonPanel: true,
                });

                $(".ummu-datepicker").datepicker({
                    changeMonth: true, // Enables the month dropdown
                    changeYear: true, // Enables the year dropdown
                    dateFormat: "yy-mm-dd",
                    uiLibrary: "bootstrap4",
                    modal: true,
                    header: true,
                    footer: true,
                    showButtonPanel: true,

                    beforeShow: function (input, inst) {
                        $(inst.dpDiv).removeClass('hide-calendar hide-month');
                    },
                });

                $('.ummu-weekpicker').datepicker({
                    showOtherMonths: true,
                    selectOtherMonths: true,
                    showWeek: true, // Menampilkan nomor minggu di samping
                    firstDay: 1,    // Minggu dimulai hari Senin
                    onSelect: function (dateText, inst) {
                        var date = $(this).datepicker('getDate');
                        startDate = new Date(date.getFullYear(), date.getMonth(), date.getDate() - date.getDay() + 1);
                        endDate = new Date(date.getFullYear(), date.getMonth(), date.getDate() - date.getDay() + 7);

                        var dateFormat = 'dd/mm/yy';
                        var displayString = $.datepicker.formatDate(dateFormat, startDate) +
                            " - " +
                            $.datepicker.formatDate(dateFormat, endDate);

                        $(this).val(displayString);
                        selectCurrentWeek();
                    },
                    beforeShow: function () {
                        selectCurrentWeek();
                    },
                    beforeShowDay: function (date) {
                        var cssClass = '';
                        if (date >= startDate && date <= endDate) {
                            cssClass = 'ui-state-active';
                        }
                        return [true, cssClass];
                    },
                    onChangeMonthYear: function (year, month, inst) {
                        selectCurrentWeek();
                    }
                });

                $('.ummu-monthpicker').datepicker({
                    changeMonth: true, // Aktifka ganti bulan
                    changeYear: true,   // Aktifkan ganti tahun
                    showButtonPanel: true,
                    dateFormat: 'yy-mm',   // Format output hanya tahun

                    // Fungsi ini berjalan sesaat sebelum datepicker muncul
                    beforeShow: function (input, inst) {
                        $(inst.dpDiv).addClass('hide-calendar').removeClass('hide-month');
                    },

                    // Logika saat tombol 'Done' atau picker ditutup
                    onClose: function (dateText, inst) {
                        var month = $("#ui-datepicker-div .ui-datepicker-month :selected").val();
                        var year = $("#ui-datepicker-div .ui-datepicker-year :selected").val();
                        $(this).datepicker('setDate', new Date(year, month, 1));
                    }
                });

                $('.ummu-yearpicker').datepicker({
                    changeMonth: false, // Matikan ganti bulan
                    changeYear: true,   // Aktifkan ganti tahun
                    showButtonPanel: true,
                    dateFormat: 'yy',   // Format output hanya tahun

                    // Fungsi ini berjalan sesaat sebelum datepicker muncul
                    beforeShow: function (input, inst) {
                        $(inst.dpDiv).addClass('hide-calendar hide-month');
                    },

                    // Logika saat jendela picker ditutup
                    onClose: function (dateText, inst) {
                        var year = $("#ui-datepicker-div .ui-datepicker-year :selected").val();
                        $(this).datepicker('setDate', new Date(year, 0, 1));
                    }
                });


                // 1. Hitung tanggal hari ini
                const today = new Date();

                // 2. Maksimal umur 60 tahun -> Batas tanggal lahir TERPaling TUA (minDate)
                // Mengambil tanggal hari ini, lalu dikurangi 60 tahun
                const minBirthDate = new Date(today.getFullYear() - 80, today.getMonth(), today.getDate());

                // 3. Minimal umur 18 tahun -> Batas tanggal lahir TERPaling MUDA (maxDate)
                // Mengambil tanggal hari ini, lalu dikurangi 18 tahun
                const maxBirthDate = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());

                // 4. Hitung range tahun untuk dropdown (misal: 1966 sampai 2011)
                const startYear = minBirthDate.getFullYear();
                const endYear = maxBirthDate.getFullYear();

                // Inisialisasi Datepicker
                $(".ummu-birth-datepicker").datepicker({
                    changeMonth: true,
                    changeYear: true,
                    dateFormat: "yy-mm-dd",
                    
                    // Batas minimum dan maksimum tanggal yang bisa dipilih
                    minDate: minBirthDate,  // Paling tua: 60 tahun lalu
                    maxDate: maxBirthDate,  // Paling muda: 15 tahun lalu
                    
                    // Batas pilihan tahun pada dropdown agar rapi
                    yearRange: `${startYear}:${endYear}`,
                    
                    showButtonPanel: false,

                    // Event ini berjalan otomatis setiap kali tanggal selesai dipilih
                    onSelect: function (dateText) {
                        const age = $ummu.date.hitungUmur(dateText);
                        
                        // 4. Tampilkan hasilnya ke elemen HTML
                        $("#info-umur").html(`<strong class="mr-1">Usia:</strong>${age} Tahun`);
                    },

                    beforeShow: function (input, inst) {
                        $(inst.dpDiv).removeClass('hide-calendar hide-month');
                    }
                });
            };

            $(".ummu-datepicker").change(function () {
                var element_id = $(this).attr("id");
                console.log('class ummu-datepicker is change OK.');
                if (typeof app.controllers.change_ummu_datepicker !== "undefined") {
                    console.log('function app.controllers.navtab2.show_by_status_open is OK.');
                    app.controllers.change_ummu_datepicker(element_id);
                } else {
                    console.log('plese create function app.controllers.change_ummu_datepicker.');
                }
            });

            $(".btn-show-datepicker").on("click", function () {
                $("#" + $(this).data('inputid')).datepicker("show");
            })

            $(".btn-show-monthpicker").on("click", function () {
                $("#" + $(this).data('inputid')).datepicker("show");
            })

            $(".btn-show-yearpicker").on("click", function () {
                $("#" + $(this).data('inputid')).datepicker("show");
            })

            $("#btn_show_datepicker").on("click", function () {
                $("#" + $(this).data('inputid')).datepicker("show");
            })

            $("#btn_get_data").on('click', function () {
                console.log('btn get data');
                if (typeof app.controllers.on_btn_get_data_click !== "undefined") {
                    console.log('function app.controllers.on_btn_get_data_click is OK.');
                    app.controllers.on_btn_get_data_click();
                } else {
                    console.log('plese create function app.controllers.on_btn_get_data_click.');
                }
            })

            $("#btn_get_data_by_date").on('click', function () {
                console.log('btn get data');
                if (typeof app.controllers.on_btn_get_data_by_date_click !== "undefined") {
                    console.log('function app.controllers.on_btn_get_data_by_date_click is OK.');
                    app.controllers.on_btn_get_data_by_date_click();
                } else {
                    console.log('plese create function app.controllers.on_btn_get_data_by_date_click.');
                }
            })

            $("#btn_get_data_monthly").on('click', function () {
                console.log('btn get data');
                if (typeof app.controllers.on_btn_get_data_by_month_click !== "undefined") {
                    console.log('function app.controllers.on_btn_get_data_by_month_click is OK.');
                    app.controllers.on_btn_get_data_by_month_click();
                } else {
                    console.log('plese create function app.controllers.on_btn_get_data_by_month_click.');
                }
            })

            $("#btn_get_data_yearly").on('click', function () {
                console.log('btn get data');
                if (typeof app.controllers.on_btn_get_data_by_year_click !== "undefined") {
                    console.log('function app.controllers.on_btn_get_data_by_year_click is OK.');
                    app.controllers.on_btn_get_data_by_year_click();
                } else {
                    console.log('plese create function app.controllers.on_btn_get_data_by_date_click.');
                }
            })

            $(".btn-show-date").on("click", function () {
                var id = $(this).data("inputid");

                $("#" + id).datepicker("show");
            })

            $(".btn-show-time").on("click", function (e) {
                var id = $(this).data("inputid");

                e.stopPropagation();
                $("#" + id).clockpicker("show");
            })

            $(".ummu-datepicker-default-from").val($ummu.vars.newDate.getFullYear() + '-' + String($ummu.vars.newDate.getMonth() + 1).padStart(2, '0') + '-01');
            
            $(".ummu-datepicker-default-to").val($ummu.vars.newDate.getFullYear() + '-' + String($ummu.vars.newDate.getMonth() + 1).padStart(2, '0') + '-' + String($ummu.vars.newDate.getDate()).padStart(2, '0'));
        },

        clockpicker: function() {
            if (typeof jQuery.fn.clockpicker !== "undefined") {
                $(".clockpicker").clockpicker({
                    // placement: 'top',
                    autoclose: true,
                    align: "left",
                    donetext: "Done",
                    default: "now",
                });

                $(".ummu-clockpicker").clockpicker({
                    // placement: 'top',
                    autoclose: true,
                    align: "left",
                    donetext: "Done",
                    default: "now",
                });
            };
        },

        sumernote: function() {
            if (typeof jQuery.fn.summernote !== "undefined") {
                $('#modal_form').on('shown.bs.modal', function () {
                    $('.ummu-summernote-onModal').summernote({
                        // airMode: true,
                        dialogsInBody: true,
                        // minHeight: 150,
                        //set editable area's height
                        height: 150,
                        // codemirror options
                        codemirror: {
                            theme: 'monokai'
                        }
                    });
                });
            };
        },

        dataTables: function() {
            $('#is_localstorage').on('change', function() {
                if ($(this).is(':checked')) {
                    localStorage.setItem('isDataLocalStorage', true);
                    $("#info_localStorage_true").removeClass("collapse")
                }else{
                    localStorage.removeItem('isDataLocalStorage');
                    $("#info_localStorage_true").addClass("collapse")
                }
            });

            $("#dt_autoGetData").on('change', function() {
                if ($(this).is(':checked')) {
                    localStorage.setItem('isAutoGetDataonTable', true);
                }else{
                    localStorage.removeItem('isAutoGetDataonTable');
                }
            });

            $("#is_dtServerSide").on('change', function() {
                if ($(this).is(':checked')) {
                    localStorage.setItem(`${$ummu.vars.module_kode}_isDtServerSide`, true);
                }else{
                    localStorage.removeItem(`${$ummu.vars.module_kode}_isDtServerSide`);
                }
            });

            $("#is_tableSmall").on('change', function() {
                if ($(this).is(':checked')) {
                    localStorage.setItem('is_tableSmall', true);
                    $ummu.dt.layout.table_sm(true)
                }else{
                    localStorage.removeItem('is_tableSmall');
                    $ummu.dt.layout.table_sm(false)
                }
            });

            if (localStorage.getItem("isDataLocalStorage") == 'true') {
                $("#info_localStorage_true").removeClass("collapse")
            }else{
                $("#info_localStorage_true").addClass("collapse")
            }

            if (localStorage.getItem("is_tableSmall") == 'true') {
                $ummu.dt.layout.table_sm(true)
                $('#is_tableSmall').prop('checked', true)
            }else{
                $ummu.dt.layout.table_sm(false)
                $('#is_tableSmall').prop('checked', false)
            }
        },

        mygallery: function() {
            $ummu.gallery.button()

            $ummu.mygallery.autoload()
            $ummu.mygallery.photos.btn_mygallery_photos_submit_on_modal()
            $ummu.mygallery.files.btn_mygallery_files_submit_on_modal()

            $ummu.events.gallery.btn_show_gallery()
        },

        files: function() {
            $ummu.files.load()
        },

        pageViewType: function() {
            $(".btn_col_size_3").on("click", function () {
                var element_id = this.id
                var element_id4 = $(this).parents().eq(4).attr('id')

                if ($("#" + element_id4 + " .ummu-view-type").hasClass("col-lg-4") == false) {
                    $("#" + element_id4 + " .ummu-view-type").addClass("col-lg-4")
                    $("#" + element_id4 + " .ummu-view-type").removeClass("col-lg-6 col-lg-12")
                }

                if (typeof app.events.on_btn_view_type !== "undefined") {
                    console.log('function app.events.on_btn_view_type is OK.');
                    app.events.on_btn_view_type(element_id4);
                } else {
                    console.log('plese create function app.events.on_btn_view_type.');
                }
            })
            $(".btn_col_size_2").on("click", function () {
                var element_id = this.id
                var element_id4 = $(this).parents().eq(4).attr('id')

                if ($("#" + element_id4 + " .ummu-view-type").hasClass("col-lg-6") == false) {
                    $("#" + element_id4 + " .ummu-view-type").addClass("col-lg-6")
                    $("#" + element_id4 + " .ummu-view-type").removeClass("col-lg-4 col-lg-12")
                }

                if (typeof app.events.on_btn_view_type !== "undefined") {
                    console.log('function app.events.on_btn_view_type is OK.');
                    app.events.on_btn_view_type(element_id4);
                } else {
                    console.log('plese create function app.events.on_btn_view_type.');
                }
            })
            $(".btn_col_size_1").on("click", function () {
                var element_id = this.id
                var element_id4 = $(this).parents().eq(4).attr('id')

                if ($("#" + element_id4 + " .ummu-view-type").hasClass("col-lg-12") == false) {
                    $("#" + element_id4 + " .ummu-view-type").addClass("col-lg-12")
                    $("#" + element_id4 + " .ummu-view-type").removeClass("col-lg-4 col-lg-6")
                }

                if (typeof app.events.on_btn_view_type !== "undefined") {
                    console.log('function app.events.on_btn_view_type is OK.');
                    app.events.on_btn_view_type(element_id4);
                } else {
                    console.log('plese create function app.events.on_btn_view_type.');
                }
            })
            $(".btn_type_chart").on("click", function () {
                var element_id = this.id
                var element_id4 = $(this).parents().eq(4).attr('id')

                if ($("#" + element_id4 + " .ummu-view-type").hasClass("col-lg-12") == false) {
                    $("#" + element_id4 + " .ummu-view-type").addClass("col-lg-12")
                    $("#" + element_id4 + " .ummu-view-type").removeClass("col-lg-4 col-lg-6")
                }

                if (typeof app.events.on_btn_view_type !== "undefined") {
                    console.log('function app.events.on_btn_view_type is OK.');
                    app.events.on_btn_view_type(element_id4, element_id);
                } else {
                    console.log('plese create function app.events.on_btn_view_type.');
                }
            })
            $(".btn_type_table").on("click", function () {
                var element_id = this.id
                var element_id4 = $(this).parents().eq(4).attr('id')

                if ($("#" + element_id4 + " .ummu-view-type").hasClass("col-lg-12") == false) {
                    $("#" + element_id4 + " .ummu-view-type").addClass("col-lg-12")
                    $("#" + element_id4 + " .ummu-view-type").removeClass("col-lg-4 col-lg-6")
                }

                if (typeof app.events.on_btn_view_type !== "undefined") {
                    console.log('function app.events.on_btn_view_type is OK.');
                    app.events.on_btn_view_type(element_id4, element_id);
                } else {
                    console.log('plese create function app.events.on_btn_view_type.');
                }
            })
        },

        dataLink_localStorage: false,
    },

    routes: {
        mechanic_activity: {
            edit: function (row, index) {
                app.Controllers.edit(row, index);
            },
        },

        auth: {
            username: function () {
                app.Controllers.username();
            },
        },

        toPage: {
            new: function (table_id) {
                $ummu.vars.action = "new";

                console.log('button new')
                if (typeof app.controllers.new !== "undefined") {
                    console.log('function app.controllers.new is OK.');
                    app.controllers.new(table_id);
                } else {
                    console.log('plese create function app.controllers.new');
                }
            },

            save_selected: function (table_id) {
                $ummu.vars.action = "save";

                console.log('button save_selected')
                if (typeof app.controllers.save_selected !== "undefined") {
                    console.log('function app.controllers.save_selected is OK.');
                    app.controllers.save_selected(table_id);
                } else {
                    console.log('plese create function app.controllers.save_selected');
                }
            },

            edit: function (rows) {
                $ummu.vars.row = rows[0];
                $ummu.vars.action = "edit";

                console.log('button edit')
                if (typeof app.controllers.edit !== "undefined") {
                    console.log('function app.controllers.edit is OK.');
                    app.controllers.edit(rows[0]);
                } else {
                    console.log('plese create function app.controllers.edit');
                }
            },

            delete: function (rows) {
                $ummu.vars.rows = rows;
                $ummu.vars.row = rows[0];
                $ummu.vars.action = "delete";

                console.log('button delete')
                if (typeof app.controllers.edit !== "undefined") {
                    console.log('function app.controllers.delete is OK.');
                    app.controllers.delete(rows);
                } else {
                    console.log('plese create function app.controllers.delete');
                }
            },

            delete2: function ($table_id, ids) {
                // $ummu.vars.rows = rows;
                // $ummu.vars.row = rows[0];
                $ummu.vars.action = "delete";

                console.log('button delete')
                if (typeof app.controllers.edit !== "undefined") {
                    console.log('function app.controllers.delete is OK.');
                    app.controllers.delete2($table_id, ids);
                } else {
                    console.log('plese create function app.controllers.delete');
                }
            },

            clickID: function (table_id, row) {
                console.log('click field id on ' + table_id)
                if (typeof app.controllers.clickID !== "undefined") {
                    console.log('function app.controllers.clickID is OK.');
                    app.controllers.clickID(table_id, row);
                } else {
                    console.log('plese create function app.controllers.clickID');
                }
            },

            on_bs_refresh: function (params) {
                console.log('on_bs_refresh click')
                if (typeof app.controllers.on_bs_refresh !== "undefined") {
                    console.log('function app.controllers.on_bs_refresh is OK.');
                    app.controllers.on_bs_refresh(params)
                } else {
                    console.log('plese create function app.controllers.on_bs_refresh');
                }
            },
        }
    },

    vars: {
        response: null,
        response2: null,
        id: null,
        ids: null,
        id_onClick: null,
        id_onCheck: null,
        ids_onCheck: null,
        base_url: null,
        page_url: null,
        page: null,
        action: null,
        class: null,
        location_hash: null,
        error_ids: [],
        page_previous: null,
        errors: [],
        row: null,
        rows: null,
        is_row: null,
        rad_external: 0,
        nav_tab: null,
        nav_tab_id: null,
        nav_child_tab_id: null,
        crud: null,
        crud_name: null,
        module_kode: null,
        site_project_kode: null,
        required_field: [],
        index: null,
        element_id: null,
        arrayqu: [],
        kode: null,
        status_id: null,
        token: null,
        otp: null,
        currentAgent: null,
        agentIs: null,
        platformIs: null,
        last_id: null,
        login_module: null,
        initTable: null,
        initTable2: null,
        parentTableID: null,
        rows_on_getData: null,
        modal_id_show: null,
        modalLeft_table_ListData: null,

        rows_daily: null,
        rows_monthly: null,
        rows_yearly: null,

        msdbToken: localStorage.getItem("msdbToken"),
        urlpath: window.location.href,
        url: new URL(window.location.href),
        urlParams: new URLSearchParams(window.location.search),
        show_col_images: localStorage.getItem("show_col_images"),
        show_col_id: localStorage.getItem("show_col_id"),
        toggle_sidebar: localStorage.getItem("toggle_sidebar"),
        no_image_path: "uploads/no_image.jpg",
        show_data_empty: {
            "status": true,
            "message": "Get data success.",
            "rows": [],
            "total": 0,
            "count": 0
        },

        mode_form: null,
        dataIndex: null,
        woID: null,

        date_start: null,
        date_end: null,

        time_start: null,
        time_end: null,

        min_time: null,
        max_time: null,

        newDate: new Date(),
        fdNow: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
        dNow: new Date().toISOString().slice(0, 10),
        tNow: new Date().toTimeString().slice(0, 8),

        select2: {
            id: null,
            text: null,
            name: null,
            data: null,
            change: null,
            rows: null
        },

        identity: {
            account_id: null,
            nikaryawan: null,
            name: null,

            plant_id: null,
            plant_kode: null,
            plant_name: null,
            plant: null,

            lokasi_temuan_id: null,
            site_project_kode: null,
            site_project_kode2: null,
            site_project_name: null,
            site_project: null,
        },

        account: {
            id: null,
            role: null,
            level_id: null,
        },

        employee: {
            id: null,
            nik: null,
            jabatan: null,
            level: null,
            department: null,
            site: null,
        },

        dismod: {
            id: null,
        },

        enmod: {
            id: null,
        },

        dt: {
            init: null,
            new: null,
            nth_child_onclick: null,
            row: null,
            rows: null
        },

        hcm: {
            payroll: {
                gapok: null,
                rapel_gaji: null,
                lain_lain: null,
                insentif_produksi: null,
                insentif_kehadiran: null,
                tj_kesetaraan: null,
                tj_acting: null,
                potongan_jamsostek_jht: null,
                potongan_jamsostek_jp: null,
                potongan_kasbon: null,
                potongan_tiket: null,
                total_tunjangan: null,
                total_potongan: null,
                gaji_bruto: null,
                gaji_netto: null,
                saldo_kasbon: null,
                qrcode: null,

                payslip: {
                    show: {
                        periode_id: null,
                        row: null
                    },

                    pdf: {
                        periode_id: null,
                        url: null
                    }
                }
            },
        },

        safety: {
            hazard_report: {
                data: null,
                document_number: null,
            },
        },

        file: {
            // formData: new FormData().append("file_upload",$("#file_upload")[0].files[0]),
            // $ummu.vars.file.formData.append("file_description", $("#file_description").val()),
        },

        select_option: {
            on_change: null,
        },

        mining: {
            rowsModif: null,
            rowsData: null,
            timeAll: [],
            timeD: [],
            timeN: [],
            timeShift: null,
        },

        listData: {
            rows: null,
            selectID: null,
            selectKode: null,
        },

        formData: new FormData(),
    },

    events: {
        initTable: function () {
            // $table.bootstrapTable({
            //     locale: 'en-US',
            // })
            // $table.on('check.bs.table uncheck.bs.table check-all.bs.table uncheck-all.bs.table', function () {
            //     $remove.prop('disabled', !$table.bootstrapTable('getSelections').length);
            //     // save your data, here just save the current page
            //     seldata: dataections = $globFunc.getIdSelections();
            // })
            // $table.on('all.bs.table', function (e, name, args) {
            //     console.log(name, args)
            // })
            // $remove.click(function () {
            //     $('#btn_multiple_delete').attr('onclick','Routes.multiple_delete();')
            //     $('#modal_confirmation_multiple_delete').modal('show')
            // })
        },

        onChangeFileGalleryUpload: function () {
            $("#file_upload").change(function () {
                var $id = $("#upload_img_thumbnail");
                var $filename = $(this)[0].files[0].name;
                var reader = new FileReader();
                reader.onload = function (e) {
                    $($id).attr("src", e.target.result);
                    // alert(e.target.result)
                    $ummu.upload.filename = $filename;
                };
                reader.readAsDataURL($(this)[0].files[0]);
            });
        },

        // onChange: {
        // checkBox: function() {
        // // $("#proyektor").change(function() {
        // //     if(this.checked) {
        // //         globalVars.proyektor = 1
        // //     }else{
        // //         globalVars.proyektor = 0
        // //     }
        // // });
        // },

        // selectOption: function() {
        // $('#gedung').change(function() {
        // var maxNum = $(this).find(':selected').attr('data-lantai');
        // $('#lantai').val("");
        // $('#lantai').attr('max',maxNum);
        // });
        // }
        // },

        // onClick: {
        // dorbittButton: function() {
        // $('#btn_clear_form').click(function(){
        // app.Views.kosongkanForm();
        // })

        // $('#hapus_foto').click(function() {
        // $ummu.upload.ids = [];
        // $ummu.upload.filenames = [];
        // app.Views.defautlFotoRuangan();
        // })

        // $('#new').click(function() {
        // $ummu.upload.ids = [];
        // $ummu.upload.filenames = [];
        // app.Views.defautlFotoRuangan();
        // })
        // }
        // }

        onClick: {
            dorbittButton: function () {
                $("#btn_show_password").click(function () {
                    var type = $("#password").attr("type");
                    if (type == "password") {
                        $("#btn_show_password").html(
                            '<i class="bi bi-eye-slash-fill"></i>'
                        );
                        $("#password").attr("type", "text");
                    } else {
                        $("#btn_show_password").html('<i class="bi bi-eye-fill"></i>');
                        $("#password").attr("type", "password");
                    }
                });

                $("#message_modal_close").on("click", function () {
                    $("#message_modal").modal("hide");
                });

                $("#btn_endis").click(function () {
                    $("#password").val("");
                    if ($("#password").is(":disabled")) {
                        $("#password").removeAttr("disabled");
                        $("#trash_icon").show();
                        $("#pencil_icon").hide();
                    } else {
                        $("#password").attr("disabled", "disabled");
                        $("#trash_icon").hide();
                        $("#pencil_icon").show();
                    }
                });

                $("#btn_modal_max").on("click", function () {
                    var el = $("#modal_dialog");
                    var hasClass = el.hasClass("modal-lg");
                    // console.log(hasClass)

                    if (hasClass == true) {
                        el.removeClass("modal-lg");
                        el.addClass("modal-fullscreen");
                    } else {
                        el.removeClass("modal-fullscreen");
                        el.addClass("modal-lg");
                    }
                });

                // $('#dorbitt_open_gallery').click(function() {
                //     var dataImage = $(this).attr('data-image');
                //     $ummu.upload.show_gallery();
                //     $('#modal_gallery').modal('show');
                //     // $ummu.upload.input_id = input_id;
                //     // $ummu.upload.image_id = image_id;
                // })

                // $('#dorbitt_open_gallery2').click(function() {
                //     var dataImage = $(this).attr('data-image');
                //     $ummu.upload.show_gallery2();
                //     $('#modal_gallery').modal('show');
                //     // $ummu.upload.input_id = input_id;
                //     // $ummu.upload.image_id = image_id;
                // })

                // $('#btn_select_file').click(function() {
                //     var ids = [];
                //     var filenames = [];
                //     $('.dorbitt_checkbox_image_gallery:checked').each(function() {
                //         var id = $(this).attr('id');
                //         var filename = $(this).data('name');

                //         ids.push(parseInt(id));
                //         filenames.push(filename)
                //         // console.log(filename)
                //     });

                //     $ummu.upload.ids = ids;
                //     $ummu.upload.filenames = filenames;

                //     app.Views.set_gallery_selected_to_img(filenames)

                //     $('#modal_gallery').modal('hide');
                //     // console.log(ids)
                // })

                $("#dorbitt_tabs .nav-tabs .nav-link").click(function () {
                    var urlhash = $(this).attr("data-bs-target");
                    window.location.hash = urlhash;
                    // console.log(urlhash)
                    // document.cookie = urlhash;
                    Cookies.set("urlhash", urlhash);
                });

                $("#btn_approved_list").on("click", function () {
                    $("#modal_approved_list").modal("show");
                });

                $("#update_profile").on("click", function () {
                    app.Controllers.update_profile();
                });

                $(".module-category").on("click", function () {
                    // console.log($(this).val());
                    localStorage.category_id = $(this).data("value");
                    var toUrl =
                        $base_url +
                        "admin/session/module_category/" +
                        $(this).data("value");
                    // $ummu.vars.page_previous = toUrl;
                    console.log(toUrl);
                    window.location.href =
                        $base_url +
                        "admin/session/module_category/" +
                        $(this).data("value");
                });

                $(".dorbitt-login-area #btn_next").on("click", function () {
                    var username = $("#username").val();
                    var msdb = $("#msdb").val();
                    if (username == "" || username == null) {
                        $("#alert").html(
                            '<div class="alert alert-danger">Username required.</div'
                        );
                    } else if (msdb == "" || msdb == null) {
                        $("#alert").html(
                            '<div class="alert alert-danger">Company required.</div'
                        );
                    } else {
                        $(this).addClass("disabled");
                        $ummu.routes.auth.username();
                    }
                });
            },
            escmButton: function () {
                $("#submit").on("click", function () {
                    var msdb = $("#msdb").val();
                    localStorage.msdbToken = msdb;
                    // console.log(msdb);
                });
            },
        },

        onChange: {
            dorbittCheckBox: function () {
                $(".dorbitt_checkbox").change(function () {
                    var element_id = $(this).attr("id");
                    if (this.checked) {
                        eval("globalVars." + element_id + " = 1");
                    } else {
                        eval("globalVars." + element_id + " = 0");
                    }
                });
            },

            dorbittInput: function () {
                // // Pindah ke events => onChangeFileGalleryUpload
                // $('#file_upload').change(function() {
                // var $id = $('#upload_img_thumbnail');
                // var $filename = $(this)[0].files[0].name;
                // var reader = new FileReader();
                // reader.onload = function (e) {
                // $($id).attr('src', e.target.result);
                // alert(e.target.result)
                // $ummu.upload.filename = $filename;
                // };
                // reader.readAsDataURL($(this)[0].files[0]);
                // })
            },

            dorbittRadio: function () {
                $(".dorbitt-header #rad_approve").on("change", function () {
                    $ummu.views.approval.status_detail(1);
                });

                $(".dorbitt-header #rad_pending").on("change", function () {
                    $ummu.views.approval.status_detail(3);
                });

                $(".dorbitt-header #rad_reject").on("change", function () {
                    $ummu.views.approval.status_detail(2);
                });

                $("#rad_internal").on("change", function () {
                    $ummu.vars.rad_external = 0;
                });

                $("#rad_external").on("change", function () {
                    $ummu.vars.rad_external = 1;
                });
            },

            // rmChkDetApp: function() {
            //     // var radioApproveOnHeader = $('.dorbitt-detail .rad-approve, .dorbitt-detail .rad-pending, .dorbitt-detail .rad-reject');
            //     $('.dorbitt-detail .rad-approve').attr('checked', false);
            //     $('.dorbitt-detail .rad-pending').attr('checked', false);
            //     $('.dorbitt-detail .rad-reject').attr('checked', false);
            // }

            selectOption: function () {
                // $('#gedung').change(function() {
                //     var maxNum = $(this).find(':selected').attr('data-lantai');
                //     $('#lantai').val("");
                //     $('#lantai').attr('max',maxNum);
                // });
                // $('#module_category').on('click', function() {
                //     // console.log($(this).val());
                //     localStorage.category_id = $(this).data('value');
                //     var toUrl = $base_url + 'admin/session/module_category/' + $(this).data('value');
                //     // $ummu.vars.page_previous = toUrl;
                //     console.log(toUrl);
                //     window.location.href = $base_url + 'admin/session/module_category/' + $(this).data('value');
                // });
            },

            inputFile_onChange_fileUpload: function () {
                $("#file_upload").change(function () {
                    console.log("$ummu.events.onChange.inputFile_onChange_fileUpload() is running");
                    var $id = $("#upload_img_thumbnail");
                    var $filename = $(this)[0].files[0].name;
                    var reader = new FileReader();
                    reader.onload = function (e) {
                        $($id).attr("src", e.target.result);
                        // alert(e.target.result)
                        $ummu.upload.filename = $filename;
                    };
                    reader.readAsDataURL($(this)[0].files[0]);
                });
            },
        },

        gallery: {
            btn_show_gallery: function () {
                $(".btn_show_gallery").on("click", function () {
                    $("#modal_gallery").modal("show");
                });
            },

            btn_submit_file_upload: function () {
                $("#btn_submit_file_upload").click(function () {
                    var file = $("#file_upload").val();
                    if (file != "") {
                        $ummu.upload.upload_file_gallery();
                    } else {
                        alert("Silahkan pilih file terlebih dahulu.");
                    }
                });
            },
        },

        form_applicant: function () {
            $("#form_applicant").on("submit", function (event) {
                // alert( "Handler for `submit` called." );
                // $('#modal_loader').modal('show');
                $(this).attr("disabled", true);
                event.preventDefault();
            });
        },

        enter: function (inputID, buttonID) {
            var input = document.getElementById(inputID);
            input.addEventListener("keypress", function (event) {
                if (event.key === "Enter") {
                    event.preventDefault();
                    document.getElementById(buttonID).click();
                }
            });
        },

        nav_tabs: function () {
            $("nav #nav-tab .nav-link").on("click", function () {
                var id = $(this).attr("id");
                console.log(id);
            });
        },

        btn: {
            toggle_sidebar: function () {
                $(".toggle-sidebar-btn").on("click", function () {
                    $ummu.ls.toggle_sidebar();
                });
            },
        },
    },

    helpers: {
        currency: {
            // format number to US dollar
            // format number 1234567 to 1,234,567.00
            us: function (data) {
                let USDollar = new Intl.NumberFormat("en-US", {
                    minimumFractionDigits: 2,
                    // style: 'currency',
                    // currency: ' ',
                });

                return USDollar.format(data);
            },

            us_dig: function (data, dig = 0) {
                let USDollar = new Intl.NumberFormat("en-US", {
                    minimumFractionDigits: dig,
                    // style: 'currency',
                    // currency: ' ',
                });

                return USDollar.format(data);
            },

            // format number 1234567 to 1.234.567,00
            id: function (data) {
                // let USDollar = new Intl.NumberFormat('en-US', {
                //     minimumFractionDigits: 2,
                //     // style: 'currency',
                //     // currency: ' ',
                // });

                return new Intl.NumberFormat("id-ID", {
                    minimumFractionDigits: 2,
                    // style: "currency",
                    // currency: "IDR"
                }).format(data);

                // return USDollar.format(data);
            },

            // format number 1234567 to Rp. 1.234.567,00
            id2: function (data) {
                return new Intl.NumberFormat("id-ID", {
                    style: "currency",
                    currency: "IDR",
                }).format(data);

                // return USDollar.format(data);
            },

            // // format number to British pounds
            // let pounds = Intl.NumberFormat('en-GB', {
            //     style: 'currency',
            //     currency: 'GBP',
            // });

            // // format number to Indian rupee
            // let rupee = new Intl.NumberFormat('en-IN', {
            //     style: 'currency',
            //     currency: 'INR',
            // });

            // // format number to Euro
            // let euro = Intl.NumberFormat('en-DE', {
            //     style: 'currency',
            //     currency: 'EUR',
            // });
        },

        formatTotalPrice: function (data) {
            var field = this.field;
            return (
                "$" +
                data
                    .map(function (row) {
                        return +row[field].substring(1);
                    })
                    .reduce(function (sum, i) {
                        return sum + i;
                    }, 0)
            );
        },

        operateFormatter: function () {
            return [
                // '<a class="like" href="javascript:void(0)" title="Like">',
                //     '<i class="fa fa-heart"></i>',
                // '</a>  ',
                // '<a href="#" id="add" class="remove" data-bs-toggle="modal" data-bs-target="#modal_confirmation">',
                //     '<i class="fa fa-trash"></i>',
                // '</a>   ',
                '<a class="remove" href="javascript:void(0)" title="Remove">',
                '<i class="fa fa-trash"></i>',
                "</a>  ",
                '<a class="edit" href="javascript:void(0)" title="Edit">',
                '<i class="fas fa-edit"></i>',
                "</a>",
            ];
        },

        detailFormatter: function (index, row) {
            var html = [];
            $.each(row, function (key, value) {
                html.push("<p><b>" + key + ":</b> " + value + "</p>");
            });
            return html;
        },

        responseHandler: function (res) {
            $.each(res.rows, function (i, row) {
                row.state = $.inArray(row.id, selections) !== -1;
            });
            return res;
        },

        gedungFormatter: function (index, row) {
            var html = row.kode + " | " + row.name;
            return html;
        },

        rekeningFormatter: function (angka) {
            var number_string = angka.replace(/[^,\d]/g, "").toString(),
                split = number_string.split(","),
                sisa = split[0].length % 3,
                angka_hasil = split[0].substr(0, sisa),
                ribuan = split[0].substr(sisa).match(/\d{3}/gi);

            // tambahkan titik jika yang di input sudah menjadi angka ribuan
            if (ribuan) {
                separator = sisa ? "-" : "";
                angka_hasil += separator + ribuan.join("-");
            }

            angka_hasil =
                split[1] != undefined ? angka_hasil + "," + split[1] : angka_hasil;
            return angka_hasil;
        },

        companyNameFormatter: function (index, row) {
            var html = '<span class="text-muted">' + row.company_name + "</span>";
            return html;
        },

        renderComplexHeader: function(tableId, columns) {
            let row1 = '<tr>';
            let row2 = '<tr>';
            let processedGroups = [];

            columns.forEach((col) => {
                if (col.rowspan) {
                    // Kolom tunggal yang memanjang ke bawah (rowspan 2)
                    row1 += `<th rowspan="2" class="align-middle text-center">${col.title || ''}</th>`;
                } else if (col.group) {
                    // Jika kolom ini bagian dari grup (colspan)
                    if (!processedGroups.includes(col.group)) {
                        // Hitung ada berapa kolom yang memiliki nama grup yang sama
                        let groupSize = columns.filter(c => c.group === col.group).length;
                        row1 += `<th colspan="${groupSize}" class="text-center">${col.group}</th>`;
                        processedGroups.push(col.group);
                    }
                    // Masukkan judul kolom aslinya ke baris kedua
                    row2 += `<th class="text-center">${col.title}</th>`;
                }
            });

            row1 += '</tr>';
            row2 += '</tr>';

            // Suntikkan ke dalam tabel
            // $(`${tableId} thead`).html(row1 + row2);
            $(tableId).find('thead').html(row1 + row2);
        },

        miningShiftDefault: {
            all: function () {
                return [
                    "06:00 - 07:00",
                    "07:00 - 08:00",
                    "08:00 - 09:00",
                    "09:00 - 10:00",
                    "10:00 - 11:00",
                    "11:00 - 12:00",
                    "12:00 - 13:00",
                    "13:00 - 14:00",
                    "14:00 - 15:00",
                    "15:00 - 16:00",
                    "16:00 - 17:00",
                    "17:00 - 18:00",

                    "18:00 - 19:00",
                    "19:00 - 20:00",
                    "20:00 - 21:00",
                    "21:00 - 22:00",
                    "22:00 - 23:00",
                    "23:00 - 00:00",
                    "00:00 - 01:00",
                    "01:00 - 02:00",
                    "02:00 - 03:00",
                    "03:00 - 04:00",
                    "04:00 - 05:00",
                    "05:00 - 06:00",
                ];
            },

            day: function () {
                return [
                    "06:00 - 07:00",
                    "07:00 - 08:00",
                    "08:00 - 09:00",
                    "09:00 - 10:00",
                    "10:00 - 11:00",
                    "11:00 - 12:00",
                    "12:00 - 13:00",
                    "13:00 - 14:00",
                    "14:00 - 15:00",
                    "15:00 - 16:00",
                    "16:00 - 17:00",
                    "17:00 - 18:00",
                ];
            },

            night: function () {
                return [
                    "18:00 - 19:00",
                    "19:00 - 20:00",
                    "20:00 - 21:00",
                    "21:00 - 22:00",
                    "22:00 - 23:00",
                    "23:00 - 00:00",
                    "00:00 - 01:00",
                    "01:00 - 02:00",
                    "02:00 - 03:00",
                    "03:00 - 04:00",
                    "04:00 - 05:00",
                    "05:00 - 06:00",
                ];
            }
        },

        select2: {
            gentext: function (rows) {
                var data = $.map(rows, function (obj) {
                    // replace name with the property used for the text
                    obj.text = obj.text || obj.name;

                    return obj;
                });

                return data;
            },

            gentext2: function (rows) {
                var data = $.map(rows, function (obj) {
                    obj.id = obj.id || obj.act_number;
                    obj.text = obj.text || obj.opr_short_text;

                    return obj;
                });

                return data;
            },

            gentext_siteherp: function (rows) {
                var data = $.map(rows, function (obj) {
                    // replace name with the property used for the text
                    obj.id = obj.id || obj.region_code;
                    obj.text =
                        // replace name with the property used for the text
                        obj.text || obj.region_name + " ( " + obj.region_code + " )";

                    return obj;
                });

                return data;
            },

            gen_item__id_name: function (rows) {
                var data = $.map(rows, function (obj) {
                    obj.id = obj.id || obj.item_id;
                    obj.text = obj.text || obj.item_name + " ( " + obj.item_id + " )";

                    return obj;
                });

                return data;
            },
        },
    },

    controllers: {
        show_data_link: function (dataLink_moduleCode) {
            let lcg = localStorage.getItem("g_" + dataLink_moduleCode)
            // console.log(lcg)

            if ($($tbListDataID).data('init') != dataLink_moduleCode) {
                $tbListDataID.DataTable().destroy();
                $tbListDataID.empty(); // Opsional: bersihkan isi HTML tabel
                $ummu.dt.init_j[dataLink_moduleCode] = null
            }

            if (lcg && $ummu.localStorage.config.init_j == true) {
                if ($ummu.dt.init_j[dataLink_moduleCode] == null) {
                    $ummu.dt.init_j[dataLink_moduleCode] = new DataTable(
                        $tbListDataID, {
                        columns: $ummu.dt.config.v2.columns[dataLink_moduleCode](),
                        data: JSON.parse(lcg).rows,
                        layout: {
                            topStart: {
                                buttons: [
                                    {
                                        extend: "pageLength",
                                        className: "py-1 dt-btn-ummu",
                                        attr: { id: "btn_page_length" },
                                    },
                                    {
                                        text: '<i class="fas fa-sync-alt"></i>',
                                        attr: { id: "btn_reload" },
                                        className: "btn-showall-color py-1 dt-btn-ummu",
                                        action: function (e, dt, node, config) {

                                            // /*Destroy and Re-create*/
                                            $ummu.dt.init_j[dataLink_moduleCode].destroy();
                                            $ummu.dt.show_data_link.create(dataLink_moduleCode)
                                        },
                                    },
                                ],
                            },
                        },
                    });
                } else {
                    $ummu.dt.init_j[dataLink_moduleCode].clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            } else {
                if ($ummu.dt.init_j[dataLink_moduleCode] == null) {
                    $ummu.dt.show_data_link.create(dataLink_moduleCode)
                } else {
                    $ummu.dt.init_j[dataLink_moduleCode].clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            }

            $($tbListDataID).data('init', dataLink_moduleCode);
            $ummu.dt.show_data_link.onClick(dataLink_moduleCode);
        },

        show: function (params) {
            // console.log(params)
            var url = $base_url + "/admin/ruangan/show";
            var ali = $globalAjax.ummu(url, params);
            ali
                .done(function (result) {
                    var response = JSON.parse(result);
                    params.success(response);
                    $globFunc.ch_message(response.message);
                    app.Controllers.show_gedung();
                    app.Controllers.show_roomcateg();
                })
                .fail(function () {
                    // An error occurred
                });
        },

        new: function () {
            $("#new").click(function () {
                $("#btnSubmit").attr("onclick", "Routes.create()");
                $("#btn_clear_form").show();
                app.Views.kosongkanForm.apply();
            });
        },

        create: function () {
            var payload = JSON.stringify({
                body: {
                    gedung_id: $("#gedung").val(),
                    lantai: $("#lantai").val(),
                    kode: $("#kode").val(),
                    name: $("#name").val(),
                    type_id: $("#type").val(),
                    room_category_id: $("#category").val(),
                    seat: $("#jumlah_seat").val(),
                    proyektor: globalVars.proyektor,
                    whiteboard: globalVars.whiteboard,
                    image_ids: $ummu.upload.ids,
                    image_names: $ummu.upload.filenames,
                },
            });

            // console.log(payload)

            var params = {
                type: "post",
                action: "insert",
                data: payload,
                cache: true,
                contentType: "application/json",
                dataType: "json",
            };

            // console.log(params)

            var url = $base_url + "/admin/ruangan/create";
            var ummu = $globalAjax.ummu(url, params);
            ummu
                .done(function (result) {
                    console.log(result);
                    var response = JSON.parse(result);
                    if (response.status == true) {
                        $("#InsertModal").modal("hide");
                        app.Views.set_value_to_table("insert", response.response);
                        $globFunc.ch_message(response.message);
                        app.Events.clear_form();
                    } else {
                        $("#message_title, #text_message").empty();
                        var message = response.message;
                        var errors = response.errors;
                        $("#message_title").html(message);
                        for (let index in errors) {
                            var $error =
                                '<div class="alert alert-danger alert-dismissible fade show" role="alert">' +
                                '<i class="bi bi-exclamation-octagon me-1"></i>' +
                                errors[index] +
                                "</div>";
                            $("#text_message").append($error);
                        }
                        $("#message_modal").modal("show");
                    }
                })
                .fail(function () {
                    // An error occurred
                    console.log(ummu);
                });
        },

        edit: function (row, index) {
            $("#btnSubmit").attr("onclick", "Routes.update(" + row.id + ");");
            globalVars.dataIndex = index;
            $("#btnSubmit").html("Save changes");
            $("#btn_clear_form").hide();
            $("#InsertModal").modal("toggle");
            app.Views.kosongkanForm.apply();
            app.Views.set_value_to_form(row, index);
        },

        update: function (id) {
            var payload = JSON.stringify({
                body: {
                    gedung_id: $("#gedung").val(),
                    lantai: $("#lantai").val(),
                    kode: $("#kode").val(),
                    name: $("#name").val(),
                    type_id: $("#type").val(),
                    room_category_id: $("#category").val(),
                    seat: $("#jumlah_seat").val(),
                    proyektor: globalVars.proyektor,
                    whiteboard: globalVars.whiteboard,
                    image_ids: $ummu.upload.ids,
                    image_names: $ummu.upload.filenames,
                },
            });

            var params = {
                type: "put",
                action: "update",
                data: payload,
                cache: true,
                contentType: "application/json",
                dataType: "json",
            };

            var url = $base_url + "admin/ruangan/update/" + id;
            var ummu = $globalAjax.ummu(url, params);

            ummu
                .done(function (result) {
                    console.log(result);
                    var response = JSON.parse(result);
                    if (response.status == true) {
                        $("#InsertModal").modal("hide");
                        app.Views.set_value_to_table("update", id);
                        $globFunc.ch_message(response.message);
                    } else {
                        $("#message_title, #text_message").empty();
                        var message = response.message;
                        var errors = response.errors;
                        $("#message_title").html(message);
                        for (let index in errors) {
                            var $error =
                                '<div class="alert alert-danger alert-dismissible fade show" role="alert">' +
                                '<i class="bi bi-exclamation-octagon me-1"></i>' +
                                errors[index] +
                                "</div>";
                            $("#text_message").append($error);
                        }
                        $("#message_modal").modal("show");
                    }
                })
                .fail(function () {
                    // An error occurred
                    console.log(ummu);
                });

            // console.log(JSON.parse(payload))
        },

        delete: function (id) {
            // controllers.delete(id)
            var params = {
                type: "delete",
                action: "delete",
                data: null,
                cache: true,
                contentType: "application/json",
                dataType: "json",
            };

            var url = $base_url + "admin/ruangan/delete/" + id;
            var ummu = $globalAjax.ummu(url, params);

            ummu
                .done(function (result) {
                    var response = JSON.parse(result);
                    if (response.status == true) {
                        $globFunc.ch_message(response.message);
                        $table.bootstrapTable("removeByUniqueId", id);
                    } else {
                        $("#modal_alert_input").html("");
                        var errors = response.errors;
                        $("#modal_alert_input").addClass("bg-danger");
                        for (let index in errors) {
                            $("#modal_alert_input").append("<li>" + errors[index] + "</li>");
                        }
                        $("#modal_alert_input").fadeIn().delay(3000).fadeOut();
                    }

                    $("#modal_confirmation").modal("hide");
                })
                .fail(function () {
                    // An error occurred
                    console.log(ummu);
                });
        },

        multiple_delete() {
            var payload = JSON.stringify({
                body: {
                    ids: $globFunc.getIdSelections(),
                },
            });

            var params = {
                type: "delete",
                action: "multiple_delete",
                data: payload,
                cache: true,
                contentType: "application/json",
                dataType: "json",
            };

            var url = $base_url + "admin/ruangan/delete";
            var ummu = $globalAjax.ummu(url, params);

            ummu
                .done(function (result) {
                    var response = JSON.parse(result);
                    if (response.status == true) {
                        $globFunc.ch_message(response.message);
                        $table.bootstrapTable("remove", {
                            field: "id",
                            values: $globFunc.getIdSelections(),
                        });
                        $remove.prop("disabled", true);
                    } else {
                        $("#modal_alert_input").html("");
                        var errors = response.errors;
                        $("#modal_alert_input").addClass("bg-danger");
                        for (let index in errors) {
                            $("#modal_alert_input").append("<li>" + errors[index] + "</li>");
                        }
                        $("#modal_alert_input").fadeIn().delay(3000).fadeOut();
                    }
                    $("#modal_confirmation_multiple_delete").modal("hide");
                })
                .fail(function () {
                    // An error occurred
                    console.log(ummu);
                });
        },

        _import: function () {
            // if ($('#file_import').val()) {
            //     $('#ImportModal').modal('toggle');
            //     Controllers._import()
            // }else{
            //     $('#modal_alert_import').html("File required")
            // }
        },

        show_gedung: function () {
            var params = {
                type: "get",
                action: "get",
                data: {
                    limit: 0,
                    offset: 0,
                    sort: "kode",
                    order: "asc",
                    search: "",
                },
                cache: true,
                contentType: "application/json",
                dataType: "json",
            };
            var url = $base_url + "/admin/ruangan/show_gedung";
            var ali = $globalAjax.ummay(url, params);
            ali
                .done(function (result) {
                    var response = JSON.parse(result);
                    // console.log(response.rows)
                    var params2 = {
                        rows: response.rows,
                        element_id: "gedung",
                        kode: 1,
                    };

                    // $globFunc.set_value_to_option(response.rows,'gedung',1)
                    // $globFunc.set_value_to_option3(params2)
                    app.Views.set_value_to_option_gedung(params2);
                })
                .fail(function () {
                    // An error occurred
                });
        },

        show_roomcateg: function () {
            var params = {
                type: "get",
                action: "get",
                data: {
                    limit: 0,
                    offset: 0,
                    sort: "id",
                    order: "desc",
                    search: "",
                },
                cache: true,
                contentType: "application/json",
                dataType: "json",
            };
            var url = $base_url + "/admin/ruangan/show_roomcateg";
            var ali = $globalAjax.ummay(url, params);
            ali
                .done(function (result) {
                    var response = JSON.parse(result);
                    // console.log(response.rows)
                    $globFunc.set_value_to_option(response.rows, "category", 0);
                })
                .fail(function () {
                    // An error occurred
                });
        },

        show_site_project: function () {
            var lcg = localStorage.getItem('ummu_site_project')
            // console.log(JSON.parse(lcg))

            if (lcg) {
                if ($ummu.dt.init_sitePorject == null) {
                    $ummu.dt.init_sitePorject = new DataTable(
                        $listdata_tableID, {
                        columns: [
                            {
                                title: "Code",
                                data: "region_code",
                                render: function (data, type, row) {
                                    return (
                                        '<a href="javascript:void(0);"><div><span class="">' +
                                        data +
                                        '</span> <i class="fas fa-external-link-alt ml-2"></i></div></a>'
                                    );
                                },
                            },
                            { title: "Name", data: "region_name" },
                        ],
                        data: JSON.parse(lcg).rows,
                        layout: {
                            topStart: {
                                buttons: [
                                    {
                                        extend: "pageLength",
                                        className: "py-1 dt-btn-ummu",
                                        attr: { id: "btn_page_length" },
                                    },
                                    {
                                        text: '<i class="fas fa-sync-alt"></i>',
                                        attr: { id: "btn_reload" },
                                        className: "btn-showall-color py-1 dt-btn-ummu",
                                        action: function (e, dt, node, config) {
                                            // $ummu.dt.init_sitePorject.ajax.reload();

                                            // /*Destroy and Re-create*/
                                            $ummu.dt.init_sitePorject.destroy();
                                            $ummu.dt.create_siteProject()
                                        },
                                    },
                                ],
                            },
                        },
                    });
                } else {
                    $ummu.dt.init_sitePorject.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            } else {
                if ($ummu.dt.init_sitePorject == null) {
                    $ummu.dt.create_siteProject()
                } else {
                    $ummu.dt.init_sitePorject.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            }

            $ummu.dt.events.initSitePorject_onClick();
        },

        reLoad_modules: function () {
            console.log('OK tinggal bikin php nya')
        },

        show_clients: function () {
            let lcg = localStorage.getItem('clients')

            if ($($tbListDataID).data('init') != 'clients') {
                $tbListDataID.DataTable().destroy();
                $tbListDataID.empty(); // Opsional: bersihkan isi HTML tabel
                $ummu.dt.clients.init = null
            }

            if (lcg) {
                if ($ummu.dt.clients.init == null) {
                    $ummu.dt.clients.init = new DataTable(
                        $tbListDataID, {
                        retrieve: true,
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
                            { title: "Name", data: "name" },
                        ],
                        data: JSON.parse(lcg).rows,
                        layout: {
                            topStart: {
                                buttons: [
                                    {
                                        extend: "pageLength",
                                        className: "py-1 dt-btn-ummu",
                                        attr: { id: "btn_page_length" },
                                    },
                                    {
                                        text: '<i class="fas fa-sync-alt"></i>',
                                        attr: { id: "btn_reload" },
                                        className: "btn-showall-color py-1 dt-btn-ummu",
                                        action: function (e, dt, node, config) {

                                            // /*Destroy and Re-create*/
                                            $ummu.dt.clients.init.destroy();
                                            $ummu.dt.clients.create()
                                        },
                                    },
                                ],
                            },
                        },
                    });
                } else {
                    $ummu.dt.clients.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            } else {
                if ($ummu.dt.clients.init == null) {
                    $ummu.dt.clients.create()
                } else {
                    $ummu.dt.clients.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            }

            $($tbListDataID).data('init', 'clients');
            $ummu.dt.clients.onClick();
        },

        show_tugboat: function () {
            let lcg = localStorage.getItem('tugboat')

            if ($($tbListDataID).data('init') != 'tugboat') {
                $tbListDataID.DataTable().destroy();
                $tbListDataID.empty(); // Opsional: bersihkan isi HTML tabel
                $ummu.dt.tugboat.init = null
            }

            if (lcg) {
                if ($ummu.dt.tugboat.init == null) {
                    $ummu.dt.tugboat.init = new DataTable(
                        $tbListDataID, {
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
                            { title: "Name", data: "name" },
                        ],
                        data: JSON.parse(lcg).rows,
                        layout: {
                            topStart: {
                                buttons: [
                                    {
                                        extend: "pageLength",
                                        className: "py-1 dt-btn-ummu",
                                        attr: { id: "btn_page_length" },
                                    },
                                    {
                                        text: '<i class="fas fa-sync-alt"></i>',
                                        attr: { id: "btn_reload" },
                                        className: "btn-showall-color py-1 dt-btn-ummu",
                                        action: function (e, dt, node, config) {

                                            // /*Destroy and Re-create*/
                                            $ummu.dt.tugboat.init.destroy();
                                            $ummu.dt.tugboat.create()
                                        },
                                    },
                                ],
                            },
                        },
                    });
                } else {
                    $ummu.dt.tugboat.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            } else {
                if ($ummu.dt.tugboat.init == null) {
                    $ummu.dt.tugboat.create()
                } else {
                    $ummu.dt.tugboat.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            }

            $($tbListDataID).data('init', 'tugboat');
            $ummu.dt.tugboat.onClick();
        },

        show_barge: function () {
            let lcg = localStorage.getItem('barge')

            if ($($tbListDataID).data('init') != 'barge') {
                $tbListDataID.DataTable().destroy();
                $tbListDataID.empty(); // Opsional: bersihkan isi HTML tabel
                $ummu.dt.barge.init = null
            }

            if (lcg) {
                if ($ummu.dt.barge.init == null) {
                    $ummu.dt.barge.init = new DataTable(
                        $tbListDataID, {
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
                            { title: "Name", data: "name" },
                        ],
                        data: JSON.parse(lcg).rows,
                        layout: {
                            topStart: {
                                buttons: [
                                    {
                                        extend: "pageLength",
                                        className: "py-1 dt-btn-ummu",
                                        attr: { id: "btn_page_length" },
                                    },
                                    {
                                        text: '<i class="fas fa-sync-alt"></i>',
                                        attr: { id: "btn_reload" },
                                        className: "btn-showall-color py-1 dt-btn-ummu",
                                        action: function (e, dt, node, config) {

                                            // /*Destroy and Re-create*/
                                            $ummu.dt.barge.init.destroy();
                                            $ummu.dt.barge.create()
                                        },
                                    },
                                ],
                            },
                        },
                    });
                } else {
                    $ummu.dt.barge.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            } else {
                if ($ummu.dt.barge.init == null) {
                    $ummu.dt.barge.create()
                } else {
                    $ummu.dt.barge.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            }

            $($tbListDataID).data('init', 'barge');
            $ummu.dt.barge.onClick();
        },

        show_uom: function () {
            let lcg = localStorage.getItem('uom')

            if ($($tbListDataID).data('init') != 'uom') {
                $tbListDataID.DataTable().destroy();
                $tbListDataID.empty(); // Opsional: bersihkan isi HTML tabel
                $ummu.dt.uom.init = null
            }

            if (lcg) {
                if ($ummu.dt.uom.init == null) {
                    $ummu.dt.uom.init = new DataTable(
                        $tbListDataID, {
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
                            { title: "Kode", data: "kode" },
                            { title: "Name", data: "name" },
                        ],
                        data: JSON.parse(lcg).rows,
                        layout: {
                            topStart: {
                                buttons: [
                                    {
                                        extend: "pageLength",
                                        className: "py-1 dt-btn-ummu",
                                        attr: { id: "btn_page_length" },
                                    },
                                    {
                                        text: '<i class="fas fa-sync-alt"></i>',
                                        attr: { id: "btn_reload" },
                                        className: "btn-showall-color py-1 dt-btn-ummu",
                                        action: function (e, dt, node, config) {

                                            // /*Destroy and Re-create*/
                                            $ummu.dt.uom.init.destroy();
                                            $ummu.dt.uom.create()
                                        },
                                    },
                                ],
                            },
                        },
                    });
                } else {
                    $ummu.dt.uom.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            } else {
                if ($ummu.dt.uom.init == null) {
                    $ummu.dt.uom.create()
                } else {
                    $ummu.dt.uom.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            }

            $($tbListDataID).data('init', 'uom');
            $ummu.dt.uom.onClick();
        },

        show_shippingInstruction: function () {
            let lcg = localStorage.getItem('shippingInstruction')

            if ($($tbListDataID).data('init') != 'shippingInstruction') {
                $tbListDataID.DataTable().destroy();
                $tbListDataID.empty(); // Opsional: bersihkan isi HTML tabel
                $ummu.dt.shippingInstruction.init = null
            }

            if (lcg) {
                if ($ummu.dt.shippingInstruction.init == null) {
                    $ummu.dt.shippingInstruction.init = new DataTable(
                        $tbListDataID, {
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
                            { title: "Number SI", data: "number" },
                            { title: "Shipper", data: "client_name" },
                        ],
                        data: JSON.parse(lcg).rows,
                        layout: {
                            topStart: {
                                buttons: [
                                    {
                                        extend: "pageLength",
                                        className: "py-1 dt-btn-ummu",
                                        attr: { id: "btn_page_length" },
                                    },
                                    {
                                        text: '<i class="fas fa-sync-alt"></i>',
                                        attr: { id: "btn_reload" },
                                        className: "btn-showall-color py-1 dt-btn-ummu",
                                        action: function (e, dt, node, config) {

                                            // /*Destroy and Re-create*/
                                            $ummu.dt.shippingInstruction.init.destroy();
                                            $ummu.dt.shippingInstruction.create()
                                        },
                                    },
                                ],
                            },
                        },
                    });
                } else {
                    $ummu.dt.shippingInstruction.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            } else {
                if ($ummu.dt.shippingInstruction.init == null) {
                    $ummu.dt.shippingInstruction.create()
                } else {
                    $ummu.dt.shippingInstruction.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            }

            $($tbListDataID).data('init', 'shippingInstruction');
            $ummu.dt.shippingInstruction.onClick();
        },

        show_spal: function () {
            let lcg = localStorage.getItem('spal')

            if ($($tbListDataID).data('init') != 'spal') {
                $tbListDataID.DataTable().destroy();
                $tbListDataID.empty(); // Opsional: bersihkan isi HTML tabel
                $ummu.dt.spal.init = null
            }

            if (lcg) {
                if ($ummu.dt.spal.init == null) {
                    $ummu.dt.spal.init = new DataTable(
                        $tbListDataID, {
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
                            { title: "Nomor Surat Perjanjian", data: "number" },
                            { title: "Client", data: "client_name" },
                        ],
                        data: JSON.parse(lcg).rows,
                        layout: {
                            topStart: {
                                buttons: [
                                    {
                                        extend: "pageLength",
                                        className: "py-1 dt-btn-ummu",
                                        attr: { id: "btn_page_length" },
                                    },
                                    {
                                        text: '<i class="fas fa-sync-alt"></i>',
                                        attr: { id: "btn_reload" },
                                        className: "btn-showall-color py-1 dt-btn-ummu",
                                        action: function (e, dt, node, config) {

                                            // /*Destroy and Re-create*/
                                            $ummu.dt.spal.init.destroy();
                                            $ummu.dt.spal.create()
                                        },
                                    },
                                ],
                            },
                        },
                    });
                } else {
                    $ummu.dt.spal.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            } else {
                if ($ummu.dt.spal.init == null) {
                    $ummu.dt.spal.create()
                } else {
                    $ummu.dt.spal.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            }

            $($tbListDataID).data('init', 'spal');
            $ummu.dt.spal.onClick();
        },

        show_dept: function () {
            let lcg = localStorage.getItem('dept')

            if ($($tbListDataID).data('init') != 'dept') {
                $tbListDataID.DataTable().destroy();
                $tbListDataID.empty(); // Opsional: bersihkan isi HTML tabel
                $ummu.dt.dept.init = null
            }

            if (lcg) {
                if ($ummu.dt.dept.init == null) {
                    $ummu.dt.dept.init = new DataTable(
                        $tbListDataID, {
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
                            { title: "Name", data: "name" },
                        ],
                        data: JSON.parse(lcg).rows,
                        layout: {
                            topStart: {
                                buttons: [
                                    {
                                        extend: "pageLength",
                                        className: "py-1 dt-btn-ummu",
                                        attr: { id: "btn_page_length" },
                                    },
                                    {
                                        text: '<i class="fas fa-sync-alt"></i>',
                                        attr: { id: "btn_reload" },
                                        className: "btn-showall-color py-1 dt-btn-ummu",
                                        action: function (e, dt, node, config) {

                                            // /*Destroy and Re-create*/
                                            $ummu.dt.dept.init.destroy();
                                            $ummu.dt.dept.create()
                                        },
                                    },
                                ],
                            },
                        },
                    });
                } else {
                    $ummu.dt.dept.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            } else {
                if ($ummu.dt.dept.init == null) {
                    $ummu.dt.dept.create()
                } else {
                    $ummu.dt.dept.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            }

            $($tbListDataID).data('init', 'dept');
            $ummu.dt.dept.onClick();
        },

        show_ijo: function () {
            let lcg = localStorage.getItem('ijo')

            if ($($tbListDataID).data('init') != 'ijo') {
                $tbListDataID.DataTable().destroy();
                $tbListDataID.empty(); // Opsional: bersihkan isi HTML tabel
                $ummu.dt.ijo.init = null
            }

            if (lcg) {
                if ($ummu.dt.ijo.init == null) {
                    $ummu.dt.ijo.init = new DataTable(
                        $tbListDataID, {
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
                            { title: "Nomor IJO", data: "number" },
                            { title: "Client", data: "client_name" },
                        ],
                        data: JSON.parse(lcg).rows,
                        layout: {
                            topStart: {
                                buttons: [
                                    {
                                        extend: "pageLength",
                                        className: "py-1 dt-btn-ummu",
                                        attr: { id: "btn_page_length" },
                                    },
                                    {
                                        text: '<i class="fas fa-sync-alt"></i>',
                                        attr: { id: "btn_reload" },
                                        className: "btn-showall-color py-1 dt-btn-ummu",
                                        action: function (e, dt, node, config) {

                                            // /*Destroy and Re-create*/
                                            $ummu.dt.ijo.init.destroy();
                                            $ummu.dt.ijo.create()
                                        },
                                    },
                                ],
                            },
                        },
                    });
                } else {
                    $ummu.dt.ijo.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            } else {
                if ($ummu.dt.ijo.init == null) {
                    $ummu.dt.ijo.create()
                } else {
                    $ummu.dt.ijo.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            }

            $($tbListDataID).data('init', 'ijo');
            $ummu.dt.ijo.onClick();
        },

        show_crew: function () {
            let lcg = localStorage.getItem('crew')

            if ($($tbListDataID).data('init') != 'crew') {
                $tbListDataID.DataTable().destroy();
                $tbListDataID.empty(); // Opsional: bersihkan isi HTML tabel
                $ummu.dt.crew.init = null
            }

            if (lcg) {
                if ($ummu.dt.crew.init == null) {
                    $ummu.dt.crew.init = new DataTable(
                        $tbListDataID, {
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
                            { title: "Name", data: "name" },
                            { title: "Site", data: "site_project_name" },
                        ],
                        data: JSON.parse(lcg).rows,
                        layout: {
                            topStart: {
                                buttons: [
                                    {
                                        extend: "pageLength",
                                        className: "py-1 dt-btn-ummu",
                                        attr: { id: "btn_page_length" },
                                    },
                                    {
                                        text: '<i class="fas fa-sync-alt"></i>',
                                        attr: { id: "btn_reload" },
                                        className: "btn-showall-color py-1 dt-btn-ummu",
                                        action: function (e, dt, node, config) {

                                            // /*Destroy and Re-create*/
                                            $ummu.dt.crew.init.destroy();
                                            $ummu.dt.crew.create()
                                        },
                                    },
                                ],
                            },
                        },
                    });
                } else {
                    $ummu.dt.crew.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            } else {
                if ($ummu.dt.crew.init == null) {
                    $ummu.dt.crew.create()
                } else {
                    $ummu.dt.crew.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            }

            $($tbListDataID).data('init', 'crew');
            $ummu.dt.crew.onClick();
        },

        show_crew_ranks: function (id) {
            console.log(id)
            let lcg = localStorage.getItem(id)

            if ($($tbListDataID).data('init') != id) {
                $tbListDataID.DataTable().destroy();
                $tbListDataID.empty(); // Opsional: bersihkan isi HTML tabel
                $ummu.dt.crew_ranks.init = null
            }

            if (lcg) {
                if ($ummu.dt.crew_ranks.init == null) {
                    $ummu.dt.crew_ranks.init = new DataTable(
                        $tbListDataID, {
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
                            { title: "Code", data: "rank_code" },
                            { title: "Name EN", data: "rank_name_en" },
                            { title: "Name ID", data: "rank_name_id" },
                        ],
                        data: JSON.parse(lcg).rows,
                        layout: {
                            topStart: {
                                buttons: [
                                    {
                                        extend: "pageLength",
                                        className: "py-1 dt-btn-ummu",
                                        attr: { id: "btn_page_length" },
                                    },
                                    {
                                        text: '<i class="fas fa-sync-alt"></i>',
                                        attr: { id: "btn_reload" },
                                        className: "btn-showall-color py-1 dt-btn-ummu",
                                        action: function (e, dt, node, config) {

                                            // /*Destroy and Re-create*/
                                            $ummu.dt.crew_ranks.init.destroy();
                                            $ummu.dt.crew_ranks.create()
                                        },
                                    },
                                ],
                            },
                        },
                    });
                } else {
                    $ummu.dt.crew_ranks.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            } else {
                if ($ummu.dt.crew_ranks.init == null) {
                    $ummu.dt.crew_ranks.create()
                } else {
                    $ummu.dt.crew_ranks.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            }

            $($tbListDataID).data('init', 'crew_ranks');
            $ummu.dt.crew_ranks.onClick();
        },

        show_country: function () {
            let lcg = localStorage.getItem('country')

            if ($($tbListDataID).data('init') != 'country') {
                $tbListDataID.DataTable().destroy();
                $tbListDataID.empty(); // Opsional: bersihkan isi HTML tabel
                $ummu.dt.country.init = null
            }

            if (lcg) {
                if ($ummu.dt.country.init == null) {
                    $ummu.dt.country.init = new DataTable(
                        $tbListDataID, {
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
                            { title: "Name", data: "name" },
                            { title: "Region", data: "region" },
                        ],
                        data: JSON.parse(lcg).rows,
                        layout: {
                            topStart: {
                                buttons: [
                                    {
                                        extend: "pageLength",
                                        className: "py-1 dt-btn-ummu",
                                        attr: { id: "btn_page_length" },
                                    },
                                    {
                                        text: '<i class="fas fa-sync-alt"></i>',
                                        attr: { id: "btn_reload" },
                                        className: "btn-showall-color py-1 dt-btn-ummu",
                                        action: function (e, dt, node, config) {

                                            // /*Destroy and Re-create*/
                                            $ummu.dt.country.init.destroy();
                                            $ummu.dt.country.create()
                                        },
                                    },
                                ],
                            },
                        },
                    });
                } else {
                    $ummu.dt.country.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            } else {
                if ($ummu.dt.country.init == null) {
                    $ummu.dt.country.create()
                } else {
                    $ummu.dt.country.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            }

            $($tbListDataID).data('init', 'country');
            $ummu.dt.country.onClick();
        },

        show_pelabuhan: function () {
            let lcg = localStorage.getItem('pelabuhan')

            if ($($tbListDataID).data('init') != 'pelabuhan') {
                $tbListDataID.DataTable().destroy();
                $tbListDataID.empty(); // Opsional: bersihkan isi HTML tabel
                $ummu.dt.pelabuhan.init = null
            }

            if (lcg) {
                if ($ummu.dt.pelabuhan.init == null) {
                    $ummu.dt.pelabuhan.init = new DataTable(
                        $tbListDataID, {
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
                            { title: "Port Name", data: "name" },
                            { title: "Province", data: "province_name" },
                        ],
                        data: JSON.parse(lcg).rows,
                        layout: {
                            topStart: {
                                buttons: [
                                    {
                                        extend: "pageLength",
                                        className: "py-1 dt-btn-ummu",
                                        attr: { id: "btn_page_length" },
                                    },
                                    {
                                        text: '<i class="fas fa-sync-alt"></i>',
                                        attr: { id: "btn_reload" },
                                        className: "btn-showall-color py-1 dt-btn-ummu",
                                        action: function (e, dt, node, config) {

                                            // /*Destroy and Re-create*/
                                            $ummu.dt.pelabuhan.init.destroy();
                                            $ummu.dt.pelabuhan.create()
                                        },
                                    },
                                ],
                            },
                        },
                    });
                } else {
                    $ummu.dt.pelabuhan.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            } else {
                if ($ummu.dt.pelabuhan.init == null) {
                    $ummu.dt.pelabuhan.create()
                } else {
                    $ummu.dt.pelabuhan.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            }

            $($tbListDataID).data('init', 'pelabuhan');
            $ummu.dt.pelabuhan.onClick();
        },

        show_voyage_route: function () {
            let lcg = localStorage.getItem('voyage_route2')

            if ($($tbListDataID).data('init') != 'voyage_route2') {
                $tbListDataID.DataTable().destroy();
                $tbListDataID.empty(); // Opsional: bersihkan isi HTML tabel
                $ummu.dt.voyage_route2.init = null
            }

            if (lcg) {
                if ($ummu.dt.voyage_route2.init == null) {
                    $ummu.dt.voyage_route2.init = new DataTable(
                        $tbListDataID, {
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
                            { title: "Port Name", data: "name" },
                        ],
                        data: JSON.parse(lcg).rows,
                        layout: {
                            topStart: {
                                buttons: [
                                    {
                                        extend: "pageLength",
                                        className: "py-1 dt-btn-ummu",
                                        attr: { id: "btn_page_length" },
                                    },
                                    {
                                        text: '<i class="fas fa-sync-alt"></i>',
                                        attr: { id: "btn_reload" },
                                        className: "btn-showall-color py-1 dt-btn-ummu",
                                        action: function (e, dt, node, config) {
                                            // /*Destroy and Re-create*/
                                            $ummu.dt.voyage_route2.init.destroy();
                                            $ummu.dt.voyage_route2.create()
                                        },
                                    },
                                ],
                            },
                        },
                    });
                } /*else {
                    $ummu.dt.voyage_route2.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }*/
            } else {
                if ($ummu.dt.voyage_route2.init == null) {
                    $ummu.dt.voyage_route2.create()
                } /*else {
                    $ummu.dt.voyage_route2.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }*/
            }

            $($tbListDataID).data('init', 'voyage_route2');
            $ummu.dt.voyage_route2.onClick();
        },

        show_ms_category: function () {
            let lcg = localStorage.getItem('ms_category')

            if ($($tbListDataID).data('init') != 'ms_category') {
                $tbListDataID.DataTable().destroy();
                $tbListDataID.empty(); // Opsional: bersihkan isi HTML tabel
                $ummu.dt.ms_category.init = null
            }

            if (lcg) {
                if ($ummu.dt.ms_category.init == null) {
                    $ummu.dt.ms_category.init = new DataTable(
                        $tbListDataID, {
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
                            { title: "Port Name", data: "name" },
                        ],
                        data: JSON.parse(lcg).rows,
                        layout: {
                            topStart: {
                                buttons: [
                                    {
                                        extend: "pageLength",
                                        className: "py-1 dt-btn-ummu",
                                        attr: { id: "btn_page_length" },
                                    },
                                    {
                                        text: '<i class="fas fa-sync-alt"></i>',
                                        attr: { id: "btn_reload" },
                                        className: "btn-showall-color py-1 dt-btn-ummu",
                                        action: function (e, dt, node, config) {
                                            // /*Destroy and Re-create*/
                                            $ummu.dt.ms_category.init.destroy();
                                            $ummu.dt.ms_category.create()
                                        },
                                    },
                                ],
                            },
                        },
                    });
                } else {
                    $ummu.dt.ms_category.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            } else {
                if ($ummu.dt.ms_category.init == null) {
                    $ummu.dt.ms_category.create()
                } else {
                    $ummu.dt.ms_category.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            }

            $($tbListDataID).data('init', 'ms_category');
            $ummu.dt.ms_category.onClick();
        },

        show_ms_tcode: function () {
            let lcg = localStorage.getItem('ms_tcode')

            if ($($tbListDataID).data('init') != 'ms_tcode') {
                $tbListDataID.DataTable().destroy();
                $tbListDataID.empty(); // Opsional: bersihkan isi HTML tabel
                $ummu.dt.ms_tcode.init = null
            }

            if (lcg) {
                if ($ummu.dt.ms_tcode.init == null) {
                    $ummu.dt.ms_tcode.init = new DataTable(
                        $tbListDataID, {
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
                            { title: "Port Name", data: "name" },
                        ],
                        data: JSON.parse(lcg).rows,
                        layout: {
                            topStart: {
                                buttons: [
                                    {
                                        extend: "pageLength",
                                        className: "py-1 dt-btn-ummu",
                                        attr: { id: "btn_page_length" },
                                    },
                                    {
                                        text: '<i class="fas fa-sync-alt"></i>',
                                        attr: { id: "btn_reload" },
                                        className: "btn-showall-color py-1 dt-btn-ummu",
                                        action: function (e, dt, node, config) {
                                            // /*Destroy and Re-create*/
                                            $ummu.dt.ms_tcode.init.destroy();
                                            $ummu.dt.ms_tcode.create()
                                        },
                                    },
                                ],
                            },
                        },
                    });
                } else {
                    $ummu.dt.ms_tcode.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            } else {
                if ($ummu.dt.ms_tcode.init == null) {
                    $ummu.dt.ms_tcode.create()
                } else {
                    $ummu.dt.ms_tcode.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            }

            $($tbListDataID).data('init', 'ms_tcode');
            $ummu.dt.ms_tcode.onClick();
        },

        show_ms_responsibility: function () {
            let lcg = localStorage.getItem('ms_responsibility')

            if ($($tbListDataID).data('init') != 'ms_responsibility') {
                $tbListDataID.DataTable().destroy();
                $tbListDataID.empty(); // Opsional: bersihkan isi HTML tabel
                $ummu.dt.ms_responsibility.init = null
            }

            if (lcg) {
                if ($ummu.dt.ms_responsibility.init == null) {
                    $ummu.dt.ms_responsibility.init = new DataTable(
                        $tbListDataID, {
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
                            { title: "Port Name", data: "name" },
                        ],
                        data: JSON.parse(lcg).rows,
                        layout: {
                            topStart: {
                                buttons: [
                                    {
                                        extend: "pageLength",
                                        className: "py-1 dt-btn-ummu",
                                        attr: { id: "btn_page_length" },
                                    },
                                    {
                                        text: '<i class="fas fa-sync-alt"></i>',
                                        attr: { id: "btn_reload" },
                                        className: "btn-showall-color py-1 dt-btn-ummu",
                                        action: function (e, dt, node, config) {
                                            // /*Destroy and Re-create*/
                                            $ummu.dt.ms_responsibility.init.destroy();
                                            $ummu.dt.ms_responsibility.create()
                                        },
                                    },
                                ],
                            },
                        },
                    });
                } else {
                    $ummu.dt.ms_responsibility.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            } else {
                if ($ummu.dt.ms_responsibility.init == null) {
                    $ummu.dt.ms_responsibility.create()
                } else {
                    $ummu.dt.ms_responsibility.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            }

            $($tbListDataID).data('init', 'ms_responsibility');
            $ummu.dt.ms_responsibility.onClick();
        },

        show_activity_domains: function () {
            let lcg = localStorage.getItem('activity_domains')

            if ($($tbListDataID).data('init') != 'activity_domains') {
                $tbListDataID.DataTable().destroy();
                $tbListDataID.empty(); // Opsional: bersihkan isi HTML tabel
                $ummu.dt.activity_domains.init = null
            }

            if (lcg) {
                if ($ummu.dt.activity_domains.init == null) {
                    $ummu.dt.activity_domains.init = new DataTable(
                        $tbListDataID, {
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
                            { title: "Port Name", data: "name" },
                        ],
                        data: JSON.parse(lcg).rows,
                        layout: {
                            topStart: {
                                buttons: [
                                    {
                                        extend: "pageLength",
                                        className: "py-1 dt-btn-ummu",
                                        attr: { id: "btn_page_length" },
                                    },
                                    {
                                        text: '<i class="fas fa-sync-alt"></i>',
                                        attr: { id: "btn_reload" },
                                        className: "btn-showall-color py-1 dt-btn-ummu",
                                        action: function (e, dt, node, config) {
                                            // /*Destroy and Re-create*/
                                            $ummu.dt.activity_domains.init.destroy();
                                            $ummu.dt.activity_domains.create()
                                        },
                                    },
                                ],
                            },
                        },
                    });
                } else {
                    $ummu.dt.activity_domains.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            } else {
                if ($ummu.dt.activity_domains.init == null) {
                    $ummu.dt.activity_domains.create()
                } else {
                    $ummu.dt.activity_domains.init.clear().rows.add(JSON.parse(lcg).rows).draw();
                }
            }

            $($tbListDataID).data('init', 'activity_domains');
            $ummu.dt.activity_domains.onClick();
        },

        config: {
            show_hierarchy_modules: function () {
                var payload = {};

                var params = {
                    path: "admin/config/show_hierarchy_modules",
                    type: "get",
                    action: "get",
                    data: payload,
                    cache: true,
                    contentType: "application/json",
                    dataType: "json",
                    loader: true,
                };

                var ali = $ummu.ajax.ummu9(params);
                ali
                    .done(function (result) {
                        // console.log(result)
                        var hierarchy_modules = result.rows;
                        localStorage.setItem('ummu_sidebar_menu', JSON.stringify(hierarchy_modules))

                        if ($ummu.vars.login_module == "openapi2" || $ummu.vars.login_module == "iescm") {
                            $ummu.sidebar.sbadmin2.renderSidebar();
                        }
                    })
                    .fail(function () {
                        // An error occurred
                    });
            },
        },
    },

    auth: {
        formActive: null,
        is_password: null,

        load: function () {
            $("#username").focus();
            $("#username").keyup(function (event) {
                // Check if the key pressed is the 'Enter' key (key code 13)
                if (event.keyCode === 13) {
                    // Prevent the default form submission behavior (optional, but good practice)
                    event.preventDefault();

                    // Trigger a click on the login button
                    // $("#loginButton").click();
                    $("#password").focus();
                }
            });
            $("#password").keyup(function (event) {
                if (event.keyCode === 13) {
                    event.preventDefault();
                    // $("#password").focus();
                    if ($ummu.vars.login_module == "herp") {
                        $ummu.auth.login_herp();
                    } else if ($ummu.vars.login_module == "mcp") {
                        $ummu.auth.login_mcp();
                    } else if ($ummu.vars.login_module == "iescm") {
                        $ummu.auth.login_with_msdb();
                    } else if ($ummu.vars.login_module == "dorbitt") {
                        $ummu.auth.login_iescm_oa2();
                    }
                }
            });
            $($ummu.$.form_check_phone + "#phone_number").keyup(function (event) {
                if (event.keyCode === 13) {
                    event.preventDefault();
                    $ummu.ajax.auth.phoneNumber_find();
                }
            });
            $($ummu.$.form_login_password + "#password").keyup(function (event) {
                if (event.keyCode === 13) {
                    event.preventDefault();
                    $ummu.ajax.auth.phoneNumber_login_password();
                }
            });
            $ummu.events.onClick.escmButton();

            if ($ummu.vars.login_module == "herp") {
                $("#btn_login").on("click", function () {
                    $ummu.auth.login_herp();
                });
            } else if ($ummu.vars.login_module == "mcp") {
                $("#btn_login").on("click", function () {
                    $ummu.auth.login_mcp();
                });
            } else if ($ummu.vars.login_module == "iescm") {
                $ummu.auth.login_iescm();
            } else if ($ummu.vars.login_module == "oa2") {
                $ummu.auth.login_iescm_oa2();
            }

            /**
             * Find Phone Number*/
            $($ummu.$.form_check_phone + "#btn_next_step").on("click", function () {
                $ummu.ajax.auth.phoneNumber_find();
            });

            // * Login with password pada #form_login_password
            $($ummu.$.form_login_password + "#btn_login_password").on("click", function () {
                $ummu.ajax.auth.phoneNumber_login_password();
            });

            $ummu.$.auth_btnGet_otpWa.on("click", function () {
                $ummu.$.auth_alert.html("");
                if ($ummu.$.auth_phoneNumber.val()) {
                    $(this).addClass("disabled");
                    $ummu.$.auth_loaderGetOtpWA.removeClass("collapse");
                    $ummu.ajax.auth.get_otp_wa();
                } else {
                    $("#alert").html(
                        '<div class="alert alert-danger">Mobile number cannot be empty!</div>'
                    );
                }
            });

            $ummu.$.auth_btnGet_otpEmail.on("click", function () {
                $ummu.$.auth_alert.html("");
                if ($("#ummu_auth #page_login_with_phone_number #form_login_password #phone_number").val()) {
                    $("#ummu_auth #page_login_with_phone_number #form_login_password .btn-next").prop("disabled", true);
                    $("#ummu_auth #page_login_with_phone_number #form_login_password #password").prop("disabled", true);
                    $("#ummu_auth #page_login_with_phone_number #form_login_password #btn_login").prop("disabled", true);
                    $("#ummu_auth #page_login_with_phone_number #form_login_password #loader_get_otp_email").removeClass("collapse");
                    $ummu.ajax.auth.get_otp_email();
                } else {
                    $ummu.$.auth_alert.html(
                        '<div class="alert alert-danger">Mobile number cannot be empty!</div>'
                    );
                }
            });

            $ummu.$.auth_btnGet_otpSms.on("click", function () {
                $("#alert").html("");
                if ($("#phone_number").val()) {
                    $(".btn-next").prop("disabled", true);
                    $("#loader_get_otp_sms").removeClass("collapse");
                    $ummu.ajax.auth.get_otp_sms();
                } else {
                    $("#alert").html(
                        '<div class="alert alert-danger">Mobile number cannot be empty!</div>'
                    );
                }
            });

            $($ummu.$.auth + "#btn_back").on("click", function () {
                $ummu.$.auth_alert.html("");
                // $("#form_cek_phone").removeClass("collapse");
                // $("#form_login_with_phone").addClass("collapse");
                // app.views.cek_phone();
                $($ummu.$.auth + "#form_get_otp").removeClass("collapse");
                $ummu.$.auth_phoneNumber.removeClass("collapse");
                // $("#ummu_auth #page_login_with_phone_number #btn_get_otp_email").addClass("disabled");
                // $("#ummu_auth #page_login_with_phone_number #form_cek_phone").addClass("collapse");
                if ($ummu.auth.is_password === 1) {
                    $($ummu.$.auth + "#div_input_password").removeClass("collapse");
                    $($ummu.$.auth + "#div_input_otp").addClass("collapse");
                    $($ummu.$.auth + "#password").focus();
                } else {
                    $($ummu.$.auth + "#div_input_password").addClass("collapse");
                    $($ummu.$.auth + "#div_input_otp").removeClass("collapse");
                    $($ummu.$.auth + "#otp").focus();
                }
            });
        },

        login: function (withMsdb = null) {
            $("#btn_login").on("click", function () {
                var username = $("#username").val(),
                    password = $("#password").val(),
                    msdb = $("#msdb").val();

                if (withMsdb == "withMsdb") {
                    if (msdb == null) {
                        alert("Silahkan pilih company.");
                    } else {
                        // var vars = "?username=" + username + "&password=" + password + "&msdb=" + msdb,
                        var vars = `?username=${username}&password=${password}&msdb=${msdb}`,
                            body = {
                                body: {
                                    username: username,
                                    password: password,
                                    msdb: msdb,
                                },
                            },
                            payload = {
                                username: username,
                                password: password,
                                msdb: msdb,
                            };
                    }
                } else {
                    var vars = "?username=" + username + "&password=" + password,
                        body = {
                            body: {
                                username: username,
                                password: password,
                            },
                        },
                        payload = {
                            username: username,
                            password: password,
                        };
                }

                var url = $ummu.vars.base_url + "auth/login/create" + vars;
                var params = {
                    url: url,
                    type: "post",
                    action: "create",
                    data: null,
                    cache: true,
                    contentType: "application/json",
                    dataType: "json",
                };

                console.log(params);

                var ummu = $ummu.ajax.auth.login(params);
                ummu.done(function (result) {
                    console.log(result)
                    var response = result;
                    if (response.status == true) {
                        //     $('#alert').html('<div class="alert alert-success">'+response.messages+'</div>');
                        //     $('#username_area, #btn_next').addClass('collapse');
                        //     $('#otp_area, #btn_verify_otp').removeClass('collapse');
                        //     $('#username_change, #username_change2').val($('#username').val());
                        //     $('#alert').html('');
                        window.location.replace($ummu.vars.base_url + 'admin');
                    } else {
                        //     $('#alert').html('<div class="alert alert-danger">'+response.errors+'</div>');
                        //     if (response.errors == 'You have already created an otp before.') {
                        //         $('#username_area, #btn_next').addClass('collapse');
                        //         $('#otp_area, #btn_verify_otp').removeClass('collapse');
                        //         $('#username_change, #username_change2').val($('#username').val());
                        //     }
                    }

                    // $('#btn_next').removeClass('disabled');
                    setTimeout(function () {
                        $('#modal_loader').modal('hide');
                    }, 1000);
                }).fail(function () {
                    // An error occurred
                    console.log(ummu)
                });
            });
        },

        login_with_msdb: function () {
            $("#btn_login").on("click", function () {
                var username = $("#username").val(),
                    password = $("#password").val(),
                    msdb = $("#msdb").val(),
                    toMcp = $("#login_to_mcp").is(":checked");

                if (msdb == null) {
                    alert("Silahkan pilih company.");
                } else {
                    var vars = "?username=" + username + "&password=" + password + "&msdb=" + msdb + "&tomcp=" + toMcp + "&login_module=" + $ummu.vars.login_module,
                        body = {
                            body: {
                                username: username,
                                password: password,
                                msdb: msdb,
                                toMcp: toMcp,
                                login_module: $ummu.vars.login_module
                            },
                        },
                        payload = {
                            username: username,
                            password: password,
                            msdb: msdb,
                            toMcp: toMcp,
                            login_module: $ummu.vars.login_module
                        };

                    var url = $ummu.vars.base_url + "auth/login/create" + vars;
                    var params = {
                        url: url,
                        type: "post",
                        action: "create",
                        data: null,
                        cache: true,
                        contentType: "application/json",
                        dataType: "json",
                    };

                    // console.log(params);

                    var ummu = $ummu.ajax.auth.login(params);
                    ummu
                        .done(function (result) {
                            // console.log(result)
                            var response = result;
                            if (response.status == true) {
                                $("#alert").html(
                                    '<div class="alert alert-success">' +
                                    response.message +
                                    "</div>"
                                );
                                window.location.replace($ummu.vars.base_url + "admin");
                            } else {
                                $("#alert").html(
                                    '<div class="alert alert-danger">' +
                                    response.message +
                                    "</div>"
                                );
                            }
                            setTimeout(function () {
                                $("#modal_loader").modal("hide");
                            }, 1000);
                        })
                        .fail(function () {
                            // An error occurred
                            console.log(ummu);
                        });
                }
            });
        },

        login_herp: function () {
            // $("#btn_login").on("click", function () {
            var username = $("#username").val(),
                password = $("#password").val(),
                msdb = $("#msdb").val(),
                toMcp = $("#login_to_mcp").is(":checked");

            if (msdb == null) {
                alert("Silahkan pilih company.");
            } else {
                var vars = "?username=" + username + "&password=" + password + "&msdb=" + msdb + "&tomcp=" + toMcp + "&login_module=" + $ummu.vars.login_module,
                    body = {
                        body: {
                            username: username,
                            password: password,
                            msdb: msdb,
                            toMcp: toMcp,
                            login_module: $ummu.vars.login_module
                        },
                    },
                    payload = {
                        username: username,
                        password: password,
                        msdb: msdb,
                        toMcp: toMcp,
                        login_module: $ummu.vars.login_module
                    };

                var url = $ummu.vars.base_url + "auth/login_herp/create" + vars;
                var params = {
                    url: url,
                    type: "post",
                    action: "create",
                    data: null,
                    cache: true,
                    contentType: "application/json",
                    dataType: "json",
                };

                // console.log(params);

                var ummu = $ummu.ajax.auth.login(params);
                ummu
                    .done(function (result) {
                        // console.log(result)
                        var response = result;
                        if (response.status == true) {
                            $("#alert").html(
                                '<div class="alert alert-success">' +
                                response.message +
                                "</div>"
                            );
                            window.location.replace($ummu.vars.base_url + "admin");
                        } else {
                            $("#alert").html(
                                '<div class="alert alert-danger">' +
                                response.message +
                                "</div>"
                            );
                        }
                        setTimeout(function () {
                            $("#modal_loader").modal("hide");
                        }, 1000);
                    })
                    .fail(function () {
                        // An error occurred
                        console.log(ummu);
                    });
            }
            // });
        },

        login_iescm_oa2: function () {
            $("#btn_login").on("click", function () {
                var username = $("#username").val(),
                    password = $("#password").val(),
                    msdb = $("#msdb").val(),
                    toMcp = $("#login_to_mcp").is(":checked");

                if (msdb == null) {
                    alert("Silahkan pilih company.");
                } else {
                    var vars = "?username=" + username + "&password=" + password + "&msdb=" + msdb + "&tomcp=" + toMcp + "&login_module=" + $ummu.vars.login_module,
                        body = {
                            body: {
                                username: username,
                                password: password,
                                msdb: msdb,
                                toMcp: toMcp,
                                login_module: $ummu.vars.login_module
                            },
                        },
                        payload = {
                            username: username,
                            password: password,
                            msdb: msdb,
                            toMcp: toMcp,
                            login_module: $ummu.vars.login_module
                        };

                    var url = $ummu.vars.base_url + "auth/login_oa2/create_oa2" + vars;
                    var params = {
                        url: url,
                        type: "post",
                        action: "create",
                        data: null,
                        cache: true,
                        contentType: "application/json",
                        dataType: "json",
                    };

                    // console.log(params);

                    var ummu = $ummu.ajax.auth.login(params);
                    ummu
                        .done(function (result) {
                            // console.log(result)
                            var response = result;
                            if (response.status == true) {
                                $("#alert").html(
                                    '<div class="alert alert-success">' +
                                    response.message +
                                    "</div>"
                                );
                                window.location.replace($ummu.vars.base_url + "admin");
                            } else {
                                $("#alert").html(
                                    '<div class="alert alert-danger">' +
                                    response.message +
                                    "</div>"
                                );
                            }
                            setTimeout(function () {
                                $("#modal_loader").modal("hide");
                            }, 1000);
                        })
                        .fail(function () {
                            // An error occurred
                            console.log(ummu);
                        });
                }
            });
        },

        login_without_msdb: function () {
            $("#btn_login").on("click", function () {
                var username = $("#username").val(),
                    password = $("#password").val(),
                    vars = "?username=" + username + "&password=" + password + "&login_module=" + $ummu.vars.login_module,
                    body = {
                        body: {
                            username: username,
                            password: password,
                            login_module: $ummu.vars.login_module
                        },
                    },
                    payload = {
                        username: username,
                        password: password,
                        login_module: $ummu.vars.login_module
                    };

                var url = $ummu.vars.base_url + "auth/login/create_without_msdb" + vars;
                var params = {
                    url: url,
                    type: "post",
                    action: "create",
                    data: null,
                    cache: true,
                    contentType: "application/json",
                    dataType: "json",
                };

                console.log(params);

                var ummu = $ummu.ajax.auth.login(params);
                ummu
                    .done(function (result) {
                        // console.log(result)
                        var response = result;
                        if (response.status == true) {
                            $("#alert").html('<div class="alert alert-success">' + response.message + "</div>");
                            window.location.replace($ummu.vars.base_url + "admin");
                        } else {
                            $("#alert").html('<div class="alert alert-danger">' + response.message + "</div>");
                        }
                        setTimeout(function () {
                            $("#modal_loader").modal("hide");
                        }, 1000);
                    })
                    .fail(function () {
                        // An error occurred
                        console.log(ummu);
                    });
            });
        },

        login_mcp: function () {
            var username = $("#username").val(),
                password = $("#password").val(),
                vars = "?username=" + username + "&password=" + password + "&login_module=" + $ummu.vars.login_module,
                body = {
                    body: {
                        username: username,
                        password: password,
                        login_module: $ummu.vars.login_module
                    },
                },
                payload = {
                    username: username,
                    password: password,
                    login_module: $ummu.vars.login_module
                };

            var url = $ummu.vars.base_url + "auth/login/create_without_msdb" + vars;
            var params = {
                url: url,
                type: "post",
                action: "create",
                data: null,
                cache: true,
                contentType: "application/json",
                dataType: "json",
            };

            console.log(params);

            var ummu = $ummu.ajax.auth.login(params);
            ummu
                .done(function (result) {
                    // console.log(result)
                    var response = result;
                    if (response.status == true) {
                        $("#alert").html('<div class="alert alert-success">' + response.message + "</div>");
                        window.location.replace($ummu.vars.base_url + "admin");
                    } else {
                        $("#alert").html('<div class="alert alert-danger">' + response.message + "</div>");
                    }
                    setTimeout(function () {
                        $("#modal_loader").modal("hide");
                    }, 1000);
                })
                .fail(function () {
                    // An error occurred
                    console.log(ummu);
                });
        },

        login_iescm: function () {
            $("#btn_login").on("click", function () {
                var username = $("#username").val(),
                    password = $("#password").val(),
                    vars = "?username=" + username + "&password=" + password + "&login_module=" + $ummu.vars.login_module,
                    body = {
                        body: {
                            username: username,
                            password: password,
                            login_module: $ummu.vars.login_module
                        },
                    },
                    payload = {
                        username: username,
                        password: password,
                        login_module: $ummu.vars.login_module
                    };

                var url = $ummu.vars.base_url + "auth/login/create_without_msdb" + vars;
                var params = {
                    url: url,
                    type: "post",
                    action: "create",
                    data: null,
                    cache: true,
                    contentType: "application/json",
                    dataType: "json",
                };

                console.log(params);

                // var ummu = $ummu.ajax.auth.login(params);
                // ummu
                // .done(function (result) {
                //     // console.log(result)
                //   var response = result;
                //   if (response.status == true) {
                //     $("#alert").html('<div class="alert alert-success">' +response.message +"</div>");
                //     window.location.replace($ummu.vars.base_url + "admin");
                //   } else {
                //     $("#alert").html('<div class="alert alert-danger">' +response.message +"</div>");
                //   }
                //   setTimeout(function () {
                //     $("#modal_loader").modal("hide");
                //   }, 1000);
                // })
                // .fail(function () {
                //     // An error occurred
                //   console.log(ummu);
                // });
            });
        },
    },

    ajax: {
        function: null,
        method: null,

        // *
        // * ajax.auth:
        auth: {
            login: function (params) {
                // console.log(params.data);
                var jqXHR = $.ajax({
                    url: params.url,
                    method: params.type,
                    timeout: 0,
                    headers: {
                        "Content-Type": params.contentType,
                    },
                    data: params.data,
                    prossesing: true,
                    language: {
                        loadingRecords: "&nbsp;",
                        processing: '<div class="spinner"></div>',
                    },
                    beforeSend: function (e) {
                        $("#modal_loader2").modal("show");
                    },
                    complete: function () {
                        //
                    },
                    success: function (response) {
                        // console.log(response)
                        setTimeout(function () {
                            $(".modal-loader2").modal("hide");
                        }, 1000);
                    },
                    error: function (xhr, ajaxOptions, thrownError) {
                        alert(xhr.responseText);
                        $("#modal_loader2").modal("hide");
                    },
                });

                return jqXHR;
            },

            login_phoneNumber_password: function (params) {
                // console.log(params.data);
                var jqXHR = $.ajax({
                    url: params.url,
                    method: params.type,
                    timeout: 0,
                    headers: {
                        "Content-Type": params.contentType,
                    },
                    data: params.data,
                    prossesing: true,
                    language: {
                        loadingRecords: "&nbsp;",
                        processing: '<div class="spinner"></div>',
                    },
                    beforeSend: function (e) {
                        $("#modal_loader2").modal("show");
                    },
                    complete: function () {
                        //
                    },
                    success: function (response) {
                        // console.log(response)
                        setTimeout(function () {
                            $(".modal-loader2").modal("hide");
                        }, 1000);
                    },
                    error: function (xhr, ajaxOptions, thrownError) {
                        alert(xhr.responseText);
                        $("#modal_loader2").modal("hide");
                    },
                });

                return jqXHR;
            },

            phoneNumber_find: function () {
                $ummu.$.auth_alert.html("");

                var payload = JSON.stringify({
                    phone_number: $ummu.$.auth_phoneNumber.val()
                });

                if ($($ummu.$.form_check_phone + "#phone_number").val()) {
                    $($ummu.$.form_check_phone + "#btn_next_step").prop("disabled", true);
                    $($ummu.$.form_check_phone + "#phone_number").addClass("disabled").prop('disabled', true);
                    $($ummu.$.form_check_phone + "#loader_next_step").removeClass("collapse");
                    // $ummu.ajax.auth.phoneNumber_find();
                    var url = $ummu.$.base_url + "auth/phone_number/find";
                    var params = {
                        url: url,
                        type: "post",
                        action: "create",
                        data: payload,
                        cache: true,
                        contentType: "application/json",
                        dataType: "json",
                    };

                    var ummu = $ummu.ajax.ummu3(params);
                    ummu
                        .done(function (result) {
                            $ummu.vars.response = result;
                            var response = result;

                            if (response.status == true) {
                                $ummu.$.auth_alert.html('<div class="alert alert-success">' + response.messages + "</div>");

                                window.location.href = $ummu.$.base_url + 'auth/phone_number/findSuccess?phone_number=' + $ummu.$.auth_phoneNumber.val();
                            } else {
                                $ummu.$.auth_alert.html(
                                    '<div class="alert alert-danger">' + response.messages + "</div>"
                                );
                                $ummu.$.auth_phoneNumber.removeClass('disabled').prop('disabled', false);
                                $("#loader_next_step").addClass("collapse");
                                $("#btn_next_step").removeClass("disabled").prop('disabled', false);
                            }
                        })
                        .fail(function () {
                            console.log(ummu);
                        });
                } else {
                    $ummu.$.auth_alert.html('<div class="alert alert-danger">The Phone Number field is required.</div>');
                }
            },

            phoneNumber_login_password: function (params) {
                $ummu.$.auth_alert.html('');

                var payload = JSON.stringify({
                    phone_number: $($ummu.$.form_login_password + "#phone_number").val(),
                    password: $($ummu.$.form_login_password + "#password").val(),
                });

                if ($($ummu.$.form_login_password + "#password").val()) {
                    $($ummu.$.form_login_password + "#btn_login_password").addClass("disabled");
                    $($ummu.$.form_login_password + "#password").prop("disabled", true);
                    $($ummu.$.form_login_password + "#loader_login").removeClass("collapse");
                    $($ummu.$.form_get_otp + "button").prop("disabled", true);

                    var url = `${$ummu.$.base_url}auth/phone_number/login_password_create`;
                    var params = {
                        url: url,
                        type: "post",
                        action: "create",
                        data: payload,
                        cache: true,
                        contentType: "application/json",
                        dataType: "json",
                    };

                    var ummu = $ummu.ajax.ummu3(params);
                    ummu
                        .done(function (result) {
                            var response = result;
                            // console.log(result)
                            // $ummu.vars.response = result;

                            if (response.status == true) {
                                var hierarchy_modules = response.data.hierarchy_modules;
                                // console.log(hierarchy_modules)
                                localStorage.setItem('ummu_sidebar_menu', JSON.stringify(hierarchy_modules))
                                //     $ummu.$.auth_alert.html(
                                //         '<div class="alert alert-success">' + response.messages + "</div>"
                                //         );

                                //     window.location.href = $ummu.$.base_url + 'auth/phone_number/findSuccess?phone_number=' + $ummu.$.auth_phoneNumber.val();
                                if (response.data.updated_paswd_at == null) {
                                    window.location.href = `${$ummu.$.base_url}admin/config/update_password`;
                                }else{
                                    window.location.replace($ummu.$.base_url + 'admin');
                                }
                            } else {
                                if (response.messages == "Validation errors!") {
                                    $ummu.$.auth_alert.html('<div class="alert alert-danger">' + JSON.stringify(response.errors) + "</div>");
                                } else {
                                    $ummu.$.auth_alert.html('<div class="alert alert-danger">' + response.messages + "</div>");
                                }

                                $($ummu.$.form_login_password + "#btn_login_password").removeClass("disabled");
                                $($ummu.$.form_login_password + "#password").prop("disabled", false);
                                $($ummu.$.form_login_password + "#loader_login").addClass("collapse");
                                $($ummu.$.form_get_otp + "button").prop("disabled", false);

                                // window.location.href = $ummu.$.base_url + 'auth/phone_number/findSuccess?phone_number=' + $($ummu.$.form_login_password + "#phone_number").val();
                                // $ummu.$.auth_phoneNumber.removeClass('disabled').prop('disabled', false);
                                // $("#loader_next_step").addClass("collapse");
                                // $("#btn_next_step").removeClass("disabled").prop('disabled', false);
                            }
                        })
                        .fail(function () {
                            console.log(ummu);
                        });
                } else {
                    $ummu.$.auth_alert.html('<div class="alert alert-danger">The password field is required.</div>');
                }
            },

            phoneNumber_login_otp: function (params) {
                // 
            },

            cek_phone: function () {
                var payload = JSON.stringify({
                    phone_number: $ummu.$.auth_phoneNumber.val()
                });

                var url = $ummu.$.base_url + "auth/phone_number/find";
                var params = {
                    url: url,
                    type: "post",
                    action: "create",
                    data: payload,
                    cache: true,
                    contentType: "application/json",
                    dataType: "json",
                };

                var ummu = $ummu.ajax.ummu3(params);
                ummu
                    .done(function (result) {
                        $ummu.vars.response = result;
                        var response = result;

                        if (response.status == true) {
                            $ummu.$.auth_alert.html(
                                '<div class="alert alert-success">' + response.messages + "</div>"
                            );

                            window.location.href = $ummu.$.base_url + 'auth/phone_number/findSuccess?phone_number=' + $ummu.$.auth_phoneNumber.val();
                        } else {
                            $ummu.$.auth_alert.html(
                                '<div class="alert alert-danger">' + response.messages + "</div>"
                            );
                            $ummu.$.auth_phoneNumber.removeClass('disabled').prop('disabled', false);
                            $("#loader_next_step").addClass("collapse");
                            $("#btn_next_step").removeClass("disabled").prop('disabled', false);
                        }
                    })
                    .fail(function () {
                        // An error occurred
                        console.log(ummu);
                    });
            },

            get_otp_email: function () {
                var payload = JSON.stringify({
                    phone_number: $ummu.$.auth_phoneNumber.val(),
                });

                var url = $ummu.$.base_url + "auth/phone_number/create_otp_email";
                var params = {
                    url: url,
                    type: "post",
                    action: "create",
                    data: payload,
                    cache: true,
                    contentType: "application/json",
                    dataType: "json",
                };

                var ummu = $ummu.ajax.ummu3(params);
                ummu
                    .done(function (result) {
                        // var response = result;
                        // if (response.status == true) {
                        //   $ummu.$.auth_alert.html(
                        //     '<div class="alert alert-success">' + response.messages + "</div>"
                        //   );

                        //   // $("#ummu_auth #page_login_with_phone_number #form_get_otp").addClass("collapse");
                        //   // $("#ummu_auth #page_login_with_phone_number #btn_get_otp_email").removeClass("disabled");
                        //   // $("#ummu_auth #page_login_with_phone_number #form_cek_phone").removeClass("collapse");
                        //   // // $("#ummu_auth #page_login_with_phone_number #form_login_with_phone").removeClass("collapse");
                        //   // window.location.href = $ummu.$.base_url + 'auth/phone_number/login_otp?phone_number=' + phone_number.val();
                        // } else {
                        //   // if (
                        //   //   response.errors == "You have already created an otp before by Email."
                        //   // ) {
                        //   // $("#form_get_otp").addClass("collapse");
                        //   // $("#div_input_password").addClass("collapse");
                        //   // $("#div_input_otp").removeClass("collapse");
                        //   // $("#ummu_auth #page_login_with_phone_number #form_cek_phone").addClass("collapse");
                        //   // $("#ummu_auth #page_login_with_phone_number #form_login_with_phone").removeClass("collapse");
                        //   // }
                        //   // app.views.cek_phone();

                        //   $ummu.$.auth_alert.html(
                        //     '<div class="alert alert-danger">' +
                        //       response.messages +
                        //       "<br>" +
                        //       JSON.stringify(response.errors) +
                        //       "</div>"
                        //   );
                        //   // $("#loader_next_step").addClass("collapse");
                        //   // $("#btn_next_step").removeClass("disabled");

                        //   $("#ummu_auth #page_login_with_phone_number #div_btn_login").removeClass("disabled");
                        //   $("#ummu_auth #page_login_with_phone_number #loader_login").addClass("collapse");
                        // }

                        window.location.href = $ummu.$.base_url + 'auth/phone_number/create_otpSuccess?n=' + $ummu.$.auth_phoneNumber.val();

                        // $("#ummu_auth #page_login_with_phone_number #otp").focus();
                        // $("#ummu_auth #page_login_with_phone_number #form_get_otp button").removeClass("disabled").prop("disabled", false);
                        // $("#ummu_auth #page_login_with_phone_number #form_get_otp .loader-btn-next").addClass("collapse");
                    })
                    .fail(function () {
                        // An error occurred
                        console.log(ummu);
                    });
            },

            get_otp_sms: function () {
                var payload = JSON.stringify({
                    body: {
                        phone_number: $("#phone_number").val(),
                    },
                });

                var url = $ummu.$.base_url + "auth/create_otp_sms";
                var params = {
                    url: url,
                    type: "post",
                    action: "create",
                    data: payload,
                    cache: true,
                    contentType: "application/json",
                    dataType: "json",
                };

                // console.log(JSON.parse(payload))
                // console.log(params)

                var ummu = $ummu.ajax.ummu3(params);
                ummu
                    .done(function (result) {
                        // console.log(result)
                        // var response = JSON.parse(result);
                        var response = result;
                        if (response.status == true) {
                            $("#alert").html(
                                '<div class="alert alert-success">' + response.messages + "</div>"
                            );
                            $("#form_get_otp").addClass("collapse");
                            $("#btn_get_otp_sms").removeClass("disabled");
                            $("#form_cek_phone").addClass("collapse");
                            $("#form_login_with_phone").removeClass("collapse");
                        } else {
                            // if (
                            //   response.errors == "You have already created an otp before by Email."
                            // ) {
                            $("#form_get_otp").addClass("collapse");
                            $("#form_cek_phone").addClass("collapse");
                            $("#form_login_with_phone").removeClass("collapse");
                            // }
                            // app.views.cek_phone();

                            $("#alert").html(
                                '<div class="alert alert-danger">' +
                                response.messages +
                                "<br>" +
                                JSON.stringify(response.errors) +
                                "</div>"
                            );
                            // $("#loader_next_step").addClass("collapse");
                            // $("#btn_next_step").removeClass("disabled");
                        }

                        $("#otp").focus();
                    })
                    .fail(function () {
                        // An error occurred
                        console.log(ummu);
                    });
            },

            get_otp_wa: function () {
                var payload = JSON.stringify({
                    body: {
                        phone_number: $("#phone_number").val(),
                    },
                });

                var url = $ummu.$.base_url + "auth/create_otp_wa";
                var params = {
                    url: url,
                    type: "post",
                    action: "create",
                    data: payload,
                    cache: true,
                    contentType: "application/json",
                    dataType: "json",
                };

                // console.log(JSON.parse(payload))
                // console.log(params)

                var ummu = $ummu.ajax.ummu3(params);
                ummu
                    .done(function (result) {
                        // console.log(result)
                        // var response = JSON.parse(result);
                        var response = result;
                        if (response.status == true) {
                            $("#alert").html(
                                '<div class="alert alert-success">' + response.messages + "</div>"
                            );
                            $("#loader_next_step").addClass("collapse");
                            $("#btn_get_otp_wa").removeClass("disabled");
                            $("#form_cek_phone").addClass("collapse");
                            $("#form_login_with_phone").removeClass("collapse");
                        } else {
                            if (response.status == false) {
                                $("#form_cek_phone").addClass("collapse");
                                $("#form_login_with_phone").removeClass("collapse");
                            }

                            $("#alert").html(
                                '<div class="alert alert-danger">' +
                                response.messages +
                                "<br>" +
                                JSON.stringify(response.errors) +
                                "</div>"
                            );
                            // $("#loader_next_step").addClass("collapse");
                            // $("#btn_next_step").removeClass("disabled");
                        }

                        $("#otp").focus();
                    })
                    .fail(function () {
                        // An error occurred
                        console.log(ummu);
                    });
            },
        },

        show0: function (url) {
            // console.log(payload);
            var jqXHR = $.ajax({
                url: url,
                method: "GET",
                timeout: 0,
                headers: {
                    "Content-Type": "application/json",
                },
                // "data": payload.data,
                prossesing: true,
                language: {
                    loadingRecords: "&nbsp;",
                    processing: '<div class="spinner"></div>',
                },
                beforeSend: function (e) {
                    // // if (payload.type == 'delete') {
                    // //     $('#loader_delete').show()
                    // // }else{
                    // //     $('#modal_loader_input').show()
                    // // }
                    // if (payload.action == 'delete') {
                    //     $('#loader_delete').show()
                    // }else if (payload.action == 'multiple_delete') {
                    //     $('#loader_mulitple_delete').show()
                    // }else if (payload.action == 'insert' || payload.action == 'update') {
                    //     $('#modal_loader_input').show()
                    // }
                    // if(e && e.overrideMimeType) {
                    //     e.overrideMimeType('application/jsoncharset=UTF-8')
                    // }
                    // $('#response_message, #response_message_modal, #response_message_modal_modal').removeClass('text-success msg_animation');
                },
                complete: function () {
                    // if (payload.action == 'delete') {
                    //     $('#loader_delete').hide()
                    // }else if (payload.action == 'multiple_delete') {
                    //     $('#loader_mulitple_delete').hide()
                    // }else if (payload.action == 'insert' || payload.action == 'update') {
                    //     $('#modal_loader_input').hide()
                    // }
                    // // $('#loader_delete').hide()
                    // // $('#loader_mulitple_delete').hide()
                    // // $('#modal_loader_input').hide()
                },
                success: function (response) {
                    // console.log(response)
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                },
            });

            return jqXHR;
        },

        ummu: function (url, payload) {
            // console.log(payload);
            var jqXHR = $.ajax({
                url: url,
                method: payload.type,
                timeout: 0,
                headers: {
                    "Content-Type": payload.contentType,
                },
                data: payload.data,
                prossesing: true,
                language: {
                    loadingRecords: "&nbsp;",
                    processing: '<div class="spinner"></div>',
                },
                beforeSend: function (e) {
                    $("#modal_loader").modal("show");
                    // if (payload.type == 'delete') {
                    //     $('#loader_delete').show()
                    // }else{
                    //     $('#modal_loader_input').show()
                    // }

                    if (payload.action == "delete") {
                        $("#loader_delete").show();
                    } else if (payload.action == "multiple_delete") {
                        $("#loader_mulitple_delete").show();
                    } else if (payload.action == "insert" || payload.action == "update") {
                        $("#modal_loader_input").show();
                    }

                    if (e && e.overrideMimeType) {
                        e.overrideMimeType("application/jsoncharset=UTF-8");
                    }
                    $(
                        "#response_message, #response_message_modal, #response_message_modal_modal"
                    ).removeClass("text-success msg_animation");
                },
                complete: function () {
                    if (payload.action == "delete") {
                        $("#loader_delete").hide();
                    } else if (payload.action == "multiple_delete") {
                        $("#loader_mulitple_delete").hide();
                    } else if (payload.action == "insert" || payload.action == "update") {
                        $("#modal_loader_input").hide();
                    }
                    // $('#loader_delete').hide()
                    // $('#loader_mulitple_delete').hide()
                    // $('#modal_loader_input').hide()
                },
                success: function (response) {
                    // console.log(response)
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                },
            });

            return jqXHR;
        },

        // /*
        // * Dibuat untuk kebutuhan Bootstrap Table
        // * paket hanya payload, contoh otomatis params bootstrap-table
        // * page_url otomatis dari ummu.vars tiggal tambahkan show saja
        // * otomatis modal_loader
        // * */
        ummuBTshow: function (payload) {
            var jqXHR = $.ajax({
                url: `${$ummu.vars.page_url}show`,
                method: payload.type,
                timeout: 0,
                headers: {
                    "Content-Type": payload.contentType,
                },
                data: payload.data,
                prossesing: true,
                language: {
                    loadingRecords: "&nbsp;",
                    processing: '<div class="spinner"></div>',
                },
                beforeSend: function (e) {
                    $("#modal_loader").modal("show");

                    if (e && e.overrideMimeType) {
                        e.overrideMimeType("application/jsoncharset=UTF-8");
                    }
                    // $(
                    //   "#response_message, #response_message_modal, #response_message_modal_modal"
                    //   ).removeClass("text-success msg_animation");
                },
                complete: function () {
                    setTimeout(function () {
                        $(".modal-loader").modal("hide");
                    }, 1000);
                },
                success: function (response) {
                    // console.log(response)
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                    $("#modal_loader").modal("hide");
                },
            });

            return jqXHR;
        },

        // /*
        // * Dibuat untuk kebutuhan Bootstrap Table
        // * paket rFunc dan payload, payload otomatis params bootstrap-table
        // * page_url otomatis dari ummu.vars tiggal tambahkan rFunc saja
        // * otomatis modal_loader
        // * */
        ummuBTshowFunc: function (rFunc, payload) {
            var jqXHR = $.ajax({
                url: $ummu.vars.page_url + rFunc,
                method: payload.type,
                timeout: 0,
                headers: {
                    "Content-Type": payload.contentType,
                },
                data: payload.data,
                prossesing: true,
                language: {
                    loadingRecords: "&nbsp;",
                    processing: '<div class="spinner"></div>',
                },
                beforeSend: function (e) {
                    $("#modal_loader").modal("show");

                    if (e && e.overrideMimeType) {
                        e.overrideMimeType("application/jsoncharset=UTF-8");
                    }
                    // $(
                    //   "#response_message, #response_message_modal, #response_message_modal_modal"
                    //   ).removeClass("text-success msg_animation");
                },
                complete: function () {
                    setTimeout(function () {
                        $(".modal-loader").modal("hide");
                    }, 1000);
                },
                success: function (response) {
                    // console.log(response)
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                    $("#modal_loader").modal("hide");
                },
            });

            return jqXHR;
        },

        ummu2: function (params) {
            // console.log(payload);
            var jqXHR = $.ajax({
                url: params.url,
                method: params.type,
                timeout: 0,
                headers: {
                    "Content-Type": params.contentType,
                },
                data: params.data,
                prossesing: true,
                language: {
                    loadingRecords: "&nbsp;",
                    processing: '<div class="spinner"></div>',
                },
                beforeSend: function (e) {
                    $("#modal_loader").modal("show");
                    // if (payload.type == 'delete') {
                    //     $('#loader_delete').show()
                    // }else{
                    //     $('#modal_loader_input').show()
                    // }

                    if (params.action == "delete") {
                        $("#loader_delete").show();
                    } else if (params.action == "multiple_delete") {
                        $("#loader_mulitple_delete").show();
                    } else if (params.action == "insert" || params.action == "update") {
                        $("#modal_loader_input").show();
                    }

                    if (e && e.overrideMimeType) {
                        e.overrideMimeType("application/jsoncharset=UTF-8");
                    }
                    $(
                        "#response_message, #response_message_modal, #response_message_modal_modal"
                    ).removeClass("text-success msg_animation");
                },
                complete: function () {
                    if (params.action == "delete") {
                        $("#loader_delete").hide();
                    } else if (params.action == "multiple_delete") {
                        $("#loader_mulitple_delete").hide();
                    } else if (params.action == "insert" || params.action == "update") {
                        $("#modal_loader_input").hide();
                    }
                    // $('#loader_delete').hide()
                    // $('#loader_mulitple_delete').hide()
                    // $('#modal_loader_input').hide()

                    // console.log(response)
                    setTimeout(function () {
                        $(".modal-loader").modal("hide");
                    }, 1000);
                },
                success: function (response) {
                    //
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                    $("#modal_loader").modal("hide");
                },
            });

            return jqXHR;
        },

        ummu3: function (params) {
            // console.log(params.data);
            var jqXHR = $.ajax({
                url: params.url,
                method: params.type,
                timeout: 0,
                headers: {
                    "Content-Type": params.contentType,
                },
                data: params.data,
                prossesing: true,
                language: {
                    loadingRecords: "&nbsp;",
                    processing: '<div class="spinner"></div>',
                },
                beforeSend: function (e) {
                    $("#modal_loader").modal("show");
                },
                complete: function () {
                    //
                },
                success: function (response) {
                    // console.log(response)
                    setTimeout(function () {
                        $(".modal-loader").modal("hide");
                    }, 1000);
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                    $("#modal_loader").modal("hide");
                },
            });

            return jqXHR;
        },

        // /*
        // * ummu4();
        // * page_url otomatis dari ummu.vars, tinggal kirimkan saja function berikutnya melalui params
        // * dinamis modal_loader
        // * contoh params di bawah
        // * */
        // /*
        // var params = {
        //     "function": "show",
        //     "type": "POST",
        //     "data": payload,
        //     "cache": true,
        //     "contentType": "application/json",
        //     "dataType": "json",
        //     "loader": true,
        // };
        ummu4: function (params) {
            var jqXHR = $.ajax({
                url: $ummu.vars.page_url + params.function,
                method: params.type,
                timeout: 0,
                headers: {
                    "Content-Type": params.contentType,
                },
                data: params.data,
                prossesing: true,
                language: {
                    loadingRecords: "&nbsp;",
                    processing: '<div class="spinner"></div>',
                },
                beforeSend: function (e) {
                    if (params.loader == true) {
                        $("#modal_loader").modal("show");
                    }
                },
                complete: function () {
                    //
                },
                success: function (response) {
                    // console.log(response)
                    setTimeout(function () {
                        $(".modal-loader").modal("hide");
                    }, 1000);
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                    $("#modal_loader").modal("hide");
                },
            });

            return jqXHR;
        },

        // /**
        // * page_url manual dari params
        // * dinamis modal_loader
        // * */
        // var params = {
        //     "url": $ummu.$.base_url + 'spark/encrypter/generate_password',
        //     "type": "POST",
        //     "data": payload,
        //     "cache": true,
        //     "contentType": "application/json",
        //     "dataType": "json",
        //     "loader": true,
        // };
        ummu5: function (params) {
            // console.log(params.data);
            var jqXHR = $.ajax({
                url: params.url,
                method: params.type,
                timeout: 0,
                headers: {
                    "Content-Type": params.contentType,
                },
                data: params.data,
                prossesing: true,
                language: {
                    loadingRecords: "&nbsp;",
                    processing: '<div class="spinner"></div>',
                },
                beforeSend: function (e) {
                    if (params.loader == true) {
                        $("#modal_loader").modal("show");
                    }
                },
                complete: function () {
                    //
                },
                success: function (response) {
                    // console.log(response)
                    setTimeout(function () {
                        $(".modal-loader").modal("hide");
                    }, 1000);
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                    $("#modal_loader").modal("hide");
                },
            });

            return jqXHR;
        },

        // /**
        // * body = form-data 
        // * url = otomatis dari $ummu.vars.page_url
        // * method = custom
        // * */
        ummu6: function (params) {
            return $.ajax({
                url: $ummu.vars.page_url + params.function,
                method: params.method,
                timeout: 0,
                processData: false,
                mimeType: "multipart/form-data",
                contentType: false,
                data: params.data,
                beforeSend: function (e) {
                    if (params.loader == true) {
                        $("#modal_loader").modal("show");
                    }

                    if (e && e.overrideMimeType) {
                        e.overrideMimeType("application/jsoncharset=UTF-8");
                    }
                },
                complete: function () {
                    setTimeout(function () {
                        $(".modal-loader").modal("hide");
                    }, 1000);
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                },
            });
        },

        // /**
        // * body = form-data 
        // * url = otomatis dari $ummu.vars.page_url tinggal tambahkan aja function berikutnya
        // * method = POST
        // * dinamis modal_loader
        // * */
        // var params = {
        //     "function": 'create',
        //     "data": payload,
        //     "loader": true,
        // };
        ummu7: function (params) {
            return $.ajax({
                url: $ummu.vars.page_url + params.function,
                method: "POST",
                timeout: 0,
                processData: false,
                mimeType: "multipart/form-data",
                contentType: false,
                data: params.data,
                beforeSend: function (e) {
                    if (params.loader == true) {
                        $("#modal_loader").modal("show");
                    }

                    if (e && e.overrideMimeType) {
                        e.overrideMimeType("application/jsoncharset=UTF-8");
                    }
                },
                complete: function () {
                    setTimeout(function () {
                        $(".modal-loader").modal("hide");
                    }, 1000);
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                },
            });
        },

        // body = form-data
        ummu7b: function (params) {
            return $.ajax({
                url: `${$ummu.vars.page_url}${$ummu.ajax.function}`,
                method: "POST", //karna mimeType = "multipart/form-data", maka method wajib "POST"
                timeout: 0,
                processData: false,
                mimeType: "multipart/form-data",
                contentType: false,
                data: params.data,
                beforeSend: function (e) {
                    if (params.loader == true) {
                        $("#text_loader").html(params.textLoader)
                        $("#modal_loader").modal("show");
                    }

                    if (e && e.overrideMimeType) {
                        e.overrideMimeType("application/jsoncharset=UTF-8");
                    }
                },
                complete: function () {
                    setTimeout(function () {
                        $(".modal-loader").modal("hide");
                    }, 1000);
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                },
            });
        },

        // /*
        // * page_url otomatis dari ummu.vars.page_url, tinggal kirimkan saja function berikutnya melalui params
        // * method dinamis dikirim dari params
        // * dinamis modal_loader
        // * contoh params di bawah
        // * */
        // /*
        // contoh: 
        // params = {
        //     "function": "create"
        //     "method": "POST",
        //     "data": payload,
        //     "cache": true,
        //     "contentType": "application/json",
        //     "dataType": "json",
        //     "loader": true,
        // };
        ummu8: function (params) {
            $("#text_loader").html('')
            var jqXHR = $.ajax({
                url: $ummu.vars.page_url + params.function,
                method: params.method,
                timeout: 0,
                headers: {
                    "Content-Type": params.contentType,
                },
                data: params.data,
                prossesing: true,
                language: {
                    loadingRecords: "&nbsp;",
                    processing: '<div class="spinner"></div>',
                },
                beforeSend: function (e) {
                    if (params.loader == true) {
                        $("#text_loader").html(params.textLoader)
                        $("#modal_loader").modal("show");
                    }
                },
                complete: function () {
                    //
                },
                success: function (response) {
                    $("#text_loader").html('')
                    // console.log(response)
                    setTimeout(function () {
                        $(".modal-loader").modal("hide");
                    }, 1000);
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                    $("#modal_loader").modal("hide");
                },
            });

            return jqXHR;
            // return params;
        },

        // /**
        // * page_url host otomatis, tinggal menambahkan path saja
        // * dinamis modal_loader
        // * */
        // var params = {
        //     "path": 'admin/config/show_hierarchy_modules',
        //     "type": "GET",
        //     "data": payload,
        //     "cache": true,
        //     "contentType": "application/json",
        //     "dataType": "json",
        //     "loader": true,
        // };
        ummu9: function (params) {
            var jqXHR = $.ajax({
                url: newURL().origin + '/' + params.path,
                method: params.type,
                timeout: 0,
                headers: {
                    "Content-Type": params.contentType,
                },
                data: params.data,
                prossesing: true,
                language: {
                    loadingRecords: "&nbsp;",
                    processing: '<div class="spinner"></div>',
                },
                beforeSend: function (e) {
                    if (params.loader == true) {
                        $("#modal_loader").modal("show");
                    }
                },
                complete: function () {
                    //
                },
                success: function (response) {
                    // console.log(response)
                    setTimeout(function () {
                        $(".modal-loader").modal("hide");
                    }, 1000);
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                    $("#modal_loader").modal("hide");
                },
            });

            return jqXHR;
        },

        // /**
        // * page_url host otomatis, tinggal menambahkan path saja
        // * dinamis modal_loader
        // * */
        // var params = {
        //     "func": 'show_clients',
        //     "type": "GET",
        //     "data": payload,
        //     "cache": true,
        //     "contentType": "application/json",
        //     "dataType": "json",
        //     "loader": true,
        // };
        ummu10: function (params) {
            var jqXHR = $.ajax({
                url: $ummu.vars.page_url + '/' + params.func,
                method: params.type,
                timeout: 0,
                headers: {
                    "Content-Type": params.contentType,
                },
                data: params.data,
                prossesing: true,
                language: {
                    loadingRecords: "&nbsp;",
                    processing: '<div class="spinner"></div>',
                },
                beforeSend: function (e) {
                    if (params.loader == true) {
                        $("#modal_loader").modal("show");
                    }
                },
                complete: function () {
                    //
                },
                success: function (response) {
                    // console.log(response)
                    setTimeout(function () {
                        $(".modal-loader").modal("hide");
                    }, 1000);
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                    $("#modal_loader").modal("hide");
                },
            });

            return jqXHR;
        },


        ummay: function (url, payload) {
            // console.log(payload);
            var jqXHR = $.ajax({
                url: url,
                method: payload.type,
                timeout: 0,
                headers: {
                    "Content-Type": payload.contentType,
                },
                data: payload.data,
                beforeSend: function (e) {
                    // if (payload.action == 'delete') {
                    //     $('#loader_delete').show()
                    // }else if (payload.action == 'multiple_delete') {
                    //     $('#loader_mulitple_delete').show()
                    // }else if (payload.action == 'insert' || payload.action == 'update') {
                    //     $('#modal_loader_input').show()
                    // }
                    $(".modal-loader").modal("show");

                    if (e && e.overrideMimeType) {
                        e.overrideMimeType("application/jsoncharset=UTF-8");
                    }
                    // $('#response_message').removeClass('text-success msg_animation');
                },
                complete: function () {
                    if (payload.action == "delete") {
                        $("#loader_delete").hide();
                    } else if (payload.action == "multiple_delete") {
                        $("#loader_mulitple_delete").hide();
                    } else if (payload.action == "insert" || payload.action == "update") {
                        $("#modal_loader_input").hide();
                    }

                    setTimeout(function () {
                        $(".modal-loader").modal("hide");
                    }, 1000);
                },
                success: function (response) {
                    // console.log(response)
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                },
            });

            return jqXHR;
        },

        ummay2: function (url, payload) {
            // console.log(payload);
            var jqXHR = $.ajax({
                url: url,
                method: payload.type,
                timeout: 0,
                headers: {
                    "Content-Type": payload.contentType,
                    'Msdb-Token': window.settings.msdbToken || null,
                    'Authorization': window.settings.token || null
                },
                data: payload.data,
                beforeSend: function (e) {
                    $(".modal-loader").modal("show");

                    if (e && e.overrideMimeType) {
                        e.overrideMimeType("application/jsoncharset=UTF-8");
                    }
                },
                complete: function () {
                    if (payload.action == "delete") {
                        $("#loader_delete").hide();
                    } else if (payload.action == "multiple_delete") {
                        $("#loader_mulitple_delete").hide();
                    } else if (payload.action == "insert" || payload.action == "update") {
                        $("#modal_loader_input").hide();
                    }

                    setTimeout(function () {
                        $(".modal-loader").modal("hide");
                    }, 1000);
                },
                success: function (response) {
                    // console.log(response)
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                },
            });

            return jqXHR;
        },

        ummuUpload: function () {
            var formData = new FormData();
            formData.append("file_mygallery", $("#file_mygallery")[0].files[0]);
            return $.ajax({
                url: $base_url + "mygallery/create",
                method: "POST",
                timeout: 0,
                processData: false,
                mimeType: "multipart/form-data",
                contentType: false,
                data: formData,
                beforeSend: function (e) {
                    $("#modal_loader").modal("show");
                    if (e && e.overrideMimeType) {
                        e.overrideMimeType("application/jsoncharset=UTF-8");
                    }
                },
                complete: function () {
                    setTimeout(function () {
                        $(".modal-loader").modal("hide");
                    }, 1000);
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                },
            });
        },

        show: function (url, payload) {
            console.log(payload);
            var jqXHR = $.ajax({
                url: url,
                method: payload.type,
                timeout: 0,
                headers: {
                    "Content-Type": payload.contentType,
                },
                data: payload.data,
                beforeSend: function (e) {
                    $("#modal_loader_input").show();
                    if (e && e.overrideMimeType) {
                        e.overrideMimeType("application/jsoncharset=UTF-8");
                    }
                    $("#response_message").removeClass("text-success msg_animation");
                },
                complete: function () {
                    setTimeout(function () {
                        $("#modal_loader").modal("hide");
                    }, 1000);
                },
                success: function (response) {
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                },
            });

            return jqXHR;
        },

        findAll: function (params, url) {
            var data = params.data;

            if (data.sort) {
                var sort = data.sort;
            } else {
                var sort = "id";
            }

            if (data.order) {
                var order = data.order;
            } else {
                var order = "desc";
            }

            var jqXHR = $.ajax({
                url:
                    $base_url +
                    url +
                    "/findAll?limit=" +
                    data.limit +
                    "&offset=" +
                    data.offset +
                    "&sort=" +
                    sort +
                    "&order=" +
                    order +
                    "&search=" +
                    data.search,
                method: "GET",
                timeout: 0,
            });

            return jqXHR;
        },

        save: function (url, method, payload) {
            console.log(payload);
        },

        create: function (url, payload) {
            var jqXHR = $.ajax({
                url: url,
                method: "POST",
                timeout: 0,
                headers: {
                    "Content-Type": "application/json",
                },
                data: payload,
                beforeSend: function (e) {
                    $("#modal_loader_input").show();
                    if (e && e.overrideMimeType) {
                        e.overrideMimeType("application/jsoncharset=UTF-8");
                    }
                    $("#response_message").html("");
                    $("#response_message").removeClass("text-success msg_animation");
                },
                complete: function () {
                    $("#modal_loader_input").hide();
                },
                success: function (response) {
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                },
            });

            return jqXHR;
        },

        update: function (url, payload) {
            var jqXHR = $.ajax({
                url: url,
                method: "PUT",
                timeout: 0,
                headers: {
                    "Content-Type": "application/json",
                },
                data: payload,
                beforeSend: function (e) {
                    $("#modal_loader_input").show();
                    if (e && e.overrideMimeType) {
                        e.overrideMimeType("application/jsoncharset=UTF-8");
                    }
                    $("#response_message").html("");
                    $("#response_message").removeClass("text-success msg_animation");
                },
                complete: function () {
                    $("#modal_loader_input").hide();
                },
                success: function (response) {
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                },
            });

            return jqXHR;
        },

        delete: function (url, params) {
        },

        multiple_delete(url, rows) {

            $("#btn_approve").prop("disabled", true);
            $("#modal_loader_approval").show();

            var r = [];
            $.each(rows, function (index, value) {
                r[index] = {};

                r[index] = value.id;
            });

            var payload = JSON.stringify({
                body: {
                    ids: r,
                },
            });

            console.log(payload);

            var params = {
                type: "delete",
                action: "multiple_delete",
                data: payload,
                cache: true,
                contentType: "application/json",
                dataType: "json",
            };

            var ummu = $ummu.ajax.ummay(url, params);
            ummu
                .done(function (result) {
                    var response = JSON.parse(result);
                })
                .fail(function () {
                    console.log(ummu);
                });
        },

        // /**
        // * page_url host otomatis, tinggal menambahkan path saja
        // * dinamis modal_loader
        // * */
        // var params = {
        //     "path": 'admin/photos/create',
        //     "type": "POST",
        //     "data": payload,
        //     "cache": true,
        //     "contentType": "application/json",
        //     "dataType": "json",
        //     "loader": true,
        // };
        upload: function () {
            var formData = new FormData();
            formData.append("file_mygallery", $("#file_mygallery")[0].files[0]);
            return $.ajax({
                url: $base_url + "mygallery/create",
                method: "POST",
                timeout: 0,
                processData: false,
                mimeType: "multipart/form-data",
                contentType: false,
                data: formData,
                beforeSend: function (e) {
                    $("#modal_loader").modal("show");
                    if (e && e.overrideMimeType) {
                        e.overrideMimeType("application/jsoncharset=UTF-8");
                    }
                },
                complete: function () {
                    setTimeout(function () {
                        $(".modal-loader").modal("hide");
                    }, 1000);
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                },
            });
        },

        wilayahIndonesia: {
            getRegencies: function (provincie_id, auto_slected) {
                $.ajax({
                    type: "GET",
                    url:
                        $base_url +
                        "admin/referensi/wilayah_indonesia/regencies/" +
                        provincie_id,
                    dataType: "JSON",
                    contentType: false,
                    processData: false,
                })
                    .done(function (result) {
                        var data = result;
                        console.log(data);
                        for (let index in data) {
                            if (data[index].id == auto_slected) {
                                var selected_auto = "selected";
                            } else {
                                var selected_auto = "";
                            }
                            $("#regencies").append(
                                "<option value='" +
                                data[index].id +
                                "'" +
                                selected_auto +
                                " >" +
                                data[index].name +
                                "</option>"
                            );
                        }
                        $("#regencies").attr("disabled", false);

                        $("#regencies").select2({
                            dropdownParent: $("#InsertModal"),
                            theme: "bootstrap4",
                        });
                    })
                    .fail(function () {
                    });
            },

            getDistricts: function (regencie_id, auto_slected) {
                $.ajax({
                    type: "GET",
                    url:
                        $base_url +
                        "admin/referensi/wilayah_indonesia/districts/" +
                        regencie_id,
                    dataType: "JSON",
                    contentType: false,
                    processData: false,
                })
                    .done(function (result) {
                        var data = result;
                        console.log(data);
                        for (let index in data) {
                            if (data[index].id == auto_slected) {
                                var selected_auto = "selected";
                            } else {
                                var selected_auto = "";
                            }
                            $("#districts").append(
                                "<option value='" +
                                data[index].id +
                                "'" +
                                selected_auto +
                                ">" +
                                data[index].name +
                                "</option>"
                            );
                        }
                        $("#districts").attr("disabled", false);

                        $("#districts").select2({
                            dropdownParent: $("#InsertModal"),
                            theme: "bootstrap4",
                        });
                    })
                    .fail(function () {
                    });
            },

            getVillages: function (district_id, auto_slected) {
                $.ajax({
                    type: "GET",
                    url:
                        $base_url +
                        "admin/referensi/wilayah_indonesia/villages/" +
                        district_id,
                    dataType: "JSON",
                    contentType: false,
                    processData: false,
                })
                    .done(function (result) {
                        var data = result;
                        console.log(data);
                        for (let index in data) {
                            if (data[index].id == auto_slected) {
                                var selected_auto = "selected";
                            } else {
                                var selected_auto = "";
                            }
                            $("#villages").append(
                                "<option value='" +
                                data[index].id +
                                "'" +
                                selected_auto +
                                ">" +
                                data[index].name +
                                "</option>"
                            );
                        }
                        $("#villages").attr("disabled", false);

                        $("#villages").select2({
                            dropdownParent: $("#InsertModal"),
                            theme: "bootstrap4",
                        });
                    })
                    .fail(function () {
                    });
            },
        },

        masterData: {},

        getRefStatusMahasiswa: function () {
            var jqXHR = $.ajax({
                type: "GET",
                url: $base_url + "admin/referensi/get_ref_status_mahasiswa/",
                dataType: "JSON",
                contentType: false,
                processData: false,
            });

            return jqXHR;
        },

        getRefJenisTinggal: function () {
            var jqXHR = $.ajax({
                type: "GET",
                url: $base_url + "admin/referensi/jenis_tinggal/",
                dataType: "JSON",
                contentType: false,
                processData: false,
            });

            return jqXHR;
        },

        getRefAlatTransportasi: function () {
            var jqXHR = $.ajax({
                type: "GET",
                url: $base_url + "admin/referensi/alat_transportasi/",
                dataType: "JSON",
                contentType: false,
                processData: false,
            });

            return jqXHR;
        },

        getRefPekerjaan: function () {
            var jqXHR = $.ajax({
                type: "GET",
                url: $base_url + "admin/referensi/pekerjaan/",
                dataType: "JSON",
                contentType: false,
                processData: false,
            });

            return jqXHR;
        },

        getRefPenghasilan: function () {
            var jqXHR = $.ajax({
                type: "GET",
                url: $base_url + "admin/referensi/penghasilan/",
                dataType: "JSON",
                contentType: false,
                processData: false,
            });

            return jqXHR;
        },

        getRefPendidikan: function () {
            var jqXHR = $.ajax({
                type: "GET",
                url: $base_url + "admin/referensi/pendidikan/",
                dataType: "JSON",
                contentType: false,
                processData: false,
            });

            return jqXHR;
        },

        getProdi: function () {
            var jqXHR = $.ajax({
                type: "GET",
                url:
                    $base_url +
                    "admin/prodi/findAll?limit=10&offset=0&sort=id&order=desc&search=",
                dataType: "JSON",
                contentType: false,
                processData: false,
            });

            return jqXHR;
        },

        aumImport: function (url) {
            var form = new FormData();
            form.append("file", $("#file_import")[0].files[0]);

            var settings = {
                url: url,
                method: "POST",
                timeout: 0,
                headers: {
                    // "Content-Type": "multipart/form-data"
                },
                processData: false,
                mimeType: "multipart/form-data",
                contentType: false,
                data: form,
                beforeSend: function (e) {
                    $("#modal_import #loader").show();
                },
                complete: function () {
                    $("#modal_import #loader").hide();
                },
                success: function (response) {
                    console.log(response);
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                },
            };

            return $.ajax(settings);
        },

        aumImport2: function (url) {
            var form = new FormData();
            form.append("file", $("#file_import")[0].files[0]);
            form.append("periode_id", $("#periode").val());

            var settings = {
                url: url,
                method: "POST",
                timeout: 0,
                headers: {
                    // "Content-Type": "multipart/form-data"
                },
                processData: false,
                mimeType: "multipart/form-data",
                contentType: false,
                data: form,
                beforeSend: function (e) {
                    $("#modal_import2 #loader").show();
                },
                complete: function () {
                    $("#modal_import2 #loader").hide();
                },
                success: function (response) {
                    console.log(response);
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                },
            };

            return $.ajax(settings);
        },

        show_data_empty: function () {
            return {
                "status": true,
                "message": "Get data success.",
                "rows": [],
                "total": 0,
                "count": 0
            }
        },

        payroll: {
            payslip_periode: {
                create: function () {
                },
            },
        },

        mygallery: {
            photos: {
                upload: function () {
                    var formData = new FormData();
                    formData.append("file_upload", $("#file_upload")[0].files[0]);
                    formData.append("file_description", $("#file_description").val());
                    return $.ajax({
                        url: $base_url + "mygallery/photos/create",
                        method: "POST",
                        timeout: 0,
                        processData: false,
                        mimeType: "multipart/form-data",
                        contentType: false,
                        data: formData,
                        beforeSend: function (e) {
                            $("#modal_loader").modal("show");
                            if (e && e.overrideMimeType) {
                                e.overrideMimeType("application/jsoncharset=UTF-8");
                            }
                        },
                        complete: function () {
                            setTimeout(function () {
                                $(".modal-loader").modal("hide");
                            }, 1000);
                        },
                        error: function (xhr, ajaxOptions, thrownError) {
                            alert(xhr.responseText);
                        },
                    });
                },
            },
        },

        hazard_report: {
            release: function () {
                var rows = $ummu.vars.rows;
                var url = globalVar.pageUrl;
                var r = [];
                $.each(rows, function (index, value) {
                    r[index] = {};
                    r[index] = value.id;
                });

                var payload = JSON.stringify({
                    body: {
                        ids: r,
                    },
                });

                var params = {
                    url: url + "release",
                    type: "put",
                    data: payload,
                    cache: true,
                    contentType: "application/json",
                    dataType: "json",
                };

                $("#text_loader").html("Release in process...");
                var ummu = $ummu.ajax.ummu3(params);
                $("#modal_release_confirm").modal("hide");
                ummu
                    .done(function (result) {
                        table.rows(".selected").remove().draw();
                        $ummu.views.hazard_report.layout();
                    })
                    .fail(function () {
                        console.log(ummu);
                    });
            },

            approve: function () {
                var rows = $ummu.vars.rows;
                var row = $ummu.vars.row;
                var url = globalVar.pageUrl;
                var r = [];

                if ($ummu.vars.is_row == true) {
                    r = [row.id];
                } else {
                    $.each(rows, function (index, value) {
                        r[index] = {};
                        r[index] = value.id;
                    });
                }

                var payload = JSON.stringify({
                    body: {
                        ids: r,
                    },
                });

                var params = {
                    url: url + "approve",
                    type: "put",
                    data: payload,
                    cache: true,
                    contentType: "application/json",
                    dataType: "json",
                };


                $("#text_loader").html("Approve in process...");
                var ummu = $ummu.ajax.ummu3(params);
                $("#modal_approve_confirm").modal("hide");
                ummu
                    .done(function (result) {
                        table.rows(".selected").remove().draw();
                        $ummu.views.hazard_report.layout();
                        $("#modal_form").modal("hide");
                    })
                    .fail(function () {
                        console.log(ummu);
                    });
            },

            reject: function () {
                var rows = $ummu.vars.rows;
                var row = $ummu.vars.row;
                var url = globalVar.pageUrl;

                if ($ummu.vars.is_row == true) {
                    body = [
                        {
                            id: row.id,
                            document_number: row.nomor_dokumen,
                            phone_number: row.phone_number,
                            remark: $("#modal_reject_confirm #remark").val(),
                        },
                    ];

                    var payload = JSON.stringify({
                        body: body,
                    });
                } else {
                    var r = [];
                    var dn = [];
                    var phone = [];
                    var body = [];

                    $.each(rows, function (index, value) {
                        r[index] = {};
                        dn[index] = {};
                        phone[index] = {};

                        r[index] = value.id;
                        dn[index] = value.document_number;
                        phone[index] = value.phone_number;

                        body[index] = {
                            id: value.id,
                            document_number: value.document_number,
                            phone_number: value.phone_number,
                            remark: $("#modal_reject_confirm #remark").val(),
                        };
                    });

                    var payload = JSON.stringify({
                        body: body,
                    });
                }

                var params = {
                    url: $ummu.vars.page_url + "reject",
                    type: "put",
                    data: payload,
                    cache: true,
                    contentType: "application/json",
                    dataType: "json",
                };

                $("#text_loader").html("Reject in process...");
                var ummu = $ummu.ajax.ummu3(params);
                $("#modal_reject_confirm").modal("hide");
                ummu
                    .done(function (result) {
                        table.rows(".selected").remove().draw();
                        $ummu.views.hazard_report.layout();
                        $("#modal_form").modal("hide");
                    })
                    .fail(function () {
                        console.log(ummu);
                    });
            },

            reject_one: function () {
                var row = $ummu.vars.row;

                var payload = JSON.stringify({
                    body: {
                        id: row.id,
                        document_number: row.document_number,
                        phone_number: row.phone_number,
                        remark: $("#modal_reject_confirm #remark").val(),
                    },
                });

                var params = {
                    url: $ummu.vars.page_url + "reject",
                    type: "put",
                    data: payload,
                    cache: true,
                    contentType: "application/json",
                    dataType: "json",
                };

                $("#text_loader").html("Reject in process...");
                var ummu = $ummu.ajax.ummu3(params);
                $("#modal_reject_confirm").modal("hide");
                ummu
                    .done(function (result) {
                        table.rows(".selected").remove().draw();
                        $ummu.views.hazard_report.layout();
                    })
                    .fail(function () {
                        console.log(ummu);
                    });
            },

            reject_do: function () {
                var rows = $ummu.vars.rows;
                var url = globalVar.pageUrl;
                var r = [];
                var dn = [];
                var phone = [];
                var body = [];

                $.each(rows, function (index, value) {
                    r[index] = {};
                    dn[index] = {};
                    phone[index] = {};

                    r[index] = value.id;
                    dn[index] = value.document_number;
                    phone[index] = value.phone_number;

                    body[index] = {
                        id: value.id,
                        document_number: value.document_number,
                        phone_number: value.phone_number,
                        remark: $("#modal_reject_confirm #remark").val(),
                    };
                });

                var payload = JSON.stringify({
                    body: body,
                });

                var params = {
                    url: $ummu.vars.page_url + "reject",
                    type: "put",
                    data: payload,
                    cache: true,
                    contentType: "application/json",
                    dataType: "json",
                };

                $("#text_loader").html("Reject in process...");
                var ummu = $ummu.ajax.ummu3(params);
                $("#modal_reject_confirm").modal("hide");
                ummu
                    .done(function (result) {
                        table.rows(".selected").remove().draw();
                        $ummu.views.hazard_report.layout();
                    })
                    .fail(function () {
                        console.log(ummu);
                    });
            },
        },

        applicant: {
            approve: function () {
                var rows = $ummu.vars.rows;
                var url = globalVar.pageUrl;
                var r = [];
                $.each(rows, function (index, value) {
                    r[index] = {};
                    r[index] = value.id;
                });

                var payload = JSON.stringify({
                    body: {
                        ids: r,
                    },
                });

                var params = {
                    url: $ummu.vars.page_url + "approve",
                    type: "put",
                    action: "update",
                    data: payload,
                    cache: true,
                    contentType: "application/json",
                    dataType: "json",
                };

                $("#text_loader").html("Approve in process...");
                var ummu = $ummu.ajax.ummu3(params);
                $("#modal_approve_confirm").modal("hide");
                ummu
                    .done(function (result) {
                        table.rows(".selected").remove().draw();
                    })
                    .fail(function () {
                        console.log(ummu);
                    });
            },
            reject: function () {
                var rows = $ummu.vars.rows;
                var r = [];
                $.each(rows, function (index, value) {
                    r[index] = {};
                    r[index] = value.id;
                });

                var payload = JSON.stringify({
                    body: {
                        ids: r,
                    },
                });

                var params = {
                    url: $ummu.vars.page_url + "reject",
                    type: "put",
                    data: payload,
                    cache: true,
                    contentType: "application/json",
                    dataType: "json",
                };

                $("#text_loader").html("Reject in process...");
                var ummu = $ummu.ajax.ummu3(params);
                $("#modal_reject_confirm").modal("hide");
                ummu
                    .done(function (result) {
                        table.rows(".selected").remove().draw();
                    })
                    .fail(function () {
                        console.log(ummu);
                    });
            },
        },
    },

    ajax2: {
        // ============================================================
        // mengirim teks/data biasa (Tanpa File)
        // ============================================================
        // var dataBiasa = {
        //     nama: "Andi",
        //     email: "andi@email.com"
        // };
        // // Tinggal panggil fungsinya
        // kirimAjax("/api/simpan-user", dataBiasa);
        // ============================================================


        // ============================================================
        // mengirim data + FILE / GAMBAR
        // ============================================================
        // // Ambil data dari elemen <form> yang punya input file
        // var formElement = document.getElementById("formDenganFile");
        // var dataDenganFile = new FormData(formElement);

        // // Atau bisa juga tambah manual lewat script:
        // // dataDenganFile.append("foto", $("#input_foto")[0].files[0]);

        // // Panggil fungsi yang sama, otomatis jalan untuk file!
        // kirimAjax("/api/upload-profil", dataDenganFile);
        // ============================================================

        send: function(dataInput) {
            // 1. Cek apakah dataInput merupakan FormData (untuk upload file)
            var pakaiFormData = dataInput instanceof FormData;

            return $.ajax({
                url: `${$ummu.url.base_page}`,
                method: "POST",
                data: dataInput,
                dataType: "json",
                
                // 2. Atur otomatis berdasarkan hasil pengecekan di atas
                contentType: pakaiFormData ? false : "application/x-www-form-urlencoded; charset=UTF-8",
                processData: pakaiFormData ? false : true,
                
                beforeSend: function () {
                    $("#modal_loader").modal("show");
                },
                success: function (response) {
                    console.log("Request sukses:", response);
                    setTimeout(function () {
                        $(".modal-loader").modal("hide");
                    }, 1000);
                },
                error: function (xhr) {
                    console.error("Request gagal:", xhr.responseText);
                    alert("Terjadi kesalahan: " + xhr.statusText);
                },
                complete: function () {
                    $("#modal_loader").modal("hide");
                }
            });

            // return $.ajax({
            //     url: $ummu.vars.page_url + params.function,
            //     method: "POST",
            //     timeout: 0,
            //     processData: false,
            //     mimeType: "multipart/form-data",
            //     contentType: false,
            //     data: params.data,
            //     beforeSend: function (e) {
            //         if (params.loader == true) {
            //             $("#modal_loader").modal("show");
            //         }

            //         if (e && e.overrideMimeType) {
            //             e.overrideMimeType("application/jsoncharset=UTF-8");
            //         }
            //     },
            //     complete: function () {
            //         setTimeout(function () {
            //             $(".modal-loader").modal("hide");
            //         }, 1000);
            //     },
            //     error: function (xhr, ajaxOptions, thrownError) {
            //         alert(xhr.responseText);
            //     },
            // });
        },

        get: function(params) {
            //
        },

        /** =====================================
         * body : json
        * dinamis modal_loader
        * */

        // CONTOH :
        // var params = {
        //     "data": payload,
        //     "loader": true,
        //     "textLoader": 'Insert data on progress...'
        // };
        post_json: function(params) {
            $("#text_loader").html('')
            var jqXHR = $.ajax({
                url: `${$ummu.url.base_page}`,
                method: 'POST',
                timeout: 0,
                headers: {
                    "Content-Type": 'application/json',
                },
                data: params.data,
                prossesing: true,
                language: {
                    loadingRecords: "&nbsp;",
                    processing: '<div class="spinner"></div>',
                },
                beforeSend: function (e) {
                    if (params.loader == true) {
                        $("#text_loader").html(params.textLoader)
                        $("#modal_loader").modal("show");
                    }
                },
                complete: function () {
                    //
                },
                success: function (response) {
                    $("#text_loader").html('')
                    // console.log(response)
                    setTimeout(function () {
                        $(".modal-loader").modal("hide");
                    }, 1000);
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                    $("#modal_loader").modal("hide");
                },
            });

            return jqXHR;
        },

        /** =====================================
        * body = form-data 
        * dinamis modal_loader
        * */

        // CONTOH :
        // var params = {
        //     "data": payload,
        //     "loader": true,
        // };
        post_formData: function (params) {
            var jqXHR = $.ajax({
                url: `${$ummu.url.base_page}`,
                method: "POST",
                timeout: 0,
                processData: false,
                mimeType: "multipart/form-data",
                contentType: false,
                data: params.data,
                beforeSend: function (e) {
                    if (params.loader == true) {
                        $("#modal_loader").modal("show");
                    }

                    if (e && e.overrideMimeType) {
                        e.overrideMimeType("application/json; charset=UTF-8");
                    }
                },
                complete: function () {
                    setTimeout(function () {
                        $(".modal-loader").modal("hide");
                    }, 1000);
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                },
            });

            return jqXHR;
        },

        put: function(params) {
            //
        },

        delete: function(params) {
            //
        },
    },

    google: {
        chart: {
            init: function (drawVisualization) {
                google.charts.load('current', {
                    'packages': ['corechart']
                });
                google.charts.setOnLoadCallback(drawVisualization);
            },

            drawCombo: function (data, options, element_id) {
                const chart = new google.visualization.ComboChart(document.getElementById(element_id));
                chart.draw(data, options);
            },

            drawBar: function (data, options, element_id) {
                const chart = new google.visualization.BarChart(document.getElementById(element_id));
                chart.draw(data, options);
            },

            drawColumn: function (data, options, element_id) {
                var chart = new google.charts.Bar(document.getElementById(element_id));
                chart.draw(data, google.charts.Bar.convertOptions(options));
            },

            drawLine: function (data, options, element_id) {
                const chart = new google.visualization.LineChart(document.getElementById(element_id));
                chart.draw(data, options);
            },

            drawPie: function (data, options, element_id) {
                const chart = new google.visualization.PieChart(document.getElementById(element_id));
                chart.draw(data, options);
            },
        }
    },

    func: {
        isNull: function ($element_id) {
            if ($element_id.val() == "" || $element_id.val() == null || $element_id.val() == 'undefined') {
                return true
            } else {
                return false
            }
        },

        isValue: function ($element_id) {
            if ($element_id == "" || $element_id == null || $element_id == 'undefined') {
                return false
            } else {
                return true
            }
        },

        copyText: function (element_id) {
            var copyText = document.getElementById(element_id);

            copyText.select();
            copyText.setSelectionRange(0, 99999);

            navigator.clipboard.writeText(copyText.value);

            $("#" + element_id + "_alert_copy").html("Text has been copied.");
        },

        ch_message: function (message) {
            const text = '<i class="fas fa-info-circle"></i> ' + message + " . . .";
            $("#response_message").html(text).addClass("text-success msg_animation");
        },

        ch_message_modal: function (message) {
            const text = '<i class="fas fa-info-circle"></i> ' + message + " . . .";
            $("#response_message_modal")
                .html(text)
                .addClass("text-success msg_animation");
        },

        ch_message_modal_modal: function (message) {
            const text = '<i class="fas fa-info-circle"></i> ' + message + " . . .";
            $("#response_message_modal_modal")
                .removeClass()
                .html(text)
                .addClass("text-success msg_animation");
        },

        countDate: function (datetime1, datetime2) {
            var inDetik = new Date(datetime2) - new Date(datetime1);
            var inMenit = Math.floor(inDetik / 60000);
            var inJam = Math.floor(inMenit / 60);
            var inHari = Math.floor(inJam / 24);

            var menit = inMenit - inJam * 60;
            var jam = inJam - inHari * 24;

            var response = inHari + " days, " + jam + " hours, " + menit + " minutes";

            return response;
        },

        countDate2: function (datetime1, datetime2) {
            var inDetik = new Date(datetime2) - new Date(datetime1);
            var inMenit = Math.floor(inDetik / 60000);
            var inJam = Math.floor(inMenit / 60);
            var inHari = Math.floor(inJam / 24);

            var menit = inMenit - inJam * 60;
            var jam = inJam - inHari * 24;

            var response =
                inHari +
                " <span class='text-muted'>days</span>, " +
                jam +
                " <span class='text-muted'>hours</span>, " +
                menit +
                " <span class='text-muted'>minutes</span>";

            return response;
        },

        countDate3: function (datetime1, datetime2) {
            var inDetik = new Date(datetime2) - new Date(datetime1);
            var inMenit = Math.floor(inDetik / 60000);
            var inJam = Math.floor(inMenit / 60);
            var inHari = Math.floor(inJam / 24);

            var menit = inMenit - inJam * 60;
            var jam = inJam - inHari * 24;

            var response = inHari + " day, " + jam + " hour, " + menit + " minute";

            return response;
        },

        countDate4: function (datetime1, datetime2) {
            var inDetik = new Date(datetime2) - new Date(datetime1);
            var inMenit = Math.floor(inDetik / 60000);
            var inJam = Math.floor(inMenit / 60);
            var inJamK = inMenit / 60;

            return inJamK.toFixed(2);
        },

        datetime: {
            jmlMenit: function (datetime1, datetime2) {
                var inDetik = new Date(datetime2) - new Date(datetime1);
                var inMenit = Math.floor(inDetik / 60000);

                return inMenit;
            },

            jmlJam: function (datetime1, datetime2) {
                var inDetik = new Date(datetime2) - new Date(datetime1);
                var inMenit = Math.floor(inDetik / 60000);
                var inJam = Math.floor(inMenit / 60);
                var inJamK = inMenit / 60;

                return inJamK.toFixed(2);
            },

            toText: function (datetime1, datetime2) {
                var inDetik = new Date(datetime2) - new Date(datetime1);
                var inMenit = Math.floor(inDetik / 60000);
                var inJam = Math.floor(inMenit / 60);
                var inHari = Math.floor(inJam / 24);

                var menit = inMenit - inJam * 60;
                var jam = inJam - inHari * 24;

                var response = inHari + " day, " + jam + " hour, " + menit + " minute";

                return response;
            },
        },

        date: {
            jmlHari: function (date1, date2) {
                var datetime1 = date1 + ' 00:00:00';
                var datetime2 = date2 + ' 24:00:00';

                var inDetik = new Date(datetime2) - new Date(datetime1);
                var inMenit = Math.floor(inDetik / 60000);
                var inJam = Math.floor(inMenit / 60);
                var inHari = Math.floor(inJam / 24);

                return inHari;
            },
        },

        countMinute: function (datetime1, datetime2) {
            var inDetik = new Date(datetime2) - new Date(datetime1);
            var inMenit = Math.floor(inDetik / 60000);
            return inMenit;
        },

        getIdSelections: function () {
            return $.map($table.bootstrapTable("getSelections"), function (row) {
                return row.id;
            });
        },

        set_value_to_option: function (rows, element_id, kode) {
            $("#" + element_id).empty();
            $("#" + element_id).append(
                "<option value='' selected disabled>Choose...</option>"
            );
            for (let index in rows) {
                if (kode == 1) {
                    var text = rows[index].kode + " - " + rows[index].name;
                } else {
                    var text = rows[index].name;
                }
                $("#" + element_id).append(
                    "<option value='" + rows[index].id + "'>" + text + "</option>"
                );
            }
        },

        set_value_to_option2: function (rows, element_id, kode) {
            $("#" + element_id).empty();
            $("#" + element_id).append(
                "<option value='' selected disabled>Choose...</option>"
            );
            for (let index in rows) {
                if (kode == 1) {
                    var text = rows[index].kode + " | " + rows[index].name;
                } else {
                    var text = rows[index].name;
                }
                $("#" + element_id).append(
                    "<option value='" + rows[index].id + "'>" + text + "</option>"
                );
            }
        },

        set_value_to_option3: function (params) {
            var rows = params.rows;
            var element_id = params.element_id;
            var kode = params.kode;

            $("#" + element_id).empty();
            $("#" + element_id).append(
                "<option value='' selected disabled>Choose...</option>"
            );
            for (let index in rows) {
                if (kode == 1) {
                    var text = rows[index].kode + " - " + rows[index].name;
                } else {
                    var text = rows[index].name;
                }
                $("#" + element_id).append(
                    "<option value='" + rows[index].id + "'>" + text + "</option>"
                );
            }
        },

        date_ymd: function (data) {
            if (data == "null" || data == "" || data == null) {
                return "";
            } else {
                var d = new Date(data),
                    month = "" + (d.getMonth() + 1),
                    day = "" + d.getDate(),
                    year = d.getFullYear();

                if (month.length < 2) month = "0" + month;
                if (day.length < 2) day = "0" + day;

                return [year, month, day].join("-");
            }
        },

        img_ratio: function (element_id) {
            var aspectRatio =
                $("#" + element_id + " img").width() /
                $("#" + element_id + " img").height();

            if (aspectRatio > 1) {
                $("#" + element_id).addClass("circular--landscape");
            } else if (aspectRatio < 1) {
                $("#" + element_id).addClass("circular--portrait");
            } else {
                $("#" + element_id).addClass("circular--square");
            }
        },

        header_avatar_ratio: function (element_id) {
            var aspectRatio = $(element_id).width() / $(element_id).height();

            if (aspectRatio > 1) {
                $(element_id).addClass("circular--landscape-35");
            } else if (aspectRatio < 1) {
                $(element_id).addClass("circular--portrait-35");
            } else {
                $(element_id).addClass("circular--square-35");
            }
        },

        location_hash: function () {
            var urlhash = window.location.hash;
            var urlhashc = Cookies.get("urlhash");

            if (urlhash == urlhashc) {
                $(".nav-tabs li .nav-link").removeClass("active");
                $("[data-bs-target='" + urlhash + "']").addClass("active");

                $(".tab-content .tab-pane").removeClass("active").removeClass("show");

                $(".tab-content " + urlhash)
                    .addClass("active")
                    .addClass("show");
            }
        },

        rm_elinarr: function (array, value) {
            return array.filter(function (letter) {
                return letter !== value;
            });
        },

        removeItem: function (arr, item) {
            return arr.filter((f) => f !== item);
        },

        between: function (x, min, max) {
            var x = parseFloat(x);
            var min = parseFloat(min);
            var max = parseFloat(max);

            return x >= min && x <= max;
        },

        betweenNotMin: function (x, min, max) {
            var x = parseFloat(x);
            var min = parseFloat(min);
            var max = parseFloat(max);

            return x > min && x < max;
        },

        betweenNotMax: function (x, min, max) {
            var x = parseFloat(x);
            var min = parseFloat(min);
            var max = parseFloat(max);

            return x >= min && x < max;
        },

        approval: {
            gsum: function () {
                var params = {
                    type: "get",
                    action: "get",
                    data: {
                        limit: 0,
                        offset: 0,
                        sort: "kode",
                        order: "asc",
                        search: "",
                    },
                    cache: true,
                    contentType: "application/json",
                    dataType: "json",
                };
                var url = $base_url + "/admin/dashboard/approval_sum";
                var ali = $ummu.ajax.ummay(url, params);
                ali
                    .done(function (result) {
                        var response = JSON.parse(result);
                        $ummu.localStorage.approval.sum.create(response);
                        $ummu.localStorage.approval.sum.show();
                    })
                    .fail(function () {
                    });
            },
        },

        getUrlParameter: function (sParam) {
            var sPageURL = window.location.search.substring(1);
            var sURLVariables = sPageURL.split("&");
            for (var i = 0; i < sURLVariables.length; i++) {
                var sParameterName = sURLVariables[i].split("=");
                if (sParameterName[0] == sParam) {
                    return sParameterName[1];
                }
            }
        },

        remove_element_by_index: function (index) {
            var tVal = $("#index" + index).val();
            $("#index" + index).remove();
            $ummu.vars.arrayqu = $ummu.func.removeItem($ummu.vars.arrayqu, tVal);
        },

        to_array_from_span_element_by_class: function ($class) {
            const arrayqu = [];
            $("." + $class).each(function () {
                arrayqu.push($(this).text());
            });
            return arrayqu;
        },

        formatNumber: function (n) {
            return n.replace(/\D/g, "").replace(/\B(?=(\d{3})+(?!\d))/g, ",")
        },

        formatCurrency: function (input, blur) {
            var input_val = input.val();
            if (input_val === "") { return; }
            var original_len = input_val.length;
            var caret_pos = input.prop("selectionStart");
            if (input_val.indexOf(".") >= 0) {
                var decimal_pos = input_val.indexOf(".");
                var left_side = input_val.substring(0, decimal_pos);
                var right_side = input_val.substring(decimal_pos);
                left_side = $ummu.func.formatNumber(left_side);
                right_side = $ummu.func.formatNumber(right_side);
                if (blur === "blur") {
                    right_side += "00";
                }
                right_side = right_side.substring(0, 2);
                input_val = left_side + "." + right_side;
            } else {
                input_val = $ummu.func.formatNumber(input_val);
                if (blur === "blur") {
                    input_val += ".00";
                }
            }
            input.val(input_val);
            var updated_len = input_val.length;
            caret_pos = updated_len - original_len + caret_pos;
            input[0].setSelectionRange(caret_pos, caret_pos);
        },

        parseInt: function (a) {
            const b = parseInt(a)
            if (b === NaN) {
                var c = 0;
            } else {
                var c = a;
            }

            return c;
        },

        table2excel: function (table_id, name) {
            if (typeof jQuery.fn.table2excel !== "undefined") {
                $("#" + table_id).table2excel({
                    name: "Sheet1",
                    filename: name,
                    fileext: ".xls",
                    exclude_img: true,
                    exclude_links: true,
                    exclude_inputs: true,
                });
            }
        },

        onClick_btnApprove: function() {
            // if ($ummu.url.getParam('id')) {
            //     $ummu.button.sbBtn_default()
            //     $ummu.url.delParamNotIn(['g']);
            //     app.views.formParams().not('.not_on_btn_clear').not(':radio, :checkbox').prop('disabled', true).val('');
            //     $(".card-footer #created_at, .card-footer #created_by, .card-footer #updated_at, .card-footer #updated_by").html("")
            // }

            // $("#form_input button").removeClass('btn-primary').addClass('btn-outline-secondary')

            console.log('btn_approve is clicked.')
            if (typeof app.controllers.sbApprove !== "undefined") {
                console.log('$ummu.controllers.onClick_btnApprove is running.')
                // app.controllers.sbApprove()
            } else {
                console.log('plese create function app.controllers.sbApprove')
            }
        },

        onClick_btnRelease: function() {
            // $("#form_input button").removeClass('btn-primary').addClass('btn-outline-secondary')

            $(".sb-toolbar #modalReleaseConfirm").modal("show")
        },

        findMaxDataByProperty: function(array, key) {
            if (!array || array.length === 0) return null;

            return array.reduce((prev, current) => {
                // Gunakan Number() atau parseInt() untuk memastikan perbandingan angka
                const valPrev = Number(prev[key]);
                const valCurrent = Number(current[key]);

                return (valPrev > valCurrent) ? prev : current;
            });
        },

        // Fungsi pencari data
        getRowById: function(data, idBuscado) {
            // Jika data masih berupa string JSON, parse dulu. Jika sudah objek/array langsung gunakan.
            const arrayData = (typeof data === 'string') ? JSON.parse(data) : data;
            
            // Cari baris yang id-nya sama (menggunakan == agar toleran terhadap tipe data string/number)
            return arrayData.find(row => row.id == idBuscado) || null;
        },
        // // Cara Penggunaan:
        // const dataJson = '[{"id":"19",...},{"id":"20",...}]'; // data Anda
        
        // const rowWp02 = getRowById(dataJson, 20); // Mencari id 20
        // console.log(rowWp02); 
        // // Hasilnya berupa object: {"id":"20", "nama":"WP 02", "lintang":"03-23.000S", ...}

        mechanic_activity: {
            dateStart: function () {
                $("#date_start").change(function () {
                    var date_start = $("#date_start").val();
                    var date_end = $("#date_end").val();
                    var time_start = $("#time_start").val();
                    var time_end = $("#time_end").val();
                    if (date_start > date_end) {
                        $("#date_end").val("");
                        $("#time_end").val("__:__");
                    }

                    var minDateEnd = date_start;

                    if (date_start == $ummu.vars.date_start) {
                        $("#time_start").val("__:__");

                        var minTimeStart = $ummu.vars.time_start;

                        if ($ummu.vars.time_end) {
                            var maxTimeStart = $ummu.vars.time_end;
                        } else {
                            var maxTimeStart = "23:59";
                        }

                        if (date_start == $ummu.vars.dNow) {
                            var minTimeStart = $ummu.vars.time_start;
                            var maxTimeStart = $ummu.vars.time_end;
                            var minDateEnd = date_start;
                            if ($ummu.vars.date_end == null) {
                                var maxDateEnd = $ummu.vars.dNow;
                            } else {
                                var maxDateEnd = $ummu.vars.date_end;
                            }
                        }
                    } else {
                        if (date_start == $ummu.vars.dNow) {
                            var minTimeStart = "00:00";
                            var maxTimeStart = $ummu.vars.tNow;
                            var minDateEnd = date_start;
                            var maxDateEnd = date_start;
                        }
                    }

                    if (date_start == null || date_start == "____-__-__" || date_start == "") {
                        var minDateEnd = $ummu.vars.date_start;
                        if ($ummu.vars.date_end == null) {
                            var maxDateEnd = $ummu.vars.dNow;
                        } else {
                            var maxDateEnd = $ummu.vars.date_end;
                        }
                    }

                    if (date_start > $ummu.vars.date_start && date_start < $ummu.vars.dNow) {
                        var minTimeStart = "00:00";
                        var maxTimeStart = "23:59";
                        var minDateEnd = date_start;
                        if ($ummu.vars.date_end == null) {
                            var maxDateEnd = $ummu.vars.dNow;
                        } else {
                            var maxDateEnd = $ummu.vars.date_end;
                        }
                    }
                });
            },

            timeStart: function () {
                $("#time_start").change(function () {
                    var date_start = $("#date_start").val();
                    var date_end = $("#date_end").val();
                    var time_start = $("#time_start").val();
                    var time_end = $("#time_end").val();

                    if (date_start == null || date_start == "____-__-__" || date_start == "") {
                        $("#message_modal").modal("show");
                        $("#message_title").html("Validations");
                        $("#text_message").html('<div class="alert alert-danger" role="alert">isi DateStart terlebih dahulu</div>');
                        $(this).val("__:__");
                    }
                });
            },

            dateEnd: function () {
                $("#date_end").change(function () {
                    var date_start = $("#date_start").val();
                    var date_end = $("#date_end").val();
                    var time_start = $("#time_start").val();
                    var time_end = $("#time_end").val();

                    $("#time_end").val("__:__");

                    if (time_start == null || time_start == "__:__" || time_start == "") {
                        $("#message_modal").modal("show");
                        $("#message_title").html("Validations");
                        $("#text_message").html(
                            '<div class="alert alert-danger" role="alert">' +
                            "Isi TimeStart terlebih dahulu" +
                            "</div>"
                        );
                        $(this).val("____-__-__");
                    }

                    if (
                        date_end == date_start ||
                        date_end == $ummu.vars.date_end ||
                        date_end == $ummu.vars.dNow
                    ) {
                        var min_time = time_start;
                    } else {
                        var min_time = $ummu.vars.min_time;
                    }

                    if (date_end == $ummu.vars.dNow || date_end == $ummu.vars.date_end) {
                        var max_time = $ummu.vars.tNow;
                    } else {
                        if ($ummu.vars.time_end) {
                            var max_time = $ummu.vars.time_end;
                        } else {
                            var max_time = "23:59";
                        }
                    }

                    $("#time_end").datetimepicker({
                        minTime: min_time,
                        maxTime: max_time,
                    });
                });
            },

            timeEnd: function () {
                $("#time_end").change(function () {
                    var date_start = $("#date_start").val();
                    var date_end = $("#date_end").val();
                    var time_start = $("#time_start").val();
                    var time_end = $("#time_end").val();
                    var workstart = date_start + " " + time_start;
                    var workend = date_end + " " + time_end;

                    var datetime1 = date_start + " " + time_start;
                    var datetime2 = date_end + " " + time_end;

                    var jmlMenit = $ummu.func.datetime.jmlMenit(datetime1, datetime2);
                    var jmlJam = $ummu.func.datetime.jmlJam(datetime1, datetime2);
                    var toText = $ummu.func.datetime.toText(datetime1, datetime2);

                    $("#duration").val(jmlMenit);
                    $("#duration2").val(jmlJam.replace(".", ","));
                    $("#duration_text").val(toText);
                });
            },
        },

        goods_evaluation: {
            close_status: function () {
                $("input[type=radio][name=status]").change(function () {
                    $ummu.views.goods_evaluation.close_status(this.id)
                });
            }
        },

        surat_tugas: {
            jenis_perjalanan: function () {
                $("input[type=radio][name=jenis_perjalanan]").change(function () {
                    console.log('radio name=jenis_perjalanan');
                    if (typeof app.controllers.jenis_perjalanan !== "undefined") {
                        console.log('function app.controllers.jenis_perjalanan is OK.');
                        app.controllers.jenis_perjalanan(this.id);
                    } else {
                        console.log('plese create function app.controllers.jenis_perjalanan.');
                    }
                });
            },

            tujuan_category: function () {
                $("input[type=radio][name=tujuan_category]").change(function () {
                    console.log('radio name=tujuan_category');
                    if (typeof app.controllers.tujuan_category !== "undefined") {
                        console.log('function app.controllers.tujuan_category is OK.');
                        app.controllers.tujuan_category(this.id);
                    } else {
                        console.log('plese create function app.controllers.tujuan_category.');
                    }
                });
            }
        },

        url_parameter: {
            add: function (newParam, newValue) {
                $ummu.vars.url.searchParams.delete(newParam);
                $ummu.vars.url.searchParams.append(newParam, newValue);
                window.history.pushState({}, '', $ummu.vars.url);
            },
            remove: function (paramToRemove) {
                $ummu.vars.url.searchParams.delete(paramToRemove);
                window.history.pushState({}, '', $ummu.vars.url);
            }
        },
    },

    gps: {
        // Konversi Format Koordinat, dari format 04-20.000S ke Decimal Degrees (DD) agar bisa dihitung secara matematis.
        parseCoordinate:function(coord, type) {
            // Input: "04-20.000S" atau "113-50.000E"
            const direction = coord.slice(-1); // S atau E
            const parts = coord.slice(0, -1).split('-');
            
            const degrees = parseFloat(parts[0]);
            const minutes = parseFloat(parts[1]);
            
            let dd = degrees + (minutes / 60);
            if (direction === 'S' || direction === 'W') dd = -dd;
            
            return dd;
        },

        // Rumus Jarak dan Haluan, menggunakan konstanta jari-jari bumi $R = 3440.065$ Nautical Miles.
        calculateLeg:function(lat1, lon1, lat2, lon2) {
            const toRad = Math.PI / 180;
            const toDeg = 180 / Math.PI;

            const φ1 = lat1 * toRad;
            const φ2 = lat2 * toRad;
            const Δφ = (lat2 - lat1) * toRad;
            const Δλ = (lon2 - lon1) * toRad;

            // --- Menghitung Jarak (Rhumb Line) ---
            // Menggunakan Rhumb Line karena kapal biasanya mengikuti haluan tetap antar waypoint
            const Δψ = Math.log(Math.tan(Math.PI / 4 + φ2 / 2) / Math.tan(Math.PI / 4 + φ1 / 2));
            const q = Math.abs(Δψ) > 1e-10 ? Δφ / Δψ : Math.cos(φ1);
            
            const distance = Math.sqrt(Δφ * Δφ + q * q * Δλ * Δλ) * 3440.065; // Hasil dalam NM

            // --- Menghitung Haluan (True Bearing) ---
            let bearing = Math.atan2(Δλ, Δψ) * toDeg;
            bearing = (bearing + 360) % 360; // Normalisasi ke 0-360 derajat

            return {
                distance: distance.toFixed(2), // NM
                bearing: bearing.toFixed(1)    // °T
            };
        },

        // Estimasi Waktu dan Konsumsi BBM, Setelah mendapatkan total jarak dari seluruh waypoint, untuk menghitung estimasi totalnya.
        calculateVoyageSummary:function(waypoints, speedKnot, consumptionPerHour) {
            let totalDistance = 0;
            
            for (let i = 0; i < waypoints.length - 1; i++) {
                const leg = $ummu.gps.calculateLeg(
                    waypoints[i].lat, waypoints[i].lon,
                    waypoints[i+1].lat, waypoints[i+1].lon
                );
                totalDistance += parseFloat(leg.distance);
            }

            const totalTimeHours = totalDistance / speedKnot;
            const totalFuel = totalTimeHours * consumptionPerHour;

            return {
                totalDistance: totalDistance.toFixed(2) + " NM",
                duration: totalTimeHours.toFixed(2) + " Hours",
                fuel: totalFuel.toFixed(2) + " Ton/Liters"
            };
        },


        // // Data dari Form atau API
        // const passageData = {
        //     voyage_id: "V-2023-001",
        //     config: { speed: 12.5, consumption: 150 },
        //     waypoints: [
        //         { wp_name: "WP 01", lat_raw: "04-20.000S", lon_raw: "113-50.000E" },
        //         { wp_name: "WP 02", lat_raw: "05-00.000S", lon_raw: "114-30.000E" },
        //         { wp_name: "WP 03", lat_raw: "06-10.000S", lon_raw: "115-20.000E" }
        //     ]
        // };

        // Helper 1: Konversi format String ke Decimal Degree
        // Contoh: 03-14.500S
        // Contoh: 114-44.200E
        parseToDD:function(coord) {
          const direction = coord.slice(-1);
          const [deg, min] = coord.slice(0, -1).split('-');
          let dd = parseFloat(deg) + (parseFloat(min) / 60);
          return (direction === 'S' || direction === 'W') ? -dd : dd;
        },

        // Helper 2: Hitung Jarak & Haluan antar 2 titik (Rhumb Line)
        calculateLeg:function(p1, p2) {
            const toRad = Math.PI / 180;
            // const lat1 = $ummu.gps.parseToDD(p1.lat_raw) * toRad;
            // const lon1 = $ummu.gps.parseToDD(p1.lon_raw) * toRad;
            // const lat2 = $ummu.gps.parseToDD(p2.lat_raw) * toRad;
            // const lon2 = $ummu.gps.parseToDD(p2.lon_raw) * toRad;

            const lat1 = $ummu.gps.parseToDD(p1.lintang) * toRad;
            const lon1 = $ummu.gps.parseToDD(p1.bujur) * toRad;
            const lat2 = $ummu.gps.parseToDD(p2.lintang) * toRad;
            const lon2 = $ummu.gps.parseToDD(p2.bujur) * toRad;

            const dLat = lat2 - lat1;
            let dLon = lon2 - lon1;

            // Penyesuaian jika melewati garis ganti tanggal (Dateline)
            if (Math.abs(dLon) > Math.PI) {
                dLon = dLon > 0 ? -(2 * Math.PI - dLon) : (2 * Math.PI + dLon);
            }

            const dPhi = Math.log(Math.tan(lat2 / 2 + Math.PI / 4) / Math.tan(lat1 / 2 + Math.PI / 4));
            const q = Math.abs(dPhi) > 1e-10 ? dLat / dPhi : Math.cos(lat1);

            const distance = Math.sqrt(dLat * dLat + q * q * dLon * dLon) * 3440.065;
            let bearing = (Math.atan2(dLon, dPhi) * 180 / Math.PI + 360) % 360;

            return { 
                distance: parseFloat(distance.toFixed(2)), 
                bearing: parseFloat(bearing.toFixed(1)) 
            };
        },

        // FUNGSI UTAMA: Memproses Rute
        processPassagePlan:function(data) {
            let totalDist = 0;
            const routeDetails = [];

            for (let i = 0; i < data.waypoints.length - 1; i++) {
                const start = data.waypoints[i];
                const end = data.waypoints[i+1];
                const calc = $ummu.gps.calculateLeg(start, end);

                totalDist += calc.distance;

                routeDetails.push({
                    from: start.wp_name,
                    to: end.wp_name,
                    course_true: calc.bearing + "°T",
                    distance_nm: calc.distance + " NM"
                });
            }

            const totalHours = totalDist / data.config.speed;
            const totalFuel = totalHours * data.config.consumption;

            return {
                voyage_summary: {
                    total_distance: totalDist.toFixed(2) + " NM",
                    eta_duration: totalHours.toFixed(1) + " Hours",
                    total_fuel_consumption: totalFuel.toFixed(2)
                },
                legs: routeDetails
            };
        },


        // const waypoints = [
        //     { name: "WP 01", lat: -3.24167, lon: 114.73667 }, // Konversi dari 03°14.500' S / 114°44.200' E
        //     { name: "WP 02", lat: -3.38333, lon: 114.52500 },
        //     // ... masukkan titik lainnya
        // ];
        calculateDistance: function(lat1, lon1, lat2, lon2) {
            const R = 3440.065; // Radius bumi dalam Nautical Miles (NM)
            const dLat = (lat2 - lat1) * Math.PI / 180;
            const dLon = (lon2 - lon1) * Math.PI / 180;
            
            const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
                      Math.sin(dLon / 2) * Math.sin(dLon / 2);
            const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
            return R * c; // Hasil dalam NM
        },

        // const waypoints = [
        //     { name: "WP 01", lat: -3.24167, lon: 114.73667 }, // Konversi dari 03°14.500' S / 114°44.200' E
        //     { name: "WP 02", lat: -3.38333, lon: 114.52500 },
        //     // ... masukkan titik lainnya
        // ];
        calculateBearing:function(lat1, lon1, lat2, lon2) {
            const y = Math.sin((lon2 - lon1) * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180);
            const x = Math.cos(lat1 * Math.PI / 180) * Math.sin(lat2 * Math.PI / 180) -
                      Math.sin(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
                      Math.cos((lon2 - lon1) * Math.PI / 180);
            const brng = (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
            return brng; // Hasil dalam derajat (True North)
        },
    },

    upload: {
        filename: null,
        randomname: null,
        input_id: null,
        image_id: null,
        ids: [],
        filenames: [],

        button: function () {
            $("#dorbitt_open_gallery").click(function () {
                var dataImage = $(this).attr("data-image");
                $ummu.upload.show_gallery();
                $("#modal_gallery").modal("show");
            });

            $("#dorbitt_open_gallery2").click(function () {
                var dataImage = $(this).attr("data-image");
                $ummu.upload.show_gallery2();
                $("#modal_gallery").modal("show");
            });

            $("#btn_select_file").click(function () {
                var ids = [];
                var filenames = [];
                $(".dorbitt_checkbox_image_gallery:checked").each(function () {
                    var id = $(this).attr("id");
                    var filename = $(this).data("name");

                    ids.push(parseInt(id));
                    filenames.push(filename);
                });

                $ummu.upload.ids = ids;
                $ummu.upload.filenames = filenames;

                app.Views.set_gallery_selected_to_img(filenames);

                $("#modal_gallery").modal("hide");
            });
        },

        show_gallery: function () {
            if ($globalVar.page == "gallery") {
                var page = "gallery/show";
            } else {
                var page = $globalVar.page + "/show_gallery";
            }
            var params = {
                type: "get",
                action: "get",
                data: {
                    limit: 0,
                    offset: 0,
                    sort: "id",
                    order: "desc",
                    search: "",
                    created_by: true,
                },
                cache: true,
                contentType: "application/json",
                dataType: "json",
            };
            var url = $base_url + "/admin/" + page;
            var ali = $globalAjax.ummay(url, params);
            ali
                .done(function (result) {
                    var response = JSON.parse(result);
                    $globFunc.ch_message_modal_modal(response.message);
                    var data = response.rows;
                    $("#album_gallery").empty();
                    for (let index in data) {
                        var $id = data[index].id;
                        var id = data[index].id;
                        var filename = data[index].filename;
                        var description = data[index].description;

                        if (filename == "") {
                            var $filename = "no_image.jpg";
                        } else {
                            var $filename = filename;
                        }

                        if (description == "" || description == null) {
                            var description_ = filename;
                        } else {
                            var description_ = description;
                        }

                        var $element =
                            '<div class="cont-checkbox">' +
                            '<input type="checkbox" class="dorbitt_checkbox_image_gallery" name="dorbitt_checkbox_image_gallery" id="' +
                            id +
                            '" data-name="' +
                            $filename +
                            '" />' +
                            '<label for="' +
                            id +
                            '" class="lbl_gallery">' +
                            '<img src="' +
                            $base_url +
                            "uploads/" +
                            $filename +
                            '?crop=0.781xw:0.739xh;0.109xw,0.0968xh&resize=480:*"/>' +
                            '<span class="cover-checkbox">' +
                            '<svg viewBox="0 0 12 10">' +
                            '<polyline points="1.5 6 4.5 9 10.5 1"></polyline>' +
                            "</svg>" +
                            "</span>" +
                            '<div class="info">' +
                            description_ +
                            "</div>" +
                            "</label>" +
                            "</div>";
                        $("#album_gallery").append($element);
                    }
                    $(".pilih-berkas").click(function () {
                        var $data_name = $(this).data("name");
                        $ummu.upload.input_id.val($data_name);
                        $("#modal_gallery").modal("hide");
                        $ummu.upload.image_id.attr(
                            "src",
                            $base_url + "uploads/" + $data_name
                        );
                    });
                })
                .fail(function () {
                });
        },

        show_gallery2: function () {
            var page = "gallery/show";
            var params = {
                type: "get",
                action: "get",
                data: {
                    limit: 0,
                    offset: 0,
                    sort: "id",
                    order: "desc",
                    search: "",
                    created_by: true,
                },
                cache: true,
                contentType: "application/json",
                dataType: "json",
            };
            var url = $base_url + "/admin/" + page;
            var ali = $globalAjax.ummay(url, params);
            ali
                .done(function (result) {
                    var response = JSON.parse(result);
                    $globFunc.ch_message_modal_modal(response.message);
                    var data = response.rows;
                    $("#album_gallery").empty();
                    for (let index in data) {
                        var $id = data[index].id;
                        var id = data[index].id;
                        var filename = data[index].filename;
                        var description = data[index].description;

                        if (filename == "") {
                            var $filename = "no_image.jpg";
                        } else {
                            var $filename = filename;
                        }

                        if (description == "" || description == null) {
                            var description_ = filename;
                        } else {
                            var description_ = description;
                        }

                        var $element =
                            '<div class="cont-checkbox">' +
                            '<input type="checkbox" class="dorbitt_checkbox_image_gallery" name="dorbitt_checkbox_image_gallery" id="' +
                            id +
                            '" data-name="' +
                            $filename +
                            '" />' +
                            '<label for="' +
                            id +
                            '" class="lbl_gallery">' +
                            '<img src="' +
                            $base_url +
                            "uploads/" +
                            $filename +
                            '?crop=0.781xw:0.739xh;0.109xw,0.0968xh&resize=480:*"/>' +
                            '<span class="cover-checkbox">' +
                            '<svg viewBox="0 0 12 10">' +
                            '<polyline points="1.5 6 4.5 9 10.5 1"></polyline>' +
                            "</svg>" +
                            "</span>" +
                            '<div class="info">' +
                            description_ +
                            "</div>" +
                            "</label>" +
                            "</div>";
                        $("#album_gallery").append($element);
                    }
                    $(".pilih-berkas").click(function () {
                        var $data_name = $(this).data("name");
                        $ummu.upload.input_id.val($data_name);
                        $("#modal_gallery").modal("hide");
                        $ummu.upload.image_id.attr(
                            "src",
                            $base_url + "uploads/" + $data_name
                        );
                    });
                })
                .fail(function () {
                });
        },

        upload_file_gallery: function () {
            var formData = new FormData();
            formData.append("file_upload", $("#file_upload")[0].files[0]);
            $.ajax({
                url: $base_url + "admin/gallery/do_upload",
                method: "POST",
                timeout: 0,
                processData: false,
                mimeType: "multipart/form-data",
                contentType: false,
                data: formData,
                beforeSend: function (e) {
                    $("#modal_loader_submit_file").show();
                    if (e && e.overrideMimeType) {
                        e.overrideMimeType("application/jsoncharset=UTF-8");
                    }
                },
                complete: function () {
                    $("#modal_loader_submit_file").hide();
                },
            })
                .done(function (result) {
                    var response = JSON.parse(result);
                    if (response.status == true) {
                        var payload = JSON.stringify({
                            body: {
                                filename: response.name,
                                description: $("#file_description").val(),
                            },
                        });
                        $ummu.upload.insert_file_gallery(payload);
                    } else {
                        $("#modal_alert_submit_file").addClass("bg-success");
                        $("#modal_alert_submit_file")
                            .html(response.errors.file_upload)
                            .fadeIn()
                            .delay(10000)
                            .fadeOut();
                    }
                })
                .fail(function () {
                });
        },

        insert_file_gallery: function (payload) {
            $.ajax({
                url: $base_url + "admin/gallery/create",
                method: "POST",
                timeout: 0,
                processData: false,
                mimeType: "multipart/form-data",
                contentType: false,
                data: payload,
                beforeSend: function (e) {
                    $("#modal_loader_submit_file").show();
                    if (e && e.overrideMimeType) {
                        e.overrideMimeType("application/jsoncharset=UTF-8");
                    }
                },
                complete: function () {
                    $("#modal_loader_submit_file").hide();
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                },
            })
                .done(function (result) {
                    var response = JSON.parse(result);
                    if (response.status == true) {
                        $("#modal_alert_submit_file").addClass("bg-success");
                        $("#modal_alert_submit_file")
                            .html("Upload sukses")
                            .fadeIn()
                            .delay(10000)
                            .fadeOut();
                        $ummu.upload.show_gallery();
                        $("#upload_img_thumbnail").attr(
                            "src",
                            $base_url + "uploads/no_image.jpg"
                        );
                        $("#file_upload, #file_description").val("");
                    } else {
                    }
                    $globFunc.ch_message_modal_modal(response.message);
                })
                .fail(function () {
                    console.log(create);
                });
        },

        hapus_file_gallery: function (id) {
            $.ajax({
                url: $base_url + "admin/gallery/delete/" + id,
                method: "DELETE",
                timeout: 0,
                beforeSend: function (e) {
                    $("#modal_loader_gallery").show();
                    if (e && e.overrideMimeType) {
                        e.overrideMimeType("application/jsoncharset=UTF-8");
                    }
                },
                complete: function () {
                    $("#modal_loader_gallery").hide();
                },
                success: function (response) {
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                },
            })
                .done(function (result) {
                    var response = JSON.parse(result);
                    console.log(response.status);
                    if (response.status == true) {
                        $ummu.upload.show_gallery();
                    }
                })
                .fail(function () {
                });
        },

        file: function () {
            var formData = new FormData();
            formData.append("file_upload", $("#file_upload")[0].files[0]);
            formData.append("file_description", $("#file_description").val());
            return $.ajax({
                url: $base_url + "mygallery/photos/create",
                method: "POST",
                timeout: 0,
                processData: false,
                mimeType: "multipart/form-data",
                contentType: false,
                data: formData,
                beforeSend: function (e) {
                    $("#modal_loader").modal("show");
                    if (e && e.overrideMimeType) {
                        e.overrideMimeType("application/jsoncharset=UTF-8");
                    }
                },
                complete: function () {
                    setTimeout(function () {
                        $(".modal-loader").modal("hide");
                    }, 1000);
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                },
            });
        },
    },

    gallery: {
        filename: null,
        randomname: null,
        input_id: null,
        image_id: null,
        ids: [],
        filenames: [],

        button: function () {
            $("#dorbitt_open_gallery").click(function () {
                $("#modal_loader_gallery").show();
                var dataImage = $(this).attr("data-image");
                $ummu.gallery.show();
                $("#modal_gallery").modal("show");
            });

            $("#dorbitt_open_gallery2").click(function () {
                $("#modal_loader_gallery").show();
                var dataImage = $(this).attr("data-image");
                $ummu.gallery.show2();
                $("#modal_gallery").modal("show");
            });

            $("#btn_select_file").click(function () {
                var ids = [];
                var filenames = [];
                $(".dorbitt_checkbox_image_gallery:checked").each(function () {
                    var id = $(this).attr("id");
                    var filename = $(this).data("name");

                    ids.push(parseInt(id));
                    filenames.push(filename);
                });

                $ummu.gallery.ids = ids;
                $ummu.gallery.filenames = filenames;

                app.Views.set_gallery_selected_to_img(filenames);

                $("#modal_gallery").modal("hide");
            });
        },

        show: function () {
            if ($globalVar.page == "gallery") {
                var page = "gallery/show";
            } else {
                var page = $globalVar.page + "/show_gallery";
            }
            var params = {
                type: "get",
                action: "get",
                data: {
                    limit: 0,
                    offset: 0,
                    sort: "id",
                    order: "desc",
                    search: "",
                    created_by: true,
                },
                cache: true,
                contentType: "application/json",
                dataType: "json",
            };
            var url = $base_url + "/admin/" + page;
            var ali = $globalAjax.ummay(url, params);
            ali
                .done(function (result) {
                    var response = JSON.parse(result);
                    $globFunc.ch_message_modal_modal(response.message);
                    var data = response.rows;
                    $("#album_gallery").empty();
                    for (let index in data) {
                        var $id = data[index].id;
                        var id = data[index].id;
                        var filename = data[index].filename;
                        var description = data[index].description;

                        if (filename == "") {
                            var $filename = "no_image.jpg";
                        } else {
                            var $filename = filename;
                        }

                        if (description == "" || description == null) {
                            var description_ = filename;
                        } else {
                            var description_ = description;
                        }

                        var $element =
                            '<div class="cont-checkbox">' +
                            '<input type="checkbox" class="dorbitt_checkbox_image_gallery" name="dorbitt_checkbox_image_gallery" id="' +
                            id +
                            '" data-name="' +
                            $filename +
                            '" />' +
                            '<label for="' +
                            id +
                            '" class="lbl_gallery">' +
                            '<img src="' +
                            $base_url +
                            "uploads/" +
                            $filename +
                            '?crop=0.781xw:0.739xh;0.109xw,0.0968xh&resize=480:*"/>' +
                            '<span class="cover-checkbox">' +
                            '<svg viewBox="0 0 12 10">' +
                            '<polyline points="1.5 6 4.5 9 10.5 1"></polyline>' +
                            "</svg>" +
                            "</span>" +
                            '<div class="info">' +
                            description_ +
                            "</div>" +
                            "</label>" +
                            "</div>";
                        $("#album_gallery").append($element);
                    }
                    $(".pilih-berkas").click(function () {
                        var $data_name = $(this).data("name");
                        $ummu.gallery.input_id.val($data_name);
                        $("#modal_gallery").modal("hide");
                        $ummu.gallery.image_id.attr(
                            "src",
                            $base_url + "uploads/" + $data_name
                        );
                    });
                    $("#modal_loader_gallery").hide();
                })
                .fail(function () {
                });
        },

        show2: function () {
            var page = "gallery/show";
            var params = {
                type: "get",
                action: "get",
                data: {
                    limit: 0,
                    offset: 0,
                    sort: "id",
                    order: "desc",
                    search: "",
                    created_by: true,
                },
                cache: true,
                contentType: "application/json",
                dataType: "json",
            };
            var url = $base_url + "/admin/" + page;
            var ali = $globalAjax.ummay(url, params);
            ali
                .done(function (result) {
                    var response = JSON.parse(result);
                    $globFunc.ch_message_modal_modal(response.message);
                    var data = response.rows;
                    $("#album_gallery").empty();
                    for (let index in data) {
                        var $id = data[index].id;
                        var id = data[index].id;
                        var filename = data[index].filename;
                        var description = data[index].description;

                        if (filename == "") {
                            var $filename = "no_image.jpg";
                        } else {
                            var $filename = filename;
                        }

                        if (description == "" || description == null) {
                            var description_ = filename;
                        } else {
                            var description_ = description;
                        }

                        var $element =
                            '<div class="cont-checkbox">' +
                            '<input type="checkbox" class="dorbitt_checkbox_image_gallery" name="dorbitt_checkbox_image_gallery" id="' +
                            id +
                            '" data-name="' +
                            $filename +
                            '" />' +
                            '<label for="' +
                            id +
                            '" class="lbl_gallery">' +
                            '<img src="' +
                            $base_url +
                            "uploads/" +
                            $filename +
                            '?crop=0.781xw:0.739xh;0.109xw,0.0968xh&resize=480:*"/>' +
                            '<span class="cover-checkbox">' +
                            '<svg viewBox="0 0 12 10">' +
                            '<polyline points="1.5 6 4.5 9 10.5 1"></polyline>' +
                            "</svg>" +
                            "</span>" +
                            '<div class="info">' +
                            description_ +
                            "</div>" +
                            "</label>" +
                            "</div>";
                        $("#album_gallery").append($element);
                        $("#modal_loader_gallery").hide();
                    }
                    $(".pilih-berkas").click(function () {
                        var $data_name = $(this).data("name");
                        $ummu.gallery.input_id.val($data_name);
                        $("#modal_gallery").modal("hide");
                        $ummu.gallery.image_id.attr(
                            "src",
                            $base_url + "uploads/" + $data_name
                        );
                    });
                })
                .fail(function () {
                });
        },

        gallery_file_gallery: function () {
            var formData = new FormData();
            formData.append("file_gallery", $("#file_gallery")[0].files[0]);
            $.ajax({
                url: $base_url + "admin/gallery/do_gallery",
                method: "POST",
                timeout: 0,
                processData: false,
                mimeType: "multipart/form-data",
                contentType: false,
                data: formData,
                beforeSend: function (e) {
                    $("#modal_loader_submit_file").show();
                    if (e && e.overrideMimeType) {
                        e.overrideMimeType("application/jsoncharset=UTF-8");
                    }
                },
                complete: function () {
                    $("#modal_loader_submit_file").hide();
                },
            })
                .done(function (result) {
                    var response = JSON.parse(result);
                    if (response.status == true) {
                        var payload = JSON.stringify({
                            body: {
                                filename: response.name,
                                description: $("#file_description").val(),
                            },
                        });
                        $ummu.gallery.insert_file_gallery(payload);
                    } else {
                        $("#modal_alert_submit_file").addClass("bg-success");
                        $("#modal_alert_submit_file")
                            .html(response.errors.file_gallery)
                            .fadeIn()
                            .delay(10000)
                            .fadeOut();
                    }
                })
                .fail(function () {
                });
        },

        insert_file_gallery: function (payload) {
            $.ajax({
                url: $base_url + "admin/gallery/create",
                method: "POST",
                timeout: 0,
                processData: false,
                mimeType: "multipart/form-data",
                contentType: false,
                data: payload,
                beforeSend: function (e) {
                    $("#modal_loader_submit_file").show();
                    if (e && e.overrideMimeType) {
                        e.overrideMimeType("application/jsoncharset=UTF-8");
                    }
                },
                complete: function () {
                    $("#modal_loader_submit_file").hide();
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                },
            })
                .done(function (result) {
                    var response = JSON.parse(result);
                    if (response.status == true) {
                        $("#modal_alert_submit_file").addClass("bg-success");
                        $("#modal_alert_submit_file")
                            .html("gallery sukses")
                            .fadeIn()
                            .delay(10000)
                            .fadeOut();
                        $ummu.gallery.show();
                        $("#gallery_img_thumbnail").attr(
                            "src",
                            $base_url + "gallerys/no_image.jpg"
                        );
                        $("#file_gallery, #file_description").val("");
                    } else {
                    }
                    $globFunc.ch_message_modal_modal(response.message);
                })
                .fail(function () {
                    console.log(create);
                });
        },

        hapus_file_gallery: function (id) {
            $.ajax({
                url: $base_url + "admin/gallery/delete/" + id,
                method: "DELETE",
                timeout: 0,
                beforeSend: function (e) {
                    $("#modal_loader_gallery").show();
                    if (e && e.overrideMimeType) {
                        e.overrideMimeType("application/jsoncharset=UTF-8");
                    }
                },
                complete: function () {
                    $("#modal_loader_gallery").hide();
                },
                success: function (response) {
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                },
            })
                .done(function (result) {
                    var response = JSON.parse(result);
                    console.log(response.status);
                    if (response.status == true) {
                        $ummu.gallery.show();
                    }
                })
                .fail(function () {
                });
        },
    },

    mygallery: {
        filename: null,
        randomname: null,
        input_id: null,
        image_id: null,
        ids: [],
        filenames: [],
        paths: [],
        element_inputid: null,
        element_imageid: null,
        show_mygallery: null,

        autoload: function () {
            $(".btn-show-mygallery").on("click", function () {
                var dataImage = $(this).attr("data-image");
                var dataInputID = $(this).attr("data-inputid");
                var dataImageID = $(this).attr("data-imageid");
                $ummu.mygallery.element_inputid = dataInputID;
                $ummu.mygallery.element_imageid = dataImageID;
                $ummu.mygallery.photos.show_for_modal();
                $("#modal_loader_gallery").show();
                $("#modal_mygallery").modal("show");
            });

            $(".img-show-mygallery").on("click", function () {
                if ($ummu.mygallery.show_mygallery == true) {
                    var dataImage = $(this).attr("data-image");
                    var dataInputID = $(this).attr("data-inputid");
                    var dataImageID = $(this).attr("data-imageid");
                    $ummu.mygallery.element_inputid = dataInputID;
                    $ummu.mygallery.element_imageid = dataImageID;
                    $ummu.mygallery.photos.show_for_modal();
                    $("#modal_loader_gallery").show();
                    $("#modal_mygallery").modal("show");
                }
            });

            $(".dorbitt_checkbox_image_gallery").on("click", function () {
                var id = $(this).attr("id");
                var filename = $(this).data("name");
                var path = $(this).data("path");

                alert('ok')
            });

            $("#mygallery_btn_select_file").on("click", function () {
                var ids = [];
                var filenames = [];
                var paths = [];
                $(".dorbitt_checkbox_image_gallery:checked").each(function () {
                    var id = $(this).attr("id");
                    var filename = $(this).data("name");
                    var path = $(this).data("path");

                    ids.push(parseInt(id));
                    filenames.push(filename);
                    paths.push(path);
                });

                if (ids.length > 0) {
                    $ummu.mygallery.ids = ids;
                    $ummu.mygallery.filenames = filenames;
                    $ummu.mygallery.paths = paths;

                    $("#" + $ummu.mygallery.element_inputid).val(filenames);
                    $("#" + $ummu.mygallery.element_inputid).attr("data-id", ids);
                    $("#" + $ummu.mygallery.element_imageid).attr("src", paths);
                    $("#modal_mygallery").modal("hide");
                } else {
                    alert('Please select one or more.');
                }
            });

            $(".btn-show-mygallery-file").on("click", function () {
                // var dataImage = $(this).attr("data-image");
                var dataInputID = $(this).attr("data-inputid");
                // var dataImageID = $(this).attr("data-imageid");
                $ummu.mygallery.element_inputid = dataInputID;
                // $ummu.mygallery.element_imageid = dataImageID;
                $ummu.mygallery.photos.show_for_modal();
                $("#modal_loader_gallery_file").show();
                $("#modal_mygallery_file").modal("show");
            });
        },

        show: function () {
            var params = {
                type: "get",
                action: "get",
                data: {
                    limit: 0,
                    offset: 0,
                    sort: "id",
                    order: "desc",
                    search: "",
                    created_by: true,
                },
                cache: true,
                contentType: "application/json",
                dataType: "json",
            };
            var url = $base_url + "/mygallery/show";
            var ali = $globalAjax.ummay(url, params);
            ali
                .done(function (result) {
                    var response = JSON.parse(result);
                    $globFunc.ch_message_modal_modal(response.message);
                    var data = response.rows;
                    $("#album_gallery").empty();
                    for (let index in data) {
                        var $id = data[index].id;
                        var id = data[index].id;
                        var filename = data[index].filename;
                        var description = data[index].description;
                        var path = data[index].path;
                        var file_url = data[index].file_url;

                        if (filename == "") {
                            var $filename = "no_image.jpg";
                        } else {
                            var $filename = filename;
                        }

                        if (description == "" || description == null) {
                            var description_ = filename;
                        } else {
                            var description_ = description;
                        }

                        var $element =
                            '<div class="cont-checkbox mr-2z">' +
                            '<input type="checkbox" class="dorbitt_checkbox_image_gallery" name="dorbitt_checkbox_image_gallery" id="' +
                            id +
                            '" data-name="' +
                            filename +
                            '" data-path="' +
                            file_url +
                            '" />' +
                            '<label for="' +
                            id +
                            '" class="lbl_gallery">' +
                            '<img src="' +
                            file_url +
                            '?crop=0.781xw:0.739xh;0.109xw,0.0968xh&resize=480:*"/>' +
                            '<span class="cover-checkbox">' +
                            '<svg viewBox="0 0 12 10">' +
                            '<polyline points="1.5 6 4.5 9 10.5 1"></polyline>' +
                            "</svg>" +
                            "</span>" +
                            '<div class="info">' +
                            description_ +
                            "</div>" +
                            "</label>" +
                            "</div>";
                        $("#album_gallery").append($element);
                    }
                    $("#modal_loader_gallery").hide();
                })
                .fail(function () {
                });
        },

        show2: function () {
            var page = "gallery/show";
            var params = {
                type: "get",
                action: "get",
                data: {
                    limit: 0,
                    offset: 0,
                    sort: "id",
                    order: "desc",
                    search: "",
                    created_by: true,
                },
                cache: true,
                contentType: "application/json",
                dataType: "json",
            };
            var url = $base_url + "/admin/" + page;
            var ali = $globalAjax.ummay(url, params);
            ali
                .done(function (result) {
                    var response = JSON.parse(result);
                    $globFunc.ch_message_modal_modal(response.message);
                    var data = response.rows;
                    $("#album_gallery").empty();
                    for (let index in data) {
                        var $id = data[index].id;
                        var id = data[index].id;
                        var filename = data[index].filename;
                        var description = data[index].description;

                        if (filename == "") {
                            var $filename = "no_image.jpg";
                        } else {
                            var $filename = filename;
                        }

                        if (description == "" || description == null) {
                            var description_ = filename;
                        } else {
                            var description_ = description;
                        }

                        var $element =
                            '<div class="cont-checkbox">' +
                            '<input type="checkbox" class="dorbitt_checkbox_image_gallery" name="dorbitt_checkbox_image_gallery" id="' +
                            id +
                            '" data-name="' +
                            $filename +
                            '" />' +
                            '<label for="' +
                            id +
                            '" class="lbl_gallery">' +
                            '<img src="' +
                            $base_url +
                            "uploads/" +
                            $filename +
                            '?crop=0.781xw:0.739xh;0.109xw,0.0968xh&resize=480:*"/>' +
                            '<span class="cover-checkbox">' +
                            '<svg viewBox="0 0 12 10">' +
                            '<polyline points="1.5 6 4.5 9 10.5 1"></polyline>' +
                            "</svg>" +
                            "</span>" +
                            '<div class="info">' +
                            description_ +
                            "</div>" +
                            "</label>" +
                            "</div>";
                        $("#album_gallery").append($element);
                        $("#modal_loader_gallery").hide();
                    }
                    $(".pilih-berkas").click(function () {
                        var $data_name = $(this).data("name");
                        $ummu.gallery.input_id.val($data_name);
                        $("#modal_gallery").modal("hide");
                        $ummu.gallery.image_id.attr(
                            "src",
                            $base_url + "uploads/" + $data_name
                        );
                    });
                })
                .fail(function () {
                });
        },

        gallery_file_gallery: function () {
            var formData = new FormData();
            formData.append("file_gallery", $("#file_gallery")[0].files[0]);
            $.ajax({
                url: $base_url + "admin/gallery/do_gallery",
                method: "POST",
                timeout: 0,
                processData: false,
                mimeType: "multipart/form-data",
                contentType: false,
                data: formData,
                beforeSend: function (e) {
                    $("#modal_loader_submit_file").show();
                    if (e && e.overrideMimeType) {
                        e.overrideMimeType("application/jsoncharset=UTF-8");
                    }
                },
                complete: function () {
                    $("#modal_loader_submit_file").hide();
                },
            })
                .done(function (result) {
                    var response = JSON.parse(result);
                    if (response.status == true) {
                        var payload = JSON.stringify({
                            body: {
                                filename: response.name,
                                description: $("#file_description").val(),
                            },
                        });
                        $ummu.gallery.insert_file_gallery(payload);
                    } else {
                        $("#modal_alert_submit_file").addClass("bg-success");
                        $("#modal_alert_submit_file")
                            .html(response.errors.file_gallery)
                            .fadeIn()
                            .delay(10000)
                            .fadeOut();
                    }
                })
                .fail(function () {
                });
        },

        insert_file_gallery: function (payload) {
            $.ajax({
                url: $base_url + "admin/gallery/create",
                method: "POST",
                timeout: 0,
                processData: false,
                mimeType: "multipart/form-data",
                contentType: false,
                data: payload,
                beforeSend: function (e) {
                    $("#modal_loader_submit_file").show();
                    if (e && e.overrideMimeType) {
                        e.overrideMimeType("application/jsoncharset=UTF-8");
                    }
                },
                complete: function () {
                    $("#modal_loader_submit_file").hide();
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                },
            })
                .done(function (result) {
                    var response = JSON.parse(result);
                    if (response.status == true) {
                        $("#modal_alert_submit_file").addClass("bg-success");
                        $("#modal_alert_submit_file")
                            .html("gallery sukses")
                            .fadeIn()
                            .delay(10000)
                            .fadeOut();
                        $ummu.gallery.show();
                        $("#gallery_img_thumbnail").attr(
                            "src",
                            $base_url + "gallerys/no_image.jpg"
                        );
                        $("#file_gallery, #file_description").val("");
                    } else {
                    }
                    $globFunc.ch_message_modal_modal(response.message);
                })
                .fail(function () {
                    console.log(create);
                });
        },

        hapus_file_gallery: function (id) {
            $.ajax({
                url: $base_url + "admin/gallery/delete/" + id,
                method: "DELETE",
                timeout: 0,
                beforeSend: function (e) {
                    $("#modal_loader_gallery").show();
                    if (e && e.overrideMimeType) {
                        e.overrideMimeType("application/jsoncharset=UTF-8");
                    }
                },
                complete: function () {
                    $("#modal_loader_gallery").hide();
                },
                success: function (response) {
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert(xhr.responseText);
                },
            })
                .done(function (result) {
                    var response = JSON.parse(result);
                    console.log(response.status);
                    if (response.status == true) {
                        $ummu.gallery.show();
                    }
                })
                .fail(function () {
                });
        },

        photos: {
            show: function () {
                var params = {
                    type: "get",
                    action: "get",
                    data: {
                        limit: 0,
                        offset: 0,
                        sort: "id",
                        order: "desc",
                        search: "",
                        created_by: true,
                    },
                    cache: true,
                    contentType: "application/json",
                    dataType: "json",
                };
                var url = $base_url + "/mygallery/photos/show";
                var ali = $ummu.ajax.ummay(url, params);
                ali
                    .done(function (result) {
                        var response = JSON.parse(result);
                        $globFunc.ch_message_modal_modal(response.message);
                        var data = response.rows;
                        $("#album_gallery").empty();
                        for (let index in data) {
                            var $id = data[index].id;
                            var id = data[index].id;
                            var filename = data[index].filename;
                            var description = data[index].description;
                            var path = data[index].path;
                            var file_url = data[index].file_url;

                            if (filename == "") {
                                var $filename = "no_image.jpg";
                            } else {
                                var $filename = filename;
                            }

                            if (description == "" || description == null) {
                                var description_ = filename;
                            } else {
                                var description_ = description;
                            }

                            var html =
                                '<div class="col-md-2" id="mygallery_frame' +
                                id +
                                '">' +
                                '<div class="card mb-4 shadow-sm">' +
                                '<img src="' +
                                file_url +
                                '" class="img-thumbnail" alt="...">' +
                                '<div class="card-body">' +
                                '<div class="d-flex justify-content-between align-items-center">' +
                                '<div class="btn-group">' +
                                '<button type="button" class="btn btn-sm btn-outline-primary"><i class="fas fa-edit"></i></button>' +
                                '<button type="button" class="btn btn-sm btn-outline-danger" onclick="$ummu.mygallery.photos.delete(' +
                                id +
                                ');"><i class="fas fa-trash-alt"></i></button>' +
                                "</div>" +
                                '<small class="text-muted">9 mins</small>' +
                                "</div>" +
                                "</div>" +
                                "</div>" +
                                "</div>";
                            $("#mygallery_album_photos").append(html);
                        }
                    })
                    .fail(function () {
                    });
            },

            show_for_modal: function () {
                var params = {
                    type: "get",
                    action: "get",
                    data: {
                        limit: 0,
                        offset: 0,
                        sort: "id",
                        order: "desc",
                        search: "",
                        created_by: true,
                    },
                    cache: true,
                    contentType: "application/json",
                    dataType: "json",
                };
                var url = $base_url + "/mygallery/photos/show";
                var ali = $globalAjax.ummay(url, params);
                ali
                    .done(function (result) {
                        var response = JSON.parse(result);
                        $globFunc.ch_message_modal_modal(response.message);
                        var data = response.rows;
                        $("#album_gallery").empty();
                        for (let index in data) {
                            var $id = data[index].id;
                            var id = data[index].id;
                            var filename = data[index].filename;
                            var description = data[index].description;
                            var path = data[index].path;
                            var file_url = data[index].file_url;

                            if (filename == "") {
                                var $filename = "no_image.jpg";
                            } else {
                                var $filename = filename;
                            }

                            if (description == "" || description == null) {
                                var description_ = filename;
                            } else {
                                var description_ = description;
                            }

                            var $element =
                                '<div class="cont-checkbox p-2">' +
                                '<input type="checkbox" class="dorbitt_checkbox_image_gallery" name="dorbitt_checkbox_image_gallery" id="' +
                                id +
                                '" data-name="' +
                                filename +
                                '" data-path="' +
                                file_url +
                                '" />' +
                                '<label for="' +
                                id +
                                '" class="lbl_gallery">' +
                                '<img src="' +
                                file_url +
                                '?crop=0.781xw:0.739xh;0.109xw,0.0968xh&resize=480:*"/>' +
                                '<span class="cover-checkbox">' +
                                '<svg viewBox="0 0 12 10">' +
                                '<polyline points="1.5 6 4.5 9 10.5 1"></polyline>' +
                                "</svg>" +
                                "</span>" +
                                '<div class="info">' +
                                description_ +
                                "</div>" +
                                "</label>" +
                                "</div>";
                            $("#album_gallery").append($element);
                        }
                        $("#modal_loader_gallery").hide();
                    })
                    .fail(function () {
                    });
            },

            btn_mygallery_photos_submit: function () {
                $("#btn_mygallery_photos_submit").on("click", function () {
                    if ($("#file_upload").val() == "") {
                        alert("Please choose file.");
                    } else {
                        var ali = $ummu.ajax.mygallery.photos.upload();
                        ali.done(function (result) {
                            var response = JSON.parse(result);
                            console.log(response);

                            var html =
                                '<div class="col-md-2">' +
                                '<div class="card mb-4 shadow-sm">' +
                                '<img src="' +
                                response.data.url +
                                '" class="img-thumbnail" alt="...">' +
                                '<div class="card-body">' +
                                '<div class="d-flex justify-content-between align-items-center">' +
                                '<div class="btn-group">' +
                                '<button type="button" class="btn btn-sm btn-outline-secondary">View</button>' +
                                '<button type="button" class="btn btn-sm btn-outline-secondary">Edit</button>' +
                                "</div>" +
                                '<small class="text-muted">9 mins</small>' +
                                "</div>" +
                                "</div>" +
                                "</div>" +
                                "</div>";
                            $("#mygallery_album_photos").prepend(html);

                            $(".custom-file label").html("Choose file");
                            $("#file_upload").val("");
                        });
                    }
                });
            },

            btn_mygallery_photos_submit_on_modal: function () {
                $("#modal_mygallery #btn_submit_file_upload").on("click", function () {
                    if ($("#file_upload").val() == "") {
                        alert("Please choose file.");
                    } else {
                        var ali = $ummu.ajax.mygallery.photos.upload();
                        ali.done(function (result) {
                            var response = JSON.parse(result);
                            console.log(response);

                            if (response.status == true) {
                                var html =
                                    '<div class="cont-checkbox">' +
                                    '<input type="checkbox" class="dorbitt_checkbox_image_gallery" name="dorbitt_checkbox_image_gallery" id="' +
                                    response.data.id +
                                    '" data-name="' +
                                    response.data.filename +
                                    '" data-path="' +
                                    response.data.url +
                                    '"/>' +
                                    '<label for="' +
                                    response.data.id +
                                    '" class="lbl_gallery">' +
                                    '<img src="' +
                                    response.data.url +
                                    '?crop=0.781xw:0.739xh;0.109xw,0.0968xh&resize=480:*"/>' +
                                    '<span class="cover-checkbox">' +
                                    '<svg viewBox="0 0 12 10">' +
                                    '<polyline points="1.5 6 4.5 9 10.5 1"></polyline>' +
                                    "</svg>" +
                                    "</span>" +
                                    '<div class="info">' +
                                    response.data.description +
                                    "</div>" +
                                    "</label>" +
                                    "</div>";
                                $("#album_gallery").prepend(html);
                                $(".custom-file label").html("Choose file");
                                $("#file_upload").val("");
                            }
                        });
                    }
                });
            },

            delete: function (id) {
                var params = {
                    type: "delete",
                    action: "delete",
                    data: {},
                    cache: true,
                    contentType: "application/json",
                    dataType: "json",
                };
                var url = $base_url + "/mygallery/photos/delete/" + id;
                var ali = $ummu.ajax.ummay(url, params);
                ali
                    .done(function (result) {
                        var response = JSON.parse(result);
                        if (response.status == true) {
                            $("#mygallery_frame" + id).remove();
                        }
                    })
                    .fail(function () {
                    });
            },
        },

        files: {
            show: function () {
                var params = {
                    type: "get",
                    action: "get",
                    data: {
                        limit: 0,
                        offset: 0,
                        sort: "id",
                        order: "desc",
                        search: "",
                        created_by: true,
                    },
                    cache: true,
                    contentType: "application/json",
                    dataType: "json",
                };
                var url = $base_url + "/mygallery/photos/show";
                var ali = $ummu.ajax.ummay(url, params);
                ali
                    .done(function (result) {
                        var response = JSON.parse(result);
                        $globFunc.ch_message_modal_modal(response.message);
                        var data = response.rows;
                        $("#album_gallery").empty();
                        for (let index in data) {
                            var $id = data[index].id;
                            var id = data[index].id;
                            var filename = data[index].filename;
                            var description = data[index].description;
                            var path = data[index].path;
                            var file_url = data[index].file_url;

                            if (filename == "") {
                                var $filename = "no_image.jpg";
                            } else {
                                var $filename = filename;
                            }

                            if (description == "" || description == null) {
                                var description_ = filename;
                            } else {
                                var description_ = description;
                            }

                            var html =
                                '<div class="col-md-2" id="mygallery_frame' +
                                id +
                                '">' +
                                '<div class="card mb-4 shadow-sm">' +
                                '<img src="' +
                                file_url +
                                '" class="img-thumbnail" alt="...">' +
                                '<div class="card-body">' +
                                '<div class="d-flex justify-content-between align-items-center">' +
                                '<div class="btn-group">' +
                                '<button type="button" class="btn btn-sm btn-outline-primary"><i class="fas fa-edit"></i></button>' +
                                '<button type="button" class="btn btn-sm btn-outline-danger" onclick="$ummu.mygallery.photos.delete(' +
                                id +
                                ');"><i class="fas fa-trash-alt"></i></button>' +
                                "</div>" +
                                '<small class="text-muted">9 mins</small>' +
                                "</div>" +
                                "</div>" +
                                "</div>" +
                                "</div>";
                            $("#mygallery_album_photos").append(html);
                        }
                    })
                    .fail(function () {
                    });
            },

            show_for_modal: function () {
                var params = {
                    type: "get",
                    action: "get",
                    data: {
                        limit: 0,
                        offset: 0,
                        sort: "id",
                        order: "desc",
                        search: "",
                        created_by: true,
                    },
                    cache: true,
                    contentType: "application/json",
                    dataType: "json",
                };
                var url = $base_url + "/mygallery/files/show";
                var ali = $globalAjax.ummay(url, params);
                ali
                    .done(function (result) {
                        var response = JSON.parse(result);
                        $globFunc.ch_message_modal_modal(response.message);
                        var data = response.rows;
                        $("#album_gallery").empty();
                        for (let index in data) {
                            var $id = data[index].id;
                            var id = data[index].id;
                            var filename = data[index].filename;
                            var description = data[index].description;
                            var path = data[index].path;
                            var file_url = data[index].file_url;

                            if (filename == "") {
                                var $filename = "no_image.jpg";
                            } else {
                                var $filename = filename;
                            }

                            if (description == "" || description == null) {
                                var description_ = filename;
                            } else {
                                var description_ = description;
                            }

                            var $element =
                                '<div class="cont-checkbox p-2">' +
                                '<input type="checkbox" class="dorbitt_checkbox_image_gallery" name="dorbitt_checkbox_image_gallery" id="' +
                                id +
                                '" data-name="' +
                                filename +
                                '" data-path="' +
                                file_url +
                                '" />' +
                                '<label for="' +
                                id +
                                '" class="lbl_gallery">' +
                                '<img src="' +
                                file_url +
                                '?crop=0.781xw:0.739xh;0.109xw,0.0968xh&resize=480:*"/>' +
                                '<span class="cover-checkbox">' +
                                '<svg viewBox="0 0 12 10">' +
                                '<polyline points="1.5 6 4.5 9 10.5 1"></polyline>' +
                                "</svg>" +
                                "</span>" +
                                '<div class="info">' +
                                description_ +
                                "</div>" +
                                "</label>" +
                                "</div>";
                            $("#album_gallery").append($element);
                        }
                        $("#modal_loader_gallery").hide();
                    })
                    .fail(function () {
                    });
            },

            btn_mygallery_files_submit: function () {
                $("#btn_mygallery_files_submit").on("click", function () {
                    if ($("#file_upload").val() == "") {
                        alert("Please choose file.");
                    } else {
                        var ali = $ummu.ajax.mygallery.files.upload();
                        ali.done(function (result) {
                            var response = JSON.parse(result);
                            console.log(response);

                            var html =
                                '<div class="col-md-2">' +
                                '<div class="card mb-4 shadow-sm">' +
                                '<img src="' +
                                response.data.url +
                                '" class="img-thumbnail" alt="...">' +
                                '<div class="card-body">' +
                                '<div class="d-flex justify-content-between align-items-center">' +
                                '<div class="btn-group">' +
                                '<button type="button" class="btn btn-sm btn-outline-secondary">View</button>' +
                                '<button type="button" class="btn btn-sm btn-outline-secondary">Edit</button>' +
                                "</div>" +
                                '<small class="text-muted">9 mins</small>' +
                                "</div>" +
                                "</div>" +
                                "</div>" +
                                "</div>";
                            $("#mygallery_album_photos").prepend(html);

                            $(".custom-file label").html("Choose file");
                            $("#file_upload").val("");
                        });
                    }
                });
            },

            btn_mygallery_files_submit_on_modal: function () {
                $("#modal_mygallery #btn_submit_file_upload").on("click", function () {
                    if ($("#file_upload").val() == "") {
                        alert("Please choose file.");
                    } else {
                        var ali = $ummu.ajax.mygallery.photos.upload();
                        ali.done(function (result) {
                            var response = JSON.parse(result);
                            console.log(response);

                            if (response.status == true) {
                                var html =
                                    '<div class="cont-checkbox">' +
                                    '<input type="checkbox" class="dorbitt_checkbox_image_gallery" name="dorbitt_checkbox_image_gallery" id="' +
                                    response.data.id +
                                    '" data-name="' +
                                    response.data.filename +
                                    '" data-path="' +
                                    response.data.url +
                                    '"/>' +
                                    '<label for="' +
                                    response.data.id +
                                    '" class="lbl_gallery">' +
                                    '<img src="' +
                                    response.data.url +
                                    '?crop=0.781xw:0.739xh;0.109xw,0.0968xh&resize=480:*"/>' +
                                    '<span class="cover-checkbox">' +
                                    '<svg viewBox="0 0 12 10">' +
                                    '<polyline points="1.5 6 4.5 9 10.5 1"></polyline>' +
                                    "</svg>" +
                                    "</span>" +
                                    '<div class="info">' +
                                    response.data.description +
                                    "</div>" +
                                    "</label>" +
                                    "</div>";
                                $("#album_gallery").prepend(html);
                                $(".custom-file label").html("Choose file");
                                $("#file_upload").val("");
                            }
                        });
                    }
                });
            },

            delete: function (id) {
                var params = {
                    type: "delete",
                    action: "delete",
                    data: {},
                    cache: true,
                    contentType: "application/json",
                    dataType: "json",
                };
                var url = $base_url + "/mygallery/files/delete/" + id;
                var ali = $ummu.ajax.ummay(url, params);
                ali
                    .done(function (result) {
                        var response = JSON.parse(result);
                        if (response.status == true) {
                            $("#mygallery_frame" + id).remove();
                        }
                    })
                    .fail(function () {
                    });
            },
        },
    },

    files: {
        load: function() {
            // $ummu.files.fileFormat_onUpload()
            // const fileInput = $('.file-format')
            const fileFormat = document.getElementsByClassName('file-format')[0];
            const imageFormat = document.getElementsByClassName('image-format')[0];

            if (fileFormat) {
                fileFormat.addEventListener('change', function() {
                    const filePath = this.value;
                    const allowedExtensions = /(\.pdf|\.doc|\.docx)$/i;
                  
                    if (!allowedExtensions.exec(filePath)) {
                        alert('Maaf, format file tidak sesuai. Silakan upload file PDF atau Word.');
                        this.value = ''; // Reset input
                        return false;
                    }
                });
            }

            if (imageFormat) {
                imageFormat.addEventListener('change', function() {
                    const filePath = this.value;
                    const allowedExtensions = /(\.png|\.jpg|\.jpeg)$/i;
                  
                    if (!allowedExtensions.exec(filePath)) {
                        alert('Maaf, format file tidak sesuai. Silakan upload file PNG, JPG, dan JPEG.');
                        this.value = ''; // Reset input
                        return false;
                    }
                });
            }
        },

        fileFormat_onUpload: function() {
        }
    },

    views: {
        after_cek_phone_true: function () {
            var response = $ummu.vars.response;
            $ummu.$.auth_alert.html("");
            $ummu.$.auth_btnNext.prop("disabled", false);
            $ummu.$.auth_elmnHide.addClass("collapse");
            $ummu.$.auth_formShow.removeClass("collapse");
            $ummu.$.auth_phoneNumber.prop("disabled", true);
            $ummu.$.auth_phoneNumber.prop("readonly", true);
            $ummu.$.auth_phoneNumberOK.val($("#phone_number").val());

            if (conf_get_otp_wa == "false") {
                $("#ummu_auth #page_login_with_phone_number #btn_get_otp_wa").prop("disabled", true);
                $("#ummu_auth #page_login_with_phone_number #text_get_otp_wa")
                    .removeClass("collapse")
                    .html(conf_get_otp_wa_text);
            } else {
                $("#ummu_auth #page_login_with_phone_number #btn_get_otp_wa").prop("disabled", false).removeClass("disabled");
                $("#ummu_auth #page_login_with_phone_number #text_get_otp_wa").addClass("collapse").html(conf_get_otp_wa_text);
            }

            var email = response.data.email
            var is_password = response.data.is_password

            if (!email) {
                $("#ummu_auth #page_login_with_phone_number #btn_get_otp_email").prop("disabled", true);
                $("#ummu_auth #page_login_with_phone_number #text_get_otp_email")
                    .removeClass("collapse")
                    .html("No email registered.");
            }

            if (is_password == 1) {
                $("#div_input_password, #div_btn_login").removeClass('collapse');
            }

            if (response.data.is_password != 1) {
                $("#ummu_auth #page_login_with_phone_number #btn_login_with_password").prop("disabled", true);
                $("#ummu_auth #page_login_with_phone_number #text_login_with_password")
                    .removeClass("collapse")
                    .html("You haven't created a password yet.");
            }
        },

        inputEmpty: function () {
        },

        kosongkanForm: function () {
            $("#form_input_ruangan textarea").val("");
            $("#headerData .forBtnClear,select").val("");
            $(".forBtnClear").val("");
            $("#form_input_ruangan input,select").val("");
            $(".chk").prop("checked", false);
            $ummu.upload.ids = [];
        },

        clear_modal_form: function (a) {
            if (a) {
                if (a.includes("act") == true) {
                    $("#modal_form .act-htmlcl").html("");
                    $("#modal_form .act-valcl").val("");
                    $("#modal_form .act-textareacl").val("");
                    $("#modal_form .act-select2cl").val(null).trigger("change");
                    $("#modal_form .act-radiocl").prop("checked", false);
                    $("#modal_form .act-imgcl").prop(
                        "src",
                        $ummu.vars.base_url + $ummu.vars.no_image_path
                    );
                    $("#modal_form .lbl-inputfile-cl").html("Choose file");
                }
            } else {
                $("#modal_form .htmlcl").html("");
                $("#modal_form .valcl").val("");
                $("#modal_form .textareacl").val("");
                $("#modal_form .select2cl").val(null).trigger("change");
                $("#modal_form .radiocl").prop("checked", false);
                $("#modal_form .imgcl").prop(
                    "src",
                    $ummu.vars.base_url + $ummu.vars.no_image_path
                );
                $("#modal_form .lbl-inputfile-cl").html("Choose file");
            }
        },

        set_value_to_form: function (row, index) {
            $("#gedung").val(row.gedung_id).change();
            $("#kode").val(row.kode);
            $("#name").val(row.name);
            $("#lantai").val(row.lantai);
            $("#jumlah_seat").val(row.seat);
            $("#type").val(row.type_id).change();
            $("#category").val(row.room_category_id).change();

            if (row.proyektor == 1) {
                $("#proyektor").prop("checked", true);
                globalVars.proyektor = 1;
            } else {
                globalVars.proyektor = 0;
            }

            if (row.whiteboard == 1) {
                $("#whiteboard").prop("checked", true);
                globalVars.whiteboard = 1;
            } else {
                globalVars.whiteboard = 0;
            }

            $("#carousel_foto_ruangan, #carousel_indicator").empty();
            var rows = row.images;
            if (rows) {
                for (let index in rows) {
                    if (index == 0) {
                        var aktif = "active";
                    } else {
                        var aktif = "";
                    }

                    var indicator =
                        '<li data-target="#carouselExampleCaptions" data-slide-to="' +
                        index +
                        '" class="' +
                        aktif +
                        '"></li>';

                    var html =
                        '<div class="carousel-item ' +
                        aktif +
                        '">' +
                        '<img src="' +
                        $base_url +
                        "uploads/" +
                        rows[index] +
                        '" class="d-block w-100 dorbitt-scale img-thumbnail" alt="...">' +
                        "</div>";

                    $("#carousel_indicator").append(indicator);
                    $("#carousel_foto_ruangan").append(html);
                }
            } else {
                app.Views.defautlFotoRuangan();
            }
        },

        set_value_to_option_gedung: function (params) {
            var rows = params.rows;
            var element_id = params.element_id;
            var kode = params.kode;

            $("#" + element_id).empty();
            $("#" + element_id).append(
                "<option value='' selected disabled>Choose...</option>"
            );
            for (let index in rows) {
                if (kode == 1) {
                    var text = rows[index].kode + " - " + rows[index].name;
                } else {
                    var text = rows[index].name;
                }
                $("#" + element_id).append(
                    "<option data-lantai='" +
                    rows[index].jumlah_lantai +
                    "' value='" +
                    rows[index].id +
                    "'>" +
                    text +
                    "</option>"
                );
            }
        },

        set_value_to_table: function (method, id) {
            var row = {
                id: id,
                gedung_name: $("#gedung option:selected").text(),
                lantai: $("#lantai").val(),

                kode: $("#kode").val(),
                name: $("#name").val(),
                type_id: $("#type").val(),
                type_name: $("#type option:selected").text(),
                room_category_id: $("#category").val(),
                category_name: $("#category option:selected").text(),

                seat: $("#jumlah_seat").val(),
                proyektor: globalVars.proyektor,
                whiteboard: globalVars.whiteboard,
            };

            if (method == "insert") {
                $table.bootstrapTable("insertRow", {
                    index: 0,
                    row: row,
                });
            } else {
                $table.bootstrapTable("updateRow", {
                    index: globalVars.dataIndex,
                    row: row,
                });
            }
        },

        set_gallery_selected_to_img: function (rows) {
            $("#carousel_foto_ruangan, #carousel_indicator").empty();
            if (rows) {
                for (let index in rows) {
                    if (index == 0) {
                        var aktif = "active";
                    } else {
                        var aktif = "";
                    }

                    var indicator =
                        '<li data-target="#carouselExampleCaptions" data-slide-to="' +
                        index +
                        '" class="' +
                        aktif +
                        '"></li>';

                    var html =
                        '<div class="carousel-item ' +
                        aktif +
                        '">' +
                        '<img src="' +
                        $base_url +
                        "uploads/" +
                        rows[index] +
                        '" class="d-block w-100 dorbitt-scale img-thumbnail" alt="...">' +
                        "</div>";

                    $("#carousel_indicator").append(indicator);
                    $("#carousel_foto_ruangan").append(html);
                }
            } else {
                app.Views.defautlFotoRuangan();
            }
        },

        defautlFotoRuangan: function () {
            var html =
                '<div class="carousel-item active">' +
                '<img src="' +
                $base_url +
                'uploads/sc1.png" class="d-block w-100 dorbitt-scale img-thumbnail" alt="...">' +
                '<div class="carousel-caption d-none d-md-block">' +
                "<h5>First slide label</h5>" +
                "<p>Some representative placeholder content for the first slide.</p>" +
                "</div>" +
                "</div>";
            $("#carousel_foto_ruangan").append(html);
        },

        resdel: function () {
            $("#response_deleted").modal("show");
        },

        select_option_append: function (params) {
            var rows = params.rows;
            var element_id = params.element_id;
            var with_kode = params.with_kode;

            $("#" + element_id).empty();
            $("#" + element_id).append(
                "<option value='' selected disabled>Choose...</option>"
            );
            for (let index in rows) {
                if (with_kode == 1) {
                    var text = rows[index].kode + " - " + rows[index].name;
                } else {
                    var text = rows[index].name;
                }
                $("#" + element_id).append(
                    "<option value='" + rows[index].id + "'>" + text + "</option>"
                );
            }
        },

        select_option_append2: function (params) {
            var rows = params.rows;
            var element_id = params.element_id;
            var id = "rows[index]." + params.id;
            var name = "rows[index]." + params.name;

            $("#" + element_id).empty();
            $("#" + element_id).append(
                "<option value='' selected disabled>Choose...</option>"
            );
            for (let index in rows) {
                $("#" + element_id).append(
                    "<option value='" + eval(id) + "'>" + eval(name) + "</option>"
                );
            }
        },

        list_to_badge: function (index, row) {
            var html = row.kode + " | " + row.name;
            return html;
        },

        emailFormatter: function (data) {
            var email = "";
            if (data) {
                const array = data.split(",");
                $.each(array, function (index, val) {
                    email += '<a href="#" class="badge bg-primary">' + val + "</a><br> ";
                });

                return email;
            }
        },

        errors_msg: function (errors) {
            $("#modal_message #alert").html("");

            if (typeof errors == 'string') {
                $("#modal_message #alert").append(errors);
            } else {
                var errors_value = Object.values(errors);
                for (const [key, value] of Object.entries(errors)) {
                    $("#modal_message #alert").append("<div><i class='fas fa-angle-right'></i> " + `${value}` + "</div>");
                }
            }

            $('#modal_message').modal('show');
        },

        transportasiMilikSiapa_option: function (arr) {
            var elID = $("#transportasi_milikSiapa");
            var dinas = $("<option>").val(1).text("Kendaraan Operasional Dinas");
            var pribadi = $("<option>").val(2).text("Kendaraan Pribadi");
            var umum = $("<option>").val(3).text("Transportasi Umum");

            if ($.inArray('dinas', arr)) {
                $(elID).append(dinas);
            }

            if ($.inArray('pribadi', arr)) {
                $(elID).append(pribadi);
            }

            if ($.inArray('umum', arr)) {
                $(elID).append(umum);
            }
        },

        after_sbToolbar_getData: function() {
            $ummu.url.delParamNotIn(['g'])
            app.views.formParams().not('.not_on_btn_clear').not(':radio, :checkbox').prop('disabled', true).val('')
            $ummu.button.sbBtn_default()
            app.controllers.show()

            $("#created_at").html('')
            $("#updated_at").html('')
            $("#created_by").html('')
            $("#updated_by").html('')
        },

        after_sbToolbar_save: function(result, func, id, payload) {
            // console.log(result)
            var lcg = localStorage.getItem($localStrgKey);

            if (result.status == true) {
                $(".sb-toolbar #modalSuccessMessage #alert").html("");
                $(".sb-toolbar #modalSuccessMessage #alert").html(result.message);
                $(".sb-toolbar #modalSuccessMessage").modal("show");

                $ummu.button.sbBtn_on_showData();
                app.views.formParams().prop('disabled', true);

                if (localStorage.getItem('isDataLocalStorage') == 'true') {
                    if (func == "create") {
                        if (lcg == null) {
                            // Ambil data dari database / API
                            app.controllers.show();
                        }else{
                            // tambah rows pada localStorage
                            $ummu.localStorage.controllers.create($localStrgKey, result.data);
                        }

                        // tambah url params
                        $ummu.url.setParamFromRow(result.data)

                        // // tambah row pada table dengan cara get rows dari localStorage yang sudah ditambahkan row baru
                        // $ummu.dt.controllers.index()
                    }else{
                        if (lcg == null) {
                            // Ambil data dari database / API
                            app.controllers.show();
                        }else{
                            // Update row pada localstorage
                            $ummu.localStorage.controllers.update($localStrgKey, id, result.data);
                        }

                        //update params params url
                        $ummu.url.setParamFromRow(result.data);

                        // // update row pada table dengan cara get rows dari localStorage yang sudah ditambahkan row baru
                        // $ummu.dt.controllers.index()
                    }

                    // update row pada table dengan cara get rows dari localStorage yang sudah ditambahkan row baru
                    $ummu.dt.controllers.index()
                }else{
                    if ($ummu.dt.init) {
                        if ($ummu.dt.init.count() == 0) {
                            app.controllers.show()
                        }else{
                            $ummu.dt.init.ajax.reload()
                        }
                    }
                }

                // if (func == "create") {
                //     if (localStorage.getItem($localStrgKey) == null) {
                //         app.controllers.show();
                //     }else{
                //         // tambah rows pada localStorage
                //         $ummu.localStorage.addNewRow($localStrgKey, result.data);

                //         // tambah row pada table dengan cara get rows dari localStorage yang sudah ditambahkan row baru
                //         // $ummu.localStorage.dt_default($localStrgKey);
                //         $ummu.dt.controllers.index()
                //     }

                //     // tambah url params
                //     $ummu.url.setParamFromRow(result.data)
                // }else{
                //     if (lcg == null) {
                //         // Ambil data dari database / API
                //         app.controllers.show();
                //     }else{
                //         // Update row pada localstorage
                //         // $ummu.localStorage.updateRows($localStrgKey, id, result.data);
                //         $ummu.localStorage.controllers.update($localStrgKey, id, result.data);
                //     }

                //     //update params params url
                //     $ummu.url.setParamFromRow(result.data);

                //     // update row pada table dengan cara get rows dari localStorage yang sudah ditambahkan row baru
                //     // $ummu.localStorage.dt_default($localStrgKey);
                //     $ummu.dt.controllers.index()
                // }
            }else{
                $ummu.views.after_sbToolbar_falseStatus(result);
            }
        },

        after_sbToolbar_save_stFalse: function(result)
        {
            $("#message_title, #text_message").empty();
            var message = result.message;
            var errors = result.errors;
            $("#message_title").html(message);
            for (let index in errors) {
                var $error =
                '<div class="alert alert-danger alert-dismissible fade show" role="alert">' +
                    '<i class="bi bi-exclamation-octagon me-1"></i> ' +
                    errors[index] +
                "</div>";
                $("#text_message").append($error);
            }
            $("#message_modal").modal("show");
            setTimeout(function () {
                $("#modal_loader").modal("hide");
            }, 1000);
        },

        after_sbToolbar_delete: function(id, result) {
            if (result.status == true) {
                // hapus params para url
                $ummu.url.delParamNotIn(['g']);

                // sb-button default
                $ummu.button.sbBtn_default();

                // disable dan kosongkan form
                app.views.formParams().not('.not_on_btn_clear').not(':radio, :checkbox').prop('disabled', true).val('');

                // hapus row pada localStorage
                $ummu.localStorage.deleteRowById($ummu.vars.module_kode, id);

                // // delete row pada table dengan cara get rows dari localStorage yang sudah diupdate
                // $ummu.localStorage.dt_default($localStrgKey);

                // Hapus row pada dataTable
                $ummu.dt.controllers.deleteRowById(id);

                // hide modal delete confirm
                $(".sb-toolbar #modalDeleteConfirm").modal("hide")

                $(".sb-toolbar #modalSuccessMessage #alert").html("");
                $(".sb-toolbar #modalSuccessMessage #alert").html(result.message);
                $(".sb-toolbar #modalSuccessMessage").modal("show");
            }else{
                $ummu.views.after_sbToolbar_falseStatus(result);
            }
        },

        /*after_sbToolbar_falseStatus: function(result)
        {
            $("#message_title, #text_message").empty();
            var message = result.message;
            var errors = result.errors;
            $("#message_title").html(message);
            for (let index in errors) {
                var $error =
                '<div class="alert alert-danger alert-dismissible fade show" role="alert">' +
                    '<i class="bi bi-exclamation-octagon me-1"></i> ' +
                    errors[index] +
                "</div>";
                $("#text_message").append($error);
            }
            $("#message_modal").modal("show");
            setTimeout(function () {
                $("#modal_loader").modal("hide");
            }, 1000);
        },*/

        after_sbToolbar_falseStatus: function(result)
        {
            $("#message_title, #text_message").empty();

            var message = result.message || "Terjadi kesalahan";
            var errors  = result.errors;

            // Normalisasi: string -> [string], null -> [message], object -> values
            var errorList;
            if (typeof errors === "string") {
                errorList = [errors];
            } else if (Array.isArray(errors)) {
                errorList = errors;
            } else if (errors && typeof errors === "object") {
                errorList = Object.values(errors).flat();
            } else {
                errorList = [message];
            }

            // Filter kosong + jadikan string
            errorList = errorList
                .filter(function (e) { return e !== null && e !== undefined && e !== ""; })
                .map(function (e) { return String(e); });

            if (errorList.length === 0) errorList = [message];

            $("#message_title").html(message);

            errorList.forEach(function (errMsg) {
                $("#text_message").append(
                    '<div class="alert alert-danger alert-dismissible fade show" role="alert">' +
                        '<i class="bi bi-exclamation-octagon me-1"></i> ' + errMsg +
                    "</div>"
                );
            });

            $("#message_modal").modal("show");
            setTimeout(function () {
                $("#modal_loader").modal("hide");
            }, 1000);
        },

        setIdentitiyToForm(row) {
            $("#created_at").html(row.created_at)
            $("#updated_at").html(row.updated_at)
            $("#created_by").html(row.created_by_name)
            $("#updated_by").html(row.updated_by_name)
        },

        tab_content: function(a) {
            if (a == 'setRow_toForm') {
                $("#ummu_nav_tab #nav-tab-listData").removeClass("active")
                $("#ummu_tab_content #nav-listData").removeClass("show active")
                
                $("#ummu_nav_tab #nav-tab-form").addClass("active")
                $("#ummu_tab_content #nav-form").addClass("show active")
            }
        },

        clearInfoDate: function() {
            $("#created_at").html('');
            $("#updated_at").html('');
            $("#created_by").html('');
            $("#updated_by").html('');
        },

        clearForm: function() {
            // menghapus nilai data-id 
            $("#form_input .is-data-id")
                .attr('data-id', '')
                .data('id', '')
                .removeData('id')
                .removeAttr('data-id');

            $("#form_filter .is-data-id")
                .attr('data-id', '')
                .data('id', '')
                .removeData('id')
                .removeAttr('data-id');
        },

        clearFilter: function() {
            $("#form_filter .is-data-id")
                .attr('data-id', '')
                .data('id', '')
                .removeData('id')
                .removeAttr('data-id');

            $("#form_filter input").val('');
        },

        // /**
        //  * Set nilai radio PIC Only dengan aman
        //  * @param {object} data - data dari server
        //  */
        // setPicOnly:function(data) {
        //     // 1. Normalisasi nilai (handle 1, "1", true, 0, "0", false, null, undefined)
        //     let val = 0;
        //     if (data && (data.is_pic_only === 1 || data.is_pic_only === "1" || data.is_pic_only === true)) {
        //         val = 1;
        //     }

        //     // 2. Reset dulu semua radio
        //     $('input[name="pic_only"]').prop('checked', false);

        //     // 3. Set checked sesuai nilai
        //     $('input[name="pic_only"]').filter(function () {
        //         return String($(this).val()) === String(val);
        //     }).prop('checked', true);

        //     // 4. Trigger change (jika ada handler lain yang butuh)
        //     $('input[name="pic_only"]:checked').trigger('change');
        // },

        /**
         * Set nilai radio "PIC Only" (Yes/No) dengan aman.
         * Otomatis enable dulu -> set checked -> disable kembali,
         * karena default sistem semua input disabled saat load.
         *
         * @param {number|string|boolean} value - 1/"1"/true = Yes, 0/"0"/false = No
         * @param {string} [name="pic_only"]     - nama group radio (default: pic_only)
         * @param {boolean} [forceDisabled]      - opsional, paksa disabled/disabled
         */
        setPicOnly: function (value, name, forceDisabled) {
            name = name || "pic_only";

            // 1. Normalisasi nilai -> hanya 1 atau 0
            var val = (value === 1 || value === "1" || value === true) ? 1 : 0;

            // 2. Simpan state disabled saat ini
            var $radios     = $('input[name="' + name + '"]');
            var wasDisabled = (typeof forceDisabled !== "undefined")
                ? !!forceDisabled
                : $radios.first().prop('disabled');

            // 3. Enable dulu (wajib, agar .prop('checked') efektif)
            $radios.prop('disabled', false);

            // 4. Reset semua, lalu set yang sesuai
            $radios.prop('checked', false);
            $radios.filter(function () {
                return String($(this).val()) === String(val);
            }).prop('checked', true);

            // 5. Trigger change (jika ada handler lain yang butuh)
            $('input[name="' + name + '"]:checked').trigger('change');

            // 6. Kembalikan ke state disabled semula
            if (wasDisabled) {
                $radios.prop('disabled', true);
            }
        },

        /**
         * Get nilai radio "PIC Only" saat ini (dipakai saat submit)
         * @param {string} [name="pic_only"]
         * @returns {number} 1 = Yes, 0 = No
         */
        getPicOnly: function (name) {
            name = name || "pic_only";
            var val = $('input[name="' + name + '"]:checked').val();
            return (val === "1" || val === 1 || val === true) ? 1 : 0;
        },

        escapeHtml: function (str) {
          return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
        },

        images: {
            default_dorbitt_avatar: function () {
                var dorbitt_avatar = $("#dorbitt_avatar img").data("origin");
                $("#dorbitt_avatar img").prop("src", dorbitt_avatar);
            },

            default_accset_avatar: function () {
                var accset_avatar = $("#accset_avatar img").data("origin");
                $("#accset_avatar img").prop("src", accset_avatar);
                $("#avatar_filename").val("");
            },
        },

        modal: {
            fullscreen: function (element_id) {
                var el = $(element_id);
                var hasClass = el.hasClass("modal-fullscreen");
                console.log(hasClass);

                if (hasClass == true) {
                    el.removeClass("modal-fullscreen");
                } else {
                    el.addClass("modal-fullscreen");
                }
            },

            res_del: function () { },

            form_filter: function () {
                var html =
                    '<div class="modal fade" id="modal_import" tabindex="-2" style="z-index: 3000;">' +
                    '<div class="modal-dialog modal-dialog-centeredz">' +
                    '<div class="modal-content">' +
                    '<div class="modal-header bg-secondary">' +
                    '<h5 class="modal-title text-light" id="message_title">Import</h5>' +
                    '<button type="button" class="btn-close bg-light" data-bs-dismiss="modal" aria-label="Close"></button>' +
                    "</div>" +
                    '<div class="alert text-light collapse" id="modal_alert_import"></div>' +
                    '<div class="collapse" id="loader">' +
                    '<div class="d-flex justify-content-center mt-2">' +
                    '<div class="spinner-border text-danger" role="status">' +
                    '<span class="sr-only">Loading...</span>' +
                    "</div>" +
                    "</div>" +
                    "</div>" +
                    '<div class="modal-body">' +
                    '<div id="form_import">' +
                    '<form enctype="multipart/form-data" id="form_import_file">' +
                    '<div class="col-md-12">' +
                    '<label class="form-label">File</label>' +
                    '<input class="form-control" type="file" name="file" id="file_import">' +
                    "</div>" +
                    "</form>" +
                    "</div>" +
                    '<div class="mt-3">' +
                    '<a class="text-sm" target="_blank" id="link_format_import">' +
                    '<i class="fas fa-file-excel"></i>' +
                    "Click for download format import file" +
                    "</a>" +
                    "</div>" +
                    "</div>" +
                    '<div class="modal-footer">' +
                    '<button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>' +
                    '<a href="#" type="button" class="btn btn-primary" id="btnImport" onclick="au_import();">Import</a>' +
                    "</div>" +
                    "</div>" +
                    "</div>" +
                    "</div>";
            },

            loader: function () {
                if (typeof app.views.loader !== "undefined") {
                    console.log('function app.view.loader is OK.');
                    app.views.loader("show");
                } else {
                    console.log('plese create function app.views.loader for auto loader show');
                }
            }
        },

        approval: {
            status_detail: function (status) {
                $(
                    ".dorbitt-detail .rad-approve, .dorbitt-detail .rad-pending, .dorbitt-detail .rad-reject"
                ).prop("checked", false);
                $(
                    ".dorbitt-detail .rad-approve, .dorbitt-detail .rad-pending, .dorbitt-detail .rad-reject"
                ).prop("disabled", false);

                if (status == 1) {
                    $(".dorbitt-detail .rad-approve").prop("checked", true);
                    $(".dorbitt-detail .rad-pending").prop("disabled", true);
                }

                if (status == 2) {
                    $(".dorbitt-detail .rad-reject").prop("checked", true);
                    $(".dorbitt-detail .rad-approve, .dorbitt-detail .rad-pending").prop(
                        "disabled",
                        true
                    );
                }

                if (status == 3) {
                    $(".dorbitt-detail .rad-pending").prop("checked", true);
                    $(".dorbitt-detail .rad-reject").prop("disabled", true);
                }
            },

            status_detail_on_load: function (status) {
                $(
                    ".dorbitt-detail .rad-approve, .dorbitt-detail .rad-pending, .dorbitt-detail .rad-reject"
                ).prop("disabled", false);

                if (status == 1) {
                    //approve
                    $(".dorbitt-detail .rad-pending").prop("disabled", true);
                }

                if (status == 2) {
                    //reject
                    $(".dorbitt-detail .rad-approve, .dorbitt-detail .rad-pending").prop(
                        "disabled",
                        true
                    );
                }

                if (status == 3) {
                    //pending
                    $(".dorbitt-detail .rad-reject").prop("disabled", true);
                }
            },

            sumLoad: function (data) {
                if (data) {
                    $("#dorbitt_tabs #outstanding-pill").html(
                        'Outstanding <span class="badge badge-pill badge-primary">' +
                        data.jOutstanding +
                        "</span>"
                    );
                    $("#dorbitt_tabs #pending-pill").html(
                        'Pending <span class="badge badge-pill badge-warning">' +
                        data.jPending +
                        "</span>"
                    );
                    $("#dorbitt_tabs #reject-pill").html(
                        'Reject <span class="badge badge-pill badge-danger">' +
                        data.jReject +
                        "</span>"
                    );
                } else {
                    $("#dorbitt_tabs #outstanding-pill").html(
                        'Outstanding <div class="spinner-grow spinner-grow-sm text-primary" role="status">' +
                        '<span class="sr-only">Loading...</span>' +
                        "</div>"
                    );
                    $("#dorbitt_tabs #pending-pill").html(
                        'Pending <div class="spinner-grow spinner-grow-sm text-warning" role="status">' +
                        '<span class="sr-only">Loading...</span>' +
                        "</div>"
                    );
                    $("#dorbitt_tabs #reject-pill").html(
                        'Reject <div class="spinner-grow spinner-grow-sm text-danger" role="status">' +
                        '<span class="sr-only">Loading...</span>' +
                        "</div>"
                    );
                }
            },

            button: {
                approve_all: function () {
                    if ($ummu.dt.select.count() > 0) {
                        table.button(1).enable();
                    } else {
                        table.button(1).disable();
                    }
                },
            },
        },

        sidebar: {
            info_badge: function ($element_id, value) {
                var menuName = $("#" + element_id).html();
                $("#" + element_id).html(
                    menuName +
                    ' <span class="badge badge-pill badge-info float-right">' +
                    value +
                    "</span>"
                );
            },

            show_by_category: function () {
            },
        },

        button: {
            endis: function (element_id, status) {
                if (status == true) {
                    $(element_id).prop("disabled", false);
                } else {
                    $(element_id).prop("disabled", true);
                }
            },

            delete_selected(key) {
                if ($ummu.dt.select.count() > 0) {
                    table.button(key).enable();
                } else {
                    table.button(key).disable();
                }
            },

            std_shb: {
                onNew: function () {
                    $("#dbtn_new").attr("disabled", true);
                    $("#dbtn_edit").attr("disabled", true);
                    $("#dbtn_del").attr("disabled", true);
                    $("#dbtn_can").attr("disabled", false);
                    $("#dbtn_save").attr("disabled", false);
                    $("#dbtn_print").attr("disabled", true);
                    $("#dbtn_close").attr("disabled", true);
                    $(".dis-able").attr("disabled", false);
                    $(".input-form").attr("readonly", false);
                },
                onCan: function () {
                    $(".dis-able").val("");
                    $(".cnclear").val("");
                    $("#dbtn_new").attr("disabled", false);
                    $("#dbtn_edit").attr("disabled", true);
                    $("#dbtn_del").attr("disabled", true);
                    $("#dbtn_can").attr("disabled", true);
                    $("#dbtn_save").attr("disabled", true);
                    $("#dbtn_print").attr("disabled", true);
                    $("#dbtn_close").attr("disabled", false);
                    $(".dis-able").attr("disabled", true);
                    $(".input-form").attr("readonly", true);
                },
            },

            standard_shb_on_select() {
                $("#dbtn_new").attr("disabled", false);
                $("#dbtn_edit").attr("disabled", false);
                $("#dbtn_del").attr("disabled", false);
                $("#dbtn_can").attr("disabled", true);
                $("#dbtn_save").attr("disabled", true);
                $("#dbtn_print").attr("disabled", false);
                $("#dbtn_close").attr("disabled", false);
            },

            shb_btn_std(nw, edit, del, can, save, print, close) {
                if (nw === false) {
                    snw = "disabled";
                } else {
                    snw = "";
                }

                var html =
                    '<button class="btn btn-sm btn-primary mb-1 mr-1" type="button" id="dbtn_new" ' +
                    snw +
                    '><i class="fab fa-wpforms"></i> New</button>' +
                    '<button class="btn btn-sm btn-primary mb-1 mr-1" type="button" id="dbtn_edit" disabled><i class="fal fa-edit"></i> Edit</button>' +
                    '<button class="btn btn-sm btn-primary mb-1 mr-1" type="button" id="dbtn_del" disabled><i class="fal fa-trash-alt"></i> Del</button>' +
                    '<button class="btn btn-sm btn-primary mb-1 mr-1" type="button" id="dbtn_can" disabled><i class="fal fa-times"></i> Can</button>' +
                    '<button class="btn btn-sm btn-primary mb-1 mr-1" type="button" id="dbtn_save" disabled><i class="fal fa-save"></i> Save</button>' +
                    '<button class="btn btn-sm btn-primary mb-1 mr-1" type="button" id="dbtn_print" disabled><i class="fal fa-print"></i> Print</button>' +
                    '<button class="btn btn-sm btn-primary mb-1 mr-1" type="button" id="dbtn_close"><i class="fal fa-sign-out-alt"></i> Close</button>';
                $("#btn_std_shb").html(html);
            },

            dt: {
                crud: function (action = null) {
                    var text = $ummu.cookie.getCookie("crud");
                    if (text != "" || text != 0) {
                        var crud = text.split("-");
                    } else {
                        var crud = "";
                    }

                    var count_selc = $ummu.dt.select.count();
                    console.log(crud);

                    // c,rall,u,d,admin
                    // 0,1   ,2,3,4
                    if (crud) {
                        if (crud[0] == 1) {
                            if (count_selc == 1) {
                                table.button("#btn_new").disable();
                                table.button("#dt_btn_new").disable();
                            } else if (count_selc > 1) {
                                table.button("#btn_new").disable();
                                table.button("#dt_btn_new").disable();
                            } else {
                                table.button("#btn_new").enable();
                                table.button("#dt_btn_new").enable();
                            }

                            if (action == "new") {
                                $(".modal_btn_edit").prop("disabled", true);
                                $(".modal_btn_save").prop("disabled", false);
                            }
                        } else {
                            table.button("#btn_new").disable();
                            table.button("#dt_btn_new").disable();
                        }

                        if (crud[2] == 1) {
                            if (count_selc == 1) {
                                table.button("#dt_btn_edit").enable();
                            } else if (count_selc > 1) {
                                table.button("#dt_btn_edit").disable();
                            } else {
                                table.button("#dt_btn_edit").disable();
                            }

                            if (action == "edit") {
                                $(".modal_btn_edit").prop("disabled", false);
                                $(".modal_btn_save").prop("disabled", true);
                            }
                        } else {
                            table.button("#dt_btn_edit").disable();
                        }

                        if (crud[3] == 1) {
                            if (count_selc > 0) {
                                table.button("#dt_btn_delete").enable();
                            } else {
                                table.button("#dt_btn_delete").disable();
                            }
                        } else {
                            table.button("#dt_btn_delete").disable();
                        }
                    } else {
                        table.button("#dt_btn_new").enable();
                        table.button("#dt_btn_edit").disable();
                        table.button("#dt_btn_delete").disable();
                    }

                    if ($ummu.vars.module_kode == "event_recruitment") {
                        if (count_selc == 1) {
                            table.button("#dt_btn_open_recruitment").enable();
                        } else {
                            table.button("#dt_btn_open_recruitment").disable();
                        }
                    }

                    if ($ummu.vars.module_kode == "she_hazard_report") {
                        if (count_selc >= 1) {
                            table.button("#btn_release").enable();
                        } else {
                            table.button("#btn_release").disable();
                        }
                    }
                },

                crud_hzr: function (action = null) {
                    var text = $ummu.cookie.getCookie("crud");
                    var a = $ummu.vars.nav_tab;

                    // var crud = text.replaceAll("-", ",");
                    if (text != "" || text != 0) {
                        var crud = text.split("-");
                    } else {
                        var crud = "";
                    }

                    var count_selc = $ummu.dt.select.count();

                    if (a === 0 || a === 3) {
                        if ($ummu.dt.select.count() > 0) {
                            table.button("#dt_btn_new").disable();
                            table.button("#dt_btn_edit").disable();
                            table.button("#dt_btn_release").enable();
                            table.button("#dt_btn_delete").enable();
                        } else {
                            table.button("#dt_btn_new").enable();
                            table.button("#dt_btn_edit").enable();
                            table.button("#dt_btn_release").disable();
                            table.button("#dt_btn_delete").disable();
                        }

                        if ($ummu.dt.select.count() == 1) {
                            table.button("#dt_btn_edit").enable();
                        } else {
                            table.button("#dt_btn_edit").disable();
                        }
                    }

                    if (a == 1) {
                        if (crud) {
                            if (crud[4] == 1) {
                                if ($ummu.dt.select.count() > 0) {
                                    table.button("#dt_btn_approve").enable();
                                    table.button("#dt_btn_reject").enable();
                                } else {
                                    table.button("#dt_btn_approve").disable();
                                    table.button("#dt_btn_reject").disable();
                                }
                            }
                        }
                    }
                },

                showhide1: function () {
                    if ($ummu.dt.select.count() > 0) {
                        table.button(3).disable();
                        table.button(5).enable();
                        table.button(6).enable();
                    } else {
                        table.button(3).enable();
                        table.button(5).disable();
                        table.button(6).disable();
                    }
                    $ummu.views.button.dt.showhide_edit();
                },

                showhide2: function () {
                    var a = $ummu.vars.nav_tab;
                    var text = $ummu.cookie.getCookie("crud");
                    if (text != "" || text != 0) {
                        var crud = text.split("-");
                    } else {
                        var crud = "";
                    }

                    // c,rall,u,d,admin
                    // 0,1   ,2,3,4

                    if (a === 0 || a === 3) {
                        if ($ummu.dt.select.count() > 0) {
                            table.button("#btn_new").disable();
                            table.button("#btn_edit").disable();
                            table.button("#btn_release").enable();
                            table.button("#btn_multi_delete").enable();
                        } else {
                            table.button("#btn_new").enable();
                            table.button("#btn_edit").enable();
                            table.button("#btn_release").disable();
                            table.button("#btn_multi_delete").disable();
                        }
                        $ummu.views.button.dt.showhide_edit();
                    }

                    if (a == 1) {
                        if (crud) {
                            if (crud[4] == 1) {
                                if ($ummu.dt.select.count() > 0) {
                                    table.button("#btn_approve").enable();
                                    table.button("#btn_reject").enable();
                                } else {
                                    table.button("#btn_approve").disable();
                                    table.button("#btn_reject").disable();
                                }
                            }
                        }
                    }
                },

                showhide_edit: function () {
                    if ($ummu.dt.select.count() == 1) {
                        table.button("#btn_edit").enable();
                    } else {
                        table.button("#btn_edit").disable();
                    }
                },
            },

            hazard_report: {
                on_modal_form_edit: function () {
                    $(".modal_btn_edit").prop("disabled", true);
                    $(".modal_btn_save").prop("disabled", false);
                    $("#form_entry_data input, #form_entry_data button, select").prop("disabled", false);
                    $("#tgl_penemuan, #waktu_penemuan").prop("disabled", true);
                },
            },

            recruitment: function () {
                $("#dt_btn_open_recruitment").prop("disabled", true);
            },
        },

        hazard_report: {
            button_in_modal_form: function (action = null) {
                $("#form_entry_data input, #form_entry_data button, select").prop(
                    "disabled",
                    true
                );
                $(".modal_btn_edit, .modal_btn_approve, .modal_btn_save").prop(
                    "disabled",
                    true
                );
                if (action == "new") {
                    $(".modal_btn_save").prop("disabled", false);
                    $("#form_entry_data input, #form_entry_data button, select").prop(
                        "disabled",
                        false
                    );
                    $("#tgl_penemuan, #waktu_penemuan").prop("disabled", true);
                } else {
                    var tab = $ummu.vars.nav_tab;
                    var crud = JSON.parse($ummu.vars.crud);

                    if (tab == 1) {
                        if (crud) {
                            if (crud.acc_admin == 1) {
                                $(".modal_btn_approve").prop("disabled", false);
                            }
                        }
                    }

                    if (tab == 2) {
                    }

                    if (tab == 3) {
                        $(".modal_btn_edit").prop("disabled", false);
                    }
                }
            },

            btn_edit: function () {
                $(".modal_btn_edit, .modal_btn_approve, .modal_btn_save").prop(
                    "disabled",
                    true
                );
                $("#form_entry_data input, #form_entry_data button, select").prop(
                    "disabled",
                    false
                );
                $("#tgl_penemuan, #waktu_penemuan").prop("disabled", true);
                $(".modal_btn_save").prop("disabled", false);
            },

            layout: function () {
                table.buttons(".dt-btn-ummu").remove();

                if ($ummu.vars.nav_tab_id == "nav-released-tab") {
                    var btn_status = ["approve", "reject"];

                    $ummu.dt.layout.button(["btn_select_all", "btn_select_none"]);
                    $ummu.dt.layout.button_crud(["new"]);
                    $ummu.dt.layout.button_status(btn_status);
                    $ummu.vars.dt.nth_child_onclick = 3;
                }

                else if ($ummu.vars.nav_tab_id == "nav-approved-tab") {

                    $ummu.dt.layout.button();
                    $ummu.dt.layout.button_crud(["new"]);
                    $ummu.vars.dt.nth_child_onclick = 2;
                }

                else if ($ummu.vars.nav_tab_id == "nav-rejected-tab") {
                    $ummu.dt.layout.button(["btn_select_none"]);
                    $ummu.dt.layout.button_crud(["new", "edit"]);
                    $ummu.vars.dt.nth_child_onclick = 2;
                }

                else {
                    var btn_status = ["approve", "reject"];

                    $ummu.dt.layout.button(["btn_select_all", "btn_select_none"]);
                    $ummu.dt.layout.button_crud(["new"]);
                    $ummu.dt.layout.button_status(btn_status);
                    $ummu.vars.dt.nth_child_onclick = 3;
                }

                $ummu.dt.button.crud();
            },

            clearForm: function () {
                $("#status").html("");
                $("#modal_form input").val("");
                $("#modal_form textarea").val("");
                $(".status").prop("checked", false);
                $("#modal_form, select").val(null).trigger("change");
            },

            endis_form_edit: function () {
            }
        },

        dt: {
            info_filter: function (filter) {
                var html =
                    '<span class=""><i class="fas fa-filter text-danger"></i> FILTER:</span> <br> ' +
                    '<span class="text-info">From: </span><span class="badge badge-warning font-weight-normal">' +
                    filter.datetime_detail.from +
                    '</span> <span class="text-info">To: </span><span class="badge badge-warning font-weight-normal">' +
                    filter.datetime_detail.to +
                    " </span>";
                table.column(0).footer().innerHTML = html;
            },
        },

        sidebar: {
            show_or_hide: function () {
                var toggle_sidebar = localStorage.getItem("toggle_sidebar");
                if (toggle_sidebar == 1) {
                    $("body").addClass("toggle-sidebar");
                } else {
                    $("body").removeClass("toggle-sidebar");
                }
            },
        },

        goods_evaluation: {
            close_status: function (s) {
                if (s == "close" || s == 4) {
                    $("#close_status_formGroup").removeClass("collapse");
                    $("#evidence_formGroup").removeClass("collapse");
                } else {
                    $("#close_status_formGroup").addClass("collapse");
                    $("#evidence_formGroup").addClass("collapse");
                }
            },
        },
    },

    formatter: {
        load: function() {
            // const input = document.getElementById('rupiah');
            // const input = document.getElementsByClassName('ummu-numFormat');
            // input.addEventListener('keyup', function(e) {
            //     // Tambahkan titik setiap 3 angka
            //     let value = this.value.replace(/[^0-9]/g, '');
            //     this.value = new Intl.NumberFormat('id-ID').format(value);
            //     console.log(input)
            // });

            $('.us-dig-2').on('keyup', function() {
                let val = $(this).val().replace(/\D/g, ''); // Hapus semua selain angka
                
                // // Format menjadi ribuan dengan titik
                // $(this).val(val.replace(/\B(?=(\d{3})+(?!\d))/g, "."));

                $(this).val($ummu.formatter.us_dig(val,2))
            });
        },

        /**
         * Contoh penggunakaan :
         * $ummu.formatter.number($("#basic_salary"), 8);
         * 
         * */
        number: function(element_id, maxDigit, unit) {
            if (unit) {
                var setUnit = unit
            }else{
                var setUnit = ''
            }

            $(element_id).on('input', function() {
                // Ambil angka saja
                let value = $(this).val().replace(/[^0-9]/g, '');
                
                // Batasi 6 digit
                if (value.length > maxDigit) value = value.substring(0, maxDigit);
                
                // Format dengan titik (titik muncul jika lebih dari 3 digit)
                let formattedValue = value.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
                
                $(this).val(formattedValue);
            });
        },

        /**
         * Contoh penggunakaan :
         * $ummu.formatter.number($("#basic_salary"), 8);
         * 
         * */
        number2: function(element_id, maxDigit) {
            $(element_id).on('input', function() {
                if ($(this).val().includes('.')) {
                    var formattedValue = $(this).val();
                }else{
                    // Ambil angka saja
                    var value = $(this).val().replace(/[^0-9]/g, '');
                    
                    // Batasi 6 digit
                    if (value.length > maxDigit) value = value.substring(0, maxDigit);
                    
                    var formattedValue = value.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
                }

                $(this).val(formattedValue);
            });
        },

        // format number to US dollar
        // format number 1234567 to 1,234,567.00
        us: function (data) {
            let USDollar = new Intl.NumberFormat("en-US", {
                minimumFractionDigits: 2,
                // style: 'currency',
                // currency: ' ',
            });

            return USDollar.format(data);
        },

        us_dig: function (data, dig = 0) {
            let USDollar = new Intl.NumberFormat("en-US", {
                minimumFractionDigits: dig,
                // style: 'currency',
                // currency: ' ',
            });

            return USDollar.format(data);
        },

        // format number 1234567 to 1.234.567,00
        id: function (data) {
            // let USDollar = new Intl.NumberFormat('en-US', {
            //     minimumFractionDigits: 2,
            //     // style: 'currency',
            //     // currency: ' ',
            // });

            return new Intl.NumberFormat("id-ID", {
                minimumFractionDigits: 2,
                // style: "currency",
                // currency: "IDR"
            }).format(data);

            // return USDollar.format(data);
        },

        // format number 1234567 to Rp. 1.234.567,00
        // format ini jadi ada Rp. nya
        id2: function (data) {
            return new Intl.NumberFormat("id-ID", {
                style: "currency",
                currency: "IDR",
            }).format(data);

            // return USDollar.format(data);
        },

        duration_menit: function (data) {
            return data + " menit";
        },

        is_release: function (data) {
            if (data == 1) {
                return '<i class="fas fa-check-square text-success"></i>';
            } else {
                return "";
            }
        },

        active: function (data) {
            if (data == 1) {
                return '<i class="fas fa-check-square text-success"></i>';
            } else {
                return "";
            }
        },

        checked_if_value: function (data) {
            if (data == 1) {
                return '<i class="fas fa-check text-success"></i>';
            } else {
                return "";
            }
        },

        img_on_bt: function (data) {
            if (data) {
                var res = '<img src="' + data + '" class="img-thumbnail">';
            } else {
                var res =
                    '<img src="' +
                    $base_url +
                    "uploads/no_image.jpg" +
                    '" class="img-thumbnail">';
            }

            return res;
        },

        obj_to_badge: function (data) {
            var r = [];
            $.each(data, function (index, value) {
                r[index] = {};
                if (index == 0) {
                    r[index] = index + 1 + ". " + value.name;
                } else {
                    r[index] = "<br>" + (index + 1) + ". " + value.name;
                }
            });
            return (
                '<div style="overflow-y:scroll; max-height:100px !important;">' +
                r +
                "</div>"
            );
        },

        arr_to_badge: function (data) {
            var r = [];
            if (data.length > 0) {
                $.each(data, function (index, value) {
                    r[index] = {};

                    if (index == 0) {
                        r[index] = '<span class="badge badge-pill bg-primary text-light">1</span> ' + value;
                    } else {
                        r[index] = '<br> <span class="badge badge-pill bg-primary text-light">' + (index + 1) + '</span> ' + value;
                    }
                });
                return (r);
            } else {
                return '';
            }
        },

        opr_detail: function () {
            return (
                '<a class="row-detail" id="row_detail" href="javascript:void(0)" title="Detail">' +
                '<i class="fas fa-caret-right"></i>' +
                "</a>"
            );
        },

        iconFormatter: function (value, row, index) {
            if (!value) return '-';

            const decoded = new DOMParser()
                .parseFromString(value, 'text/html')
                .documentElement.textContent;

            return decoded;
        },

        btID: function (index, row) {
            return '<a href="javascript:void(0)" title="Detail" id="dorbitt_btn_id">' +
                '<div class="d-flex justify-content-between align-items-center">' +
                row.id + '<i class="bi bi-link-45deg"></i>' +
                '</div>' +
                '</a>';
        },

        date: {
            dateToYmd: function (data) {
                var d = new Date(data),
                    month = "" + (d.getMonth() + 1),
                    day = "" + d.getDate(),
                    year = d.getFullYear();

                if (month.length < 2) month = "0" + month;
                if (day.length < 2) day = "0" + day;

                return [year, month, day].join("-");
            },
            dmyToYmd: function (dmy) {
                const myArray = dmy.split("-");

                var d = myArray[0];
                var m = myArray[1];
                var y = myArray[2];

                var new_dmy = y + "-" + m + "-" + d;

                var dt = new Date(new_dmy),
                    month = "" + (dt.getMonth() + 1),
                    day = "" + dt.getDate(),
                    year = dt.getFullYear();

                if (month.length < 2) month = "0" + month;
                if (day.length < 2) day = "0" + day;

                return [year, month, day].join("-");
            },
            formatMicrosoftJSONDate: function (microsoftDate) {
                var timestamp = parseInt(microsoftDate.replace(/[^0-9]/g, ''), 10);
                var date = new Date(timestamp);

                var year = date.getFullYear();
                var month = (date.getMonth() + 1).toString().padStart(2, '0');
                var day = date.getDate().toString().padStart(2, '0');
                var hours = date.getHours().toString().padStart(2, '0');
                var minutes = date.getMinutes().toString().padStart(2, '0');
                var seconds = date.getSeconds().toString().padStart(2, '0');

                return `${year}-${month}-${day}`;
            },
            MsJsonDate: function (microsoftDate) {
                var timestamp = parseInt(microsoftDate.replace(/[^0-9]/g, ''), 10);
                var date = new Date(timestamp);

                var year = date.getFullYear();
                var month = (date.getMonth() + 1).toString().padStart(2, '0');
                var day = date.getDate().toString().padStart(2, '0');
                var hours = date.getHours().toString().padStart(2, '0');
                var minutes = date.getMinutes().toString().padStart(2, '0');
                var seconds = date.getSeconds().toString().padStart(2, '0');

                return `${year}-${month}-${day}`;
            }
        },

        sap: {
            operation: function (index, row) {
                if (row) {
                    return row.operation_kode + " | " + row.operation_name;
                }
            },
        },

        goods_evaluation: {
            status: function (row) {
                if (row.status_id == 2) {
                    return '<span class="badge badge-warning">' + row.fekb_number + '</span>';
                }
                else if (row.status_id == 3) {
                    return '<span class="badge badge-primary">' + row.fekb_number + '</span>';
                }
                else if (row.status_id == 4) {
                    return '<span class="badge badge-success">' + row.fekb_number + '</span>';
                }
                else {
                    return '<span class="badge badge-secondary">' + row.fekb_number + '</span>';
                }
            }
        },

        /**
         * Cara manggil valuenya:
         * var basic_salary = $ummu.formatter.input_rupiah.parseRupiahNumber(jQuery('#basic_salary').val());
         * 
         * */
        input_rupiah: {
            load: function($jQueryElement) {
                $jQueryElement.on('input', function () {
                    const el = this;

                    // 1. simpan posisi kursor
                    const cursorPos = el.selectionStart;
                    const oldLength = el.value.length;
                    const oldRaw    = el.value.slice(0, cursorPos).replace(/[^\d]/g, '').length;

                    // 2. format ulang
                    const formatted = $ummu.formatter.input_rupiah.formatRupiah(el.value);

                    // 3. kalau berubah, set ulang & hitung posisi kursor baru
                    if (el.value !== formatted) {
                        el.value = formatted;

                        // cari posisi kursor berdasarkan jumlah digit di kiri
                        let newPos = 0, digits = 0;
                        while (newPos < formatted.length && digits < oldRaw) {
                            if (/\d/.test(formatted[newPos])) digits++;
                            newPos++;
                        }
                        try { el.setSelectionRange(newPos, newPos); } catch (e) {}
                    }
                });

                // ------------------------------------------------------
                // Saat paste: bersihkan & format
                // ------------------------------------------------------
                $jQueryElement.on('paste', function (e) {
                    e.preventDefault();
                    const text = (e.originalEvent || e).clipboardData.getData('text') || '';
                    this.value = $ummu.formatter.input_rupiah.formatRupiah(text);
                    this.dispatchEvent(new Event('input'));
                });

                // ------------------------------------------------------
                // Saat blur: kalau kosong, kosongkan. Kalau 0, tampil "0"
                // ------------------------------------------------------
                $jQueryElement.on('blur', function () {
                    const raw = $ummu.formatter.input_rupiah.parseRupiah(this.value);
                    if (raw === '' || raw === '0') {
                        this.value = '';
                    } else {
                        this.value = $ummu.formatter.input_rupiah.formatRupiah(raw);
                    }
                });
            },

            // Ubah angka / string apapun menjadi "1.234.567"
            formatRupiah: function (value) {
                if (value === null || value === undefined || value === '') return '';

                // buang semua karakter non-digit kecuali minus (kalau perlu)
                let num = String(value).replace(/[^\d]/g, '');
                if (num === '') return '';

                // hilangkan leading zero berlebih: "000123" -> "123"
                num = num.replace(/^0+(?=\d)/, '');

                // beri titik ribuan
                return num.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
            },

            // Ubah angka / string dari 1234567.12 menjadi "1.234.567"
            // Desimal 2 angka dibelakang titik dibuang.
            formatRupiah2: function (value) {
                if (value === null || value === undefined || value === '') return '';

                // ambil bagian sebelum titik desimal (kalau ada)
                let str = String(value).split('.')[0];

                // buang semua karakter non-digit
                let num = str.replace(/[^\d]/g, '');
                if (num === '') return '';

                // hilangkan leading zero berlebih
                num = num.replace(/^0+(?=\d)/, '');

                // beri titik ribuan
                return num.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
            },

            // Ubah angka / string apapun menjadi "1.234.567" (dibulatkan)
            // Contoh: dari "1234567.89" menjadi "1.234.568"
            formatRupiah3: function (value) {
                if (value === null || value === undefined || value === '') return '';

                // ubah ke Number, lalu bulatkan
                let num = Math.round(Number(value));

                // kalau hasilnya bukan angka valid (misal "abc"), kembalikan string kosong
                if (isNaN(num)) return '';

                // beri titik ribuan
                return String(num).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
            },

            // Ubah dengan ditambahkan titik, dan tetap desimalnya dibawa
            // Contoh :
            // "5000000.00" → "5.000.000,00"
            // "1234567.5" → "1.234.567,50"
            formatRupiah4: function (value) {
                if (value === null || value === undefined || value === '') return '';

                let str = String(value);
                let [intPart, decPart] = str.split('.');

                // bersihkan integer
                intPart = intPart.replace(/[^\d]/g, '').replace(/^0+(?=\d)/, '');
                if (intPart === '') return '';

                // format ribuan
                let formatted = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

                // kalau ada desimal, pertahankan 2 digit
                if (decPart !== undefined) {
                    decPart = decPart.replace(/[^\d]/g, '').slice(0, 2).padEnd(2, '0');
                    formatted += ',' + decPart; // atau '.' tergantung selera
                }

                return formatted;
            },

            // Ambil angka murni dari "1.234.567" -> "1234567"
            parseRupiah: function (value) {
                if (value === null || value === undefined) return '';
                return String(value).replace(/[^\d]/g, '');
            },

            // Ambil angka murni sebagai Number (untuk payload AJAX)
            parseRupiahNumber: function (value) {
                const clean = $ummu.formatter.input_rupiah.parseRupiah(value);
                return clean === '' ? 0 : parseInt(clean, 10);
            },
        },
    },

    render: {
        checked_if_value: function (data, type, row) {
            if (type === "myExport") {
                return data === "on" ? "Y" : "";
            }

            if (data === "on") {
                return '<i class="fas fa-check text-success"></i>';
            } else {
                return "";
            }
        },
    },

    validation: {
        keyup: function (element_id) {
            var inArr = $ummu.vars.error_ids.includes(element_id);

            if (inArr == true) {
                $(element_id).addClass("text-danger");
            } else {
                $(element_id).removeClass("text-danger");
            }
        },

        keyup_false: function (element_id) {
            if ($ummu.vars.error_ids === undefined || $ummu.vars.error_ids.length == 0) {
                $("#btn_approve").prop("disabled", false);
            } else {
                $("#btn_approve").prop("disabled", true);
            }

            if ($ummu.vars.error_ids.includes(element_id) == true) {
                $(element_id).addClass("text-danger");
            } else {
                $(element_id).removeClass("text-danger");
            }
        },

        keyup_true: function (element_id) {
            if ($ummu.vars.error_ids === undefined || $ummu.vars.error_ids.length == 0) {
                $("#btn_approve").prop("disabled", false);
            } else {
                $("#btn_approve").prop("disabled", true);
            }

            if ($ummu.vars.error_ids.includes(element_id) == true) {
                $(element_id).addClass("text-danger");
            } else {
                $(element_id).removeClass("text-danger");
            }
        },

        form: function (element_id, button_id) {
            var inArr = $ummu.vars.error_ids.includes(element_id);

            if (inArr == true) {
                $(element_id).addClass("text-danger");
            } else {
                $(element_id).removeClass("text-danger");
            }

            if ($ummu.vars.error_ids === undefined || $ummu.vars.error_ids.length == 0) {
                $(button_id).prop("disabled", false);
            } else {
                $(button_id).prop("disabled", true);
            }
        },

        payslip_periode: {
            insert: function () {
                var name = $("#form_periode #name").val();
                if (name == "" || name == "undefined" || name == null || name == 0) {
                    $("#name_msg_required").removeClass("collapse");
                    $ummu.vars.errors.push("name");
                    return false;
                } else {
                    $("#name_msg_required").addClass("collapse");
                    $ummu.vars.errors = $ummu.func.removeItem($ummu.vars.errors, "name");
                    return true;
                }
            },
        },

        is_valid: function (value) {
            if (value == null || value == "" || value == "undefined") {
                $ummu.vars.required_field.push(false);
                return false;
            }
        },

        is_valid_date: function (value) {
            if (value == "0000-00-00" || moment(value, "YYYY-MM-DD", true).isValid() == false || value === "____-__-__") {
                $ummu.vars.required_field.push(false);
                return false;
            }
        },

        is_valid_time: function (value) {
            if (moment(value, "HH:mm", true).isValid() == false || value === "__:__") {
                $ummu.vars.required_field.push(false);
                return false;
            }
        },

        inputValidate: function() {
            var arrayList = [];

            // Mengambil semua elemen input yang memiliki atribut required
            const inputsRequired = document.querySelectorAll('#form_input input[required]');

            inputsRequired.forEach(input => {
                var attrId = input.id;
                var txtMsg = $('#' + input.id).attr('data-label');

                // cek apakah terdapat class is-data-id
                if ($("#" + input.id).hasClass('is-data-id')) {
                   if ($ummu.func.isValue($("#" + input.id).attr('data-id')) === false) {
                        arrayList.push(txtMsg + ' field is required.')
                    }
                }else{
                    if ($ummu.func.isValue($("#" + input.id).val()) === false) {
                        arrayList.push(txtMsg + ' field is required.')
                    }
                }
            });

            return arrayList;
        },

        // Ambil text nya dari label dengan attr for = id inputnya
        inputValidate2: function() {
            var arrayList = [];

            // Mengambil semua elemen input yang memiliki atribut required
            const inputsRequired = document.querySelectorAll('#form_input input[required]');

            inputsRequired.forEach(input => {
                // Mencari elemen label pertama yang memiliki for="name"
                const labelElement = document.querySelector('label[for="'+input.id+'"]');

                if (labelElement) {
                    var teks = labelElement.innerText; // Ambil teks saja
                    var html = labelElement.innerHTML; // Ambil HTML di dalamnya
                }else{
                    var teks = '';
                    var html = '';
                }
                // console.log("Teks: " + teks);

                // cek apakah terdapat class is-data-id
                if ($("#" + input.id).hasClass('is-data-id')) {
                   if ($ummu.func.isValue($("#" + input.id).attr('data-id')) === false) {
                        // const attrId = input.id;
                        // const txtMsg = $('#' + input.id).attr('data-label');
                        arrayList.push(teks + ' field is required.')
                    }
                }else{
                    if ($ummu.func.isValue($("#" + input.id).val()) === false) {
                        // const attrId = input.id;
                        // const txtMsg = $('#' + input.id).attr('data-label');
                        arrayList.push(teks + ' field is required.')
                    }
                }
            });

            return arrayList;
        },

        // Ambil text nya dari label dengan attr for = id inputnya
        // Untuk contoh format dengan urutan <label>text elementlainnya</label>
        inputValidate3: function() {
            var arrayList = [];

            // Mengambil semua elemen input yang memiliki atribut required
            const inputsRequired = document.querySelectorAll('#form_input input[required]');

            inputsRequired.forEach(input => {
                // Mencari elemen label pertama yang memiliki for="name"
                const labelElement = document.querySelector('label[for="'+input.id+'"]');

                // Mengambil text node pertama dan membersihkan spasi kosong
                const labelText = labelElement.childNodes[0].textContent.trim();

                // cek apakah terdapat class is-data-id
                if ($("#" + input.id).hasClass('is-data-id')) {
                   if ($ummu.func.isValue($("#" + input.id).attr('data-id')) === false) {
                        arrayList.push(labelText + ' field is required.')
                    }
                }else{
                    if ($ummu.func.isValue($("#" + input.id).val()) === false) {
                        arrayList.push(labelText + ' field is required.')
                    }
                }
            });

            return arrayList;
        },

        // Ambil text nya dari label dengan attr for = id inputnya
        // Untuk contoh format dengan urutan <label>text elementlainnya</label>
        inputValidate4: function(element_id) {
            var arrayList = [];

            // 1. Gunakan selector yang lebih luas untuk mencakup select dan textarea
            const inputsRequired = document.querySelectorAll(`#${element_id} :is(input, select, textarea)[required]`);

            inputsRequired.forEach(input => {
                const $input = $(input); // Bungkus ke jQuery sekali saja
                let labelText = "";

                // 2. Cari label berdasarkan ID input
                const $labelElement = $(`label[for="${input.id}"]`);

                if ($labelElement.length > 0) {
                    // Gunakan optional chaining atau cek childNodes untuk menghindari error
                    const firstNode = $labelElement[0].childNodes[0];
                    labelText = firstNode ? firstNode.textContent.trim() : input.id;
                } else {
                    // Fallback: Jika label tidak ketemu, gunakan name atau placeholder agar tidak kosong
                    labelText = $input.attr('placeholder') || $input.attr('name') || "Field";
                }

                // 3. Logika Validasi
                if ($input.hasClass('is-data-id')) {
                    // Cek data-id
                    if ($ummu.func.isValue($input.attr('data-id')) === false) {
                        arrayList.push(`${labelText} field is required.`);
                    }
                } else {
                    // Cek value standar
                    if ($ummu.func.isValue($input.val()) === false) {
                        arrayList.push(`${labelText} field is required.`);
                    }
                }
            });

            return arrayList;
        },

        hazard_report: {
            insert: function () {
                $ummu.vars.required_field = [];
                $("#modal_message #alert").html("");

                var tgl_penemuan = $("#tgl_penemuan").val();
                if ($ummu.validation.is_valid_date(tgl_penemuan) == false) {
                    $("#modal_message #alert").append(
                        "<div>- Tanggal Penemuan not Valid</div>"
                    );
                }

                var waktu_penemuan = $("#waktu_penemuan").val();
                if ($ummu.validation.is_valid_time(waktu_penemuan) == false) {
                    $("#modal_message #alert").append(
                        "<div>- Waktu Penemuan not Valid</div>"
                    );
                }

                var lokasi_temuan_id = $("#lokasi_penemuan").val();
                if ($ummu.validation.is_valid(lokasi_temuan_id) == false) {
                    $("#modal_message #alert").append(
                        "<div>- Lokasi temuan required.</div>"
                    );
                }

                var detail_lokasi = $("#detail_lokasi").val();
                if ($ummu.validation.is_valid(detail_lokasi) == false) {
                    $("#modal_message #alert").append(
                        "<div>- Detail lokasi required.</div>"
                    );
                }

                var jenis_temuan_id = $("#jenis_temuan").val();
                if ($ummu.validation.is_valid(jenis_temuan_id) == false) {
                    $("#modal_message #alert").append(
                        "<div>- Jenis temuan required.</div>"
                    );
                }

                var bahaya_ditemukan = $("#bahaya_ditemukan").val();
                if ($ummu.validation.is_valid(bahaya_ditemukan) == false) {
                    $("#modal_message #alert").append(
                        "<div>- Bahaya yang ditemukan required.</div>"
                    );
                }

                var penyebab_bahaya = $("#penyebab_bahaya").val();
                if ($ummu.validation.is_valid(penyebab_bahaya) == false) {
                    $("#modal_message #alert").append(
                        "<div>- Penyebab bahaya required.</div>"
                    );
                }

                var kode_bahaya_id = $("#kode_bahaya").val();
                if ($ummu.validation.is_valid(kode_bahaya_id) == false) {
                    $("#modal_message #alert").append(
                        "<div>- Kode bahayaq required.</div>"
                    );
                }

                var rincian_tindakan = $("#rincian_tindakan").val();
                if ($ummu.validation.is_valid(rincian_tindakan) == false) {
                    $("#modal_message #alert").append(
                        "<div>- Rincian tindakan required.</div>"
                    );
                }

                var status_id = $("input:radio[name=status]:checked").val();
                if ($ummu.validation.is_valid(status_id) == false) {
                    $("#modal_message #alert").append("<div>- Status required.</div>");
                }

                var nm_atasan = $("#nm_atasan").val();
                if ($ummu.validation.is_valid(nm_atasan) == false) {
                    $("#modal_message #alert").append(
                        "<div>- Nama atasan required.</div>"
                    );
                }

                if ($ummu.vars.required_field.includes(false)) {
                    return false;
                }
            },

            reject: function () {
                $ummu.vars.required_field = [];
                $("#modal_message #alert").html("");

                var remark = $("#modal_reject_confirm #remark").val();
                if ($ummu.validation.is_valid(remark) == false) {
                    $("#modal_message #alert").append("<div>- Remark required</div>");
                }

                if ($ummu.vars.required_field.includes(false)) {
                    return false;
                }
            },
        },

        uom: {
            insert: function () {
                $ummu.vars.required_field = [];
                $("#modal_message #alert").html("");

                var material = $("#material").val();
                if ($ummu.validation.is_valid(material) == false) {
                    $("#modal_message #alert").append("<div>- Material required.</div>");
                }

                var uom = $("#uom").val();
                if ($ummu.validation.is_valid(uom) == false) {
                    $("#modal_message #alert").append("<div>- UoM required.</div>");
                }

                var expired_date = $("#expired_date").val();
                if ($ummu.validation.is_valid_date(expired_date) == false) {
                    $("#modal_message #alert").append(
                        "<div>- Expired Date not Valid</div>"
                    );
                }

                var formularium_qty = $("#formularium_qty").val();
                if ($ummu.validation.is_valid(formularium_qty) == false) {
                    $("#modal_message #alert").append(
                        "<div>- Formularium Qty required.</div>"
                    );
                }

                var qty = $("#qty").val();
                if ($ummu.validation.is_valid(qty) == false) {
                    $("#modal_message #alert").append("<div>- Qty required.</div>");
                }

                var qty_on_site = $("#qty_on_site").val();
                if ($ummu.validation.is_valid(qty_on_site) == false) {
                    $("#modal_message #alert").append(
                        "<div>- Qty on site required.</div>"
                    );
                }

                if ($ummu.vars.required_field.includes(false)) {
                    return false;
                }
            },
        },

        medicine_stock: {
            insert: function () {
                $ummu.vars.required_field = [];
                $("#modal_message #alert").html("");

                var material = $("#material").val();
                if ($ummu.validation.is_valid(material) == false) {
                    $("#modal_message #alert").append("<div>- Material required.</div>");
                }

                var uom = $("#uom").val();
                if ($ummu.validation.is_valid(uom) == false) {
                    $("#modal_message #alert").append("<div>- UoM required.</div>");
                }

                var expired_date = $("#expired_date").val();
                if ($ummu.validation.is_valid_date(expired_date) == false) {
                    $("#modal_message #alert").append(
                        "<div>- Expired Date not Valid</div>"
                    );
                }

                var qty = $("#qty").val();
                if ($ummu.validation.is_valid(qty) == false) {
                    $("#modal_message #alert").append("<div>- Qty required.</div>");
                }

                var unit_price = $("#unit_price").val();
                var material_price = $("#material_price").data("ori");

                if (unit_price > material_price) {
                    $("#modal_message #alert").append(
                        "<div>- Unit Price exceeds the limit.</div>"
                    );
                }

                if ($ummu.vars.required_field.includes(false)) {
                    return false;
                }
            },
        },

        mechanic_activity: {
            insert: function () {
                $ummu.vars.required_field = [];
                $("#modal_message #alert").html("");

                if ($ummu.validation.is_valid($("#employee").val()) == false) {
                    $("#modal_message #alert").append("<div>- Mechanic required.</div>");
                }

                if ($ummu.validation.is_valid($("#reason").val()) == false) {
                    $("#modal_message #alert").append("<div>- Reason required.</div>");
                }

                if ($ummu.validation.is_valid($("#techIdNo").val()) == false) {
                    $("#modal_message #alert").append("<div>- techIdNo required.</div>");
                }

                if ($ummu.validation.is_valid($("#wo_number").val()) == false) {
                    $("#modal_message #alert").append(
                        "<div>- Order Number required.</div>"
                    );
                }

                if ($ummu.validation.is_valid($("#operation").val()) == false) {
                    $("#modal_message #alert").append("<div>- Operation required.</div>");
                }

                if ($ummu.validation.is_valid_date($("#date_start").val()) == false) {
                    $("#modal_message #alert").append(
                        "<div>- Work Start Date required.</div>"
                    );
                }

                if ($ummu.validation.is_valid_time($("#time_start").val()) == false) {
                    $("#modal_message #alert").append(
                        "<div>- Work Start Time required.</div>"
                    );
                }

                if ($ummu.validation.is_valid_date($("#date_end").val()) == false) {
                    $("#modal_message #alert").append(
                        "<div>- Work End Date required.</div>"
                    );
                }

                if ($ummu.validation.is_valid_time($("#time_end").val()) == false) {
                    $("#modal_message #alert").append(
                        "<div>- Work End Time required.</div>"
                    );
                }

                if ($ummu.vars.required_field.includes(false)) {
                    return false;
                }
            },
        },
    },

    bt: {
        // *
        // * contoh: 
        // * $tableID = $('#tbAccount')
        // * 
        initTable: function ($tableID) {
            $tableID.bootstrapTable({
                locale: "en-US",
                // showToggle: true,
                // clickToSelect: true,
                // fixedColumns: true,
                // fixedNumber: "2",
                // fixedRightNumber: "2",
                // showFooter: true
            });

            var table_id = $tableID[0].id;
            var $table_id = $('#' + table_id);

            $tableID.on("check.bs.table uncheck.bs.table check-all.bs.table uncheck-all.bs.table", function () {
                $ummu.vars.row = $ummu.bt.select.getRows($table_id)[0]
                $ummu.vars.rows = $ummu.bt.select.getRows($table_id)
                $ummu.vars.id = $ummu.bt.select.getIds($table_id)[0]
                $ummu.vars.ids = $ummu.bt.select.getIds($table_id)
                $ummu.vars.id_onCheck = $ummu.bt.select.getIds($table_id)[0]
                $ummu.vars.ids_onCheck = $ummu.bt.select.getIds($table_id)

                $('div[data-tableid=' + table_id + ']' + ' button[name=bt_btn_delete]').prop("disabled", !$ummu.bt.select.length($table_id))
                $('div[data-tableid=' + table_id + ']' + ' button[name=bt_btn_save_selected]').prop("disabled", !$ummu.bt.select.length($table_id))

                if ($ummu.bt.select.length($table_id) >= 1) {
                    $('div[data-tableid=' + table_id + ']' + ' button[name=bt_btn_delete]').removeClass('btn-secondary').addClass('btn-danger')
                    $('div[data-tableid=' + table_id + ']' + ' button[name=bt_btn_save_selected]').removeClass('btn-secondary').addClass('btn-primary')
                } else {
                    $('div[data-tableid=' + table_id + ']' + ' button[name=bt_btn_save_selected]').addClass('btn-primary').removeClass('btn-secondary')
                    $('div[data-tableid=' + table_id + ']' + ' button[name=bt_btn_delete]').removeClass('btn-danger').addClass('btn-secondary')
                }

                if ($ummu.bt.select.length($table_id) == 1) {
                    $('div[data-tableid=' + table_id + ']' + ' button[name=bt_btn_edit]').removeClass('btn-secondary').addClass('btn-warning').prop('disabled', false)
                    $('#btn_modules').removeClass('btn-secondary').addClass('btn-info').prop('disabled', false)
                } else {
                    $('div[data-tableid=' + table_id + ']' + ' button[name=bt_btn_edit]').removeClass('btn-warning').addClass('btn-secondary').prop('disabled', true)
                    $('#btn_modules').removeClass('btn-info').addClass('btn-secondary').prop('disabled', true)
                }
            });

            $tableID.on("all.bs.table", function (e, name, args) {
                console.log(name, args)
            });

            $tableID.on("load-success.bs.table", function () {
                $ummu.bt.filterControl.style()
            });

            $tableID.on("reset-view.bs.table", function () {
                $ummu.bt.filterControl.style()
            });

            $tableID.on('click-row.bs.table', function (e, row, $element, field) {
                var table_id = $tableID[0].id
                if (field === 'id') {
                    $ummu.vars.id = row.id
                    $ummu.vars.id_onClick = row.id
                    $ummu.routes.toPage.clickID(table_id, row)
                    $(".sb-toolbar #btn_edit").prop('disabled', false).addClass("btn-warning")
                    $(".sb-toolbar #btn_delete").prop('disabled', false).addClass("btn-danger")
                }
            });

            $tableID.on('refresh.bs.table', function (params) {
                var table_id = params.target.id
                // $ummu.routes.toPage.on_bs_refresh(table_id, params)
                $ummu.routes.toPage.on_bs_refresh(params)
            });

            $ummu.bt.filterControl.style()

            $('div[data-tableid=' + table_id + ']' + "#remove").click(function () {
                app.Controllers.remove()
            });

            $('div[data-tableid=' + table_id + ']' + "#view").click(function () {
                app.Controllers.view()
            });

            $('div[data-tableid=' + table_id + ']' + ' button[name=bt_btn_delete]').click(function () {
                var ids = $ummu.bt.select.getIds($table_id);
                if (ids.length == 0) {
                    $ummu.modal.ummu_msg('Please select one or more rows in the table list to delete.')
                } else {
                    $('#ummu_modal_delete_confirm #message_data').html('')
                    $('#ummu_modal_delete_confirm #message_data').html('id = ' + ids.join(", "))
                    $('#ummu_modal_delete_confirm #modal_btn_delete').data('tableid', $table_id)
                    $('#ummu_modal_delete_confirm #modal_btn_delete').data('ids', ids)
                    $('#ummu_modal_delete_confirm').modal('show')
                    $ummu.vars.modal_id_show = $('#ummu_modal_delete_confirm')
                }
            });

            $('div[data-tableid=' + table_id + ']' + ' button[name=bt_btn_new]').removeClass('btn-secondary')
            $('div[data-tableid=' + table_id + ']' + ' button[name=bt_btn_edit]').removeClass('btn-primary')
        },

        init: function (tb) {
            if (tb) {
                $tableID = tb
            }else{
                $tableID = $table;
            }

            const baseUrl = $tableID.data('base-url') || window.$base_url || '';
            window.$base_url = baseUrl; // pastikan global tersedia untuk events

            // Safety check
            if (typeof $.fn.bootstrapTable !== 'function') {
                console.error('[$ummu.bt.init] bootstrapTable plugin belum terpasang.');
                return;
            }

            $tableID.bootstrapTable({
                ajax: app.controllers.show,
                toolbar: '#toolbar',
                search: true,
                searchHighlight: true,
                showRefresh: true,
                showToggle: true,
                showFullscreen: true,
                showColumns: true,
                showColumnsToggleAll: true,
                showPaginationSwitch: true,
                pagination: true,
                pageSize: 10,
                pageList: [10, 25, 50, 100, 'all'],
                idField: 'id',
                checkboxHeader: true,
                clickToSelect: true,
                filterControl: true,
                fixedColumns: true,
                fixedNumber: 3,
                fixedRightNumber: 1,
                height: 560,
                classes: 'table table-bordered table-sm text-nowrap',
                columns: app.bt.config.columns()
            });
        },

        remove: function ($table_id) {
            $table_id.bootstrapTable('remove', {
                field: 'id',
                values: $ummu.bt.select.getIds($table_id)
            })
        },

        select: {
            length: function ($table_id) {
                if ($table_id) {
                    return $table_id.bootstrapTable('getSelections').length
                } else {
                    return $table.bootstrapTable('getSelections').length
                }
            },

            getIds: function ($table_id) {
                if ($table_id) {
                    return $.map($table_id.bootstrapTable('getSelections'), function (row) {
                        return row.id
                    })
                } else {
                    return $.map($table.bootstrapTable('getSelections'), function (row) {
                        return row.id
                    })
                }
            },

            get_module_id: function ($table_id) {
                return $.map($table_id.bootstrapTable('getSelections'), function (row) {
                    return row.module_id
                })
            },

            getRows: function ($table_id) {
                if ($table_id) {
                    return $table_id.bootstrapTable('getSelections')
                } else {
                    return $table.bootstrapTable('getSelections')
                }
            }
        },

        filterControl: {
            style: function () {
                $(".filter-control .search-input").addClass("text-danger form-control-sm rounded-0 border-0 border-top")
                    .prop("placeholder", "Filter")
            }
        },

        button: {
            crud: function (crud) {
                console.log(crud)
                const params = {};

                if (!crud) {
                    var crud = $crud
                }

                if (Array.isArray(crud)) {
                    if (crud.includes("new")) {
                        params.bt_btn_new = {
                            text: "Add new row",
                            icon: "far fa-plus",
                            event: function () {
                                var parentTableId = $(this).parent().prevObject[0].$el.get(0).id
                                $ummu.vars.element_id = parentTableId
                                $ummu.vars.parentTableID = parentTableId
                                $ummu.routes.toPage.new()
                            },
                            attributes: {
                                title: "Add a new row to the table",
                                class: "btn-primary"
                            },
                        }
                    }

                    if (crud.includes("save_selected")) {
                        params.bt_btn_save_selected = {
                            text: "Save selected row",
                            icon: "fas fa-save",
                            event: function () {
                                var parentTableId = $(this).parent().prevObject[0].$el.get(0).id
                                var ids = $ummu.bt.select.getIds($('#' + parentTableId));
                                $ummu.vars.element_id = parentTableId
                                $ummu.vars.parentTableID = parentTableId

                                if (ids.length === 0) {
                                    $ummu.modal.ummu_msg('Please select one or more rows in the table list to save.')
                                } else {
                                    $ummu.routes.toPage.save_selected(parentTableId)
                                }
                            },
                            attributes: {
                                title: "Save selected row",
                                disabled: 'true'
                            },
                        }
                    }

                    if (crud.includes("edit")) {
                        params.bt_btn_edit = {
                            text: "Edit row",
                            icon: "far fa-edit",
                            event: function () {
                                var parentTableId = $(this).parent().prevObject[0].$el.get(0).id
                                var rows = $ummu.bt.select.getRows();
                                $ummu.vars.element_id = parentTableId
                                $ummu.routes.toPage.edit(rows)
                            },
                            attributes: {
                                title: "Edit a row from table",
                                disabled: 'true'
                            },
                        }
                    }

                    if (crud.includes("delete")) {
                        params.bt_btn_delete = {
                            text: "Delete rows",
                            icon: "far fa-trash",
                            event: function () {
                                var parentTableId = $(this).parent().prevObject[0].$el.get(0).id
                                var rows = $ummu.bt.select.getRows();
                                $ummu.vars.element_id = parentTableId
                                $ummu.routes.toPage.delete(rows)
                            },
                            attributes: {
                                title: "Delete a row from table",
                                disabled: 'true'
                            },
                        }
                    }
                }

                return params;
            },

            sortable: function () {
                var buttonsOrder = [
                    "paginationSwitch",
                    "refresh",
                    "toggle",
                    "fullscreen",
                    "columns",
                    "export",
                    "btn_new",
                    "btn_edit",
                    "btn_delete",
                ];
                $("#btUmmu").bootstrapTable("refreshOptions", {
                    buttonsOrder: buttonsOrder,
                });
            },
        },

        responseHandler: function (res) {
            $.each(res.rows, function (i, row) {
                row.state = $.inArray(row.id, selections) !== -1;
            });
            return res;
        },

        detailFormatter: function (index, row) {
            var html = [];
            $.each(row, function (key, value) {
                html.push("<p><b>" + key + ":</b> " + value + "</p>");
            });
            return html;
        },

        formatTotalPrice: function (data) {
            var field = this.field;
            return (
                "$" +
                data
                    .map(function (row) {
                        return +row[field].substring(1);
                    })
                    .reduce(function (sum, i) {
                        return sum + i;
                    }, 0)
            );
        },

        operateFormatter: function () {
            return [
                '<a class="remove" href="javascript:void(0)" title="Remove">',
                '<i class="fa fa-trash"></i>',
                "</a>  ",
                '<a class="edit" href="javascript:void(0)" title="Edit">',
                '<i class="fas fa-edit"></i>',
                "</a>",
            ];
        },

        getIdSelections: function () {
            return $.map($table.bootstrapTable('getSelections'), function (row) {
                return row.id
            })
        },

        params: function () {
            return {
                "type": "get",
                "data": {
                    "search": ""
                },
                "cache": true,
                "contentType": "application/json",
                "dataType": "json"
            };
        },

        table_id: function (params) {
            // console.log(params)
            if (typeof params.target.id !== 'undefined') {
                var tableid = params.target.id;
                return tableid;
            }
        },
    },

    dt: {
        init: null,
        init2: null,
        init_for_destroy: null,
        init_sitePorject: null,
        init_dtModalRight: null,

        init_j: {
            ijo: null,
            ms_port: null,
            ms_cost: null,
        },

        show_data_link: {
            // create: function (dataLink_moduleCode) {
            //     console.log(dataLink_moduleCode)
            //     $ummu.dt.init_j[dataLink_moduleCode] = new DataTable(
            //         $tbListDataID,
            //         $ummu.dt.config.v2.show(dataLink_moduleCode)
            //     );

            //     // Parameter: e (event), settings, json (data dari server), xhr
            //     $ummu.dt.init_j[dataLink_moduleCode].on('xhr.dt', function (e, settings, json, xhr) {
            //         // Gunakan parameter 'json' langsung, bukan .ajax.json()
            //         if (json && json.status === true) {
            //             if ($ummu.config.localStorage == true) {
            //                 console.log('setItem localStorage g_'+dataLink_moduleCode);
            //                 localStorage.setItem("g_" + dataLink_moduleCode, JSON.stringify(json));
            //             }
            //         } else {
            //             console.warn("Status response false atau JSON tidak valid");
            //         }
            //     });
            // },

            create: function (dataLink_moduleCode) {
                // console.log("Inisialisasi Module:", dataLink_moduleCode);

                // 1. Hancurkan instance lama jika sudah ada untuk menghindari konflik memory & event
                if ($.fn.DataTable.isDataTable($tbListDataID)) {
                    $ummu.dt.init_j[dataLink_moduleCode]?.destroy(); 
                    // Penting: Kosongkan elemen atau hapus listener lama
                    $($tbListDataID).off('xhr.dt'); 
                }

                // 2. Inisialisasi DataTable
                $ummu.dt.init_j[dataLink_moduleCode] = new DataTable(
                    $tbListDataID,
                    $ummu.dt.config.v2.show(dataLink_moduleCode)
                );

                // 3. Gunakan .one() atau pastikan .off() sebelum .on()
                // Ini memastikan hanya ada SATU handler xhr untuk module yang sedang aktif
                $($tbListDataID).off('xhr.dt').on('xhr.dt', function (e, settings, json, xhr) {
                    
                    if (json && json.status === true) {
                        if (localStorage.getItem('isDataLocalStorage') == 'true') {
                            // Pastikan kita menggunakan kode modul dari settings jika memungkinkan 
                            // untuk menjamin sinkronisasi data dengan tabel yang sedang aktif
                            // console.log('Menyimpan ke localStorage: g_' + dataLink_moduleCode);
                            localStorage.setItem("g_" + dataLink_moduleCode, JSON.stringify(json));
                        }
                    } else {
                        console.warn("Status response false atau JSON tidak valid untuk:", dataLink_moduleCode);
                    }
                });
            },

            onClick: function (dataLink_moduleCode) {
                if ($ummu.dt.init_j[dataLink_moduleCode] !== null) {
                    $ummu.dt.init_j[dataLink_moduleCode].off("click").on("click", "tbody tr td:nth-child(1)", function() {
                        var row = $ummu.dt.init_j[dataLink_moduleCode].row(this).data();

                        $("#modal_listData").modal("hide");
                        
                        if (typeof app.controllers.on_click_tbody_trtd_child[dataLink_moduleCode] !== "undefined") {
                            console.log('function app.controllers.on_click_tbody_trtd_child.'+dataLink_moduleCode+' is OK.');
                            app.controllers.on_click_tbody_trtd_child[dataLink_moduleCode](row);
                        } else {
                            console.log('plese create function app.controllers.on_click_tbody_trtd_child.'+dataLink_moduleCode+'.');
                        }
                    });
                }
            }
        },

        config: {
            serverSide: true,
            autoGetData: true,

            v2: {
                show: function(dataLink_moduleCode) {
                    let show = {
                        ajax: {
                            dataSrc: "rows",
                            url: $base_url + "admin/g/"+$ummu.vars.module_kode+"?f=show-"+dataLink_moduleCode,
                            data: function (d) {
                                // d.myKey = "myValue";
                                // d.custom = $('#myInput').val();
                                // d.release = [0];
                                // etc
                            },
                        },
                        retrieve: true,
                        processing: true,
                        serverSide: false,
                        responsive: true,
                        keys: true,
                        deferLoading: 57,
                        lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                        layout: {
                            topStart: {
                                buttons: [
                                    {
                                        extend: "pageLength",
                                        className: "py-1 dt-btn-ummu",
                                        attr: { id: "btn_page_length" },
                                    },
                                    {
                                        text: '<i class="fas fa-sync-alt"></i>',
                                        attr: { id: "btn_reload" },
                                        className: "btn-showall-color py-1 dt-btn-ummu",
                                        action: function (e, dt, node, config) {
                                            $ummu.dt.init_j[dataLink_moduleCode].ajax.reload();
                                        },
                                    },
                                ],
                            },
                        },
                        order: [[0, "desc"]],
                        scrollCollapse: true,
                        scrollX: true,
                        scrollY: 500,
                        columns: $ummu.dt.config.v2.columns[dataLink_moduleCode](),
                        drawCallback: function (data, callback, settings) {
                            var api = this.api();
                        },
                    };

                    return show;
                },

                columns: {
                    ijo: function() {
                        let columns = [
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
                            { title: "Nomor IJO", data: "number" },
                            { title: "Client", data: "client_name" },
                        ];

                        return columns;
                    },

                    ms_port: function() {
                        let columns = [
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
                            { title: "Name", data: "name" },
                        ];

                        return columns;
                    },

                    ms_cost: function() {
                        let columns = [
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
                            { title: "Cost Name", data: "name" },
                        ];

                        return columns;
                    },
                }
            },

            show: function (params) {
                return {
                    ajax: {
                        dataSrc: "rows",
                        url: $ummu.vars.page_url + "show",
                        type: "POST",
                        data: function (d) {
                            // // d.myKey = "myValue";
                            // // d.custom = $('#myInput').val();
                            // // d.release = [0];
                            // // etc
                            // d.tgl = tgl.replace(/-/g, "");
                            // d.tgl2 = tgl2.replace(/-/g, "");
                            // d.site = site;
                            if (typeof app.dt.on_reload_params === "function") {
                                try { app.dt.on_reload_params(d); } catch (e) {}
                            }
                        },
                    },
                    columns: app.dt.config.columns(),
                    processing: true,
                    serverSide: $ummu.dt.config.serverSide,
                    responsive: true,
                    keys: true,
                    deferLoading: 57,
                    lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                    layout: {
                        topStart: {
                            buttons: [],
                        }
                    },
                    columnDefs: $ummu.dt.config.columnDefs(),
                    select: $ummu.dt.config.select(),
                    // order: [[26, "asc"],[27,"asc"]],
                    // rowGroup: app.dt.clients.config_rowGroup(),
                    // fixedColumns: {
                    //     start: 2,
                    //     // end: 1
                    // },
                    paging: true,
                    // scrollCollapse: true,
                    // scrollX: true,
                    // scrollY: '60vh',
                    drawCallback: function (settings) {
                        // var api = this.api();
                    },
                };
            },

            columns: function () {
                var myColumn;

                if(typeof app.dt.config?.columns !== "undefined") {
                    myColumn = app.dt.config.columns();
                }else{
                    myColumn = [
                        { data: null, render: DataTable.render.select() },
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
                            title: "Name",
                            data: "name"
                        },
                    ];
                }
        
                return myColumn;
            },

            rowGroup: function() {
                var myRowGroup;

                if(typeof app.dt.config.rowGroup !== "undefined") {
                    myRowGroup = app.dt.config.rowGroup();
                }else{
                    // // contoh:
                    // myRowGroup = {
                    //     dataSrc: ["tipe","unit_code"],
                    //     startRender: function (rows, group) {
                    //         // Display the group name and the number of rows in that group
                    //         return group + " (" + rows.count() + " rows)";
                    //     },
                    //     endRender: function (rows, group, level) {
                    //         // =======================================================
                    //         // OB ====================================================
                    //         // =======================================================
                    //         var day_rit_ob_count = rows
                    //         .data()
                    //         .pluck('day_rit_ob')
                    //         .reduce( function (a, b) {
                    //             return parseFloat(a) + parseFloat(b);
                    //         }, 0) ;
                
                    //         var night_rit_ob_count = rows
                    //         .data()
                    //         .pluck('night_rit_ob')
                    //         .reduce( function (a, b) {
                    //             return parseFloat(a) + parseFloat(b);
                    //         }, 0) ;
                
                    //         var total_rit_ob_count = rows
                    //         .data()
                    //         .pluck('total_rit_ob')
                    //         .reduce( function (a, b) {
                    //             return parseFloat(a) + parseFloat(b);
                    //         }, 0) ;

                    //         var day_ob_count = rows
                    //         .data()
                    //         .pluck('day_ob')
                    //         .reduce( function (a, b) {
                    //             return parseFloat(a) + parseFloat(b);
                    //         }, 0) ;
                
                    //         var night_ob_count = rows
                    //         .data()
                    //         .pluck('night_ob')
                    //         .reduce( function (a, b) {
                    //             return parseFloat(a) + parseFloat(b);
                    //         }, 0) ;

                    //         var total_ob_count = rows
                    //         .data()
                    //         .pluck('total_ob')
                    //         .reduce( function (a, b) {
                    //             return parseFloat(a) + parseFloat(b);
                    //         }, 0) ;
                            
                            
                    //         // =========================================================
                    //         // Coal Getting ============================================
                    //         // =========================================================
                    //         var day_rit_cg_count = rows
                    //         .data()
                    //         .pluck('day_rit_cg')
                    //         .reduce( function (a, b) {
                    //             return parseFloat(a) + parseFloat(b);
                    //         }, 0) ;
                
                    //         var night_rit_cg_count = rows
                    //         .data()
                    //         .pluck('night_rit_cg')
                    //         .reduce( function (a, b) {
                    //             return parseFloat(a) + parseFloat(b);
                    //         }, 0) ;

                    //         var total_rit_cg_count = rows
                    //         .data()
                    //         .pluck('total_rit_cg')
                    //         .reduce( function (a, b) {
                    //             return parseFloat(a) + parseFloat(b);
                    //         }, 0) ;

                    //         var day_cg_count = rows
                    //         .data()
                    //         .pluck('day_cg')
                    //         .reduce( function (a, b) {
                    //             return parseFloat(a) + parseFloat(b);
                    //         }, 0) ;
                
                    //         var night_cg_count = rows
                    //         .data()
                    //         .pluck('night_cg')
                    //         .reduce( function (a, b) {
                    //             return parseFloat(a) + parseFloat(b);
                    //         }, 0) ;

                    //         var total_cg_count = rows
                    //         .data()
                    //         .pluck('total_cg')
                    //         .reduce( function (a, b) {
                    //             return parseFloat(a) + parseFloat(b);
                    //         }, 0) ;
                            

                    //         // =========================================================
                    //         // Coal Hauling ============================================
                    //         // =========================================================
                    //         var day_rit_cl_count = rows
                    //         .data()
                    //         .pluck('day_rit_cl')
                    //         .reduce( function (a, b) {
                    //             return parseFloat(a) + parseFloat(b);
                    //         }, 0) ;
                
                    //         var night_rit_cl_count = rows
                    //         .data()
                    //         .pluck('night_rit_cl')
                    //         .reduce( function (a, b) {
                    //             return parseFloat(a) + parseFloat(b);
                    //         }, 0) ;

                    //         var total_rit_cl_count = rows
                    //         .data()
                    //         .pluck('total_rit_cl')
                    //         .reduce( function (a, b) {
                    //             return parseFloat(a) + parseFloat(b);
                    //         }, 0) ;

                    //         var day_cl_count = rows
                    //         .data()
                    //         .pluck('day_cl')
                    //         .reduce( function (a, b) {
                    //             return parseFloat(a) + parseFloat(b);
                    //         }, 0) ;
                
                    //         var night_cl_count = rows
                    //         .data()
                    //         .pluck('night_cl')
                    //         .reduce( function (a, b) {
                    //             return parseFloat(a) + parseFloat(b);
                    //         }, 0) ;

                    //         var total_cl_count = rows
                    //         .data()
                    //         .pluck('total_cl')
                    //         .reduce( function (a, b) {
                    //             return parseFloat(a) + parseFloat(b);
                    //         }, 0) ;
                            
                    //         // ===========================================================================
                    //         var fuel_count = rows
                    //         .data()
                    //         .pluck('fuel')
                    //         .reduce( function (a, b) {
                    //             return parseFloat(a) + parseFloat(b);
                    //         }, 0) ;
                
                                
                    //         if (level === 0) {
                    //             let tr = document.createElement('tr');
                    //             let classs = $ummu.dt.endRender_class();
                    //             $ummu.dt.addCell(tr, group, 2, classs);
                    //             $ummu.dt.addCell(tr, $ummu.helpers.currency.us(day_rit_ob_count),null,classs);
                    //             $ummu.dt.addCell(tr, $ummu.helpers.currency.us(night_rit_ob_count),null,classs);
                    //             $ummu.dt.addCell(tr, $ummu.helpers.currency.us(total_rit_ob_count),null,classs);
                    //             $ummu.dt.addCell(tr, $ummu.helpers.currency.us(day_ob_count),null,classs);
                    //             $ummu.dt.addCell(tr, $ummu.helpers.currency.us(night_ob_count),null,classs);
                    //             $ummu.dt.addCell(tr, $ummu.helpers.currency.us(total_ob_count),null,classs);

                    //             $ummu.dt.addCell(tr, $ummu.helpers.currency.us(day_rit_cg_count),null,classs);
                    //             $ummu.dt.addCell(tr, $ummu.helpers.currency.us(night_rit_cg_count),null,classs);
                    //             $ummu.dt.addCell(tr, $ummu.helpers.currency.us(total_rit_cg_count),null,classs);
                    //             $ummu.dt.addCell(tr, $ummu.helpers.currency.us(day_cg_count),null,classs);
                    //             $ummu.dt.addCell(tr, $ummu.helpers.currency.us(night_cg_count),null,classs);
                    //             $ummu.dt.addCell(tr, $ummu.helpers.currency.us(total_cg_count),null,classs);

                    //             $ummu.dt.addCell(tr, $ummu.helpers.currency.us(day_rit_cl_count),null,classs);
                    //             $ummu.dt.addCell(tr, $ummu.helpers.currency.us(night_rit_cl_count),null,classs);
                    //             $ummu.dt.addCell(tr, $ummu.helpers.currency.us(total_rit_cl_count),null,classs);
                    //             $ummu.dt.addCell(tr, $ummu.helpers.currency.us(day_cl_count),null,classs);
                    //             $ummu.dt.addCell(tr, $ummu.helpers.currency.us(night_cl_count),null,classs);
                    //             $ummu.dt.addCell(tr, $ummu.helpers.currency.us(total_cl_count),null,classs);                

                    //             $ummu.dt.addCell(tr, $ummu.helpers.currency.us(fuel_count),null,classs);
                    //             $ummu.dt.addCell(tr, '', 5, classs);
                    //             return tr;
                    //         } else if (level === 1) {
                    //             let tr = document.createElement('tr');
                    //             let classs = 'text-right font-weight-bold bg-warning';
                    //             $ummu.dt.addCell(tr, '', 4);
                    //             $ummu.dt.addCell(tr, $ummu.helpers.currency.us(total_rit_ob_count),null,classs);
                    //             $ummu.dt.addCell(tr, '', 2);
                    //             $ummu.dt.addCell(tr, $ummu.helpers.currency.us(total_ob_count),null,classs);
                    //             $ummu.dt.addCell(tr, '', 2);
                    //             $ummu.dt.addCell(tr, $ummu.helpers.currency.us(total_rit_cg_count),null,classs);
                    //             $ummu.dt.addCell(tr, '', 2);
                    //             $ummu.dt.addCell(tr, $ummu.helpers.currency.us(total_cg_count),null,classs);
                    //             $ummu.dt.addCell(tr, '', 2);
                    //             $ummu.dt.addCell(tr, $ummu.helpers.currency.us(total_rit_cl_count),null,classs);
                    //             $ummu.dt.addCell(tr, '', 2);
                    //             $ummu.dt.addCell(tr, $ummu.helpers.currency.us(total_cl_count),null,classs);
                    //             $ummu.dt.addCell(tr, $ummu.helpers.currency.us(fuel_count),null,classs);
                    //             $ummu.dt.addCell(tr, '', 5);            
                    //             return tr;
                    //         }          
                    //     }
                    // };
                }
                
                return myRowGroup;
            },

            columnDefs: function() {
                var myColumnDefs;

                if(typeof app.dt.config?.columnDefs !== "undefined") {
                    myColumnDefs = app.dt.config.columnDefs();
                }else{
                    myColumnDefs = [
                        {
                            targets: 0,
                            orderable: false,
                            width: '40px',
                            render: DataTable.render.select(),
                        },
                        {
                            targets: 1,
                            orderable: false,
                            width: '50px',
                            class: 'text-center',
                        }
                        // { 
                        //     targets: [26,27], 
                        //     visible: false 
                        // },
                    ];
                }

                return myColumnDefs;
            },

            columnDefs2: function() {
                var myColumnDefs;

                if(typeof app.dt.config?.columnDefs !== "undefined") {
                    myColumnDefs = app.dt.config.columnDefs();
                }else{
                    myColumnDefs = [
                        {
                            targets: 0,
                            orderable: false,
                            className: 'select-checkbox', // <-- TAMBAHKAN INI agar CSS DataTables merender checkbox di header & body
                            render: function() {
                                return ''; // Biarkan string kosong, CSS select-checkbox yang akan membuat kotaknya
                            }
                        },
                        // { 
                        //     targets: [26,27], 
                        //     visible: false 
                        // },
                    ];
                }

                return myColumnDefs;
            },

            select: function () {
                var selectConfig;

                if(typeof app.dt.config?.select !== "undefined") {
                    selectConfig = app.dt.config.select();
                }else{
                    selectConfig = {
                        style: "multi+shift",
                        selector: "td:first-child",
                        headerCheckbox: "select-page",
                    }
                }

                // var selectConfig = (typeof app.dt.config.select !== "undefined") 
                //     ? app.dt.config.select() 
                //     : {
                //         style: "multi+shift",
                //         selector: "td:first-child",
                //         headerCheckbox: "select-page",
                //     };

                return selectConfig;
            },

            initComplete: function(settings, json) {
                console.log('$ummu.dt.init installed.');
            },

            install: function(d) {
                if ($ummu.dt.is_init($table) == true) {
                    $ummu.dt.init_destroy();
                }

                $ummu.dt.init = new DataTable($table,{
                    language: {
                        emptyTable: "<span style=''>Silahkan klik button <span style='color: red; font-weight: bold;'>Get Data</span> untuk mengambil data terbaru</span>"
                    },
                    data: d,
                    columns: $ummu.dt.config.columns(),
                    columnDefs: $ummu.dt.config.columnDefs(),
                    select: $ummu.dt.config.select(),
                    autoWidth: false,
                    processing: true,
                    serverSide: false,
                    responsive: true,
                    keys: true,
                    deferLoading: 57,
                    lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                    layout: {
                        topStart: {
                            buttons: [],
                        }
                    },
                    paging: true,
                    rowGroup: $ummu.dt.config.rowGroup(),
                    // scrollCollapse: true,
                    // scrollX: true,
                    // scrollY: '60vh',
                    initComplete: function(settings, json) {
                        if (typeof app.dt.config.initComplete !== 'undefined') {
                            app.dt.config.initComplete(settings, json)
                        }else{
                            $ummu.dt.config.initComplete(settings, json)
                        }
                    },
                    drawCallback: function (settings) {
                        // var api = this.api();
                    },
                });

                $ummu.dt.layout.buttonAll($ummu.dt.init)
            },
        },

        controllers: {
            index: function() {
                var lcg = localStorage.getItem($ummu.vars.module_kode);

                $ummu.dt.config.install([])

                if (localStorage.getItem('isDataLocalStorage') == 'true') {
                    if (lcg) { //jika variable lcg ada datanya
                        $ummu.dt.config.install(JSON.parse(lcg).rows)
                        // $ummu.dt.init.clear().rows.add(JSON.parse(lcg).rows).draw().columns.adjust();
                    }else{
                        if (localStorage.getItem("isAutoGetDataonTable") == 'true') {
                            app.controllers.show()
                        }else{
                            // Klik button Get Data
                        }
                    }
                }else{
                    if (localStorage.getItem("isAutoGetDataonTable") == 'true') {
                        app.controllers.show()
                    }else{
                        // Klik button Get Data
                    }
                }

                // Pasang Konfigurasi untuk event ketika klik coloum ke 3 biasanya bagian ID.
                $ummu.dt.init.on("click", "tbody tr td:nth-child(2)", function () {
                    // 1. Ambil data row terlebih dahulu
                    var row = $ummu.dt.init.row(this).data();
                    // console.log(row)

                    // 2. Validasi properti is_mutabannat
                    // Jika data row tidak ada, atau nilainya bukan 1, maka batalkan aksi klik
                    if (!row || row.is_mutabannat == '1') {
                        console.log(`Klik diabaikan karena data dengan ID = ${row.id} adalah baseline system.`);
                        return false; 
                    }

                    // 3. Logika asli kamu (hanya berjalan jika is_mutabannat == 0)
                    if (typeof app.dt.config.onClick_nthChild_2 !== "undefined") {
                        console.log('function app.dt.config.onClick_nthChild_2 is OK.');
                        app.dt.config.onClick_nthChild_2(row);
                    } else {
                        console.log('plese create function app.dt.config.onClick_nthChild_2.');
                        $ummu.url.setParamFromRow(row);
                        app.views.setRow_toForm(row);
                    }
                    
                    $ummu.views.tab_content('setRow_toForm');
                });

                if (typeof app.dt.config.index !== "undefined") {
                    console.log('app.dt.config.index() is running');
                    app.dt.config.index();
                }
            },

            // Digunakan untuk menarik data baru ke API
            show: function(params) {
                var MyServerSide = false;

                if (localStorage.getItem(`${$ummu.vars.module_kode}_isDtServerSide`) == 'true') {
                    MyServerSide = true;
                // }else if (localStorage.getItem('isDataLocalStorage') == 'true') {
                //     MyServerSide = false;
                }else{
                    MyServerSide = false;
                }

                return {
                    ajax: {
                        dataSrc: "rows",
                        url: $ummu.vars.page_url + "show",
                        type: "POST",
                        data: function (d) {
                            // // d.myKey = "myValue";
                            // // d.custom = $('#myInput').val();
                            // // d.release = [0];
                            // // etc
                            // d.tgl = tgl.replace(/-/g, "");
                            // d.tgl2 = tgl2.replace(/-/g, "");
                            // d.site = site;
                            if (typeof app.dt.config.on_reload_params === "function") {
                                try { app.dt.config.on_reload_params(d); } catch (e) {}
                            }
                        },
                    },
                    columns: app.dt.config.columns(),
                    columnDefs: $ummu.dt.config.columnDefs(),
                    select: $ummu.dt.config.select(),
                    processing: true,
                    serverSide: MyServerSide,
                    responsive: true,
                    keys: true,
                    deferLoading: 57,
                    lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                    layout: {
                        topStart: {
                            buttons: [],
                        }
                    },
                    paging: true,
                    // order: [[26, "asc"],[27,"asc"]],
                    rowGroup: $ummu.dt.config.rowGroup(),
                    // fixedColumns: {
                    //     start: 2,
                    //     // end: 1
                    // },
                    // scrollCollapse: true,
                    // scrollX: true,
                    // scrollY: '60vh',
                    initComplete: function(settings, json) {
                        if (typeof app.dt.config.initComplete !== 'undefined') {
                            app.dt.config.initComplete(settings, json)
                        }else{
                            $ummu.dt.config.initComplete(settings, json)
                        }
                    },
                    drawCallback: function (settings) {
                        // var api = this.api();
                    },
                };
            },

            reload: function(m) {
                if (m) {
                    var m_ = m;
                }else{
                    var m_ = 'GET';
                }
                var MyServerSide = false;

                if (localStorage.getItem(`${$ummu.vars.module_kode}_isDtServerSide`) == 'true') {
                    MyServerSide = true;
                // }else if (localStorage.getItem('isDataLocalStorage') == 'true') {
                //     MyServerSide = false;
                }else{
                    MyServerSide = false;
                }

                // 1. Ambil akses ke internal settings
                var settings = $ummu.dt.init.settings()[0];

                // 2. Aktifkan fitur serverSide secara manual
                settings.oFeatures.bServerSide = MyServerSide;

                // 3. Pasang konfigurasi Ajax Anda
                settings.ajax = {
                    dataSrc: "rows",
                    url: $ummu.vars.page_url + "show",
                    type: m_,
                    data: function (d) {
                        // Parameter custom Anda jika ada
                        // d.tgl = tgl.replace(/-/g, "");
                        // d.site = site;

                        // 1) callback dari halaman
                        if (typeof app.dt.config.on_reload_params === "function") {
                            try { app.dt.config.on_reload_params(d); } catch (e) {}
                        }

                        // // 2) callback global per module_kode (opsional)
                        // var fn = $ummu.dt.config.getFilterParams($ummu.vars.module_kode);
                        // if (typeof fn === "function") {
                        //     try { fn(d); } catch (e) {}
                        // }

                        // // 3) fallback otomatis dari DOM
                        // if (typeof $ummu.dt.config.collectDefaultFilters === "function") {
                        //     $ummu.dt.config.collectDefaultFilters(d);
                        // }
                    }
                };

                // 4. Reload tabel
                // $ummu.dt.init.ajax.reload(function() { //ga tau kenapa yg ini jadi ngaco pagin nya, jadi doble request
                //     $ummu.dt.init.columns.adjust().draw();
                // });
                $ummu.dt.init.ajax.reload();
            },

            getRowById: function(key, id) {
                // console.log(params)
                // 1. Ambil data string dari localStorage
                const storageKey = key;
                const rawData = localStorage.getItem(storageKey);

                if (rawData) {
                    // 2. Parse string menjadi objek JavaScript
                    let parsedData = JSON.parse(rawData);

                    // // ID yang ingin diupdate (perhatikan: di JSON Anda ID-nya adalah string "10")
                    const targetId = id; 

                    // Mencari di dalam properti .rows
                    const selectedRow = parsedData.rows.find(r => r.id == targetId);
                    
                    console.log(selectedRow);
                } else {
                    console.error("Data tidak ditemukan di localStorage.");
                }
            },

            create: function(key, newRow) {
                if (localStorage.getItem('isDataLocalStorage') == 'true') {
                    // 1. Definisikan data baru yang ingin ditambah
                    // const newRow = {
                    //     "id": "11", // Pastikan ID unik (bisa dari respon server)
                    //     "is_testing": "1",
                    //     "company_id": "23",
                    //     "name": "DATA BARU DARI FORM",
                    //     "address": "Alamat Lengkap Baru",
                    //     "phone_number": "08123456789",
                    //     "email": "baru@mail.com",
                    //     "created_at": "2026-02-26 10:00:00",
                    //     "updated_at": "2026-02-26 10:00:00",
                    //     "deleted_at": null,
                    //     "created_by": "1902",
                    //     "updated_by": null,
                    //     "deleted_by": null
                    // };

                    // 2. Ambil data lama dari localStorage
                    const storageKey = key; // Ganti sesuai key Anda
                    const rawData = localStorage.getItem(storageKey);

                    if (rawData) {
                        // 3. Ubah string JSON menjadi objek
                        let response = JSON.parse(rawData);

                        // 4. Tambahkan data baru ke posisi PALING ATAS (index 0)
                        response.rows = [newRow, ...response.rows];

                        // 5. Update informasi jumlah data agar tetap sinkron
                        response.count = response.rows.length;
                        response.total = response.rows.length;
                        response.recordsTotal = response.rows.length;
                        response.recordsFiltered = response.rows.length;

                        // 6. Simpan kembali ke localStorage dalam bentuk string
                        localStorage.setItem(storageKey, JSON.stringify(response));

                        console.log("Data berhasil ditambahkan ke posisi teratas!");
                    }
                }else{
                    $ummu.dt.init.ajax.reload();
                }
            },

            update: function(key, id, params) {
                // console.log(params)
                if (localStorage.getItem('isDataLocalStorage') == 'true') {
                    // Update localStorage melalui localStorage.controllers
                    $ummu.localStorage.controllers.update(key, id, params)

                    // Reload tampilan dataTable

                }else{
                    $ummu.dt.init.ajax.reload();
                }
            },

            delete: function(id) {
                if (localStorage.getItem('isDataLocalStorage') == 'true') {
                    // Mencari row berdasarkan ID yang ada di kolom pertama (index 0)
                    // Atau menggunakan selector atribut jika Anda menaruh ID di barisnya
                    $ummu.dt.init.rows().every(function() {
                        var data = this.data();
                        if (data.id == id) {
                            this.remove().draw();
                        }
                    });
                }else{
                    $ummu.dt.init.ajax.reload();
                }
            },

            deleteRowById: function(rowID) {
                if (localStorage.getItem('isDataLocalStorage') == 'true') {
                    // Mencari row berdasarkan ID yang ada di kolom pertama (index 0)
                    // Atau menggunakan selector atribut jika Anda menaruh ID di barisnya
                    $ummu.dt.init.rows().every(function() {
                        var data = this.data();
                        if (data.id == rowID) {
                            this.remove().draw();
                        }
                    });
                }else{
                    $ummu.dt.init.ajax.reload();
                }
            },

            addRow: function(init, data) {
                // 2. Buat data objek baru sesuai dengan struktur kolom kamu
                // var data = {
                //     id: 101,
                //     nama: "Ummu",
                //     email: "ummu@example.com",
                //     status: "Aktif"
                // };

                // 3. Tambahkan ke tabel dan gambar ulang (draw)
                init.row.add(data).draw(false);
            },

            addRows: function(init, data) {
                init.rows.add(data).draw(false);
            },

            getRows: function(init) {
                const rows = init.rows().data().toArray();
                return rows;
            },

            getRowsFilter: function(init, field, target) {
                // var table = $('#tb_client').DataTable();
                // var targetVesselId = 2; // ID yang ingin dicari

                // Cari baris yang sesuai, lalu ubah hasilnya menjadi Array
                var dataTerfilter = init.rows(function (idx, data, node) {
                    return data[field] == target;
                }).data().toArray();

                // console.log(dataTerfilter);
                // Output: [ {vessel_id: 2, name: 'Item A'}, {vessel_id: 2, name: 'Item B'} ]
                return dataTerfilter;
            },
        },

        layout: {
            button0: function (btn) {
                table.button().add(0, {
                    extend: "pageLength",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_page_length" },
                });

                if (btn && btn.includes("btn_reload") == true) {
                    table.button().add(1, {
                        text:
                            '<span class="d-none d-sm-block"><i class="fas fa-sync-alt"></i> Reload</span>' +
                            '<span class="d-block d-sm-none"><i class="fas fa-sync-alt"></i></span>',
                        attr: { id: "btn_reload" },
                        className: "btn-showall-color py-1 dt-btn-ummu",
                        action: function (e, dt, node, config) {
                            table.ajax.reload(function () {
                                $ummu.dt.button.crud();
                                $ummu.dt.button.trx();
                            });
                        },
                    });
                }

                if (btn && btn.includes("btn_select_all") == true) {
                    table.button().add(2, {
                        extend: "selectAll",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_select_all" },
                        text:
                            '<span class="d-none d-sm-block">Select all</span>' +
                            '<span class="d-block d-sm-none"><i class="fas fa-check-square fa-lg"></i></span>',
                    });
                }

                if (btn && btn.includes("btn_select_none") == true) {
                    table.button().add(3, {
                        extend: "selectNone",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_select_none" },
                        text:
                            '<span class="d-none d-sm-block">Deselect all</span>' +
                            '<span class="d-block d-sm-none"><i class="far fa-check-square fa-lg"></i></span>',
                    });
                }

                if (btn && btn.includes("btn_filter") == true) {
                    table.button().add(4, {
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "dt_btn_filter" },
                        text:
                            '<span class="d-none d-sm-block"><i class="far fa-filter"></i> Filter</span>' +
                            '<span class="d-block d-sm-none"><i class="far fa-filter fa-lg"></i></span>',
                        action: function (e, dt, node, config) {
                            $("#modal_filter").modal("show");
                        },
                    });
                }

                if (btn && btn.includes("btn_copy") == true) {
                    table.button().add(5, {
                        extend: "copy",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_copy" },
                        text: '<i class="fas fa-copy fa-lg"></i>',
                    });
                }

                if (btn && btn.includes("btn_csv") == true) {
                    table.button().add(6, {
                        extend: "csv",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_csv" },
                        text: '<i class="fas fa-file-csv text-info fa-lg"></i>',
                    });
                }

                if (btn && btn.includes("btn_excel") == true) {
                    table.button().add(7, {
                        extend: "excel",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_excel" },
                        text: '<i class="fas fa-file-excel text-success fa-lg"></i>',
                        exportOptions: {
                            orthogonal: "myExport",
                        },
                    });
                }

                if (btn && btn.includes("btn_pdf") == true) {
                    table.button().add(8, {
                        extend: "pdf",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_pdf" },
                        text: '<i class="fas fa-file-pdf text-danger fa-lg"></i>',
                    });
                }

                if (btn && btn.includes("btn_print") == true) {
                    table.button().add(9, {
                        extend: "print",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_print" },
                        text: '<i class="fas fa-print text-primary fa-lg"></i>',
                    });
                }
            },

            button_custom: function (tb, btn) {
                tb.button().add(0, {
                    extend: "pageLength",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_page_length" },
                });

                if (btn && btn.includes("btn_reload") == true) {
                    tb.button().add(1, {
                        text:
                            '<span class="d-none d-sm-block"><i class="fas fa-sync-alt"></i> Reload</span>' +
                            '<span class="d-block d-sm-none"><i class="fas fa-sync-alt"></i></span>',
                        attr: { id: "btn_reload" },
                        className: "btn-showall-color py-1 dt-btn-ummu",
                        action: function (e, dt, node, config) {
                            tb.ajax.reload(function () {
                                $ummu.dt.button.crud();
                                $ummu.dt.button.trx();
                            });
                        },
                    });
                }

                if (btn && btn.includes("btn_select_all") == true) {
                    tb.button().add(2, {
                        extend: "selectAll",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_select_all" },
                        text:
                            '<span class="d-none d-sm-block">Select all</span>' +
                            '<span class="d-block d-sm-none"><i class="fas fa-check-square fa-lg"></i></span>',
                    });
                }

                if (btn && btn.includes("btn_select_none") == true) {
                    tb.button().add(3, {
                        extend: "selectNone",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_select_none" },
                        text:
                            '<span class="d-none d-sm-block">Deselect all</span>' +
                            '<span class="d-block d-sm-none"><i class="far fa-check-square fa-lg"></i></span>',
                    });
                }

                if (btn && btn.includes("btn_filter") == true) {
                    tb.button().add(4, {
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "dt_btn_filter" },
                        text:
                            '<span class="d-none d-sm-block"><i class="far fa-filter"></i> Filter</span>' +
                            '<span class="d-block d-sm-none"><i class="far fa-filter fa-lg"></i></span>',
                        action: function (e, dt, node, config) {
                            $("#modal_filter").modal("show");
                        },
                    });
                }

                if (btn && btn.includes("btn_copy") == true) {
                    tb.button().add(5, {
                        extend: "copy",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_copy" },
                        text: '<i class="fas fa-copy fa-lg"></i>',
                    });
                }

                if (btn && btn.includes("btn_csv") == true) {
                    tb.button().add(6, {
                        extend: "csv",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_csv" },
                        text: '<i class="fas fa-file-csv text-info fa-lg"></i>',
                    });
                }

                if (btn && btn.includes("btn_excel") == true) {
                    tb.button().add(7, {
                        extend: "excel",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_excel" },
                        text: '<i class="fas fa-file-excel text-success fa-lg"></i>',
                        exportOptions: {
                            orthogonal: "myExport",
                        },
                    });
                }

                if (btn && btn.includes("btn_pdf") == true) {
                    tb.button().add(8, {
                        extend: "pdf",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_pdf" },
                        text: '<i class="fas fa-file-pdf text-danger fa-lg"></i>',
                    });
                }

                if (btn && btn.includes("btn_print") == true) {
                    tb.button().add(9, {
                        extend: "print",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_print" },
                        text: '<i class="fas fa-print text-primary fa-lg"></i>',
                    });
                }
            },

            button: function (btn) {
                table.button().add(0, {
                    extend: "pageLength",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_page_length" },
                });

                // Reload
                table.button().add(1, {
                    text:
                        '<span class="d-none d-sm-block"><i class="fas fa-sync-alt"></i> Reload</span>' +
                        '<span class="d-block d-sm-none"><i class="fas fa-sync-alt"></i></span>',
                    attr: { id: "btn_reload" },
                    className: "btn-showall-color py-1 dt-btn-ummu",
                    action: function (e, dt, node, config) {
                        table.ajax.reload(function () {
                            $ummu.dt.button.crud();
                            $ummu.dt.button.trx();
                        });
                    },
                });

                // Select all
                table.button().add(2, {
                    extend: "selectAll",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_select_all" },
                    text:
                        '<span class="d-none d-sm-block">Select all</span>' +
                        '<span class="d-block d-sm-none"><i class="fas fa-check-square fa-lg"></i></span>',
                });

                // Deselect all
                table.button().add(3, {
                    extend: "selectNone",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_select_none" },
                    text:
                        '<span class="d-none d-sm-block">Deselect all</span>' +
                        '<span class="d-block d-sm-none"><i class="far fa-check-square fa-lg"></i></span>',
                });

                // Fillter
                table.button().add(4, {
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "dt_btn_filter" },
                    text:
                        '<span class="d-none d-sm-block"><i class="far fa-filter"></i> Filter</span>' +
                        '<span class="d-block d-sm-none"><i class="far fa-filter fa-lg"></i></span>',
                    action: function (e, dt, node, config) {
                        $("#modal_filter").modal("show");
                    },
                });

                // coppy
                table.button().add(5, {
                    extend: "copy",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_copy" },
                    text: '<i class="fas fa-copy fa-lg"></i>',
                });

                // csv
                table.button().add(6, {
                    extend: "csv",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_csv" },
                    text: '<i class="fas fa-file-csv text-info fa-lg"></i>',
                });

                // excel
                table.button().add(7, {
                    extend: "excel",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_excel" },
                    text: '<i class="fas fa-file-excel text-success fa-lg"></i>',
                    exportOptions: {
                        orthogonal: "myExport",
                    },
                });

                // pdf
                table.button().add(8, {
                    extend: "pdf",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_pdf" },
                    text: '<i class="fas fa-file-pdf text-danger fa-lg"></i>',
                });

                // /*print*/
                table.button().add(9, {
                    extend: "print",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_print" },
                    text: '<i class="fas fa-print text-primary fa-lg"></i>',
                });
            },

            button_crud: function (crud) {
                if (crud) {
                    if (crud.includes("new") == true) {
                        table
                            .button()
                            .add(10, {
                                text: '<i class="fas fa-plus text-primary"></i> New',
                                attr: { id: "dt_btn_new" },
                                className:
                                    "btn-showall-color hidden collapse py-1 dt-btn-ummu for-user",
                                action: function (e, dt, node, config) {
                                    $ummu.routes.toPage.new()
                                },
                            })
                            .disable();
                    }

                    if (crud.includes("edit") == true) {
                        table
                            .button()
                            .add(11, {
                                text: '<i class="fas fa-edit"></i> Edit',
                                attr: { id: "dt_btn_edit" },
                                className:
                                    "btn-showall-color hidden collapse py-1 dt-btn-ummu for-user",
                                action: function (e, dt, node, config) {
                                    var rows = $ummu.dt.select.data();
                                    $ummu.routes.toPage.edit(rows)
                                },
                            })
                            .disable();
                    }

                    if (crud.includes("delete") == true) {
                        table
                            .button()
                            .add(12, {
                                text: '<i class="fas fa-trash-alt text-danger"></i> Delete',
                                attr: { id: "dt_btn_delete" },
                                className:
                                    "btn-showall-color hidden collapse py-1 dt-btn-ummu for-user",
                                action: function (e, dt, node, config) {
                                    var rows = $ummu.dt.select.data();
                                    $ummu.vars.rows = rows;
                                    $ummu.vars.row = rows[0];
                                    $ummu.vars.action = "delete";
                                    $("#modal_delete_confirm").modal("show");
                                },
                            })
                            .disable();
                    }

                    if (crud.includes("delete2") == true) {
                        table
                            .button()
                            .add(12, {
                                text: '<i class="fas fa-trash-alt text-danger"></i> Delete',
                                attr: { id: "dt_btn_delete" },
                                className:
                                    "btn-showall-color hidden collapse py-1 dt-btn-ummu for-user",
                                action: function (e, dt, node, config) {
                                    var rows = $ummu.dt.select.data();
                                    $ummu.routes.toPage.delete(rows)
                                },
                            })
                            .disable();
                    }

                    if (crud.includes("import") == true) {
                        table
                            .button()
                            .add(13, {
                                text: '<i class="fas fa-file-excel text-success"></i> Import',
                                attr: { id: "dt_btn_import" },
                                className: "btn-showall-color hidden collapse py-1 dt-btn-ummu for-user",
                                action: function (e, dt, node, config) {
                                    $ummu.vars.action = "import";

                                    console.log('dt button import')
                                    if (typeof app.controllers.import !== "undefined") {
                                        console.log('function app.controllers.import is OK.');
                                        app.controllers.import();
                                    } else {
                                        console.log('plese create function app.controllers.import');
                                    }
                                },
                            })
                            .disable();
                    }
                }
            },

            button_status: function (status) {
                if (status) {
                    if (status.includes("release") == true) {
                        table
                            .button()
                            .add(13, {
                                text: '<i class="fas fa-share text-primary"></i> Release',
                                attr: { id: "dt_btn_release" },
                                className: "py-1 dt-btn-ummu for-user",
                                action: function (e, dt, node, config) {
                                    var rows = $ummu.dt.select.data();
                                    $ummu.vars.rows = rows;
                                    $("#modal_release_confirm").modal("show");
                                },
                            })
                            .disable();
                    }

                    if (status.includes("approve") == true) {
                        table
                            .button()
                            .add(14, {
                                text: '<i class="fas fa-check text-success"></i> Approve',
                                attr: { id: "dt_btn_approve" },
                                className: "py-1 dt-btn-ummu dt-action",
                                action: function (e, dt, node, config) {
                                    var rows = $ummu.dt.select.data();
                                    $ummu.vars.rows = rows;
                                    $ummu.vars.is_row = false;
                                    $("#modal_approve_confirm").modal("show");
                                },
                            })
                            .disable();
                    }

                    if (status.includes("pending") == true) {
                        table
                            .button()
                            .add(15, {
                                text: '<i class="fal fa-business-time text-warning"></i> Pending',
                                attr: { id: "dt_btn_pending" },
                                className: "py-1 dt-btn-ummu dt-action",
                                action: function (e, dt, node, config) {
                                    var rows = $ummu.dt.select.data();
                                    $ummu.vars.rows = rows;
                                    $("#modal_pending_confirm").modal("show");
                                },
                            })
                            .disable();
                    }

                    if (status.includes("reject") == true) {
                        table
                            .button()
                            .add(16, {
                                text: '<i class="fas fa-times text-danger"></i> Reject',
                                attr: { id: "dt_btn_reject" },
                                className: "py-1 dt-btn-ummu dt-action",
                                action: function (e, dt, node, config) {
                                    var rows = $ummu.dt.select.data();
                                    $ummu.vars.rows = rows;
                                    $ummu.vars.is_row = false;
                                    $("#modal_reject_confirm").modal("show");
                                },
                            })
                            .disable();
                    }
                }
            },

            button_trx: function (trx) {
                if (trx) {
                    if (trx.includes("add") == true) {
                        table
                            .button()
                            .add(17, {
                                text: '<i class="fas fa-file-plus text-primary"></i> Add',
                                attr: { id: "dt_btn_add" },
                                className: "py-1 dt-btn-ummu for-user",
                                action: function (e, dt, node, config) {
                                    var rows = $ummu.dt.select.data();
                                    $ummu.vars.row = rows[0];
                                    $ummu.vars.action = "add";
                                    app.controllers.add(rows[0]);
                                },
                            })
                            .disable();
                    }

                    if (trx.includes("stock_addition") == true) {
                        table
                            .button()
                            .add(18, {
                                text: '<i class="fal fa-folder-plus fa-lg text-primary"></i> Stock Addition',
                                attr: { id: "dt_btn_stock_addition" },
                                className: "py-1 dt-btn-ummu for-user",
                                action: function (e, dt, node, config) {
                                    var rows = $ummu.dt.select.data();
                                    $ummu.vars.row = rows[0];
                                    $ummu.vars.action = "addition";
                                    app.controllers.stock_addition(rows[0]);
                                },
                            })
                            .disable();
                    }

                    if (trx.includes("stock_taking") == true) {
                        table
                            .button()
                            .add(19, {
                                text: '<i class="fal fa-folder-minus fa-lg text-danger"></i> Stock Taking',
                                attr: { id: "dt_btn_stock_taking" },
                                className: "py-1 dt-btn-ummu for-user",
                                action: function (e, dt, node, config) {
                                    var rows = $ummu.dt.select.data();
                                    $ummu.vars.row = rows[0];
                                    $ummu.vars.action = "taking";
                                    app.controllers.stock_taking(rows[0]);
                                },
                            })
                            .disable();
                    }

                    if (trx.includes("history") == true) {
                        table
                            .button()
                            .add(20, {
                                text: '<i class="far fa-file-medical-alt fa-lg"></i> History',
                                attr: { id: "dt_btn_history" },
                                className: "py-1 dt-btn-ummu for-user",
                                action: function (e, dt, node, config) {
                                    var rows = $ummu.dt.select.data();
                                    $ummu.vars.row = rows[0];
                                    $ummu.vars.action = "get";
                                    app.controllers.history(rows[0]);
                                },
                            })
                            .disable();
                    }
                }
            },

            button_all: function (init) {
                table.button().add(0, {
                    extend: "pageLength",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_page_length" },
                });

                if (btn && btn.includes("btn_reload") == true) {
                    table.button().add(1, {
                        text:
                            '<span class="d-none d-sm-block"><i class="fas fa-sync-alt"></i> Reload</span>' +
                            '<span class="d-block d-sm-none"><i class="fas fa-sync-alt"></i></span>',
                        attr: { id: "btn_reload" },
                        className: "btn-showall-color py-1 dt-btn-ummu",
                        action: function (e, dt, node, config) {
                            table.ajax.reload(function () {
                                $ummu.dt.button.crud();
                                $ummu.dt.button.trx();
                            });
                        },
                    });
                }

                if (btn && btn.includes("btn_select_all") == true) {
                    table.button().add(2, {
                        extend: "selectAll",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_select_all" },
                        text:
                            '<span class="d-none d-sm-block">Select all</span>' +
                            '<span class="d-block d-sm-none"><i class="fas fa-check-square fa-lg"></i></span>',
                    });
                }

                if (btn && btn.includes("btn_select_none") == true) {
                    table.button().add(3, {
                        extend: "selectNone",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_select_none" },
                        text:
                            '<span class="d-none d-sm-block">Deselect all</span>' +
                            '<span class="d-block d-sm-none"><i class="far fa-check-square fa-lg"></i></span>',
                    });
                }

                if (btn && btn.includes("btn_filter") == true) {
                    table.button().add(4, {
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "dt_btn_filter" },
                        text:
                            '<span class="d-none d-sm-block"><i class="far fa-filter"></i> Filter</span>' +
                            '<span class="d-block d-sm-none"><i class="far fa-filter fa-lg"></i></span>',
                        action: function (e, dt, node, config) {
                            $("#modal_filter").modal("show");
                        },
                    });
                }

                if (btn && btn.includes("btn_copy") == true) {
                    table.button().add(5, {
                        extend: "copy",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_copy" },
                        text: '<i class="fas fa-copy fa-lg"></i>',
                    });
                }

                if (btn && btn.includes("btn_csv") == true) {
                    table.button().add(6, {
                        extend: "csv",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_csv" },
                        text: '<i class="fas fa-file-csv text-info fa-lg"></i>',
                    });
                }

                if (btn && btn.includes("btn_excel") == true) {
                    table.button().add(7, {
                        extend: "excel",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_excel" },
                        text: '<i class="fas fa-file-excel text-success fa-lg"></i>',
                        exportOptions: {
                            orthogonal: "myExport",
                        },
                    });
                }

                if (btn && btn.includes("btn_pdf") == true) {
                    table.button().add(8, {
                        extend: "pdf",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_pdf" },
                        text: '<i class="fas fa-file-pdf text-danger fa-lg"></i>',
                    });
                }

                if (btn && btn.includes("btn_print") == true) {
                    table.button().add(9, {
                        extend: "print",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_print" },
                        text: '<i class="fas fa-print text-primary fa-lg"></i>',
                    });
                }
            },

            buttonAll: function (init) {
                // pageLength
                init.button().add(0, {
                    extend: "pageLength",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_page_length" },
                });

                // selectAll
                init.button().add(2, {
                    extend: "selectAll",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_select_all" },
                    text:
                        '<span class="d-none d-sm-block">Select all</span>' +
                        '<span class="d-block d-sm-none"><i class="fas fa-check-square fa-lg"></i></span>',
                });

                // selectNone
                init.button().add(3, {
                    extend: "selectNone",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_select_none" },
                    text:
                        '<span class="d-none d-sm-block">Deselect all</span>' +
                        '<span class="d-block d-sm-none"><i class="far fa-check-square fa-lg"></i></span>',
                });

                // copy
                init.button().add(5, {
                    extend: "copy",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_copy" },
                    text: '<i class="fas fa-copy fa-lg"></i>',
                });

                // csv
                init.button().add(6, {
                    extend: "csv",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_csv" },
                    text: '<i class="fas fa-file-csv text-info fa-lg"></i>',
                    exportOptions: {
                        orthogonal: "myExport",
                        columns: ':visible:not(:first-child)'
                    },
                });

                // excel
                init.button().add(7, {
                    extend: "excel",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_excel" },
                    text: '<i class="fas fa-file-excel text-success fa-lg"></i>',
                    exportOptions: {
                        orthogonal: "myExport",
                        columns: ':visible:not(:first-child)'
                    },
                    customize: function (xlsx, config, dt) {
                        var customFn = window.app &&
                            app.dt &&
                            app.dt.config &&
                            app.dt.config.customizeMyExport;

                        if (typeof customFn !== "function") {
                            return;
                        }

                        // Ambil instance DataTable (fallback aman jika argumen dt kosong)
                        var dtApi = dt;
                        if (!dtApi && node && typeof $.fn.DataTable === "function") {
                            var $tbl = $(node).closest(".dataTables_wrapper").find("table").first();
                            if ($tbl.length) {
                                dtApi = $tbl.DataTable();
                            }
                        }

                        var settings   = dtApi && dtApi.settings ? dtApi.settings()[0] : null;
                        var tableEl    = dtApi && dtApi.table ? $(dtApi.table().node()) : $();
                        var initOpts   = (settings && settings.oInit && settings.oInit.excelExport) || {};
                        var dataOpts   = tableEl.data("excelExport") || {};
                        var moduleOpts = $.extend(true, {}, initOpts, dataOpts);

                        return customFn.call(app.dt.config, xlsx, moduleOpts, dtApi, config);
                    }
                });

                // pdf
                init.button().add(8, {
                    extend: "pdf",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_pdf" },
                    text: '<i class="fas fa-file-pdf text-danger fa-lg"></i>',
                    exportOptions: {
                        orthogonal: "myExport",
                        columns: ':visible:not(:first-child)'
                    },
                    customize: function (doc) {
                        // Paksa orientasi landscape langsung di dokumen pdfMake
                        doc.pageOrientation = "landscape";
                        doc.pageMargins = [14, 18, 14, 18];
                        doc.defaultStyle.fontSize = 7.5;
                        doc.styles.tableHeader.fontSize = 8;
                    }
                });

                // print
                init.button().add(9, {
                    extend: "print",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_print" },
                    text: '<i class="fas fa-print text-primary fa-lg"></i>',
                    exportOptions: {
                        orthogonal: "myExport",
                        columns: ':visible:not(:first-child)'
                    },
                    customize: function (win, config, dt) {
                        var $doc = $(win.document);
                        var $body = $doc.find("body");

                        // 1. Samakan orientasi & margin halaman dengan PDF ([14, 18, 14, 18] pt)
                        $doc.find("head").append(`
                            <style>
                                @page {
                                    size: A4 landscape;
                                    margin: 18pt 14pt;
                                }
                                body {
                                    font-size: 7.5pt;
                                    color: #111827;
                                    margin: 0;
                                }
                                table.dataTable {
                                    width: 100% !important;
                                    border-collapse: collapse !important;
                                }
                                table.dataTable thead th {
                                    background-color: #1E3A8A !important;
                                    color: #FFFFFF !important;
                                    font-size: 8pt !important;
                                    padding: 4pt 5pt !important;
                                    border: 0.5pt solid #CBD5E1 !important;
                                    text-align: left !important;
                                    -webkit-print-color-adjust: exact;
                                    print-color-adjust: exact;
                                }
                                table.dataTable tbody td {
                                    font-size: 7.5pt !important;
                                    padding: 3pt 5pt !important;
                                    border: 0.5pt solid #CBD5E1 !important;
                                    vertical-align: top !important;
                                    white-space: pre-line !important;
                                    word-break: break-word;
                                }
                                .dt-print-muted {
                                    color: #6C757D !important;
                                }
                            </style>
                        `);

                        // 2. Ubah newline (\n / \r\n) pada sel hasil myExport agar baris ke-2 jadi muted
                        $body.find("table tbody td").each(function () {
                            var $td = $(this);
                            var raw = ($td.text() || "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
                            if (raw.indexOf("\n") === -1) return;

                            var parts = raw.split("\n");
                            var first = $("<div>").text(parts[0]).html();
                            var rest  = $("<div>").text(parts.slice(1).join("\n")).html();

                            $td.html(`${first}\n<span class="dt-print-muted">${rest}</span>`);
                        });

                        // 3. Hook opsional per-modul (selaras dengan pola customizeMyExport)
                        var customPrintFn = window.app &&
                            app.dt &&
                            app.dt.config &&
                            app.dt.config.customizeMyPrint;

                        if (typeof customPrintFn === "function") {
                            customPrintFn.call(app.dt.config, win, config, dt);
                        }
                    }
                });

                // setting
                init.button().add(10, {
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "dt_btn_setting" },
                    text:
                        '<i class="fas fa-cogs text-secondary fa-lg"></i>',
                    action: function (e, dt, node, config) {
                        $("#modal_setting_dt").modal("show");
                    },
                });

                // Get Data
                init.button().add(11, {
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "dt_btn_getData" },
                    text: 'Get Data',
                    action: function (e, dt, node, config) {
                        app.controllers.on_btn_getData_click();
                    },
                });
            },

            button_mcpreport: function (init) {
                init.button().add(0, {
                    extend: "pageLength",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_page_length" },
                });

                init.button().add(2, {
                    extend: "selectAll",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_select_all" },
                    text:
                        '<span class="d-none d-sm-block">Select all</span>' +
                        '<span class="d-block d-sm-none"><i class="fas fa-check-square fa-lg"></i></span>',
                });

                init.button().add(3, {
                    extend: "selectNone",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_select_none" },
                    text:
                        '<span class="d-none d-sm-block">Deselect all</span>' +
                        '<span class="d-block d-sm-none"><i class="far fa-check-square fa-lg"></i></span>',
                });

                init.button().add(5, {
                    extend: "copy",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_copy" },
                    text: '<i class="fas fa-copy fa-lg"></i>',
                });

                init.button().add(6, {
                    extend: "csv",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_csv" },
                    text: '<i class="fas fa-file-csv text-info fa-lg"></i>',
                });

                init.button().add(7, {
                    extend: "excel",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_excel" },
                    text: '<i class="fas fa-file-excel text-success fa-lg"></i>',
                    exportOptions: {
                        orthogonal: "myExport",
                    },
                });

                init.button().add(8, {
                    extend: "pdf",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_pdf" },
                    text: '<i class="fas fa-file-pdf text-danger fa-lg"></i>',
                });

                init.button().add(9, {
                    extend: "print",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_print" },
                    text: '<i class="fas fa-print text-primary fa-lg"></i>',
                });

                init.button().add(10, {
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "dt_btn_setting" },
                    text:
                        '<i class="fas fa-cogs text-secondary fa-lg"></i>',
                    action: function (e, dt, node, config) {
                        $("#modal_setting_dt").modal("show");
                    },
                });
            },

            buttonDefaultAndCustom: function (init, btn) {
                init.button().add(0, {
                    extend: "pageLength",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_page_length" },
                });

                init.button().add(2, {
                    extend: "selectAll",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_select_all" },
                    text:
                        '<span class="d-none d-sm-block">Select all</span>' +
                        '<span class="d-block d-sm-none"><i class="fas fa-check-square fa-lg"></i></span>',
                });

                init.button().add(3, {
                    extend: "selectNone",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_select_none" },
                    text:
                        '<span class="d-none d-sm-block">Deselect all</span>' +
                        '<span class="d-block d-sm-none"><i class="far fa-check-square fa-lg"></i></span>',
                });

                init.button().add(5, {
                    extend: "copy",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_copy" },
                    text: '<i class="fas fa-copy fa-lg"></i>',
                });

                init.button().add(6, {
                    extend: "csv",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_csv" },
                    text: '<i class="fas fa-file-csv text-info fa-lg"></i>',
                });

                init.button().add(7, {
                    extend: "excel",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_excel" },
                    text: '<i class="fas fa-file-excel text-success fa-lg"></i>',
                    exportOptions: {
                        orthogonal: "myExport",
                    },
                });

                init.button().add(8, {
                    extend: "pdf",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_pdf" },
                    text: '<i class="fas fa-file-pdf text-danger fa-lg"></i>',
                });

                init.button().add(9, {
                    extend: "print",
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "btn_print" },
                    text: '<i class="fas fa-print text-primary fa-lg"></i>',
                });

                init.button().add(10, {
                    className: "py-1 dt-btn-ummu",
                    attr: { id: "dt_btn_setting" },
                    text:
                        '<i class="fas fa-cogs text-secondary fa-lg"></i>',
                    action: function (e, dt, node, config) {
                        $("#modal_setting_dt").modal("show");
                    },
                });

                if (btn && btn.includes("btn_get_data") == true) {
                    init.button().add(11, {
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "dt_btn_getData" },
                        text: 'Get Data',
                        action: function (e, dt, node, config) {
                            app.controllers.on_btn_getData_click();
                        },
                    });
                }

                if (btn && btn.includes("btn_insert") == true) {
                    init.button().add(12, {
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "dt_btn_insert" },
                        text: 'Insert',
                        action: function (e, dt, node, config) {
                            console.log("btn insert ok")
                            // app.controllers.on_btn_getData_click();
                        },
                    });
                }

                if (btn && btn.includes("btn_new") == true) {
                    init.button().add(13, {
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "dt_btn_new"},
                        text: 'New',
                        action: function (e, dt, node, config) {
                            console.log("btn new ok")
                            app.controllers.on_dtBtnNew_click();
                        },
                    });
                }
            },

            buttonAllCustom: function (init, btn) {
                if (btn && btn.includes("btn_page_length") == true) {
                    init.button().add(0, {
                        extend: "pageLength",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_page_length" },
                    });
                }

                if (btn && btn.includes("btn_select_all") == true) {
                    init.button().add(2, {
                        extend: "selectAll",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_select_all" },
                        text:
                            '<span class="d-none d-sm-block">Select all</span>' +
                            '<span class="d-block d-sm-none"><i class="fas fa-check-square fa-lg"></i></span>',
                    });
                }

                if (btn && btn.includes("btn_select_none") == true) {
                    init.button().add(3, {
                        extend: "selectNone",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_select_none" },
                        text:
                            '<span class="d-none d-sm-block">Deselect all</span>' +
                            '<span class="d-block d-sm-none"><i class="far fa-check-square fa-lg"></i></span>',
                    });
                }

                if (btn && btn.includes("btn_copy") == true) {
                    init.button().add(5, {
                        extend: "copy",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_copy" },
                        text: '<i class="fas fa-copy fa-lg"></i>',
                    });
                }

                if (btn && btn.includes("btn_csv") == true) {
                    init.button().add(6, {
                        extend: "csv",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_csv" },
                        text: '<i class="fas fa-file-csv text-info fa-lg"></i>',
                    });
                }

                if (btn && btn.includes("btn_excel") == true) {
                    init.button().add(7, {
                        extend: "excel",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_excel" },
                        text: '<i class="fas fa-file-excel text-success fa-lg"></i>',
                        exportOptions: {
                            orthogonal: "myExport",
                        },
                    });
                }

                if (btn && btn.includes("btn_pdf") == true) {
                    init.button().add(8, {
                        extend: "pdf",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_pdf" },
                        text: '<i class="fas fa-file-pdf text-danger fa-lg"></i>',
                    });
                }

                if (btn && btn.includes("btn_print") == true) {
                    init.button().add(9, {
                        extend: "print",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_print" },
                        text: '<i class="fas fa-print text-primary fa-lg"></i>',
                    });
                }

                if (btn && btn.includes("btn_setting") == true) {
                    init.button().add(10, {
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "dt_btn_setting" },
                        text:
                            '<i class="fas fa-cogs text-secondary fa-lg"></i>',
                        action: function (e, dt, node, config) {
                            $("#modal_setting_dt").modal("show");
                        },
                    });
                }

                if (btn && btn.includes("btn_get_data") == true) {
                    init.button().add(11, {
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "dt_btn_getData" },
                        text: 'Get Data',
                        action: function (e, dt, node, config) {
                            // var tableId = dt.table().node().id;
                            // var tableId = $(dt.table().node()).attr('id');
                            // var tableId = dt.settings()[0].sTableId;
                            app.controllers.on_btn_getData_click(e, dt, node, config);
                        },
                    });
                }

                if (btn && btn.includes("btn_insert") == true) {
                    init.button().add(12, {
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "dt_btn_insert" },
                        text: 'Insert',
                        action: function (e, dt, node, config) {
                            // app.controllers.on_btn_getData_click();
                            console.log("btn insert ok")
                        },
                    });
                }

                if (btn && btn.includes("btn_new") == true) {
                    init.button().add(13, {
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "dt_btn_new"},
                        text: 'New',
                        action: function (e, dt, node, config) {
                            console.log("btn new ok")
                            app.controllers.on_dtBtnNew_click();
                        },
                    });
                }
            },

            table_sm: function(st) {
                if (st == true) {
                    $("#v_dataTable").addClass("table-sm text-sm");
                }else{
                    $("#v_dataTable").removeClass("table-sm text-sm");
                }
            },

            column: {
                //
            },
        },

        button: {
            crud: function () {
                table.button("#dt_btn_new").disable();
                table.button("#dt_btn_edit").disable();
                table.button("#dt_btn_release").disable();
                table.button("#dt_btn_delete").disable();
                table.button("#dt_btn_approve").disable();
                table.button("#dt_btn_pending").disable();
                table.button("#dt_btn_reject").disable();

                var count_selc = $ummu.dt.select.count();
                if (count_selc == 1) {
                    var rows = $ummu.dt.select.data();
                    var row = rows[0];

                    $ummu.vars.id = row.id;
                    $ummu.vars.row = row;
                } else if (count_selc > 1) {
                    var rows = $ummu.dt.select.data();

                    $ummu.vars.rows = rows;
                } else {
                    $ummu.vars.id = null;
                    $ummu.vars.ids = null;
                    $ummu.vars.row = null;
                    $ummu.vars.rows = null;
                }

                var text = $ummu.vars.crud;
                var tab = $ummu.vars.nav_tab;
                var nav_tab_id = $ummu.vars.nav_tab_id;
                if (text != "" || text != 0 || text != null) {
                    var crud = text.split(",");
                } else {
                    var crud = "";
                }

                if (crud) {
                    if (crud[0] == 1) {
                        if (count_selc < 1) {
                            table.button("#dt_btn_new").enable();
                        }
                    }

                    if (crud[2] == 1) {
                        if (count_selc == 1) {
                            table.button("#dt_btn_edit").enable();
                        } else if (count_selc > 1) {
                            table.button("#dt_btn_edit").disable();
                        } else {
                            table.button("#dt_btn_edit").disable();
                        }
                    }

                    if (crud[3] == 1) {
                        if (count_selc > 0) {
                            table.button("#dt_btn_delete").enable();
                        } else {
                            table.button("#dt_btn_delete").disable();
                        }
                    }

                    if ($ummu.vars.module_kode == "") {
                        if (nav_tab_id == "nav-released-tab") {
                            if ($ummu.dt.select.count() > 0) {
                                table.button("#dt_btn_approve").enable();
                                table.button("#dt_btn_reject").enable();
                                table.button("#dt_btn_delete").enable();
                            }
                        }
                    }

                    if ($ummu.vars.module_kode == "she_hazard_report") {
                        table.button("#dt_btn_new").enable();
                        table.button("#dt_btn_edit").disable();
                        table.button("#dt_btn_release").disable();
                        table.button("#dt_btn_delete").disable();
                        table.button("#dt_btn_approve").disable();
                        table.button("#dt_btn_pending").disable();
                        table.button("#dt_btn_reject").disable();

                        // /**
                        // * crud[0] = create
                        // * crud[1] = read all
                        // * crud[2] = update
                        // * crud[3] = delete
                        // * crud[4] = admin*/

                        // /**
                        // * jika tab Not Release atau Rejected List active */
                        if (nav_tab_id == "nav-notrelease-tab" || nav_tab_id == "nav-rejected-tab") {
                            if ($ummu.dt.select.count() > 0) {
                                table.button("#dt_btn_release").enable();

                                if (crud[3] == 1) {
                                    table.button("#dt_btn_delete").enable();
                                }
                            }

                            if ($ummu.dt.select.count() == 1) {
                                table.button("#dt_btn_edit").enable();
                            }
                        }

                        // /**
                        // * Jika tab Released List active */
                        if (nav_tab_id == "nav-released-tab") {
                            // /**
                            // * pada tab Released List, dokument tidak bisa dilakukan Edit, Release dan Delete */
                            if (crud[4] == 1) {
                                if ($ummu.dt.select.count() > 0) {
                                    table.button("#dt_btn_approve").enable();
                                    table.button("#dt_btn_reject").enable();
                                }
                            }
                        }
                    }

                    if ($ummu.vars.module_kode == "hcm_applicants") {
                        table.button("#dt_btn_new").enable();
                        table.button("#dt_btn_edit").disable();
                        table.button("#dt_btn_release").disable();
                        table.button("#dt_btn_delete").disable();
                        table.button("#dt_btn_approve").disable();
                        table.button("#dt_btn_pending").disable();
                        table.button("#dt_btn_reject").disable();

                        // /**
                        // * crud[0] = create
                        // * crud[1] = read all
                        // * crud[2] = update
                        // * crud[3] = delete
                        // * crud[4] = admin*/
                        // /**

                        // /**
                        // * Jika tab Released List active */
                        if (
                            nav_tab_id == null ||
                            nav_tab_id == "" ||
                            nav_tab_id == "nav-released-tab"
                        ) {
                            // /**
                            // * pada tab Released List, dokument bisa diapprove dan direject */
                            if (crud[4] == 1) {
                                if ($ummu.dt.select.count() > 0) {
                                    table.button("#dt_btn_approve").enable();
                                    table.button("#dt_btn_reject").enable();
                                }
                            }
                        }
                    }
                } else {
                    if (count_selc == 0) {
                        $ummu.vars.id = null;
                        $ummu.vars.ids = null;
                        table.button("#dt_btn_new").enable();
                        table.button("#dt_btn_edit").disable();
                        table.button("#dt_btn_delete").disable();
                    }

                    if (count_selc == 1) {
                        var rows = $ummu.dt.select.data();
                        $ummu.vars.row = rows[0];
                        $ummu.vars.id = rows[0].id;
                        table.button("#dt_btn_new").disable();
                        table.button("#dt_btn_edit").enable();
                        table.button("#dt_btn_delete").enable();
                    }

                    if (count_selc > 1) {
                        var rows = $ummu.dt.select.data();
                        table.button("#dt_btn_new").disable();
                        table.button("#dt_btn_edit").disable();
                        table.button("#dt_btn_delete").enable();
                    }
                }

            },

            crud2: function () {
                table.button("#dt_btn_edit").disable();
                table.button("#dt_btn_delete").disable();

                var count_selc = $ummu.dt.select.count();

                if (count_selc == 0) {
                    $ummu.vars.id = null;
                    $ummu.vars.ids = null;
                    table.button("#dt_btn_new").enable();
                    table.button("#dt_btn_edit").disable();
                    table.button("#dt_btn_delete").disable();
                }

                if (count_selc == 1) {
                    var rows = $ummu.dt.select.data();
                    $ummu.vars.row = rows[0];
                    $ummu.vars.id = rows[0].id;
                    table.button("#dt_btn_new").disable();
                    table.button("#dt_btn_edit").enable();
                    table.button("#dt_btn_delete").enable();
                }

                if (count_selc > 1) {
                    var rows = $ummu.dt.select.data();
                    table.button("#dt_btn_new").disable();
                    table.button("#dt_btn_edit").disable();
                    table.button("#dt_btn_delete").enable();
                }
            },

            edit: function () {
                if ($ummu.dt.select.count() == 1) {
                    table.button("#dt_btn_edit").enable();
                } else {
                    table.button("#dt_btn_edit").disable();
                }
            },

            trx: function () {
                table.button("#dt_btn_history").disable();
                var count_selc = $ummu.dt.select.count();
                if (count_selc == 1) {
                    var rows = $ummu.dt.select.data();
                    $ummu.vars.id = rows[0].id;
                    table.button("#dt_btn_stock_addition").enable();
                    table.button("#dt_btn_stock_taking").enable();
                    table.button("#dt_btn_history").enable();
                } else {
                    table.button("#dt_btn_stock_addition").disable();
                    table.button("#dt_btn_stock_taking").disable();
                    table.button("#dt_btn_history").disable();
                }
            },

            endis: function () {
                table.button("#dt_btn_new").disable();
                table.button("#dt_btn_edit").disable();
                table.button("#dt_btn_release").disable();
                table.button("#dt_btn_delete").disable();
                table.button("#dt_btn_approve").disable();
                table.button("#dt_btn_pending").disable();
                table.button("#dt_btn_reject").disable();

                var count_selc = $ummu.dt.select.count();
                if (count_selc == 1) {
                    var rows = $ummu.dt.select.data();
                    var row = rows[0];

                    $ummu.vars.id = row.id;
                    $ummu.vars.row = row;
                } else if (count_selc > 1) {
                    var rows = $ummu.dt.select.data();

                    $ummu.vars.rows = rows;
                } else {
                    $ummu.vars.id = null;
                    $ummu.vars.ids = null;
                    $ummu.vars.row = null;
                    $ummu.vars.rows = null;
                }

                var text = $ummu.vars.crud;
                var tab = $ummu.vars.nav_tab;
                var nav_tab_id = $ummu.vars.nav_tab_id;
                if (text) {
                    var crud = text.split(",");
                } else {
                    var crud = "";
                }

                if (crud) {
                    console.log('if crud');
                    if (crud[0] == 1) {
                        if (count_selc < 1) {
                            table.button("#dt_btn_new").enable();
                        }
                    }

                    if (crud[2] == 1) {
                        if (count_selc == 1) {
                            table.button("#dt_btn_edit").enable();
                        } else if (count_selc > 1) {
                            table.button("#dt_btn_edit").disable();
                        } else {
                            table.button("#dt_btn_edit").disable();
                        }
                    }

                    if (crud[3] == 1) {
                        if (count_selc > 0) {
                            table.button("#dt_btn_delete").enable();
                        } else {
                            table.button("#dt_btn_delete").disable();
                        }
                    }

                    if ($ummu.vars.module_kode == "") {
                        if (nav_tab_id == "nav-released-tab") {
                            if ($ummu.dt.select.count() > 0) {
                                table.button("#dt_btn_approve").enable();
                                table.button("#dt_btn_reject").enable();
                                table.button("#dt_btn_delete").enable();
                            }
                        }
                    }

                    if ($ummu.vars.module_kode == "she_hazard_report") {
                        table.button("#dt_btn_new").enable();
                        table.button("#dt_btn_edit").disable();
                        table.button("#dt_btn_release").disable();
                        table.button("#dt_btn_delete").disable();
                        table.button("#dt_btn_approve").disable();
                        table.button("#dt_btn_pending").disable();
                        table.button("#dt_btn_reject").disable();

                        // /**
                        // * crud[0] = create
                        // * crud[1] = read all
                        // * crud[2] = update
                        // * crud[3] = delete
                        // * crud[4] = admin*/

                        // /**
                        // * jika tab Not Release atau Rejected List active */
                        if (nav_tab_id == "nav-notrelease-tab" || nav_tab_id == "nav-rejected-tab") {
                            if ($ummu.dt.select.count() > 0) {
                                table.button("#dt_btn_release").enable();

                                if (crud[3] == 1) {
                                    table.button("#dt_btn_delete").enable();
                                }
                            }

                            if ($ummu.dt.select.count() == 1) {
                                table.button("#dt_btn_edit").enable();
                            }
                        }

                        // /**
                        // * Jika tab Released List active */
                        if (nav_tab_id == "nav-released-tab") {
                            // /**
                            // * pada tab Released List, dokument tidak bisa dilakukan Edit, Release dan Delete */
                            if (crud[4] == 1) {
                                if ($ummu.dt.select.count() > 0) {
                                    table.button("#dt_btn_approve").enable();
                                    table.button("#dt_btn_reject").enable();
                                }
                            }
                        }
                    }

                    if ($ummu.vars.module_kode == "hcm_applicants") {
                        table.button("#dt_btn_new").enable();
                        table.button("#dt_btn_edit").disable();
                        table.button("#dt_btn_release").disable();
                        table.button("#dt_btn_delete").disable();
                        table.button("#dt_btn_approve").disable();
                        table.button("#dt_btn_pending").disable();
                        table.button("#dt_btn_reject").disable();

                        // /**
                        // * crud[0] = create
                        // * crud[1] = read all
                        // * crud[2] = update
                        // * crud[3] = delete
                        // * crud[4] = admin*/
                        // /**

                        // /**
                        // * Jika tab Released List active */
                        if (
                            nav_tab_id == null ||
                            nav_tab_id == "" ||
                            nav_tab_id == "nav-released-tab"
                        ) {
                            // /**
                            // * pada tab Released List, dokument bisa diapprove dan direject */
                            if (crud[4] == 1) {
                                if ($ummu.dt.select.count() > 0) {
                                    table.button("#dt_btn_approve").enable();
                                    table.button("#dt_btn_reject").enable();
                                }
                            }
                        }
                    }
                } else {
                    console.log('if not crud set')
                    if (count_selc == 0) {
                        $ummu.vars.id = null;
                        $ummu.vars.ids = null;
                        table.button("#dt_btn_new").enable();
                        table.button("#dt_btn_edit").disable();
                        table.button("#dt_btn_delete").disable();
                    }

                    if (count_selc == 1) {
                        var rows = $ummu.dt.select.data();
                        $ummu.vars.row = rows[0];
                        $ummu.vars.id = rows[0].id;
                        table.button("#dt_btn_new").disable();
                        table.button("#dt_btn_edit").enable();
                        table.button("#dt_btn_delete").enable();
                    }

                    if (count_selc > 1) {
                        var rows = $ummu.dt.select.data();
                        table.button("#dt_btn_new").disable();
                        table.button("#dt_btn_edit").disable();
                        table.button("#dt_btn_delete").enable();
                    }
                }
            },
        },

        select: {
            load: function (v) {
                if (v == '2') {
                    console.log('dt.select.load v2');
                    table.on("select", function (e, dt, type, indexes) {
                        console.log("table select.")
                        $ummu.dt.button.endis();
                    });

                    table.on("deselect", function (e, dt, type, indexes) {
                        console.log("table deselect.")
                        $ummu.dt.button.endis();
                    });
                } else {
                    table.on("click", "tbody tr td:first-child", function () {
                        console.log("table click td:first-child.")
                        $ummu.dt.button.crud();
                        $ummu.dt.button.trx();
                    });

                    table.on("dblclick", "tbody tr", function () {
                    });

                    table.on("select", function (e, dt, type, indexes) {
                        console.log("table select.")
                        $ummu.dt.button.crud();
                        $ummu.dt.button.trx();
                    });

                    table.on("deselect", function (e, dt, type, indexes) {
                        console.log("table deselect.")
                        $ummu.dt.button.crud();
                        $ummu.dt.button.trx();
                    });
                }
            },

            count: function () {
                return table.rows({ selected: true }).count();
            },

            data: function () {
                return table.rows({ selected: true }).data();
            },

            getRow: function (tbName) {
                return tbName.row({ selected: true }).data();
            },
        },

        v2: {
            load: function () {
                $ummu.dt.v2.var_id();
                $ummu.dt.v2.button.crud();

                table.on("click", "tbody tr td:first-child", function () {
                    console.log("table click first-child td.");
                    $ummu.dt.v2.var_id();
                    $ummu.dt.v2.button.crud();
                });

                table.on("dblclick", "tbody tr", function () {
                    console.log("table dblclick on tr.")
                    var row = table.row(this).data();
                    $ummu.vars.id = row.id;
                    app.config.routes.dt_tbody_tr_dblclick(row);
                });

                table.on("select", function (e, dt, type, indexes) {
                    $ummu.dt.v2.var_id();
                    $ummu.dt.v2.button.crud();
                });

                table.on("deselect", function (e, dt, type, indexes) {
                    $ummu.dt.v2.var_id();
                    $ummu.dt.v2.button.crud();
                });

                table.on("mouseenter", "td", function () {
                    let colIdx = table.cell(this).index().column;
                    table
                        .cells()
                        .nodes()
                        .each((el) => el.classList.remove("highlight"));

                    table
                        .column(colIdx)
                        .nodes()
                        .each((el) => el.classList.add("highlight"));
                });
            },

            select: {
                load: function () {
                    table.on("click", "tbody tr td:first-child", function () {
                        $ummu.dt.v2.button.crud();
                        $ummu.dt.v2.button.trx();
                    });

                    table.on("dblclick", "tbody tr", function () {
                    });

                    table.on("select", function (e, dt, type, indexes) {
                        console.log("table select.")
                        $ummu.dt.v2.button.crud2();
                        $ummu.dt.v2.button.trx();
                    });

                    table.on("deselect", function (e, dt, type, indexes) {
                        console.log("table deselect.")
                        $ummu.dt.v2.button.crud();
                        $ummu.dt.v2.button.trx();
                    });
                },

                count: function () {
                    return table.rows({ selected: true }).count();
                },

                data: function () {
                    return table.rows({ selected: true }).data();
                },

                getRow: function (tbName) {
                    return tbName.row({ selected: true }).data();
                },
            },

            button: {
                crud: function () {
                    table.button("#dt_btn_new").disable();
                    table.button("#dt_btn_edit").disable();
                    table.button("#dt_btn_release").disable();
                    table.button("#dt_btn_delete").disable();
                    table.button("#dt_btn_approve").disable();
                    table.button("#dt_btn_pending").disable();
                    table.button("#dt_btn_reject").disable();

                    var count_selc = $ummu.dt.select.count();
                    if (count_selc == 1) {
                        var rows = $ummu.dt.select.data();
                        $ummu.vars.id = rows[0].id;
                    } else if (count_selc > 1) {
                        var rows = $ummu.dt.select.data();
                    } else {
                        $ummu.vars.id = null;
                        $ummu.vars.ids = null;
                    }

                    var text = $ummu.vars.crud;
                    var tab = $ummu.vars.nav_tab;
                    var nav_tab_id = $ummu.vars.nav_tab_id;
                    if (text != "" || text != 0 || text != null) {
                        var crud = text.split(",");
                    } else {
                        var crud = "";
                    }

                    if (crud) {
                        if (crud[0] == 1) {
                            if (count_selc < 1) {
                                table.button("#dt_btn_new").enable();
                            }
                        }

                        if (crud[2] == 1) {
                            if (count_selc == 1) {
                                table.button("#dt_btn_edit").enable();
                            } else if (count_selc > 1) {
                                table.button("#dt_btn_edit").disable();
                            } else {
                                table.button("#dt_btn_edit").disable();
                            }
                        }

                        if (crud[3] == 1) {
                            if (count_selc > 0) {
                                table.button("#dt_btn_delete").enable();
                            } else {
                                table.button("#dt_btn_delete").disable();
                            }
                        }

                        if ($ummu.vars.module_kode == "") {
                            if (nav_tab_id == "nav-released-tab") {
                                if ($ummu.dt.select.count() > 0) {
                                    table.button("#dt_btn_approve").enable();
                                    table.button("#dt_btn_reject").enable();
                                    table.button("#dt_btn_delete").enable();
                                }
                            }
                        }

                        if ($ummu.vars.module_kode == "she_hazard_report") {
                            table.button("#dt_btn_new").enable();
                            table.button("#dt_btn_edit").disable();
                            table.button("#dt_btn_release").disable();
                            table.button("#dt_btn_delete").disable();
                            table.button("#dt_btn_approve").disable();
                            table.button("#dt_btn_pending").disable();
                            table.button("#dt_btn_reject").disable();

                            // /**
                            // * crud[0] = create
                            // * crud[1] = read all
                            // * crud[2] = update
                            // * crud[3] = delete
                            // * crud[4] = admin*/

                            // /**
                            // * jika tab Not Release atau Rejected List active */
                            if (nav_tab_id == "nav-notrelease-tab" || nav_tab_id == "nav-rejected-tab") {
                                if ($ummu.dt.select.count() > 0) {
                                    table.button("#dt_btn_release").enable();

                                    if (crud[3] == 1) {
                                        table.button("#dt_btn_delete").enable();
                                    }
                                }

                                if ($ummu.dt.select.count() == 1) {
                                    table.button("#dt_btn_edit").enable();
                                }
                            }

                            // /**
                            // * Jika tab Released List active */
                            if (nav_tab_id == "nav-released-tab") {
                                // /**
                                // * pada tab Released List, dokument tidak bisa dilakukan Edit, Release dan Delete */
                                if (crud[4] == 1) {
                                    if ($ummu.dt.select.count() > 0) {
                                        table.button("#dt_btn_approve").enable();
                                        table.button("#dt_btn_reject").enable();
                                    }
                                }
                            }
                        }

                        if ($ummu.vars.module_kode == "hcm_applicants") {
                            table.button("#dt_btn_new").enable();
                            table.button("#dt_btn_edit").disable();
                            table.button("#dt_btn_release").disable();
                            table.button("#dt_btn_delete").disable();
                            table.button("#dt_btn_approve").disable();
                            table.button("#dt_btn_pending").disable();
                            table.button("#dt_btn_reject").disable();

                            // /**
                            // * crud[0] = create
                            // * crud[1] = read all
                            // * crud[2] = update
                            // * crud[3] = delete
                            // * crud[4] = admin*/
                            // /**

                            // /**
                            // * Jika tab Released List active */
                            if (
                                nav_tab_id == null ||
                                nav_tab_id == "" ||
                                nav_tab_id == "nav-released-tab"
                            ) {
                                // /**
                                // * pada tab Released List, dokument bisa diapprove dan direject */
                                if (crud[4] == 1) {
                                    if ($ummu.dt.select.count() > 0) {
                                        table.button("#dt_btn_approve").enable();
                                        table.button("#dt_btn_reject").enable();
                                    }
                                }
                            }
                        }
                    }
                },

                crud2: function () {
                    table.button("#dt_btn_edit").disable();
                    table.button("#dt_btn_delete").disable();

                    var count_selc = $ummu.dt.select.count();

                    if (count_selc == 0) {
                        $ummu.vars.id = null;
                        $ummu.vars.ids = null;
                        table.button("#dt_btn_new").enable();
                        table.button("#dt_btn_edit").disable();
                        table.button("#dt_btn_delete").disable();
                    }

                    if (count_selc == 1) {
                        var rows = $ummu.dt.select.data();
                        $ummu.vars.row = rows[0];
                        $ummu.vars.id = rows[0].id;
                        table.button("#dt_btn_new").disable();
                        table.button("#dt_btn_edit").enable();
                        table.button("#dt_btn_delete").enable();
                    }

                    if (count_selc > 1) {
                        var rows = $ummu.dt.select.data();
                        table.button("#dt_btn_new").disable();
                        table.button("#dt_btn_edit").disable();
                        table.button("#dt_btn_delete").enable();
                    }
                },

                edit: function () {
                    if ($ummu.dt.select.count() == 1) {
                        table.button("#dt_btn_edit").enable();
                    } else {
                        table.button("#dt_btn_edit").disable();
                    }
                },

                trx: function () {
                    table.button("#dt_btn_history").disable();

                    var count_selc = $ummu.dt.select.count();
                    if (count_selc == 1) {
                        var rows = $ummu.dt.select.data();
                        $ummu.vars.id = rows[0].id;
                        table.button("#dt_btn_stock_addition").enable();
                        table.button("#dt_btn_stock_taking").enable();
                        table.button("#dt_btn_history").enable();
                    } else {
                        table.button("#dt_btn_stock_addition").disable();
                        table.button("#dt_btn_stock_taking").disable();
                        table.button("#dt_btn_history").disable();
                    }
                },
            },

            after_cud: function () {
                $ummu.views.button.dt.showhide1();
                $("#text_loader").html("");
            },

            var_id: function () {
                var count_selc = $ummu.dt.select.count();

                if (count_selc == 1) {
                    var rows = $ummu.dt.select.data();
                    $ummu.vars.id = rows[0].id;
                    $ummu.vars.ids = null;
                }

                if (count_selc > 1) {
                    var rows = $ummu.dt.select.data();
                    $ummu.vars.id = null;
                }

                if (count_selc == 0) {
                    $ummu.vars.id = null;
                    $ummu.vars.ids = null;
                }
            },

            layout: {
                button0: function (btn) {
                    table.button().add(0, {
                        extend: "pageLength",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_page_length" },
                    });

                    if (btn && btn.includes("btn_reload") == true) {
                        table.button().add(1, {
                            text:
                                '<span class="d-none d-sm-block"><i class="fas fa-sync-alt"></i> Reload</span>' +
                                '<span class="d-block d-sm-none"><i class="fas fa-sync-alt"></i></span>',
                            attr: { id: "btn_reload" },
                            className: "btn-showall-color py-1 dt-btn-ummu",
                            action: function (e, dt, node, config) {
                                table.ajax.reload(function () {
                                    $ummu.dt.button.crud();
                                    $ummu.dt.button.trx();
                                });
                            },
                        });
                    }

                    if (btn && btn.includes("btn_select_all") == true) {
                        table.button().add(2, {
                            extend: "selectAll",
                            className: "py-1 dt-btn-ummu",
                            attr: { id: "btn_select_all" },
                            text:
                                '<span class="d-none d-sm-block">Select all</span>' +
                                '<span class="d-block d-sm-none"><i class="fas fa-check-square fa-lg"></i></span>',
                        });
                    }

                    if (btn && btn.includes("btn_select_none") == true) {
                        table.button().add(3, {
                            extend: "selectNone",
                            className: "py-1 dt-btn-ummu",
                            attr: { id: "btn_select_none" },
                            text:
                                '<span class="d-none d-sm-block">Deselect all</span>' +
                                '<span class="d-block d-sm-none"><i class="far fa-check-square fa-lg"></i></span>',
                        });
                    }

                    if (btn && btn.includes("btn_filter") == true) {
                        table.button().add(4, {
                            className: "py-1 dt-btn-ummu",
                            attr: { id: "dt_btn_filter" },
                            text:
                                '<span class="d-none d-sm-block"><i class="far fa-filter"></i> Filter</span>' +
                                '<span class="d-block d-sm-none"><i class="far fa-filter fa-lg"></i></span>',
                            action: function (e, dt, node, config) {
                                $("#modal_filter").modal("show");
                            },
                        });
                    }

                    if (btn && btn.includes("btn_copy") == true) {
                        table.button().add(5, {
                            extend: "copy",
                            className: "py-1 dt-btn-ummu",
                            attr: { id: "btn_copy" },
                            text: '<i class="fas fa-copy fa-lg"></i>',
                        });
                    }

                    if (btn && btn.includes("btn_csv") == true) {
                        table.button().add(6, {
                            extend: "csv",
                            className: "py-1 dt-btn-ummu",
                            attr: { id: "btn_csv" },
                            text: '<i class="fas fa-file-csv text-info fa-lg"></i>',
                        });
                    }

                    if (btn && btn.includes("btn_excel") == true) {
                        table.button().add(7, {
                            extend: "excel",
                            className: "py-1 dt-btn-ummu",
                            attr: { id: "btn_excel" },
                            text: '<i class="fas fa-file-excel text-success fa-lg"></i>',
                            exportOptions: {
                                orthogonal: "myExport",
                            },
                        });
                    }

                    if (btn && btn.includes("btn_pdf") == true) {
                        table.button().add(8, {
                            extend: "pdf",
                            className: "py-1 dt-btn-ummu",
                            attr: { id: "btn_pdf" },
                            text: '<i class="fas fa-file-pdf text-danger fa-lg"></i>',
                        });
                    }

                    if (btn && btn.includes("btn_print") == true) {
                        table.button().add(9, {
                            extend: "print",
                            className: "py-1 dt-btn-ummu",
                            attr: { id: "btn_print" },
                            text: '<i class="fas fa-print text-primary fa-lg"></i>',
                        });
                    }
                },

                button: function (btn) {
                    table.button().add(0, {
                        extend: "pageLength",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_page_length" },
                    });

                    table.button().add(1, {
                        text:
                            '<span class="d-none d-sm-block"><i class="fas fa-sync-alt"></i> Reload</span>' +
                            '<span class="d-block d-sm-none"><i class="fas fa-sync-alt"></i></span>',
                        attr: { id: "btn_reload" },
                        className: "btn-showall-color py-1 dt-btn-ummu",
                        action: function (e, dt, node, config) {
                            table.ajax.reload(function () {
                                $ummu.dt.button.crud();
                                $ummu.dt.button.trx();
                            });
                        },
                    });

                    if (btn && btn.includes("btn_select_all") == true) {
                        table.button().add(2, {
                            extend: "selectAll",
                            className: "py-1 dt-btn-ummu",
                            attr: { id: "btn_select_all" },
                            text:
                                '<span class="d-none d-sm-block">Select all</span>' +
                                '<span class="d-block d-sm-none"><i class="fas fa-check-square fa-lg"></i></span>',
                        });
                    }

                    if (btn && btn.includes("btn_select_none") == true) {
                        table.button().add(3, {
                            extend: "selectNone",
                            className: "py-1 dt-btn-ummu",
                            attr: { id: "btn_select_none" },
                            text:
                                '<span class="d-none d-sm-block">Deselect all</span>' +
                                '<span class="d-block d-sm-none"><i class="far fa-check-square fa-lg"></i></span>',
                        });
                    }

                    table.button().add(4, {
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "dt_btn_filter" },
                        text:
                            '<span class="d-none d-sm-block"><i class="far fa-filter"></i> Filter</span>' +
                            '<span class="d-block d-sm-none"><i class="far fa-filter fa-lg"></i></span>',
                        action: function (e, dt, node, config) {
                            $("#modal_filter").modal("show");
                        },
                    });

                    table.button().add(5, {
                        extend: "copy",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_copy" },
                        text: '<i class="fas fa-copy fa-lg"></i>',
                    });

                    table.button().add(6, {
                        extend: "csv",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_csv" },
                        text: '<i class="fas fa-file-csv text-info fa-lg"></i>',
                    });

                    table.button().add(7, {
                        extend: "excel",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_excel" },
                        text: '<i class="fas fa-file-excel text-success fa-lg"></i>',
                        exportOptions: {
                            orthogonal: "myExport",
                        },
                    });

                    table.button().add(8, {
                        extend: "pdf",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_pdf" },
                        text: '<i class="fas fa-file-pdf text-danger fa-lg"></i>',
                    });

                    table.button().add(9, {
                        extend: "print",
                        className: "py-1 dt-btn-ummu",
                        attr: { id: "btn_print" },
                        text: '<i class="fas fa-print text-primary fa-lg"></i>',
                    });
                },

                button_crud: function (crud) {
                    if (crud) {
                        if (crud.includes("new") == true) {
                            table
                                .button()
                                .add(10, {
                                    text: '<i class="fas fa-plus text-primary"></i> New',
                                    attr: { id: "dt_btn_new" },
                                    className:
                                        "btn-showall-color hidden collapse py-1 dt-btn-ummu for-user",
                                    action: function (e, dt, node, config) {
                                        $ummu.vars.action = "new";
                                        app.controllers.new();
                                    },
                                })
                                .disable();
                        }

                        if (crud.includes("edit") == true) {
                            table
                                .button()
                                .add(11, {
                                    text: '<i class="fas fa-edit"></i> Edit',
                                    attr: { id: "dt_btn_edit" },
                                    className:
                                        "btn-showall-color hidden collapse py-1 dt-btn-ummu for-user",
                                    action: function (e, dt, node, config) {
                                        var rows = $ummu.dt.select.data();
                                        $ummu.vars.row = rows[0];
                                        $ummu.vars.action = "edit";
                                        app.controllers.edit(rows[0]);
                                    },
                                })
                                .disable();
                        }

                        if (crud.includes("delete") == true) {
                            table
                                .button()
                                .add(12, {
                                    text: '<i class="fas fa-trash-alt text-danger"></i> Delete',
                                    attr: { id: "dt_btn_delete" },
                                    className:
                                        "btn-showall-color hidden collapse py-1 dt-btn-ummu for-user",
                                    action: function (e, dt, node, config) {
                                        var rows = $ummu.dt.select.data();
                                        $ummu.vars.rows = rows;
                                        $ummu.vars.row = rows[0];
                                        $ummu.vars.action = "delete";
                                        $("#modal_delete_confirm").modal("show");
                                    },
                                })
                                .disable();
                        }

                        if (crud.includes("delete2") == true) {
                            table
                                .button()
                                .add(12, {
                                    text: '<i class="fas fa-trash-alt text-danger"></i> Delete',
                                    attr: { id: "dt_btn_delete" },
                                    className:
                                        "btn-showall-color hidden collapse py-1 dt-btn-ummu for-user",
                                    action: function (e, dt, node, config) {
                                        var rows = $ummu.dt.select.data();
                                        $ummu.vars.rows = rows;
                                        $ummu.vars.row = rows[0];
                                        $ummu.vars.action = "delete2";
                                        app.controllers.delete(rows[0]);
                                    },
                                })
                                .disable();
                        }

                        if (crud.includes("import") == true) {
                            table
                                .button()
                                .add(13, {
                                    text: '<i class="fas fa-file-excel text-success"></i> Import',
                                    attr: { id: "dt_btn_import" },
                                    className: "btn-showall-color hidden collapse py-1 dt-btn-ummuz for-userz",
                                    action: function (e, dt, node, config) {
                                        $ummu.vars.action = "import";
                                        app.controllers.import();
                                    },
                                })
                                .disable();
                        }
                    }
                },

                button_status: function (status) {
                    if (status) {
                        if (status.includes("release") == true) {
                            table
                                .button()
                                .add(13, {
                                    text: '<i class="fas fa-share text-primary"></i> Release',
                                    attr: { id: "dt_btn_release" },
                                    className: "py-1 dt-btn-ummu for-user",
                                    action: function (e, dt, node, config) {
                                        var rows = $ummu.dt.select.data();
                                        $ummu.vars.rows = rows;
                                        $("#modal_release_confirm").modal("show");
                                    },
                                })
                                .disable();
                        }

                        if (status.includes("approve") == true) {
                            table
                                .button()
                                .add(14, {
                                    text: '<i class="fas fa-check text-success"></i> Approve',
                                    attr: { id: "dt_btn_approve" },
                                    className: "py-1 dt-btn-ummu dt-action",
                                    action: function (e, dt, node, config) {
                                        var rows = $ummu.dt.select.data();
                                        $ummu.vars.rows = rows;
                                        $ummu.vars.is_row = false;
                                        $("#modal_approve_confirm").modal("show");
                                    },
                                })
                                .disable();
                        }

                        if (status.includes("pending") == true) {
                            table
                                .button()
                                .add(15, {
                                    text: '<i class="fal fa-business-time text-warning"></i> Pending',
                                    attr: { id: "dt_btn_pending" },
                                    className: "py-1 dt-btn-ummu dt-action",
                                    action: function (e, dt, node, config) {
                                        var rows = $ummu.dt.select.data();
                                        $ummu.vars.rows = rows;
                                        $("#modal_pending_confirm").modal("show");
                                    },
                                })
                                .disable();
                        }

                        if (status.includes("reject") == true) {
                            table
                                .button()
                                .add(16, {
                                    text: '<i class="fas fa-times text-danger"></i> Reject',
                                    attr: { id: "dt_btn_reject" },
                                    className: "py-1 dt-btn-ummu dt-action",
                                    action: function (e, dt, node, config) {
                                        var rows = $ummu.dt.select.data();
                                        $ummu.vars.rows = rows;
                                        $ummu.vars.is_row = false;
                                        $("#modal_reject_confirm").modal("show");
                                    },
                                })
                                .disable();
                        }
                    }
                },

                button_trx: function (trx) {
                    if (trx) {
                        if (trx.includes("add") == true) {
                            table
                                .button()
                                .add(17, {
                                    text: '<i class="fas fa-file-plus text-primary"></i> Add',
                                    attr: { id: "dt_btn_add" },
                                    className: "py-1 dt-btn-ummu for-user",
                                    action: function (e, dt, node, config) {
                                        var rows = $ummu.dt.select.data();
                                        $ummu.vars.row = rows[0];
                                        $ummu.vars.action = "add";
                                        app.controllers.add(rows[0]);
                                    },
                                })
                                .disable();
                        }

                        if (trx.includes("stock_addition") == true) {
                            table
                                .button()
                                .add(18, {
                                    text: '<i class="fal fa-folder-plus fa-lg text-primary"></i> Stock Addition',
                                    attr: { id: "dt_btn_stock_addition" },
                                    className: "py-1 dt-btn-ummu for-user",
                                    action: function (e, dt, node, config) {
                                        var rows = $ummu.dt.select.data();
                                        $ummu.vars.row = rows[0];
                                        $ummu.vars.action = "addition";
                                        app.controllers.stock_addition(rows[0]);
                                    },
                                })
                                .disable();
                        }

                        if (trx.includes("stock_taking") == true) {
                            table
                                .button()
                                .add(19, {
                                    text: '<i class="fal fa-folder-minus fa-lg text-danger"></i> Stock Taking',
                                    attr: { id: "dt_btn_stock_taking" },
                                    className: "py-1 dt-btn-ummu for-user",
                                    action: function (e, dt, node, config) {
                                        var rows = $ummu.dt.select.data();
                                        $ummu.vars.row = rows[0];
                                        $ummu.vars.action = "taking";
                                        app.controllers.stock_taking(rows[0]);
                                    },
                                })
                                .disable();
                        }

                        if (trx.includes("history") == true) {
                            table
                                .button()
                                .add(20, {
                                    text: '<i class="far fa-file-medical-alt fa-lg"></i> History',
                                    attr: { id: "dt_btn_history" },
                                    className: "py-1 dt-btn-ummu for-user",
                                    action: function (e, dt, node, config) {
                                        var rows = $ummu.dt.select.data();
                                        $ummu.vars.row = rows[0];
                                        $ummu.vars.action = "get";
                                        app.controllers.history(rows[0]);
                                    },
                                })
                                .disable();
                        }
                    }
                },

                column: {
                },
            },
        },

        events: {
            initSitePorject_onClick: function () {
                if ($ummu.dt.init_sitePorject !== null) {
                    $ummu.dt.init_sitePorject.on("click", "tbody tr td:nth-child(1)", function () {
                        var row = $ummu.dt.init_sitePorject.row(this).data();
                        console.log(row);
                        $("#ummu_site_project_input")
                            .val(row.region_name)
                            .attr("data-kode", row.region_code);
                        $("#modal_list_datatable").modal("hide");
                        $ummu.vars.listData.selectKode = row.region_code;
                    });
                }
            }
        },

        columns: {
            show_hourly_ob_monitoring_config_columns: function (data) {
                let columns = [
                    { data: null },
                    { data: "unit_loader" },
                    { data: "model_no" },
                    { data: "loc_name" },
                    { data: "tot_Rit", class: "text-right" },
                    { data: "bcm_tot", class: "text-right" },
                    { data: "distance_tot", class: "text-right" },

                    { data: "rit_07", class: "text-right" },
                    { data: "bcm_07", class: "text-right" },
                    { data: "distance_07", class: "text-right" },
                    { data: "unit_tot07", class: "text-right" },

                    { data: "rit_08", class: "text-right" },
                    { data: "bcm_08", class: "text-right" },
                    { data: "distance_08", class: "text-right" },
                    { data: "unit_tot08", class: "text-right" },

                    { data: "rit_09", class: "text-right" },
                    { data: "bcm_09", class: "text-right" },
                    { data: "distance_09", class: "text-right" },
                    { data: "unit_tot09", class: "text-right" },

                    { data: "rit_10", class: "text-right" },
                    { data: "bcm_10", class: "text-right" },
                    { data: "distance_10", class: "text-right" },
                    { data: "unit_tot10", class: "text-right" },

                    { data: "rit_11", class: "text-right" },
                    { data: "bcm_11", class: "text-right" },
                    { data: "distance_11", class: "text-right" },
                    { data: "unit_tot11", class: "text-right" },

                    { data: "rit_12", class: "text-right" },
                    { data: "bcm_12", class: "text-right" },
                    { data: "distance_12", class: "text-right" },
                    { data: "unit_tot12", class: "text-right" },

                    { data: "rit_13", class: "text-right" },
                    { data: "bcm_13", class: "text-right" },
                    { data: "distance_13", class: "text-right" },
                    { data: "unit_tot13", class: "text-right" },

                    { data: "rit_14", class: "text-right" },
                    { data: "bcm_14", class: "text-right" },
                    { data: "distance_14", class: "text-right" },
                    { data: "unit_tot14", class: "text-right" },

                    { data: "rit_15", class: "text-right" },
                    { data: "bcm_15", class: "text-right" },
                    { data: "distance_15", class: "text-right" },
                    { data: "unit_tot15", class: "text-right" },

                    { data: "rit_16", class: "text-right" },
                    { data: "bcm_16", class: "text-right" },
                    { data: "distance_16", class: "text-right" },
                    { data: "unit_tot16", class: "text-right" },

                    { data: "rit_17", class: "text-right" },
                    { data: "bcm_17", class: "text-right" },
                    { data: "distance_17", class: "text-right" },
                    { data: "unit_tot17", class: "text-right" },

                    { data: "rit_18", class: "text-right" },
                    { data: "bcm_18", class: "text-right" },
                    { data: "distance_18", class: "text-right" },
                    { data: "unit_tot18", class: "text-right" },

                    { data: "rit_19", class: "text-right" },
                    { data: "bcm_19", class: "text-right" },
                    { data: "distance_19", class: "text-right" },
                    { data: "unit_tot19", class: "text-right" },

                    { data: "rit_20", class: "text-right" },
                    { data: "bcm_20", class: "text-right" },
                    { data: "distance_20", class: "text-right" },
                    { data: "unit_tot20", class: "text-right" },

                    { data: "rit_21", class: "text-right" },
                    { data: "bcm_21", class: "text-right" },
                    { data: "distance_21", class: "text-right" },
                    { data: "unit_tot21", class: "text-right" },

                    { data: "rit_22", class: "text-right" },
                    { data: "bcm_22", class: "text-right" },
                    { data: "distance_22", class: "text-right" },
                    { data: "unit_tot22", class: "text-right" },

                    { data: "rit_23", class: "text-right" },
                    { data: "bcm_23", class: "text-right" },
                    { data: "distance_23", class: "text-right" },
                    { data: "unit_tot23", class: "text-right" },

                    { data: "rit_24", class: "text-right" },
                    { data: "bcm_24", class: "text-right" },
                    { data: "distance_24", class: "text-right" },
                    { data: "unit_tot24", class: "text-right" },

                    { data: "rit_01", class: "text-right" },
                    { data: "bcm_01", class: "text-right" },
                    { data: "distance_01", class: "text-right" },
                    { data: "unit_tot01", class: "text-right" },

                    { data: "rit_02", class: "text-right" },
                    { data: "bcm_02", class: "text-right" },
                    { data: "distance_02", class: "text-right" },
                    { data: "unit_tot02", class: "text-right" },

                    { data: "rit_03", class: "text-right" },
                    { data: "bcm_03", class: "text-right" },
                    { data: "distance_03", class: "text-right" },
                    { data: "unit_tot03", class: "text-right" },

                    { data: "rit_04", class: "text-right" },
                    { data: "bcm_04", class: "text-right" },
                    { data: "distance_04", class: "text-right" },
                    { data: "unit_tot04", class: "text-right" },

                    { data: "rit_05", class: "text-right" },
                    { data: "bcm_05", class: "text-right" },
                    { data: "distance_05", class: "text-right" },
                    { data: "unit_tot05", class: "text-right" },

                    { data: "rit_06", class: "text-right" },
                    { data: "bcm_06", class: "text-right" },
                    { data: "distance_06", class: "text-right" },
                    { data: "unit_tot06", class: "text-right" },

                    { data: "cat_name" },
                ];
                return columns;
            },
        },

        clients: {
            init: null,
            
            create: function () {
                $ummu.dt.clients.init = new DataTable(
                    $tbListDataID,
                    $ummu.dt.clients.config()
                );

                $ummu.dt.clients.init.on('xhr', function () {
                    var response = $ummu.dt.clients.init.ajax.json();
                    if (response.status == true) {
                        localStorage.setItem('clients', JSON.stringify(response));
                    }
                });
            },

            config: function () {
                return {
                    ajax: {
                        dataSrc: "rows",
                        url: $ummu.vars.page_url + "show_clients",
                        data: function (d) {
                            // d.myKey = "myValue";
                            // d.custom = $('#myInput').val();
                            // d.release = [0];
                            // etc
                        },
                    },
                    retrieve: true,
                    processing: true,
                    // serverSide: true,
                    responsive: true,
                    keys: true,
                    deferLoading: 57,
                    lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                    layout: {
                        topStart: {
                            buttons: [
                                {
                                    extend: "pageLength",
                                    className: "py-1 dt-btn-ummu",
                                    attr: { id: "btn_page_length" },
                                },
                                {
                                    text: '<i class="fas fa-sync-alt"></i>',
                                    attr: { id: "btn_reload" },
                                    className: "btn-showall-color py-1 dt-btn-ummu",
                                    action: function (e, dt, node, config) {
                                        $ummu.dt.clients.init.ajax.reload();
                                    },
                                },
                            ],
                        },
                    },
                    order: [[0, "desc"]],
                    scrollCollapse: true,
                    scrollX: true,
                    scrollY: 500,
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
                        { title: "Name", data: "name" },
                    ],
                    drawCallback: function (data, callback, settings) {
                        var api = this.api();
                    },
                };
            },

            onClick: function () {
                if ($ummu.dt.clients.init !== null) {
                    $ummu.dt.clients.init.off("click").on("click", "tbody tr td:nth-child(1)", function() {
                        var row = $ummu.dt.clients.init.row(this).data();
                        // console.log(row);

                        $("#client").val(row.name).attr("data-id", row.id);
                        $ummu.vars.listData.selectKode = row.id;

                        $("#modal_listData").modal("hide");
                    });
                }
            }
        },

        tugboat: {
            init: null,
            func: "show_tugboat",
            
            create: function () {
                $ummu.dt.tugboat.init = new DataTable(
                    $tbListDataID,
                    $ummu.dt.tugboat.config()
                );

                $ummu.dt.tugboat.init.on('xhr', function () {
                    var response = $ummu.dt.tugboat.init.ajax.json();
                    if (response.status == true) {
                        localStorage.setItem('tugboat', JSON.stringify(response));
                    }
                });
            },

            config: function () {
                return {
                    ajax: {
                        dataSrc: "rows",
                        url: $ummu.vars.page_url + $ummu.dt.tugboat.func,
                        data: function (d) {
                            // d.myKey = "myValue";
                            // d.custom = $('#myInput').val();
                            // d.release = [0];
                            // etc
                        },
                    },
                    retrieve: true,
                    processing: true,
                    // serverSide: true,
                    responsive: true,
                    keys: true,
                    deferLoading: 57,
                    lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                    layout: {
                        topStart: {
                            buttons: [
                                {
                                    extend: "pageLength",
                                    className: "py-1 dt-btn-ummu",
                                    attr: { id: "btn_page_length" },
                                },
                                {
                                    text: '<i class="fas fa-sync-alt"></i>',
                                    attr: { id: "btn_reload" },
                                    className: "btn-showall-color py-1 dt-btn-ummu",
                                    action: function (e, dt, node, config) {
                                        $ummu.dt.tugboat.init.ajax.reload();
                                    },
                                },
                            ],
                        },
                    },
                    order: [[0, "desc"]],
                    scrollCollapse: true,
                    scrollX: true,
                    scrollY: 500,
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
                        { title: "Name", data: "name" },
                    ],
                    drawCallback: function (data, callback, settings) {
                        var api = this.api();
                    },
                };
            },

            onClick: function () {
                if ($ummu.dt.tugboat.init !== null) {
                    $ummu.dt.tugboat.init.off("click").on("click", "tbody tr td:nth-child(1)", function() {
                        var row = $ummu.dt.tugboat.init.row(this).data();
                        // console.log(row);

                        $("#tugboat").val(row.name).attr("data-id", row.id);
                        $ummu.vars.listData.selectKode = row.id;

                        if (typeof app.controllers.on_click_tbody_trtd_child_tugboat !== "undefined") {
                            console.log('function app.controllers.on_click_tbody_trtd_child_tugboat is OK.');
                            app.controllers.on_click_tbody_trtd_child_tugboat(row);
                        } else {
                            console.log('plese create function app.controllers.on_click_tbody_trtd_child_tugboat.');
                        }

                        $("#modal_listData").modal("hide");
                    });
                }
            }
        },

        barge: {
            init: null,
            
            create: function () {
                $ummu.dt.barge.init = new DataTable(
                    $tbListDataID,
                    $ummu.dt.barge.config()
                );

                $ummu.dt.barge.init.on('xhr', function () {
                    var response = $ummu.dt.barge.init.ajax.json();
                    if (response.status == true) {
                        localStorage.setItem('barge', JSON.stringify(response));
                    }
                });
            },

            config: function () {
                return {
                    ajax: {
                        dataSrc: "rows",
                        url: $ummu.vars.page_url + "show_barge",
                        data: function (d) {
                            // d.myKey = "myValue";
                            // d.custom = $('#myInput').val();
                            // d.release = [0];
                            // etc
                        },
                    },
                    retrieve: true,
                    processing: true,
                    // serverSide: true,
                    responsive: true,
                    keys: true,
                    deferLoading: 57,
                    lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                    layout: {
                        topStart: {
                            buttons: [
                                {
                                    extend: "pageLength",
                                    className: "py-1 dt-btn-ummu",
                                    attr: { id: "btn_page_length" },
                                },
                                {
                                    text: '<i class="fas fa-sync-alt"></i>',
                                    attr: { id: "btn_reload" },
                                    className: "btn-showall-color py-1 dt-btn-ummu",
                                    action: function (e, dt, node, config) {
                                        $ummu.dt.barge.init.ajax.reload();
                                    },
                                },
                            ],
                        },
                    },
                    order: [[0, "desc"]],
                    scrollCollapse: true,
                    scrollX: true,
                    scrollY: 500,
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
                        { title: "Name", data: "name" },
                    ],
                    drawCallback: function (data, callback, settings) {
                        var api = this.api();
                    },
                };
            },

            onClick: function () {
                if ($ummu.dt.barge.init !== null) {
                    $ummu.dt.barge.init.off("click").on("click", "tbody tr td:nth-child(1)", function() {
                        var row = $ummu.dt.barge.init.row(this).data();
                        // console.log(row);

                        $("#barge").val(row.name).attr("data-id", row.id);
                        $ummu.vars.listData.selectKode = row.id;

                        $("#modal_listData").modal("hide");
                    });
                }
            }
        },

        uom: {
            init: null,
            
            create: function () {
                $ummu.dt.uom.init = new DataTable(
                    $tbListDataID,
                    $ummu.dt.uom.config()
                );

                $ummu.dt.uom.init.on('xhr', function () {
                    var response = $ummu.dt.uom.init.ajax.json();
                    if (response.status == true) {
                        localStorage.setItem('uom', JSON.stringify(response));
                    }
                });
            },

            config: function () {
                return {
                    ajax: {
                        dataSrc: "rows",
                        url: $ummu.vars.page_url + "show_uom",
                        data: function (d) {
                            // d.myKey = "myValue";
                            // d.custom = $('#myInput').val();
                            // d.release = [0];
                            // etc
                        },
                    },
                    retrieve: true,
                    processing: true,
                    // serverSide: true,
                    responsive: true,
                    keys: true,
                    deferLoading: 57,
                    lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                    layout: {
                        topStart: {
                            buttons: [
                                {
                                    extend: "pageLength",
                                    className: "py-1 dt-btn-ummu",
                                    attr: { id: "btn_page_length" },
                                },
                                {
                                    text: '<i class="fas fa-sync-alt"></i>',
                                    attr: { id: "btn_reload" },
                                    className: "btn-showall-color py-1 dt-btn-ummu",
                                    action: function (e, dt, node, config) {
                                        $ummu.dt.uom.init.ajax.reload();
                                    },
                                },
                            ],
                        },
                    },
                    order: [[0, "desc"]],
                    scrollCollapse: true,
                    scrollX: true,
                    scrollY: 500,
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
                        { title: "Kode", data: "kode" },
                        { title: "Name", data: "name" },
                    ],
                    drawCallback: function (data, callback, settings) {
                        var api = this.api();
                    },
                };
            },

            onClick: function () {
                if ($ummu.dt.uom.init !== null) {
                    $ummu.dt.uom.init.off("click").on("click", "tbody tr td:nth-child(1)", function() {
                        var row = $ummu.dt.uom.init.row(this).data();
                        // console.log(row);

                        $("#uom").val(row.kode).attr("data-id", row.id);
                        $ummu.vars.listData.selectKode = row.id;

                        $("#modal_listData").modal("hide");
                    });
                }
            }
        },

        shippingInstruction: {
            init: null,
            
            create: function () {
                $ummu.dt.shippingInstruction.init = new DataTable(
                    $tbListDataID,
                    $ummu.dt.shippingInstruction.config()
                );

                $ummu.dt.shippingInstruction.init.on('xhr', function () {
                    var response = $ummu.dt.shippingInstruction.init.ajax.json();
                    if (response.status == true) {
                        localStorage.setItem('shippingInstruction', JSON.stringify(response));
                    }
                });
            },

            config: function () {
                return {
                    ajax: {
                        dataSrc: "rows",
                        url: $ummu.vars.page_url + "show_si",
                        data: function (d) {
                            // d.myKey = "myValue";
                            // d.custom = $('#myInput').val();
                            // d.release = [0];
                            // etc
                        },
                    },
                    retrieve: true,
                    processing: true,
                    // serverSide: true,
                    responsive: true,
                    keys: true,
                    deferLoading: 57,
                    lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                    layout: {
                        topStart: {
                            buttons: [
                                {
                                    extend: "pageLength",
                                    className: "py-1 dt-btn-ummu",
                                    attr: { id: "btn_page_length" },
                                },
                                {
                                    text: '<i class="fas fa-sync-alt"></i>',
                                    attr: { id: "btn_reload" },
                                    className: "btn-showall-color py-1 dt-btn-ummu",
                                    action: function (e, dt, node, config) {
                                        $ummu.dt.shippingInstruction.init.ajax.reload();
                                    },
                                },
                            ],
                        },
                    },
                    order: [[0, "desc"]],
                    scrollCollapse: true,
                    scrollX: true,
                    scrollY: 500,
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
                        { title: "Number of SI", data: "number" },
                        { title: "Shipper", data: "client_name" },
                    ],
                    drawCallback: function (data, callback, settings) {
                        var api = this.api();
                    },
                };
            },

            onClick: function () {
                if ($ummu.dt.shippingInstruction.init !== null) {
                    $ummu.dt.shippingInstruction.init.off("click").on("click", "tbody tr td:nth-child(1)", function() {
                        var row = $ummu.dt.shippingInstruction.init.row(this).data();
                        // console.log(row);

                        $("#shipment").val(row.number).attr("data-id", row.id);
                        $ummu.vars.listData.selectKode = row.id;

                        $("#modal_listData").modal("hide");
                        
                        if (typeof app.controllers.on_click_tbody_trtd_child1 !== "undefined") {
                            console.log('function app.controllers.on_click_tbody_trtd_child1 is OK.');
                            app.controllers.on_click_tbody_trtd_child1(row);
                        } else {
                            console.log('plese create function app.controllers.on_click_tbody_trtd_child1.');
                        }
                    });
                }
            }
        },

        spal: {
            init: null,
            
            create: function () {
                $ummu.dt.spal.init = new DataTable(
                    $tbListDataID,
                    $ummu.dt.spal.config()
                );

                $ummu.dt.spal.init.on('xhr', function () {
                    var response = $ummu.dt.spal.init.ajax.json();
                    if (response.status == true) {
                        localStorage.setItem('spal', JSON.stringify(response));
                    }
                });
            },

            config: function () {
                return {
                    ajax: {
                        dataSrc: "rows",
                        url: $ummu.vars.page_url + "show_spal",
                        data: function (d) {
                            // d.myKey = "myValue";
                            // d.custom = $('#myInput').val();
                            // d.release = [0];
                            // etc
                        },
                    },
                    retrieve: true,
                    processing: true,
                    // serverSide: true,
                    responsive: true,
                    keys: true,
                    deferLoading: 57,
                    lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                    layout: {
                        topStart: {
                            buttons: [
                                {
                                    extend: "pageLength",
                                    className: "py-1 dt-btn-ummu",
                                    attr: { id: "btn_page_length" },
                                },
                                {
                                    text: '<i class="fas fa-sync-alt"></i>',
                                    attr: { id: "btn_reload" },
                                    className: "btn-showall-color py-1 dt-btn-ummu",
                                    action: function (e, dt, node, config) {
                                        $ummu.dt.spal.init.ajax.reload();
                                    },
                                },
                            ],
                        },
                    },
                    order: [[0, "desc"]],
                    scrollCollapse: true,
                    scrollX: true,
                    scrollY: 500,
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
                        { title: "Nomor Surat Perjanjian", data: "number" },
                        { title: "Client", data: "client_name" },
                    ],
                    drawCallback: function (data, callback, settings) {
                        var api = this.api();
                    },
                };
            },

            onClick: function () {
                if ($ummu.dt.spal.init !== null) {
                    $ummu.dt.spal.init.off("click").on("click", "tbody tr td:nth-child(1)", function() {
                        var row = $ummu.dt.spal.init.row(this).data();
                        // console.log(row);

                        $("#spal").val(row.number).attr("data-id", row.id);
                        $ummu.vars.listData.selectKode = row.id;

                        $("#modal_listData").modal("hide");
                        
                        if (typeof app.controllers.on_click_tbody_trtd_child_spal !== "undefined") {
                            console.log('function app.controllers.on_click_tbody_trtd_child_spal is OK.');
                            app.controllers.on_click_tbody_trtd_child_spal(row);
                        } else {
                            console.log('plese create function app.controllers.on_click_tbody_trtd_child_spal.');
                        }
                    });
                }
            }
        },

        dept: {
            init: null,
            
            create: function () {
                $ummu.dt.dept.init = new DataTable(
                    $tbListDataID,
                    $ummu.dt.dept.config()
                );

                $ummu.dt.dept.init.on('xhr', function () {
                    var response = $ummu.dt.dept.init.ajax.json();
                    if (response.status == true) {
                        localStorage.setItem('dept', JSON.stringify(response));
                    }
                });
            },

            config: function () {
                return {
                    ajax: {
                        dataSrc: "rows",
                        url: $ummu.vars.page_url + "show_dept",
                        data: function (d) {
                            // d.myKey = "myValue";
                            // d.custom = $('#myInput').val();
                            // d.release = [0];
                            // etc
                        },
                    },
                    retrieve: true,
                    processing: true,
                    // serverSide: true,
                    responsive: true,
                    keys: true,
                    deferLoading: 57,
                    lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                    layout: {
                        topStart: {
                            buttons: [
                                {
                                    extend: "pageLength",
                                    className: "py-1 dt-btn-ummu",
                                    attr: { id: "btn_page_length" },
                                },
                                {
                                    text: '<i class="fas fa-sync-alt"></i>',
                                    attr: { id: "btn_reload" },
                                    className: "btn-showall-color py-1 dt-btn-ummu",
                                    action: function (e, dt, node, config) {
                                        $ummu.dt.dept.init.ajax.reload();
                                    },
                                },
                            ],
                        },
                    },
                    order: [[0, "desc"]],
                    scrollCollapse: true,
                    scrollX: true,
                    scrollY: 500,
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
                        { title: "Name", data: "name" },
                    ],
                    drawCallback: function (data, callback, settings) {
                        var api = this.api();
                    },
                };
            },

            onClick: function () {
                if ($ummu.dt.dept.init !== null) {
                    $ummu.dt.dept.init.off("click").on("click", "tbody tr td:nth-child(1)", function() {
                        var row = $ummu.dt.dept.init.row(this).data();
                        // console.log(row);

                        // $("#dept").val(row.name).attr("data-id", row.id);
                        // $ummu.vars.listData.selectKode = row.id;

                        $("#modal_listData").modal("hide");
                        
                        if (typeof app.controllers.on_click_tbody_trtd_child_spal !== "undefined") {
                            console.log('function app.controllers.on_click_tbody_trtd_child_spal is OK.');
                            app.controllers.on_click_tbody_trtd_child_dept(row);
                        } else {
                            console.log('plese create function app.controllers.on_click_tbody_trtd_child_spal.');
                        }
                    });
                }
            }
        },

        ijo: {
            init: null,
            
            create: function () {
                $ummu.dt.ijo.init = new DataTable(
                    $tbListDataID,
                    $ummu.dt.ijo.config()
                );

                $ummu.dt.ijo.init.on('xhr', function () {
                    var response = $ummu.dt.ijo.init.ajax.json();
                    if (response.status == true) {
                        localStorage.setItem('ijo', JSON.stringify(response));
                    }
                });
            },

            config: function () {
                return {
                    ajax: {
                        dataSrc: "rows",
                        url: $ummu.vars.page_url + "show_ijo",
                        data: function (d) {
                            // d.myKey = "myValue";
                            // d.custom = $('#myInput').val();
                            // d.release = [0];
                            // etc
                        },
                    },
                    retrieve: true,
                    processing: true,
                    // serverSide: true,
                    responsive: true,
                    keys: true,
                    deferLoading: 57,
                    lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                    layout: {
                        topStart: {
                            buttons: [
                                {
                                    extend: "pageLength",
                                    className: "py-1 dt-btn-ummu",
                                    attr: { id: "btn_page_length" },
                                },
                                {
                                    text: '<i class="fas fa-sync-alt"></i>',
                                    attr: { id: "btn_reload" },
                                    className: "btn-showall-color py-1 dt-btn-ummu",
                                    action: function (e, dt, node, config) {
                                        $ummu.dt.ijo.init.ajax.reload();
                                    },
                                },
                            ],
                        },
                    },
                    order: [[0, "desc"]],
                    scrollCollapse: true,
                    scrollX: true,
                    scrollY: 500,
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
                        { title: "Nomor IJO", data: "number" },
                        { title: "Client", data: "client_name" },
                    ],
                    drawCallback: function (data, callback, settings) {
                        var api = this.api();
                    },
                };
            },

            onClick: function () {
                if ($ummu.dt.ijo.init !== null) {
                    $ummu.dt.ijo.init.off("click").on("click", "tbody tr td:nth-child(1)", function() {
                        var row = $ummu.dt.ijo.init.row(this).data();
                        // console.log(row);

                        // $("#ijo").val(row.name).attr("data-id", row.id);
                        // $ummu.vars.listData.selectKode = row.id;

                        $("#modal_listData").modal("hide");
                        
                        if (typeof app.controllers.on_click_tbody_trtd_child_ijo !== "undefined") {
                            console.log('function app.controllers.on_click_tbody_trtd_child_ijo is OK.');
                            app.controllers.on_click_tbody_trtd_child_ijo(row);
                        } else {
                            console.log('plese create function app.controllers.on_click_tbody_trtd_child_ijo.');
                        }
                    });
                }
            }
        },

        crew: {
            init: null,

            create: function () {
                $ummu.dt.crew.init = new DataTable(
                    $tbListDataID,
                    $ummu.dt.crew.config()
                );

                $ummu.dt.crew.init.on('xhr', function () {
                    var response = $ummu.dt.crew.init.ajax.json();
                    if (response.status == true) {
                        localStorage.setItem('crew', JSON.stringify(response));
                    }
                });
            },

            config: function () {
                return {
                    ajax: {
                        dataSrc: "rows",
                        url: $ummu.vars.page_url + "crew",
                        data: function (d) {
                            // d.myKey = "myValue";
                            // d.custom = $('#myInput').val();
                            // d.release = [0];
                            // etc
                        },
                    },
                    retrieve: true,
                    processing: true,
                    // serverSide: true,
                    responsive: true,
                    keys: true,
                    deferLoading: 57,
                    lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                    layout: {
                        topStart: {
                            buttons: [
                                {
                                    extend: "pageLength",
                                    className: "py-1 dt-btn-ummu",
                                    attr: { id: "btn_page_length" },
                                },
                                {
                                    text: '<i class="fas fa-sync-alt"></i>',
                                    attr: { id: "btn_reload" },
                                    className: "btn-showall-color py-1 dt-btn-ummu",
                                    action: function (e, dt, node, config) {
                                        $ummu.dt.crew.init.ajax.reload();
                                    },
                                },
                            ],
                        },
                    },
                    order: [[0, "desc"]],
                    scrollCollapse: true,
                    scrollX: true,
                    scrollY: 500,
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
                        { title: "Name", data: "name" },
                        { title: "Site", data: "site_project_name" },
                    ],
                    drawCallback: function (data, callback, settings) {
                        var api = this.api();
                    },
                };
            },

            onClick: function () {
                if ($ummu.dt.crew.init !== null) {
                    $ummu.dt.crew.init.off("click").on("click", "tbody tr td:nth-child(1)", function() {
                        var row = $ummu.dt.crew.init.row(this).data();
                        // console.log(row);

                        // $("#crew").val(row.name).attr("data-id", row.id);
                        // $ummu.vars.listData.selectKode = row.id;

                        $("#modal_listData").modal("hide");
                        
                        if (typeof app.controllers.on_click_tbody_trtd_child_crew !== "undefined") {
                            console.log('function app.controllers.on_click_tbody_trtd_child_crew is OK.');
                            app.controllers.on_click_tbody_trtd_child_crew(row);
                        } else {
                            console.log('plese create function app.controllers.on_click_tbody_trtd_child_crew.');
                        }
                    });
                }
            }
        },

        crew_ranks: {
            init: null,

            create: function () {
                $ummu.dt.crew_ranks.init = new DataTable(
                    $tbListDataID,
                    $ummu.dt.crew_ranks.config()
                );

                $ummu.dt.crew_ranks.init.on('xhr', function () {
                    var response = $ummu.dt.crew_ranks.init.ajax.json();
                    if (response.status == true) {
                        localStorage.setItem('crew_ranks', JSON.stringify(response));
                    }
                });
            },

            config: function () {
                return {
                    ajax: {
                        dataSrc: "rows",
                        url: $ummu.vars.page_url + "crew-ranks",
                        data: function (d) {
                            // d.myKey = "myValue";
                            // d.custom = $('#myInput').val();
                            // d.release = [0];
                            // etc
                        },
                    },
                    retrieve: true,
                    processing: true,
                    // serverSide: true,
                    responsive: true,
                    keys: true,
                    deferLoading: 57,
                    lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                    layout: {
                        topStart: {
                            buttons: [
                                {
                                    extend: "pageLength",
                                    className: "py-1 dt-btn-ummu",
                                    attr: { id: "btn_page_length" },
                                },
                                {
                                    text: '<i class="fas fa-sync-alt"></i>',
                                    attr: { id: "btn_reload" },
                                    className: "btn-showall-color py-1 dt-btn-ummu",
                                    action: function (e, dt, node, config) {
                                        $ummu.dt.crew.init.ajax.reload();
                                    },
                                },
                            ],
                        },
                    },
                    order: [[0, "desc"]],
                    scrollCollapse: true,
                    scrollX: true,
                    scrollY: 500,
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
                        { title: "Code", data: "rank_code" },
                        { title: "Name EN", data: "rank_name_en" },
                        { title: "Name ID", data: "rank_name_id" },
                    ],
                    drawCallback: function (data, callback, settings) {
                        var api = this.api();
                    },
                };
            },

            onClick: function () {
                if ($ummu.dt.crew_ranks.init !== null) {
                    $ummu.dt.crew_ranks.init.off("click").on("click", "tbody tr td:nth-child(1)", function() {
                        var row = $ummu.dt.crew_ranks.init.row(this).data();
                        // console.log(row);

                        $("#crew_ranks").val(row.rank_name_en).attr("data-id", row.id);
                        $ummu.vars.listData.selectKode = row.id;

                        $("#modal_listData").modal("hide");
                        
                        if (typeof app.controllers.on_click_tbody_trtd_child_crewRanks !== "undefined") {
                            console.log('function app.controllers.on_click_tbody_trtd_child_crewRanks is OK.');
                            app.controllers.on_click_tbody_trtd_child_crewRanks(row);
                        } else {
                            console.log('plese create function app.controllers.on_click_tbody_trtd_child_crewRanks.');
                        }
                    });
                }
            }
        },

        country: {
            init: null,
            
            create: function () {
                $ummu.dt.country.init = new DataTable(
                    $tbListDataID,
                    $ummu.dt.country.config()
                );

                $ummu.dt.country.init.on('xhr', function () {
                    var response = $ummu.dt.country.init.ajax.json();
                    if (response.status == true) {
                        localStorage.setItem('country', JSON.stringify(response));
                    }
                });
            },

            config: function () {
                return {
                    ajax: {
                        dataSrc: "rows",
                        url: $ummu.vars.page_url + "show-country",
                        data: function (d) {
                            // d.myKey = "myValue";
                            // d.custom = $('#myInput').val();
                            // d.release = [0];
                            // etc
                        },
                    },
                    retrieve: true,
                    processing: true,
                    // serverSide: true,
                    responsive: true,
                    keys: true,
                    deferLoading: 57,
                    lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                    layout: {
                        topStart: {
                            buttons: [
                                {
                                    extend: "pageLength",
                                    className: "py-1 dt-btn-ummu",
                                    attr: { id: "btn_page_length" },
                                },
                                {
                                    text: '<i class="fas fa-sync-alt"></i>',
                                    attr: { id: "btn_reload" },
                                    className: "btn-showall-color py-1 dt-btn-ummu",
                                    action: function (e, dt, node, config) {
                                        $ummu.dt.country.init.ajax.reload();
                                    },
                                },
                            ],
                        },
                    },
                    order: [[0, "desc"]],
                    scrollCollapse: true,
                    scrollX: true,
                    scrollY: 500,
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
                        { title: "Name", data: "name" },
                        { title: "Region", data: "region" },
                    ],
                    drawCallback: function (data, callback, settings) {
                        var api = this.api();
                    },
                };
            },

            onClick: function () {
                if ($ummu.dt.country.init !== null) {
                    $ummu.dt.country.init.off("click").on("click", "tbody tr td:nth-child(1)", function() {
                        var row = $ummu.dt.country.init.row(this).data();
                        // console.log(row);

                        // $("#country").val(row.name).attr("data-id", row.id);
                        // $ummu.vars.listData.selectKode = row.id;

                        $("#modal_listData").modal("hide");
                        
                        if (typeof app.controllers.on_click_tbody_trtd_child_spal !== "undefined") {
                            console.log('function app.controllers.on_click_tbody_trtd_child_spal is OK.');
                            app.controllers.on_click_tbody_trtd_child_country(row);
                        } else {
                            console.log('plese create function app.controllers.on_click_tbody_trtd_child_spal.');
                        }
                    });
                }
            }
        },

        pelabuhan: {
            init: null,
            
            create: function () {
                $ummu.dt.pelabuhan.init = new DataTable(
                    $tbListDataID,
                    $ummu.dt.pelabuhan.config()
                );

                $ummu.dt.pelabuhan.init.on('xhr', function () {
                    var response = $ummu.dt.pelabuhan.init.ajax.json();
                    if (response.status == true) {
                        localStorage.setItem('pelabuhan', JSON.stringify(response));
                    }
                });
            },

            config: function () {
                return {
                    ajax: {
                        dataSrc: "rows",
                        url: $ummu.vars.page_url + "show-pelabuhan",
                        data: function (d) {
                            // d.myKey = "myValue";
                            // d.custom = $('#myInput').val();
                            // d.release = [0];
                            // etc
                        },
                    },
                    retrieve: true,
                    processing: true,
                    // serverSide: true,
                    responsive: true,
                    keys: true,
                    deferLoading: 57,
                    lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                    layout: {
                        topStart: {
                            buttons: [
                                {
                                    extend: "pageLength",
                                    className: "py-1 dt-btn-ummu",
                                    attr: { id: "btn_page_length" },
                                },
                                {
                                    text: '<i class="fas fa-sync-alt"></i>',
                                    attr: { id: "btn_reload" },
                                    className: "btn-showall-color py-1 dt-btn-ummu",
                                    action: function (e, dt, node, config) {
                                        $ummu.dt.pelabuhan.init.ajax.reload();
                                    },
                                },
                            ],
                        },
                    },
                    order: [[0, "desc"]],
                    scrollCollapse: true,
                    scrollX: true,
                    scrollY: 500,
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
                        { title: "Port Name", data: "name" },
                        { title: "Province", data: "province_name" },
                    ],
                    drawCallback: function (data, callback, settings) {
                        var api = this.api();
                    },
                };
            },

            onClick: function () {
                if ($ummu.dt.pelabuhan.init !== null) {
                    $ummu.dt.pelabuhan.init.off("click").on("click", "tbody tr td:nth-child(1)", function() {
                        var row = $ummu.dt.pelabuhan.init.row(this).data();
                        // console.log(row);

                        // $("#pelabuhan").val(row.name).attr("data-id", row.id);
                        // $ummu.vars.listData.selectKode = row.id;

                        $("#modal_listData").modal("hide");
                        
                        if (typeof app.controllers.on_click_tbody_trtd_child_pelabuhan !== "undefined") {
                            console.log('function app.controllers.on_click_tbody_trtd_child_pelabuhan is OK.');
                            app.controllers.on_click_tbody_trtd_child_pelabuhan(row);
                        } else {
                            console.log('plese create function app.controllers.on_click_tbody_trtd_child_pelabuhan.');
                        }
                    });
                }
            }
        },

        voyage_route2: {
            init: null,
            
            create: function () {
                $ummu.dt.voyage_route2.init = new DataTable(
                    $tbListDataID,
                    $ummu.dt.voyage_route2.config()
                );

                $ummu.dt.voyage_route2.init.on('xhr', function () {
                    var response = $ummu.dt.voyage_route2.init.ajax.json();
                    // if (response.status == true) {
                    //     localStorage.setItem('voyage_route2', JSON.stringify(response));
                    // }
                });
            },

            config: function () {
                return {
                    ajax: {
                        dataSrc: "rows",
                        url: $ummu.vars.page_url + "voyage-route",
                        data: function (d) {
                            // d.myKey = "myValue";
                            // d.custom = $('#myInput').val();
                            // d.release = [0];
                            // etc
                        },
                    },
                    retrieve: true,
                    processing: true,
                    // serverSide: true,
                    responsive: true,
                    keys: true,
                    deferLoading: 57,
                    lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                    layout: {
                        topStart: {
                            buttons: [
                                {
                                    extend: "pageLength",
                                    className: "py-1 dt-btn-ummu",
                                    attr: { id: "btn_page_length" },
                                },
                                {
                                    text: '<i class="fas fa-sync-alt"></i>',
                                    attr: { id: "btn_reload" },
                                    className: "btn-showall-color py-1 dt-btn-ummu",
                                    action: function (e, dt, node, config) {
                                        $ummu.dt.voyage_route2.init.ajax.reload();
                                    },
                                },
                            ],
                        },
                    },
                    order: [[0, "desc"]],
                    scrollCollapse: true,
                    scrollX: true,
                    scrollY: 500,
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
                        { title: "Port Name", data: "name" },
                    ],
                    drawCallback: function (data, callback, settings) {
                        var api = this.api();
                    },
                };
            },

            onClick: function () {
                if ($ummu.dt.voyage_route2.init !== null) {
                    $ummu.dt.voyage_route2.init.off("click").on("click", "tbody tr td:nth-child(1)", function() {
                        var row = $ummu.dt.voyage_route2.init.row(this).data();
                        // console.log(row);

                        // $("#voyage_route2").val(row.name).attr("data-id", row.id);
                        // $ummu.vars.listData.selectKode = row.id;

                        $("#modal_listData").modal("hide");
                        
                        if (typeof app.controllers.on_click_tbody_trtd_child_voyage_route2 !== "undefined") {
                            console.log('function app.controllers.on_click_tbody_trtd_child_voyage_route2 is OK.');
                            app.controllers.on_click_tbody_trtd_child_voyage_route2(row);
                        } else {
                            console.log('plese create function app.controllers.on_click_tbody_trtd_child_voyage_route2.');
                        }
                    });
                }
            }
        },

        ms_category: {
            init: null,
            
            create: function () {
                $ummu.dt.ms_category.init = new DataTable(
                    $tbListDataID,
                    $ummu.dt.ms_category.config()
                );

                $ummu.dt.ms_category.init.on('xhr', function () {
                    var response = $ummu.dt.ms_category.init.ajax.json();
                    if (response.status == true) {
                        localStorage.setItem('ms_category', JSON.stringify(response));
                    }
                });
            },

            config: function () {
                return {
                    ajax: {
                        dataSrc: "rows",
                        url: $ummu.vars.page_url + "category",
                        data: function (d) {
                            // d.myKey = "myValue";
                            // d.custom = $('#myInput').val();
                            // d.release = [0];
                            // etc
                        },
                    },
                    retrieve: true,
                    processing: true,
                    // serverSide: true,
                    responsive: true,
                    keys: true,
                    deferLoading: 57,
                    lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                    layout: {
                        topStart: {
                            buttons: [
                                {
                                    extend: "pageLength",
                                    className: "py-1 dt-btn-ummu",
                                    attr: { id: "btn_page_length" },
                                },
                                {
                                    text: '<i class="fas fa-sync-alt"></i>',
                                    attr: { id: "btn_reload" },
                                    className: "btn-showall-color py-1 dt-btn-ummu",
                                    action: function (e, dt, node, config) {
                                        $ummu.dt.ms_category.init.ajax.reload();
                                    },
                                },
                            ],
                        },
                    },
                    order: [[0, "desc"]],
                    scrollCollapse: true,
                    scrollX: true,
                    scrollY: 500,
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
                        { title: "Kode", data: "kode" },
                        { title: "Category Name", data: "name" },
                    ],
                    drawCallback: function (data, callback, settings) {
                        var api = this.api();
                    },
                };
            },

            onClick: function () {
                if ($ummu.dt.ms_category.init !== null) {
                    $ummu.dt.ms_category.init.off("click").on("click", "tbody tr td:nth-child(1)", function() {
                        var row = $ummu.dt.ms_category.init.row(this).data();
                        // console.log(row);

                        // $("#ms_category").val(row.name).attr("data-id", row.id);
                        // $ummu.vars.listData.selectKode = row.id;

                        $("#modal_listData").modal("hide");
                        
                        if (typeof app.controllers.on_click_tbody_trtd_child_ms_category !== "undefined") {
                            console.log('function app.controllers.on_click_tbody_trtd_child_ms_category is OK.');
                            app.controllers.on_click_tbody_trtd_child_ms_category(row);
                        } else {
                            console.log('plese create function app.controllers.on_click_tbody_trtd_child_ms_category.');
                        }
                    });
                }
            }
        },

        ms_tcode: {
            init: null,
            
            create: function () {
                $ummu.dt.ms_tcode.init = new DataTable(
                    $tbListDataID,
                    $ummu.dt.ms_tcode.config()
                );

                $ummu.dt.ms_tcode.init.on('xhr', function () {
                    var response = $ummu.dt.ms_tcode.init.ajax.json();
                    if (response.status == true) {
                        localStorage.setItem('ms_tcode', JSON.stringify(response));
                    }
                });
            },

            config: function () {
                return {
                    ajax: {
                        dataSrc: "rows",
                        url: $ummu.vars.page_url + "tcode",
                        data: function (d) {
                            // d.myKey = "myValue";
                            // d.custom = $('#myInput').val();
                            // d.release = [0];
                            // etc
                        },
                    },
                    retrieve: true,
                    processing: true,
                    // serverSide: true,
                    responsive: true,
                    keys: true,
                    deferLoading: 57,
                    lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                    layout: {
                        topStart: {
                            buttons: [
                                {
                                    extend: "pageLength",
                                    className: "py-1 dt-btn-ummu",
                                    attr: { id: "btn_page_length" },
                                },
                                {
                                    text: '<i class="fas fa-sync-alt"></i>',
                                    attr: { id: "btn_reload" },
                                    className: "btn-showall-color py-1 dt-btn-ummu",
                                    action: function (e, dt, node, config) {
                                        $ummu.dt.ms_tcode.init.ajax.reload();
                                    },
                                },
                            ],
                        },
                    },
                    order: [[0, "desc"]],
                    scrollCollapse: true,
                    scrollX: true,
                    scrollY: 500,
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
                        { title: "Name", data: "name" },
                    ],
                    drawCallback: function (data, callback, settings) {
                        var api = this.api();
                    },
                };
            },

            onClick: function () {
                if ($ummu.dt.ms_tcode.init !== null) {
                    $ummu.dt.ms_tcode.init.off("click").on("click", "tbody tr td:nth-child(1)", function() {
                        var row = $ummu.dt.ms_tcode.init.row(this).data();
                        // console.log(row);

                        // $("#ms_tcode").val(row.name).attr("data-id", row.id);
                        // $ummu.vars.listData.selectKode = row.id;

                        $("#modal_listData").modal("hide");
                        
                        if (typeof app.controllers.on_click_tbody_trtd_child_ms_tcode !== "undefined") {
                            console.log('function app.controllers.on_click_tbody_trtd_child_ms_tcode is OK.');
                            app.controllers.on_click_tbody_trtd_child_ms_tcode(row);
                        } else {
                            console.log('plese create function app.controllers.on_click_tbody_trtd_child_ms_tcode.');
                        }
                    });
                }
            }
        },

        ms_responsibility: {
            init: null,
            
            create: function () {
                $ummu.dt.ms_responsibility.init = new DataTable(
                    $tbListDataID,
                    $ummu.dt.ms_responsibility.config()
                );

                $ummu.dt.ms_responsibility.init.on('xhr', function () {
                    var response = $ummu.dt.ms_responsibility.init.ajax.json();
                    if (response.status == true) {
                        localStorage.setItem('ms_responsibility', JSON.stringify(response));
                    }
                });
            },

            config: function () {
                return {
                    ajax: {
                        dataSrc: "rows",
                        url: $ummu.vars.page_url + "responsibility",
                        data: function (d) {
                            // d.myKey = "myValue";
                            // d.custom = $('#myInput').val();
                            // d.release = [0];
                            // etc
                        },
                    },
                    retrieve: true,
                    processing: true,
                    // serverSide: true,
                    responsive: true,
                    keys: true,
                    deferLoading: 57,
                    lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                    layout: {
                        topStart: {
                            buttons: [
                                {
                                    extend: "pageLength",
                                    className: "py-1 dt-btn-ummu",
                                    attr: { id: "btn_page_length" },
                                },
                                {
                                    text: '<i class="fas fa-sync-alt"></i>',
                                    attr: { id: "btn_reload" },
                                    className: "btn-showall-color py-1 dt-btn-ummu",
                                    action: function (e, dt, node, config) {
                                        $ummu.dt.ms_responsibility.init.ajax.reload();
                                    },
                                },
                            ],
                        },
                    },
                    order: [[0, "desc"]],
                    scrollCollapse: true,
                    scrollX: true,
                    scrollY: 500,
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
                        { title: "Name", data: "name" },
                    ],
                    drawCallback: function (data, callback, settings) {
                        var api = this.api();
                    },
                };
            },

            onClick: function () {
                if ($ummu.dt.ms_responsibility.init !== null) {
                    $ummu.dt.ms_responsibility.init.off("click").on("click", "tbody tr td:nth-child(1)", function() {
                        var row = $ummu.dt.ms_responsibility.init.row(this).data();
                        // console.log(row);

                        // $("#ms_responsibility").val(row.name).attr("data-id", row.id);
                        // $ummu.vars.listData.selectKode = row.id;

                        $("#modal_listData").modal("hide");
                        
                        if (typeof app.controllers.on_click_tbody_trtd_child_ms_responsibility !== "undefined") {
                            console.log('function app.controllers.on_click_tbody_trtd_child_ms_responsibility is OK.');
                            app.controllers.on_click_tbody_trtd_child_ms_responsibility(row);
                        } else {
                            console.log('plese create function app.controllers.on_click_tbody_trtd_child_ms_responsibility.');
                        }
                    });
                }
            }
        },

        activity_domains: {
            init: null,
            
            create: function () {
                $ummu.dt.activity_domains.init = new DataTable(
                    $tbListDataID,
                    $ummu.dt.activity_domains.config()
                );

                $ummu.dt.activity_domains.init.on('xhr', function () {
                    var response = $ummu.dt.activity_domains.init.ajax.json();
                    if (response.status == true) {
                        localStorage.setItem('activity_domains', JSON.stringify(response));
                    }
                });
            },

            config: function () {
                return {
                    ajax: {
                        dataSrc: "rows",
                        url: $ummu.vars.page_url + "domains",
                        data: function (d) {
                            // d.myKey = "myValue";
                            // d.custom = $('#myInput').val();
                            // d.release = [0];
                            // etc
                        },
                    },
                    retrieve: true,
                    processing: true,
                    // serverSide: true,
                    responsive: true,
                    keys: true,
                    deferLoading: 57,
                    lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                    layout: {
                        topStart: {
                            buttons: [
                                {
                                    extend: "pageLength",
                                    className: "py-1 dt-btn-ummu",
                                    attr: { id: "btn_page_length" },
                                },
                                {
                                    text: '<i class="fas fa-sync-alt"></i>',
                                    attr: { id: "btn_reload" },
                                    className: "btn-showall-color py-1 dt-btn-ummu",
                                    action: function (e, dt, node, config) {
                                        $ummu.dt.activity_domains.init.ajax.reload();
                                    },
                                },
                            ],
                        },
                    },
                    order: [[0, "desc"]],
                    scrollCollapse: true,
                    scrollX: true,
                    scrollY: 500,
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
                        { title: "Name", data: "name" },
                    ],
                    drawCallback: function (data, callback, settings) {
                        var api = this.api();
                    },
                };
            },

            onClick: function () {
                if ($ummu.dt.activity_domains.init !== null) {
                    $ummu.dt.activity_domains.init.off("click").on("click", "tbody tr td:nth-child(1)", function() {
                        var row = $ummu.dt.activity_domains.init.row(this).data();
                        // console.log(row);

                        // $("#activity_domains").val(row.name).attr("data-id", row.id);
                        // $ummu.vars.listData.selectKode = row.id;

                        $("#modal_listData").modal("hide");
                        
                        if (typeof app.controllers.on_click_tbody_trtd_child_activity_domains !== "undefined") {
                            console.log('function app.controllers.on_click_tbody_trtd_child_activity_domains is OK.');
                            app.controllers.on_click_tbody_trtd_child_activity_domains(row);
                        } else {
                            console.log('plese create function app.controllers.on_click_tbody_trtd_child_activity_domains.');
                        }
                    });
                }
            }
        },

        modal_list: {
            // Registry semua module yang terdaftar
            registry: {},

            /**
             * Daftarkan module baru
             * @param {string} key - unique key (mis. "crew_ranks")
             * @param {object} opts - konfigurasi
             */
            register: function (key, opts) {
                if (!this.registry) this.registry = {};
                this.registry[key] = opts || {};
                return this;
            },

            /**
             * Ambil config module
             */
            getConfig: function (key) {
                return this.registry && this.registry[key] ? this.registry[key] : null;
            },

            /**
             * Destroy instance lama
             */
            destroy: function (key) {
                // 1. Hancurkan instance milik key ini (jika ada)
                if ($ummu.dt.init_j[key]) {
                    try { $ummu.dt.init_j[key].destroy(); } catch (e) {}
                    $ummu.dt.init_j[key] = null;
                }

                // 2. Hancurkan instance lain yang masih "nyangkut" di element yang sama
                //    karena DataTable hanya bisa 1 instance per element
                if ($.fn.DataTable.isDataTable($tbListDataID)) {
                    try { $tbListDataID.DataTable().destroy(); } catch (e) {}
                }

                // 3. Reset SEMUA slot init_j yang menunjuk ke element yang sama
                //    (karena hanya 1 DataTable yang boleh aktif di $tbListDataID)
                Object.keys($ummu.dt.init_j).forEach(function (k) {
                    if (k !== key && $ummu.dt.init_j[k]) {
                        try { $ummu.dt.init_j[k].destroy(); } catch (e) {}
                        $ummu.dt.init_j[k] = null;
                    }
                });

                // 4. Bersihkan event lama (semua namespace dtmodal_* + non-namespaced)
                $($tbListDataID)
                    .off('click.dtmodal_' + key)
                    .off('xhr.dtmodal_' + key)
                    .off('click')      // ← hapus semua click handler lain (crew, tugboat, dll)
                    .off('xhr.dt')     // ← hapus semua xhr.dt handler (show_data_link dll)
                    .off('draw.dt')
                    .off('preXhr.dt')
                    .off('error.dt');
            },

            /**
             * Show / open DataTable di modal list
             * @param {string} key - unique key module
             * @param {object} params - optional override (bisa juga untuk param tambahan ajax)
             */
            show: function (key, params) {
                var cfg = this.getConfig(key);

                if (!cfg) {
                    console.error('[modal_list] Module "' + key + '" belum terdaftar. Gunakan $ummu.dt.modal_list.register("' + key + '", {...})');
                    return;
                }

                params = params || {};

                var lcg = localStorage.getItem(key);

                // Reset jika table sebelumnya dipakai module lain
                if ($($tbListDataID).data('init') != key) {
                    // Destroy instance sebelumnya secara menyeluruh
                    var prevKey = $($tbListDataID).data('init');
                    if (prevKey) this.destroy(prevKey);   // ← gunakan prevKey, bukan key
                    this.destroy(key);                     // destroy juga key yang mau dipakai (jaga-jaga)
                    $tbListDataID.empty();
                }

                // ==== BUILD CONFIG ====
                var dataTableConfig = {
                    ajax: {
                        dataSrc: "rows",
                        url: (cfg.url.indexOf('http') === 0 || cfg.url.indexOf($base_url) === 0)
                            ? cfg.url
                            : $ummu.vars.page_url + cfg.url,
                        data: function (d) {
                            // Inject param dari pemanggil
                            if (params && typeof params.ajaxData === "function") {
                                params.ajaxData(d);
                            }
                            if (cfg.ajaxData && typeof cfg.ajaxData === "function") {
                                cfg.ajaxData(d);
                            }
                        },
                    },
                    retrieve: true,
                    processing: true,
                    responsive: true,
                    keys: true,
                    deferLoading: cfg.deferLoading || 57,
                    lengthMenu: cfg.lengthMenu || [10, 50, 100, { label: "All", value: -1 }],
                    layout: {
                        topStart: {
                            buttons: [
                                {
                                    extend: "pageLength",
                                    className: "py-1 dt-btn-ummu",
                                    attr: { id: "btn_page_length" },
                                },
                                {
                                    text: '<i class="fas fa-sync-alt"></i>',
                                    attr: { id: "btn_reload" },
                                    className: "btn-showall-color py-1 dt-btn-ummu",
                                    action: function (e, dt, node, config) {
                                        if ($ummu.dt.init_j[key]) {
                                            $ummu.dt.init_j[key].ajax.reload();
                                        }
                                    },
                                },
                            ],
                        },
                    },
                    order: cfg.order || [[0, "desc"]],
                    scrollCollapse: true,
                    scrollX: true,
                    scrollY: cfg.scrollY || 500,
                    columns: cfg.columns || [],
                    drawCallback: function (data, callback, settings) {
                        if (cfg.drawCallback && typeof cfg.drawCallback === "function") {
                            cfg.drawCallback.call(this, data, callback, settings, params);
                        }
                        if (params && typeof params.drawCallback === "function") {
                            params.drawCallback.call(this, data, callback, settings);
                        }
                    },
                };

                // Data lokal vs server
                // if (lcg && !params.forceServer) {
                //     dataTableConfig.data = JSON.parse(lcg).rows;
                //     delete dataTableConfig.ajax;
                // }

                // // ==== INIT ====
                // if ($ummu.dt.init_j[key] == null) {
                //     $ummu.dt.init_j[key] = new DataTable($tbListDataID, dataTableConfig);

                //     // Cache ke localStorage
                //     $($tbListDataID).off('xhr.dtmodal_' + key);
                //     $($tbListDataID).on('xhr.dtmodal_' + key, function (e, settings, json) {
                //         if (json && json.status === true) {
                //             localStorage.setItem(key, JSON.stringify(json));
                //         }
                //     });
                // } else {
                //     if (lcg && !params.forceServer) {
                //         $ummu.dt.init_j[key].clear().rows.add(JSON.parse(lcg).rows).draw();
                //     } else {
                //         $ummu.dt.init_j[key].ajax.reload();
                //     }
                // }

                // ==== INIT ====
                if ($ummu.dt.init_j[key] == null) {
                    $ummu.dt.init_j[key] = new DataTable($tbListDataID, dataTableConfig);
                } else {
                    // if (lcg && !params.forceServer) {
                    //     $ummu.dt.init_j[key].clear().rows.add(JSON.parse(lcg).rows).draw();
                    // } else {
                        $ummu.dt.init_j[key].ajax.reload();
                    // }
                }

                // ==== SAVE KE LOCALSTORAGE (selalu pasang) ====
                $($tbListDataID).on('xhr.dt', function (e, settings, json, xhr) {
                    if (json && json.status === true) {
                        localStorage.setItem(key, JSON.stringify(json));
                    }
                });

                $($tbListDataID).data('init', key);

                // if ($.fn.DataTable.isDataTable($tbListDataID)) {
                //     $($tbListDataID).DataTable().columns.adjust().draw();
                // }

                // ==== ON CLICK ====
                this.onClick(key, params);
            },

            /**
             * Pasang event onClick (td:nth-child(1))
             */
            onClick: function (key, params) {
                console.log('onClick ' + key)
                var cfg = this.getConfig(key);
                if (!cfg) return;

                $($tbListDataID).off('click.dtmodal_' + key);
                $($tbListDataID).on('click.dtmodal_' + key, "tbody tr td:nth-child(1)", function () {
                    $(`#${key}`)
                        .attr('data-id', '')
                        .data('id', '')
                        .removeData('id')
                        .removeAttr('data-id');

                    var row = $ummu.dt.init_j[key].row(this).data();

                    // 1. Set value default ke input target (jika didefinisikan)
                    if (cfg.inputId) {
                        $("#" + cfg.inputId).val(row[cfg.inputValueField || "name"]).attr("data-id", row.id);
                    }
                    if (cfg.inputKodeField && cfg.inputId) {
                        $ummu.vars.listData.selectKode = row[cfg.inputKodeField];
                    } else {
                        $ummu.vars.listData.selectKode = row.id;
                    }

                    // 2. Tutup modal
                    $("#modal_listData").modal("hide");

                    // 3. Callback custom dari config
                    if (cfg.onSelect && typeof cfg.onSelect === "function") {
                        cfg.onSelect(row, key, params);
                    }

                    // 4. Backward compat: callback di app.controllers
                    var handlerName = cfg.onSelectName || ('on_click_tbody_trtd_child_' + key);
                    if (app && app.controllers && typeof app.controllers[handlerName] !== "undefined") {
                        console.log('function app.controllers.' + handlerName + ' is OK.');
                        app.controllers[handlerName](row);
                    } else if (!cfg.onSelect) {
                        console.log('plese create function app.controllers.' + handlerName + '.');
                    }
                    // console.log(row)
                });
            },
        },

        is_init: function ($tableID) {
            if ($.fn.DataTable.isDataTable($tableID)) {
                return true;
            } else {
                return false;
            }
        },

        init_destroy: function ($init = null) {
            // console.log($init)
            if ($init === null) {
                $ummu.dt.init.destroy()
            } else {
                eval($init).destroy()
            }
        },

        load: function () {
            $ummu.dt.var_id();
            $ummu.dt.button.crud();

            table.on("click", "tbody tr td:first-child", function () {
                $ummu.dt.var_id();
                $ummu.dt.button.crud();
            });

            table.on("click", "tbody tr td:nth-child(2)", function () {
                var row = table.row(this).data();
                // $ummu.vars.is_row = true;
                // app.controllers.detail(row);
                // app.views.setRow_toForm(row);
                console.log(row)
            });

            table.on("dblclick", "tbody tr", function () {
                var row = table.row(this).data();
                $ummu.vars.id = row.id;
                app.config.routes.dt_tbody_tr_dblclick(row);
            });

            table.on("select", function (e, dt, type, indexes) {
                $ummu.dt.var_id();
                $ummu.dt.button.crud();
            });

            table.on("deselect", function (e, dt, type, indexes) {
                $ummu.dt.var_id();
                $ummu.dt.button.crud();
            });

            table.on("mouseenter", "td", function () {
                let colIdx = table.cell(this).index().column;
                table
                    .cells()
                    .nodes()
                    .each((el) => el.classList.remove("highlight"));

                table
                    .column(colIdx)
                    .nodes()
                    .each((el) => el.classList.add("highlight"));
            });

            table.on('preXhr.dt', function (e, settings, data) {
                console.log('AJAX request is about to be sent.');
                $('#loadingIndicator').show();
                $('#modal_loader').modal('show');
            });

            table.on('xhr.dt', function (e, settings, json, xhr) {
                console.log('AJAX request completed.');
                $('#loadingIndicator').hide();
                $('#modal_loader').modal('hide');
                console.log(json);
            });

            table.on('error.dt', function (e, settings, techNote, message) {
                console.error('DataTables error:', message);
                alert('An error occurred while loading data.');
            });
        },

        load_with_init: function (init) {
            init.on('preXhr.dt', function (e, settings, data) {
                console.log('AJAX request is about to be sent.');
                $('#loadingIndicator').show();
                $('#modal_loader').modal('show');
            });

            init.on('xhr.dt', function (e, settings, json, xhr) {
                console.log('AJAX request completed.');
                $('#loadingIndicator').hide();
                $('#modal_loader').modal('hide');
                console.log(json);
            });

            init.on('error.dt', function (e, settings, techNote, message) {
                console.error('DataTables error:', message);
                alert('An error occurred while loading data.');
            });
        },

        load2: function() {
            $ummu.localStorage.dt_default($localStrgKey);
            $ummu.dt.layout.buttonAll($ummu.dt.init);
            $ummu.dt.init.on("click", "tbody tr td:nth-child(2)", function () {
                var row = $ummu.dt.init.row(this).data();
                // console.log(row)
                $ummu.url.setParamFromRow(row)
                app.views.setRow_toForm(row);
                $ummu.views.tab_content('setRow_toForm')
            });
        },

        addCell: function (tr, content, colSpan = 1, d = '') {
            let td = document.createElement('td');

            td.colSpan = colSpan;
            td.textContent = content;
            td.className = d;

            tr.appendChild(td);
        },

        loader_show: function () {
            $("#modal_loader_dt").modal("show");
        },

        loader_hide: function () {
            $("#modal_loader_dt").modal("hide");
        },

        endRender_class: function () {
            return 'text-right font-weight-bold bg-purple py-2';
        },

        init2_kosong: function ($tableInit2) {
            $ummu.dt.init2 = new DataTable($tableInit2,
                {
                    lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                    layout: {
                        topStart: {
                            buttons: [],
                        }
                    },
                }
            );
        },

        after_cud: function () {
            $ummu.views.button.dt.showhide1();
            $("#text_loader").html("");
        },

        var_id: function () {
            var count_selc = $ummu.dt.select.count();

            if (count_selc == 1) {
                var rows = $ummu.dt.select.data();
                $ummu.vars.id = rows[0].id;
                $ummu.vars.ids = null;
            }

            if (count_selc > 1) {
                var rows = $ummu.dt.select.data();
                $ummu.vars.id = null;
            }

            if (count_selc == 0) {
                $ummu.vars.id = null;
                $ummu.vars.ids = null;
            }
        },

        create_siteProject: function () {
            $ummu.dt.init_sitePorject = new DataTable(
                $listdata_tableID,
                $ummu.dt.siteprojectConfig()
            );

            $ummu.dt.init_sitePorject.on('xhr', function () {
                var response = $ummu.dt.init_sitePorject.ajax.json();
                if (response.status == true) {
                    localStorage.setItem('ummu_site_project', JSON.stringify(response));
                }
            });
        },

        siteprojectConfig: function () {
            return {
                ajax: {
                    dataSrc: "rows",
                    url: $base_url + "aini/site_project/showDync/region_code,region_name",
                    data: function (d) {
                        // d.myKey = "myValue";
                        // d.custom = $('#myInput').val();
                        // d.release = [0];
                        // etc
                    },
                },
                processing: true,
                // serverSide: true,
                responsive: true,
                keys: true,
                deferLoading: 57,
                lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                layout: {
                    topStart: {
                        buttons: [
                            {
                                extend: "pageLength",
                                className: "py-1 dt-btn-ummu",
                                attr: { id: "btn_page_length" },
                            },
                            {
                                text: '<i class="fas fa-sync-alt"></i>',
                                attr: { id: "btn_reload" },
                                className: "btn-showall-color py-1 dt-btn-ummu",
                                action: function (e, dt, node, config) {
                                    $ummu.dt.init_sitePorject.ajax.reload();
                                },
                            },
                        ],
                    },
                },
                order: [[0, "desc"]],
                scrollCollapse: true,
                scrollX: true,
                scrollY: 500,
                columns: [
                    {
                        title: "Code",
                        data: "region_code",
                        render: function (data, type, row) {
                            return (
                                '<a href="javascript:void(0);"><div><span class="">' +
                                data +
                                '</span> <i class="fas fa-external-link-alt ml-2"></i></div></a>'
                            );
                        },
                    },
                    { title: "Name", data: "region_name" },
                ],
                drawCallback: function (data, callback, settings) {
                    var api = this.api();
                },
            };
        },
    },

    localStorage: {
        config: {
            init: true,
            init_j: true,
        },

        controllers: {
            index: function() {
                //
            },

            show: function() {
                //
            },

            create: function(key, newRow) {
                // 1. Definisikan data baru yang ingin ditambah
                // const newRow = {
                //     "id": "11", // Pastikan ID unik (bisa dari respon server)
                //     "is_testing": "1",
                //     "company_id": "23",
                //     "name": "DATA BARU DARI FORM",
                //     "address": "Alamat Lengkap Baru",
                //     "phone_number": "08123456789",
                //     "email": "baru@mail.com",
                //     "created_at": "2026-02-26 10:00:00",
                //     "updated_at": "2026-02-26 10:00:00",
                //     "deleted_at": null,
                //     "created_by": "1902",
                //     "updated_by": null,
                //     "deleted_by": null
                // };

                // 2. Ambil data lama dari localStorage
                const storageKey = key; // Ganti sesuai key Anda
                const rawData = localStorage.getItem(storageKey);

                if (rawData) {
                    // 3. Ubah string JSON menjadi objek
                    let response = JSON.parse(rawData);

                    // 4. Tambahkan data baru ke posisi PALING ATAS (index 0)
                    response.rows = [newRow, ...response.rows];

                    // 5. Update informasi jumlah data agar tetap sinkron
                    response.count = response.rows.length;
                    response.total = response.rows.length;
                    response.recordsTotal = response.rows.length;
                    response.recordsFiltered = response.rows.length;

                    // 6. Simpan kembali ke localStorage dalam bentuk string
                    localStorage.setItem(storageKey, JSON.stringify(response));

                    console.log("Data berhasil ditambahkan ke posisi teratas!");
                }
            },

            update: function(key, id, params) {
                // console.log(params)
                // 1. Ambil data string dari localStorage
                const storageKey = key;
                const rawData = localStorage.getItem(storageKey);

                if (rawData) {
                    // 2. Parse string menjadi objek JavaScript
                    let parsedData = JSON.parse(rawData);

                    // // ID yang ingin diupdate (perhatikan: di JSON Anda ID-nya adalah string "10")
                    const targetId = id; 

                    // 3. Update data di dalam array 'rows'
                    // Kita gunakan .map() untuk membuat array baru yang sudah terupdate
                    parsedData.rows = parsedData.rows.map(row => {
                        // console.log(row.id)
                        if (row.id == targetId) {
                            // Kembalikan objek yang lama (...) tapi timpa field yang ingin diubah
                            const newRow = { ...row, ...params };
                            return newRow;
                        }else{
                            return row; // Jika ID tidak cocok, kembalikan data asli
                        }
                    });

                    // 4. Simpan kembali ke localStorage
                    localStorage.setItem(storageKey, JSON.stringify(parsedData));

                    console.log("Update localStorage success.");
                } else {
                    console.error("Data tidak ditemukan di localStorage.");
                }
            },

            delete: function(key, id) {
                const storageKey = key;
                const rawData = localStorage.getItem(storageKey);

                if (rawData) {
                    let data = JSON.parse(rawData);
                    const targetId = id;

                    // Hapus row berdasarkan ID
                    data.rows = data.rows.filter(row => row.id != targetId);

                    // Update info total (agar sinkron dengan jumlah row yang baru)
                    data.count = data.rows.length;
                    data.total = data.rows.length;
                    data.recordsTotal = data.rows.length;
                    data.recordsFiltered = data.rows.length;
                    data.total_count = data.rows.length;

                    // Simpan kembali ke localStorage
                    localStorage.setItem(storageKey, JSON.stringify(data));
                    
                    console.log(`Row dengan ID ${targetId} berhasil dihapus.`);
                }else{
                    console.log("rowData is null")
                }
            },

            getRowById: function(key, id) {
                // console.log(params)
                // 1. Ambil data string dari localStorage
                const storageKey = key;
                const rawData = localStorage.getItem(storageKey);

                if (rawData) {
                    // 2. Parse string menjadi objek JavaScript
                    let parsedData = JSON.parse(rawData);

                    // // ID yang ingin diupdate (perhatikan: di JSON Anda ID-nya adalah string "10")
                    const targetId = id; 

                    // Mencari di dalam properti .rows
                    const selectedRow = parsedData.rows.find(r => r.id == targetId);
                    
                    console.log(selectedRow);
                } else {
                    console.error("Data tidak ditemukan di localStorage.");
                }
            },

            updateParam_byID: function(item_name, id, keyName, newData) {
                // 1. Ambil data dari localStorage
                let rawData = localStorage.getItem(item_name);

                if (rawData) {
                    // 2. Ubah string JSON menjadi objek JavaScript
                    let data = JSON.parse(rawData);

                    // 3. Cari id "4" di dalam array 'rows' dan update detail_waypoint-nya
                    let found = false;
                    data.rows = data.rows.map(row => {
                        if (row.id == id) {
                            found = true;
                            return { ...row, [keyName]: newData };
                        }
                        return row;
                    });

                    if (found) {
                        // 4. Simpan kembali data yang sudah diupdate ke localStorage
                        localStorage.setItem(item_name, JSON.stringify(data));
                        console.log("Update Berhasil!");
                    } else {
                        console.error("Data dengan ID "+id+" tidak ditemukan.");
                    }
                }
            },


            // versi terbaru by AI
            updateParam_byID2: function(item_name, id, keyName, newData) {
                // 1. Ambil data dari localStorage
                let rawData = localStorage.getItem(item_name);

                if (rawData) {
                    try {
                        // 2. Ubah string JSON menjadi objek JavaScript
                        let data = JSON.parse(rawData);

                        // Pastikan properti 'rows' ada dan merupakan array
                        if (data && Array.isArray(data.rows)) {
                            let found = false;

                            // 3. Cari rows dengan id = id di dalam array 'rows' dan update detail_waypoint-nya
                            data.rows = data.rows.map(row => {
                                // Menggunakan == agar fleksibel jika id berupa string atau number
                                if (row.id == id) {
                                    found = true;
                                    return { ...row, [keyName]: newData };
                                }
                                return row;
                            });

                            if (found) {
                                // 4. Simpan kembali data yang sudah diupdate ke localStorage
                                localStorage.setItem(item_name, JSON.stringify(data));
                                console.log(`Update localStorage dengan keyName = ${keyName} pada row ID = ${id}, Berhasil!`);
                            } else {
                                console.warn(`Data dengan ID ${id} tidak ditemukan.`);
                            }
                        } else {
                            console.error("Format data localStorage tidak sesuai (rows tidak ditemukan).");
                        }
                    } catch (e) {
                        console.error("Gagal melakukan parse JSON dari localStorage:", e);
                    }
                } else {
                    console.error(`Item ${item_name} tidak ditemukan di localStorage.`);
                }
            },
        },

        approval: {
            sum: {
                create: function (data) {
                    localStorage.itr_jOut = data.ITR.jOutstanding;
                    localStorage.itr_jPend = data.ITR.jPending;
                    localStorage.itr_jRej = data.ITR.jReject;

                    localStorage.ur_jOut = data.UR.jOutstanding;
                    localStorage.ur_jPend = data.UR.jPending;
                    localStorage.ur_jRej = data.UR.jReject;

                    localStorage.mr_jOut = data.MR.jOutstanding;
                    localStorage.mr_jPend = data.MR.jPending;
                    localStorage.mr_jRej = data.MR.jReject;

                    localStorage.pr_jOut = data.PR.jOutstanding;
                    localStorage.pr_jPend = data.PR.jPending;
                    localStorage.pr_jRej = data.PR.jReject;

                    localStorage.po_jOut = data.PO.jOutstanding;
                    localStorage.po_jPend = data.PO.jPending;
                    localStorage.po_jRej = data.PO.jReject;
                },
                show: function () {
                    $("#info_itr #info_out span, #approval_itr span").html(
                        localStorage.getItem("itr_jOut")
                    );
                    $("#info_itr #info_pend span").html(
                        localStorage.getItem("itr_jPend")
                    );
                    $("#info_itr #info_rej span").html(localStorage.getItem("itr_jRej"));

                    $("#info_ur #info_out span, #approval_ur span").html(
                        localStorage.getItem("ur_jOut")
                    );
                    $("#info_ur #info_pend span").html(localStorage.getItem("ur_jPend"));
                    $("#info_ur #info_rej span").html(localStorage.getItem("ur_jRej"));

                    $("#info_mr #info_out span, #approval_mr span").html(
                        localStorage.getItem("mr_jOut")
                    );
                    $("#info_mr #info_pend span").html(localStorage.getItem("mr_jPend"));
                    $("#info_mr #info_rej span").html(localStorage.getItem("mr_jRej"));

                    $("#info_pr #info_out span, #approval_pr span").html(
                        localStorage.getItem("pr_jOut")
                    );
                    $("#info_pr #info_pend span").html(localStorage.getItem("pr_jPend"));
                    $("#info_pr #info_rej span").html(localStorage.getItem("pr_jRej"));

                    $("#info_po #info_out span, #approval_po span").html(
                        localStorage.getItem("po_jOut")
                    );
                    $("#info_po #info_pend span").html(localStorage.getItem("po_jPend"));
                    $("#info_po #info_rej span").html(localStorage.getItem("po_jRej"));
                },
            },
        },

        referensi: JSON.parse(localStorage.getItem("referensi")),

        dt_default: function (key) {
            var lcg = localStorage.getItem(key);
            if (lcg) {
                if ($ummu.dt.init == null) {
                    $ummu.dt.init = new DataTable($table, {
                        data: JSON.parse(lcg).rows,
                        columns: $ummu.dt.config.columns(),
                        processing: true,
                        responsive: true,
                        keys: true,
                        deferLoading: 57,
                        lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                        layout: {
                            topStart: {
                                buttons: [],
                            }
                        },
                        columnDefs: $ummu.dt.config.columnDefs(),
                        select: $ummu.dt.config.select(),
                        paging: true,
                        // scrollCollapse: true,
                        // scrollX: true,
                        // scrollY: '60vh',
                        drawCallback: function (settings) {
                            // var api = this.api();
                        },
                    });
                } else {
                    $ummu.dt.init.clear().rows.add(JSON.parse(lcg).rows).draw().columns.adjust();
                }
            } else {
                // $ummu.dt.init.destroy();
                // $($table).DataTable().destroy();
                // if ($ummu.dt.init == null) {
                    $ummu.dt.init = new DataTable(
                        $table,
                        {
                            lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                            layout: {
                                topStart: {
                                    buttons: [],
                                }
                            },
                            columns: app.dt.config.columns(),
                        }
                    );
                // }
            }

            $ummu.dt.init.columns.adjust();

            setTimeout(function () {
                $ummu.dt.init.columns.adjust();
            }, 3000);
        },

        setjsontostr: function (key, value) {
            localStorage.setItem(key, value);
        },

        getstrtojson: function (key) {
            localStorage.getItem(key);
        },

        dtInit: function (tb, key, col, coldef) {
            var lcg = localStorage.getItem(key);
            if (lcg) {
                if (app.dt.$init == null) {
                    app.dt.$init = new DataTable(
                        tb,
                        {
                            data: JSON.parse(lcg).rows,
                            columns: col,
                            processing: true,
                            responsive: true,
                            keys: true,
                            deferLoading: 57,
                            lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                            layout: {
                                topStart: {
                                    buttons: [],
                                }
                            },
                            columnDefs: coldef,
                            select: $ummu.dt.config.select(),
                            paging: true,
                            // scrollCollapse: true,
                            // scrollX: true,
                            // scrollY: '60vh',
                            drawCallback: function (settings) {
                                // var api = this.api();
                            },
                        });
                } else {
                    app.dt.$init.clear().rows.add(JSON.parse(lcg).rows).draw().columns.adjust();
                }
            } else {
                app.dt.$init = new DataTable(table,
                    {
                        lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
                        layout: {
                            topStart: {
                                buttons: [],
                            }
                        },
                    }
                );
            }

            app.dt.$init.columns.adjust();

            setTimeout(function () {
                app.dt.$init.columns.adjust();
            }, 3000);
        },

        updateRows: function(key, id, params) {
            // console.log(params)
            // 1. Ambil data string dari localStorage
            const storageKey = key;
            const rawData = localStorage.getItem(storageKey);

            if (rawData) {
                // 2. Parse string menjadi objek JavaScript
                let parsedData = JSON.parse(rawData);

                // // ID yang ingin diupdate (perhatikan: di JSON Anda ID-nya adalah string "10")
                const targetId = id; 

                // 3. Update data di dalam array 'rows'
                // Kita gunakan .map() untuk membuat array baru yang sudah terupdate
                parsedData.rows = parsedData.rows.map(row => {
                    // console.log(row.id)
                    if (row.id == targetId) {
                        // Kembalikan objek yang lama (...) tapi timpa field yang ingin diubah
                        const newRow = { ...row, ...params };
                        return newRow;
                    }else{
                        return row; // Jika ID tidak cocok, kembalikan data asli
                    }
                });

                // 4. Simpan kembali ke localStorage
                localStorage.setItem(storageKey, JSON.stringify(parsedData));

                console.log("Update localStorage success.");
            } else {
                console.error("Data tidak ditemukan di localStorage.");
            }
        },

        getRowById: function(key, id) {
            // console.log(params)
            // 1. Ambil data string dari localStorage
            const storageKey = key;
            const rawData = localStorage.getItem(storageKey);

            if (rawData) {
                // 2. Parse string menjadi objek JavaScript
                let parsedData = JSON.parse(rawData);

                // // ID yang ingin diupdate (perhatikan: di JSON Anda ID-nya adalah string "10")
                const targetId = id; 

                // Mencari di dalam properti .rows
                const selectedRow = parsedData.rows.find(r => r.id == targetId);
                
                console.log(selectedRow);
            } else {
                console.error("Data tidak ditemukan di localStorage.");
            }
        },

        deleteRowById: function(key, id) {
            const storageKey = key;
            const rawData = localStorage.getItem(storageKey);

            if (rawData) {
                let data = JSON.parse(rawData);
                const targetId = id;

                // Hapus row berdasarkan ID
                data.rows = data.rows.filter(row => row.id != targetId);

                // Update info total (agar sinkron dengan jumlah row yang baru)
                data.count = data.rows.length;
                data.total = data.rows.length;
                data.recordsTotal = data.rows.length;
                data.recordsFiltered = data.rows.length;
                data.total_count = data.rows.length;

                // Simpan kembali ke localStorage
                localStorage.setItem(storageKey, JSON.stringify(data));
                
                console.log(`Row dengan ID ${targetId} berhasil dihapus.`);
            }else{
                console.log("rowData is null")
            }
        },

        addNewRow: function(key, newRow) {
            // 1. Definisikan data baru yang ingin ditambah
            // const newRow = {
            //     "id": "11", // Pastikan ID unik (bisa dari respon server)
            //     "is_testing": "1",
            //     "company_id": "23",
            //     "name": "DATA BARU DARI FORM",
            //     "address": "Alamat Lengkap Baru",
            //     "phone_number": "08123456789",
            //     "email": "baru@mail.com",
            //     "created_at": "2026-02-26 10:00:00",
            //     "updated_at": "2026-02-26 10:00:00",
            //     "deleted_at": null,
            //     "created_by": "1902",
            //     "updated_by": null,
            //     "deleted_by": null
            // };

            // 2. Ambil data lama dari localStorage
            const storageKey = key; // Ganti sesuai key Anda
            const rawData = localStorage.getItem(storageKey);

            if (rawData) {
                // 3. Ubah string JSON menjadi objek
                let response = JSON.parse(rawData);

                // 4. Tambahkan data baru ke posisi PALING ATAS (index 0)
                response.rows = [newRow, ...response.rows];

                // 5. Update informasi jumlah data agar tetap sinkron
                response.count = response.rows.length;
                response.total = response.rows.length;
                response.recordsTotal = response.rows.length;
                response.recordsFiltered = response.rows.length;

                // 6. Simpan kembali ke localStorage dalam bentuk string
                localStorage.setItem(storageKey, JSON.stringify(response));

                console.log("Data berhasil ditambahkan ke posisi teratas!");
            }
        },
    },

    ls: {
        toggle_sidebar: function () {
            var a = localStorage.getItem("toggle_sidebar");
            if (a == 1) {
                localStorage.setItem("toggle_sidebar", 0);
            } else {
                localStorage.setItem("toggle_sidebar", 1);
            }
        },
    },

    cookie: {
        setCookie: function (cname, cvalue, exdays) {
            const d = new Date();
            d.setTime(d.getTime() + exdays * 24 * 60 * 60 * 1000);
            let expires = "expires=" + d.toUTCString();
            document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
        },

        getCookie: function (cname) {
            let name = cname + "=";
            let ca = document.cookie.split(";");
            for (let i = 0; i < ca.length; i++) {
                let c = ca[i];
                while (c.charAt(0) == " ") {
                    c = c.substring(1);
                }
                if (c.indexOf(name) == 0) {
                    return c.substring(name.length, c.length);
                }
            }
            return "";
        },

        checkCookie: function () {
            let user = getCookie("username");
            if (user != "") {
                alert("Welcome again " + user);
            } else {
                user = prompt("Please enter your name:", "");
                if (user != "" && user != null) {
                    setCookie("username", user, 365);
                }
            }
        },
    },

    modal: {
        detele_confirm: function () {
            var html =
                '<div class="modal fade" id="modal_confirm_delete" tabindex="-1">' +
                '<div class="modal-dialog">' +
                '<div class="modal-content">' +
                '<div class="modal-header">' +
                '<h5 class="modal-title">Confirmation</h5>' +
                '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>' +
                "</div>" +
                '<div class="collapse" id="loader_delete">' +
                '<div class="d-flex justify-content-center mt-2">' +
                '<div class="spinner-border text-danger" role="status">' +
                "</div>" +
                "</div>" +
                "</div>" +
                '<div class="modal-body">' +
                "Are you sure to delete this data?" +
                "</div>" +
                '<div class="modal-footer">' +
                '<button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>' +
                '<a href="#" id="btn_delete" class="btn btn-danger" onclick="app.controllers.delete();">Delete</a>' +
                "</div>" +
                "</div>" +
                "</div>" +
                "</div>";

            $(".ummu-html").html(html);
        },

        list_data: function () {
        },

        ummu_msg: function (msg) {
            $('#ummu_modal_message #alert').html(msg)
            $('#ummu_modal_message').modal('show')
        },

        // Helper reusable
        showDeleteConfirm: function(callback) {
            const $btn = $('#ummu_modal_delete_confirm button');
            
            // Lepas semua handler lama dulu supaya tidak numpuk
            $btn.off('click.ummuConfirm');
            
            // Pasang handler baru
            $btn.on('click.ummuConfirm', function () {
                $('#ummu_modal_delete_confirm').modal('hide');
                if (typeof callback === 'function') {
                    callback();
                }
            });
            
            $('#ummu_modal_delete_confirm').modal('show');
        },
        /*// Pemanggilan 1 — hapus tr_sign
        $('#btn_hapus_tr_sign').on('click', function () {
            $ummu.showDeleteConfirm(function () {
                app.controllers.delete_last_tr_sign();
            });
        });

        // Pemanggilan 2 — hapus data lain
        $('#btn_hapus_lain').on('click', function () {
            $ummu.showDeleteConfirm(function () {
                app.controllers.delete_something_else(123);
            });
        });

        // Pemanggilan 3 — dengan parameter dinamis
        function confirmDeleteRow(id) {
            $ummu.showDeleteConfirm(function () {
                $.post('/api/delete/' + id, function () {
                    location.reload();
                });
            });
        }*/

        showConfirmModal: function({ title, message, onConfirm, onCancel }) {
            const $modal = $('#ummu_modal_delete_confirm');
            
            if (title)   $modal.find('.modal-title').text(title);
            if (message) $modal.find('.modal-body').text(message);
            
            const $btn = $modal.find('button.btn-confirm');
            $btn.off('click.ummuConfirm').on('click.ummuConfirm', function () {
                $modal.modal('hide');
                onConfirm && onConfirm();
            });
            
            $modal.one('hidden.bs.modal', function () {
                onCancel && onCancel();
            });
            
            $modal.modal('show');
        }
        /*// Pemakaian
        showConfirmModal({
            title: 'Hapus Tanda Tangan',
            message: 'Yakin hapus tanda tangan terakhir?',
            onConfirm: () => app.controllers.delete_last_tr_sign()
        });*/
    },

    button: {
        id: null,

        btn_modal_form: function (crud) {
            $("#modal_form .modal-footer").html("");

            var btn_close =
                '<button type="button" class="btn btn-sm btn-secondary btn-in-modal" data-bs-dismiss="modal">Close</button>';

            var btn_back =
                '<button type="button" class="btn btn-sm btn-secondary btn-in-modal" id="modal_btn_back"><i class="fas fa-chevron-double-left"></i> Back</button>';

            var btn_edit =
                '<button type="button" class="btn btn-sm btn-warning btn-in-modal" id="modal_btn_edit"><i class="fas fa-edit"></i> Edit</button>';

            var btn_save =
                '<button type="button" class="btn btn-sm btn-primary btn-in-modal modal-btn-save"><i class="fas fa-save"></i> Save changes</button>';

            var btn_save_and_next =
                '<button type="button" class="btn btn-sm btn-primary btn-in-modal modal-btn-save" id="modal_btn_save_and_next">Save and Next <i class="fas fa-chevron-double-right"></i></button>';

            if (crud) {
                if (crud.includes("close") == true) {
                    $("#modal_form .modal-footer").append(btn_close);
                }

                if (crud.includes("back") == true) {
                    $("#modal_form .modal-footer").append(btn_back);
                }

                if (crud.includes("save") == true) {
                    $("#modal_form .modal-footer").append(btn_save);
                }

                if (crud.includes("save_and_next") == true) {
                    $("#modal_form .modal-footer").append(btn_save_and_next);
                }

                if (crud.includes("edit") == true) {
                    $("#modal_form .modal-footer").append(btn_edit);
                }
            }
        },

        sbToolbar: function () {
            // $(".sb-toolbar button").on('click', function () {
            $(document).on('click', '.sb-toolbar button', function () {
                var elID = $(this).attr('id')

                if (elID == 'btn_new') {
                    $ummu.button.sbBtn_on_formReady()
                    $ummu.url.delParamNotIn(['g','g2']);
                    $ummu.button.sbBtnToolbar.addRemove_btnRelease('rm');

                    if (typeof app.views.formParams !== "undefined") {
                        app.views.formParams().not('.not_on_btn_clear').not(':radio, :checkbox').prop('disabled', false).val('');
                    }

                    $ummu.button.sbBtnToolbar.addRemove_btnEdit('add')
                    $ummu.button.sbBtnToolbar.addRemove_btnDelete('add')
                    $("#btn_edit").prop('disabled', true).removeClass('btn-warning')
                    $("#btn_delete").prop('disabled', true).removeClass('btn-danger')
                    
                    $(".card-footer #created_at, .card-footer #created_by, .card-footer #updated_at, .card-footer #updated_by").html("")
                    $(".card-footer #created_at").html($ummu.date.Y_M_D)
                    $(".card-footer #created_by").html($ummu.vars.identity.name)

                    $(".btn-endis").removeClass('btn-outline-secondary').addClass('btn-primary')
                    
                    // menghapus nilai data-id 
                    $ummu.views.clearForm();

                    console.log('btn_new is clicked.')
                    if (typeof app.controllers.sbNew !== "undefined") {
                        console.log('function app.controllers.sbNew is OK.')
                        app.controllers.sbNew()
                    } else {
                        console.log('plese create function app.controllers.sbNew')
                    }
                }

                else if (elID == 'btn_edit') {
                    $ummu.button.sbBtn_on_formReady()
                    app.views.formParams().prop('disabled', false);

                    $(".btn-endis").removeClass('btn-outline-secondary').addClass('btn-primary')

                    console.log('btn_edit is clicked.')
                    if (typeof app.controllers.sbEdit !== "undefined") {
                        console.log('function app.controllers.sbEdit is OK.')
                        app.controllers.sbEdit()
                    } else {
                        console.log('plese create function app.controllers.sbEdit')
                    }
                }

                else if (elID == 'btn_cancle') {
                    if ($ummu.url.getParam('id')) {
                        $ummu.button.sbBtn_on_showData()
                        app.views.formParams().prop('disabled', true);
                        app.views.setRow_toForm($ummu.url.paramToObject2());
                    }else{
                        $ummu.button.sbBtn_default()
                        app.views.formParams().not('.not_on_btn_clear').not(':radio, :checkbox').prop('disabled', true).val('');
                        $(".card-footer #created_at, .card-footer #created_by, .card-footer #updated_at, .card-footer #updated_by").html("")
                        // $ummu.button.sbBtnToolbar.addRemove_btnRelease('rm');
                    }

                    $("#form_input button").not('.ummu-btn-custom').removeClass('btn-primary').addClass('btn-outline-secondary')

                    // menghapus nilai data-id 
                    $ummu.views.clearForm();

                    console.log('btn_cancle is clicked.')
                    if (typeof app.controllers.sbCancle !== "undefined") {
                        console.log('function app.controllers.sbCancle is OK.')
                        app.controllers.sbCancle()
                    } else {
                        console.log('plese create function app.controllers.sbCancle')
                    }
                }

                else if (elID == 'btn_save') {
                    $("#form_input button").removeClass('btn-primary').addClass('btn-outline-secondary')

                    console.log('btn_cancle is save.')
                    if (typeof app.controllers.sbSave !== "undefined") {
                        console.log('function app.controllers.sbSave is OK.')
                        app.controllers.sbSave()
                    } else {
                        console.log('plese create function app.controllers.sbSave')
                    }
                }

                else if (elID == 'btn_delete') {
                    $(".sb-toolbar #modalDeleteConfirm").modal("show")
                    $ummu.button.sbBtnToolbar.addRemove_btnRelease('rm');
                    $("#form_input button").removeClass('btn-primary').addClass('btn-outline-secondary')
                    // menghapus nilai data-id 
                    $ummu.views.clearForm();
                }

                else if (elID == 'sb_modal_btn_delete') {
                    app.controllers.sbDelete($ummu.url.getParam('id'))
                    $ummu.button.sbBtnToolbar.addRemove_btnRelease('rm');
                    $("#form_input button").removeClass('btn-primary').addClass('btn-outline-secondary')
                    // menghapus nilai data-id 
                    $ummu.views.clearForm();
                }

                else if (elID == 'btn_clear') {
                    if ($ummu.url.getParam('id')) {
                        $ummu.button.sbBtn_default()
                        $ummu.url.delParamNotIn(['g']);
                        app.views.formParams().not('.not-on-btn-clear').not(':radio, :checkbox').prop('disabled', true).val('');
                        $(".card-footer #created_at, .card-footer #created_by, .card-footer #updated_at, .card-footer #updated_by").html("")
                    }

                    $ummu.button.sbBtnToolbar.addRemove_btnEdit('add')
                    $ummu.button.sbBtnToolbar.addRemove_btnDelete('add')
                    $ummu.button.sbBtnToolbar.addRemove_btnRelease('rm');
                    $("#btn_edit").prop('disabled', true).removeClass('btn-warning')
                    $("#btn_delete").prop('disabled', true).removeClass('btn-danger')

                    $("#form_input button").removeClass('btn-primary').addClass('btn-outline-secondary')
                    // menghapus nilai data-id 
                    $ummu.views.clearForm();

                    console.log('btn_clear is clicked.')
                    if (typeof app.controllers.sbClear !== "undefined") {
                        console.log('function app.controllers.sbClear is OK.')
                        app.controllers.sbClear()
                    } else {
                        console.log('plese create function app.controllers.sbClear')
                    }
                }

                $ummu.button.id = elID
            })
        },

        sbBtn_on_formReady: function() {
            $(".btn-nav-link-table").addClass("disabled")
            $(".sb-toolbar #btn_new").prop("disabled", true).removeClass("btn-primary")
            $(".sb-toolbar #btn_edit").prop('disabled', true).removeClass("btn-warning")
            $(".sb-toolbar #btn_delete").prop('disabled', true).removeClass("btn-danger")
            $(".sb-toolbar #btn_cancle").prop("disabled", false).addClass("btn-secondary")
            $(".sb-toolbar #btn_save").prop("disabled", false).addClass("btn-success")
            $(".sb-toolbar #btn_clear").prop("disabled", true).removeClass("btn-secondary")

            $(".sb-toolbar-btn-endis").prop("disabled", false).addClass("btn-outline-primary")
            $(".sb-toolbar-input-endis").prop("disabled", false)
        },

        sbBtn_on_showData: function () {
            $(".btn-nav-link-table").removeClass("disabled")
            $(".sb-toolbar #btn_new").prop("disabled", false).addClass("btn-primary")
            $(".sb-toolbar #btn_edit").prop('disabled', false).addClass("btn-warning")
            $(".sb-toolbar #btn_delete").prop('disabled', false).addClass("btn-danger")
            $(".sb-toolbar #btn_cancle").prop("disabled", true).removeClass("btn-secondary")
            $(".sb-toolbar #btn_save").prop("disabled", true).removeClass("btn-success")
            $(".sb-toolbar #btn_clear").prop("disabled", false).addClass("btn-secondary")

            $(".sb-toolbar-btn-endis").prop("disabled", true).removeClass("btn-outline-primary")
            $(".sb-toolbar-btn-endis").prop("disabled", true)
        },

        sbBtn_default: function() {
            $(".btn-nav-link-table").removeClass("disabled")
            $(".sb-toolbar #btn_new").prop("disabled", false).addClass("btn-primary")
            $(".sb-toolbar #btn_edit").prop('disabled', true).removeClass("btn-warning")
            $(".sb-toolbar #btn_delete").prop('disabled', true).removeClass("btn-danger")
            $(".sb-toolbar #btn_cancle").prop("disabled", true).removeClass("btn-secondary")
            $(".sb-toolbar #btn_save").prop("disabled", true).removeClass("btn-success")
            $(".sb-toolbar #btn_clear").prop("disabled", true).removeClass("btn-secondary")

            $(".sb-toolbar-btn-endis").prop("disabled", true).removeClass("btn-outline-primary")
            $(".sb-toolbar-btn-endis").prop("disabled", true)
        },

        sbBtnToolbar: {
            addRemove_btnSave: function(a) {
                var btn = '<button class="btn btn-sm btn-warning mx-1" type="button" id="btn_save">'+
                    '<i class="bi bi-pencil-square"></i> Save'+
                '</button>';
                
                if (a == 'add') {
                    if ($('#btn_save').length > 0) {
                        //
                    } else {
                        $(".sb-toolbar").prepend(btn)
                    }
                }else{
                    $('#btn_save').remove()
                }
            },

            addRemove_btnEdit: function(a) {
                var btn = '<button class="btn btn-sm btn-warning mx-1" type="button" id="btn_edit">'+
                    '<i class="bi bi-pencil-square"></i> Edit'+
                '</button>';
                
                if (a == 'add') {
                    if ($('#btn_edit').length > 0) {
                        //
                    } else {
                        $("#btn_new").after(btn)
                    }
                }else{
                    $('#btn_edit').remove()
                }
            },

            addRemove_btnDelete: function(a) {
                var btn = '<button class="btn btn-sm btn-danger" type="button" id="btn_delete">'+
                    '<i class="bi bi-trash-fill"></i> Delete'+
                '</button>';
                
                if (a == 'add') {
                    if ($('#btn_delete').length > 0) {
                        //
                    } else {
                        $("#btn_edit").after(btn)
                    }
                }else{
                    $('#btn_delete').remove()
                }
            },

            addRemove_btnApprove: function(a) {
                var btn = '<button class="btn btn-sm btn-primary" type="button" id="btn_approve" onClick="$ummu.controllers.onClick_btnApprove()">'+
                    '<i class="fas fa-check"></i> Approve'+
                '</button>';

                if (a == 'add') {
                    if ($('#btn_approve').length > 0) {
                        // console.log("Tombol Approve ditemukan!");
                        // Lakukan aksi di sini, misalnya: $('#btn_approve').show();
                    } else {
                        // console.log("Tombol Approve belum ada di HTML.");
                        $(".sb-toolbar").append(btn)
                    }
                }else{
                    $('#btn_approve').remove()
                }
            },

            addRemove_btnRelease: function(a) {
                var btn = '<button class="btn btn-sm btn-primary" type="button" id="btn_release" onClick="$ummu.func.onClick_btnRelease()">'+
                    '<i class="fas fa-share-square"></i> Release'+
                '</button>';
                
                if (a == 'add') {
                    if ($('#btn_release').length > 0) {
                        // console.log("Tombol Approve ditemukan!");
                        // Lakukan aksi di sini, misalnya: $('#btn_release').show();
                    } else {
                        // console.log("Tombol Approve belum ada di HTML.");
                        $(".sb-toolbar").append(btn)
                    }
                }else{
                    $('#btn_release').remove()
                }
            }
        },

        hazard_report: {
            modal_form: function (crud) {
                $("#modal_form .modal-footer").html("");
                var btn_back =
                    '<button type="button" class="btn btn-sm btn-secondary btn-back" id="btn_back">' +
                    '<i class="fas fa-chevron-left"></i> Back' +
                    "</button>";

                var btn_edit =
                    '<button type="button" class="btn btn-sm btn-primary btn-edit modal_btn_edit" id="modal_btn_edit">' +
                    '<i class="fas fa-edit"></i> Edit' +
                    "</button>";

                var approve =
                    '<button type="button" class="btn btn-sm btn-primary btn-approve modal_btn_approve" id="modal_btn_approve">' +
                    '<i class="fas fa-check"></i> Approve' +
                    "</button>";

                var reject =
                    '<button type="button" class="btn btn-sm btn-danger btn-approve modal_btn_reject" id="modal_btn_reject">' +
                    '<i class="fas fa-times"></i> Reject' +
                    "</button>";

                var save =
                    '<button type="button" class="btn btn-sm btn-primary btn-save modal_btn_save" id="modal_btn_save">' +
                    '<i class="fas fa-save"></i> Save Change' +
                    "</button>";

                var update =
                    '<button type="button" class="btn btn-sm btn-primary btn-save modal_btn_update" id="modal_btn_update">' +
                    '<i class="fas fa-save"></i> Update Change' +
                    "</button>";

                var cancel =
                    '<button type="button" class="btn btn-sm btn-secondary btn-cancel modal_btn_cancel" id="modal_btn_cancel">' +
                    '<i class="fas fa-undo"></i> Cancel' +
                    "</button>";

                if (crud) {
                    if (crud.includes("back") == true) {
                        $("#modal_form .modal-footer").append(btn_back);
                    }

                    if (crud.includes("edit") == true) {
                        $("#modal_form .modal-footer").append(btn_edit);
                    }

                    if (crud.includes("approve") == true) {
                        $("#modal_form .modal-footer").append(approve);
                    }

                    if (crud.includes("reject") == true) {
                        $("#modal_form .modal-footer").append(reject);
                    }

                    if (crud.includes("save") == true) {
                        $("#modal_form .modal-footer").append(save);
                    }

                    if (crud.includes("update") == true) {
                        $("#modal_form .modal-footer").append(update);
                    }

                    if (crud.includes("cancel") == true) {
                        $("#modal_form .modal-footer").append(cancel);
                    }
                }
            },
        },
    },

    privileges: {
        create: null,
        read_all: null,
        update: null,
        delete: null,
        approve: null,
        reject: null,
        pending: null,
    },

    $: {
        base_url: newURL().origin + '/',
        id: $('#id'),
        account_id: $('#account_id'),
        company_id: $('#company_id'),
        company: $('#company'),
        name: $('#name'),
        nik: $('#nik'),
        username: $('#username'),
        password: $('#password'),

        ummu_modalMsg: $('#ummu_modal_message'),
        modal_dismod: $('#modal_dismod'),

        // /**
        // * parameter after cek phone number = true*/
        auth: "#ummu_auth #page_login_with_phone_number ",
        form_check_phone: "#ummu_auth #page_login_with_phone_number #form_cek_phone ",
        form_login_password: "#ummu_auth #page_login_with_phone_number #form_login_password ",
        form_get_otp: "#ummu_auth #page_login_with_phone_number #form_get_otp ",
        form_login_otp: "#ummu_auth #page_login_with_phone_number #form_login_otp ",

        auth_btnNext: $("#ummu_auth #page_login_with_phone_number #form_cek_phone #btn_next_step"),
        auth_div_btn_login: $("#ummu_auth #page_login_with_phone_number #div_btn_login"),
        auth_div_btn_back: $("#ummu_auth #page_login_with_phone_number #div_btn_back"),

        // /** =====================
        // * Form get otp*/
        auth_btnGet_otpWa: $("#ummu_auth #page_login_with_phone_number #form_get_otp #btn_get_otp_wa"),
        auth_btnGet_otpEmail: $("#ummu_auth #page_login_with_phone_number #form_get_otp #btn_get_otp_email"),
        auth_btnGet_otpSms: $("#ummu_auth #page_login_with_phone_number #form_get_otp #btn_get_otp_sms"),
        // =======================

        auth_formGetOTP: $("#ummu_auth #page_login_with_phone_number #form_get_otp"),

        auth_alert: $("#ummu_auth #alert"),
        auth_rememberMe: $("#ummu_auth #page_login_with_phone_number #div_check_remember_me"),
        auth_linkRegis: $("#ummu_auth #page_login_with_phone_number #link_register"),
        auth_elmnHide: $("#ummu_auth #page_login_with_phone_number .hideAfterCheckPhoneNumber"),
        auth_formShow: $("#ummu_auth #page_login_with_phone_number #form_cek_phone, #ummu_auth #page_login_with_phone_number #form_get_otp"),
        auth_phoneNumber: $("#ummu_auth #page_login_with_phone_number #phone_number"),
        auth_password: $("#ummu_auth #page_login_with_phone_number #password"),
        auth_phoneNumberOK: $("#ummu_auth #page_login_with_phone_number #phone_number_ok"),
        auth_loaderNextStep: $("#ummu_auth #page_login_with_phone_number #loader_next_step"),
        auth_loaderGetOtpWA: $("#ummu_auth #page_login_with_phone_number #loader_get_otp_wa"),
        auth_formLoginPhonePassword: $("#ummu_auth #page_login_with_phone_number #form_login_with_phone_password"),
    },

    date: {
        now: new Date(),
        newDate: new Date(),
        dNow: new Date().toISOString().slice(0, 10),
        tNow: new Date().toTimeString().slice(0, 8),
        yyyy: new Date().getFullYear(),
        mm: String(new Date().getMonth() + 1).padStart(2, '0'),
        dd: String(new Date().getDate()).padStart(2, '0'),
        YMD: new Date().getFullYear() + String(new Date().getMonth() + 1).padStart(2, '0') + String(new Date().getDate()).padStart(2, '0'),
        Y_M_D: new Date().getFullYear() + '-' + String(new Date().getMonth() + 1).padStart(2, '0') + '-' + String(new Date().getDate()).padStart(2, '0'),
        yesterday: new Date().getFullYear() + String(new Date().getMonth() + 1).padStart(2, '0') + String(new Date().getDate() - 1).padStart(2, '0'),
        yesterdayT: new Date().getFullYear() + '-' + String(new Date().getMonth() + 1).padStart(2, '0') + '-' + String(new Date().getDate() - 1).padStart(2, '0'),
        mNow: new Date().getFullYear() + '-' + String(new Date().getMonth() + 1).padStart(2, '0'),
        yNow: new Date().getFullYear(),

        tglIndo: function(tanggalAsal) {
            // const tanggalAsal = "2026-03-16";
            const dateObj = new Date(tanggalAsal);

            const opsi = { day: 'numeric', month: 'long', year: 'numeric' };
            const tanggalIndo = dateObj.toLocaleDateString('id-ID', opsi);

            // console.log(tanggalIndo); // Hasil: 16 Maret 2026
            return tanggalIndo;
        },

        hitungUmur: function(dateText) {
            // 1. Ambil tanggal yang dipilih
            const birthDate = new Date(dateText);
            const now = new Date();
            
            // 2. Hitung selisih tahun
            let age = now.getFullYear() - birthDate.getFullYear();
            const monthDiff = now.getMonth() - birthDate.getMonth();
            
            // 3. Koreksi jika belum ulang tahun di tahun berjalan ini
            if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < birthDate.getDate())) {
                age--;
            }
            
            // 4. Tampilkan hasilnya ke elemen HTML
            // $("#info-umur").html(`<strong class="mr-1">Usia:</strong>${age} Tahun`);
            return age;
        },

        /**
         * Menghitung masa kerja berdasarkan tanggal masuk.
         * @param {string|Date} tanggalMasuk - Tanggal mulai kerja (format: 'YYYY-MM-DD' atau objek Date)
         * @param {string|Date} tanggalAkhir - Tanggal akhir (opsional, default: hari ini)
         * @returns {object} Objek berisi years, months, days, totalMonths, dan formatted string
         */
        hitungMasaKerja: function(tanggalMasuk, tanggalAkhir = new Date()) {
            // Konversi ke objek Date
            const start = new Date(tanggalMasuk);
            const end = new Date(tanggalAkhir);

            // Validasi: pastikan tanggal valid dan tanggal masuk tidak lebih besar dari tanggal akhir
            if (isNaN(start.getTime()) || isNaN(end.getTime())) {
                return { error: "Format tanggal tidak valid" };
            }
            if (start > end) {
                return { error: "Tanggal masuk tidak boleh melebihi tanggal akhir" };
            }

            // Hitung selisih awal
            let years = end.getFullYear() - start.getFullYear();
            let months = end.getMonth() - start.getMonth();
            let days = end.getDate() - start.getDate();

            // Perbaiki jika hari minus (meminjam dari bulan sebelumnya)
            if (days < 0) {
                months--;
                // Ambil jumlah hari pada bulan sebelum tanggal akhir
                const prevMonth = new Date(end.getFullYear(), end.getMonth(), 0);
                days += prevMonth.getDate();
            }

            // Perbaiki jika bulan minus (meminjam dari tahun)
            if (months < 0) {
                years--;
                months += 12;
            }

            // Hitung total bulan (berguna untuk sorting atau syarat HRD)
            const totalMonths = (years * 12) + months;

            // Format teks (contoh: "2 Tahun, 3 Bulan, 10 Hari")
            let formatted = [];
            if (years > 0) formatted.push(`${years} Tahun`);
            if (months > 0) formatted.push(`${months} Bulan`);
            if (days > 0) formatted.push(`${days} Hari`);
            
            // Jika baru masuk hari ini
            if (formatted.length === 0) formatted.push("0 Hari");

            return {
                years: years,
                months: months,
                days: days,
                totalMonths: totalMonths,
                formatted: formatted.join(", ")
            };

            // 1. Penggunaan Basic (Menghitung sampai hari ini):
            // const hasil = hitungMasaKerja('2020-05-15');
            // console.log(hasil.formatted); // Output: "3 Tahun, 11 Bulan, X Hari" (tergantung tanggal hari ini)
            // console.log(hasil.totalMonths); // Output: 47 (total bulan)

            // 2. Menghitung sampai tanggal tertentu (misal untuk tanggal pensiun/kontrak):
            // const hasil = hitungMasaKerja('2021-01-10', '2023-03-15');
            // console.log(hasil.formatted); // Output: "2 Tahun, 2 Bulan, 5 Hari"
        },
    },

    url: {
        base_page: null,

        load: function() {
            if ($ummu.url.getParam('id')) {
                if (typeof app.views.setRow_toForm !== "undefined") {
                    console.log('function app.views.setRow_toForm is OK.');
                    app.views.setRow_toForm($ummu.url.paramToObject2());
                } else {
                    console.log('plese create function app.views.setRow_toForm.');
                }
            }

            $ummu.url.click_url_response();
        },

        setParam: function (key, value) {
            // Use URLSearchParams for easy parameter manipulation
            const url = new URL(window.location.href);
            const searchParams = url.searchParams;

            // Use the URLSearchParams.set() method to add or update the parameter
            url.searchParams.set(key, value);

            // Update the browser's history to reflect the new URL without reloading
            window.history.replaceState(null, null, url);
        },

        setParamFromRow: function (row) {
            // console.log(row)
            Object.entries(row).forEach(([key, value]) => { // Using array destructuring
                // console.log(`${key}: ${value}`);
                $ummu.url.setParam(key, value)
            });
        },

        setParamFromObject: function (row) {
            $ummu.url.delParamNotIn(['g'])

            // Mengubah object menjadi query string standar
            const queryString = $.param(row);
            var newPath = '';

            // Use URLSearchParams for easy parameter manipulation
            // const url = new URL(window.location.href);
            // const searchParams = url.searchParams;

            // // Use the URLSearchParams.set() method to add or update the parameter
            // url.searchParams.set(key, value);

            // // Update the browser's history to reflect the new URL without reloading
            // window.history.replaceState(null, null, url);

            // Cek apakah ada query parameter sama sekali
            if (window.location.search) {
                newPath = '&' + queryString;
            }else{
                newPath = '?' + queryString;
            }

            const newUrl = window.location.href + newPath;


            // Ubah URL di address bar tanpa mereload halaman
            window.history.pushState({ path: newUrl }, '', newUrl);

            // return newUrl;
        },

        delParam: function (key) {
            // Create a URL object from the current window location
            const url = new URL(window.location.href);

            // Use URLSearchParams.delete() to remove the specified key
            url.searchParams.delete(key);

            // Update the browser's URL using the History API without reloading the page
            window.history.replaceState({}, document.title, url);
        },

        delAllParam: function () {
            window.history.replaceState({}, document.title, window.location.pathname);
        },

        getParam: function (key) {
            // 1. Ambil query string dari URL saat ini
            const queryString = window.location.search;

            // 2. Buat objek URLSearchParams
            const urlParams = new URLSearchParams(queryString);

            // 3. Ambil nilai berdasarkan nama parameter
            const n = urlParams.get(key);

            // console.log(n);
            return n;
        },

        // Contoh Penggunaan:
        // Jika URL: website.com?page=1&sort=asc&utm_source=fb
        // Kita hanya ingin simpan 'page' dan 'id'
        // delParamIn(['page','id']); 
        // Hasil URL: website.com?page=1
        delParamNotIn: function (keepParams) {
            // 1. Ambil URL saat ini
            const url = new URL(window.location.href);
            const params = new URLSearchParams(url.search);

            // 2. Buat objek baru untuk menampung parameter yang ingin disimpan
            const newParams = new URLSearchParams();

            // 3. Loop melalui daftar parameter yang ingin disimpan
            keepParams.forEach(param => {
                if (params.has(param)) {
                    newParams.set(param, params.get(param));
                }
            });

            // 4. Update URL tanpa reload halaman
            const newRelativePathQuery = window.location.pathname + (newParams.toString() ? '?' + newParams.toString() : '');
            window.history.replaceState(null, '', newRelativePathQuery);
        },

        paramToObject: function() {
            // Ambil query string dari URL saat ini
            const queryString = window.location.search;

            // Ubah menjadi object
            const urlParams = new URLSearchParams(queryString);
            const rowObject = Object.fromEntries(urlParams.entries());

            // console.log(rowObject);
            // Hasilnya: { id: "101", nama: "Budi", status: "aktif" }

            return rowObject;
        },

        paramToObject2: function() {
            // const params = new URLSearchParams(window.location.search);
            // let rowObject = {};

            // params.forEach((value, key) => {
            //     // Cek jika nilainya adalah angka, maka ubah ke tipe Number
            //     // rowObject[key] = isNaN(value) ? value : Number(value);
            //     rowObject[key] = "null" ? value : Number(value);
            // });


            // 1. Ambil query string dari URL (misal: ?id=101&nama=Budi&catatan=null)
            const queryString = window.location.search;
            const urlParams = new URLSearchParams(queryString + '&row_from=urlParams');

            // 2. Ubah menjadi objek dasar
            let rowObject = Object.fromEntries(urlParams.entries());

            // 3. Looping untuk mengubah string "null" menjadi tipe data null
            Object.keys(rowObject).forEach(key => {
                if (rowObject[key] === "null") {
                    rowObject[key] = null;
                }
            });


            // console.log(rowObject);
            return rowObject;
        },

        click_url_response: function() {
            document.querySelectorAll('.click-to-open-file').forEach(function(element) {
                element.addEventListener('click', function(e) {
                    // Ambil nilai atribut href
                    const href = this.getAttribute('href');

                    // Cek apakah href kosong, "#", atau javascript:void(0)
                    if (!href || href === '#' || href.trim() === '' || href.startsWith('javascript:')) {
                        // Hentikan aksi browser untuk membuka link
                        e.preventDefault(); 
                        
                        // Tampilkan alert
                        alert('File/Link tidak tersedia!');
                    }
                    // Jika href ada leads/URL valid, browser akan otomatis membukanya
                });
            });
        },
    },

    encrypter: {
        generatePassword: function (inputid) {
            var params = {
                "url": $ummu.$.base_url + 'admin/dorbitt/encrypter/generate_password',
                "type": "GET",
                "data": [],
                "cache": true,
                "contentType": "application/json",
                "dataType": "json",
                "loader": true
            };

            var ummu = $ummu.ajax.ummu5(params);

            ummu
                .done(function (result) {
                    // console.log(result)
                    if (inputid) {
                        $("#" + inputid).val(result);
                    } else {
                        $("#password").val(result);
                    }
                })
                .fail(function () {
                    console.log(ummu);
                });
        },

        jwt: {
            encrypt: function (data) {
                var params = {
                    "url": $ummu.$.base_url + 'encrypter/jwtEncrypt',
                    "type": "GET",
                    "data": data,
                    "cache": true,
                    "contentType": "application/json",
                    "dataType": "json",
                    "loader": true
                };

                var ummu = $ummu.ajax.ummu5(params);

                ummu
                    .done(function (result) {
                        console.log(result)
                    })
                    .fail(function () {
                        console.log(ummu);
                    });
            }
        },

        cryptojs: {
            encrypt: function () {
                const dataToEncrypt = {
                    message: "Hello, AES!",
                    sensitiveData: 12345
                };
                const secretKey = "your-very-secure-and-long-secret-key";

                // 1. Convert the JSON object to a string
                const jsonString = JSON.stringify(dataToEncrypt);

                // 2. Encrypt the string using AES
                const encryptedData = CryptoJS.AES.encrypt(jsonString, secretKey).toString();

                console.log("Encrypted Data:", encryptedData);
            },
            decrypt: function () {
                // To decrypt, you use the same secret key
                const decryptedBytes = CryptoJS.AES.decrypt(encryptedData, secretKey);

                // Convert the decrypted bytes back to a UTF-8 string, then parse as JSON
                const decryptedString = decryptedBytes.toString(CryptoJS.enc.Utf8);
                const originalData = JSON.parse(decryptedString);

                console.log("Original Data:", originalData);
            }
        }
    },

    sidebar: {
        group: '',
        group2: '',
        sbadmin2: {
            // Fungsi untuk decode icon (seperti html_entity_decode)
            decodeIcon: function (iconStr) {
                return $('<textarea/>').html(iconStr).text();
            },

            // Fungsi untuk generate URL
            getUrl: function (kode) {
                return kode && kode !== "#" ? $ummu.$.base_url + "admin/" + kode : "#";
            },

            renderSidebar_20260810: function () {
                const rawData = localStorage.getItem('ummu_sidebar_menu');

                if (rawData) {
                    const rows = JSON.parse(rawData);
                    const $sidebar = $('#UmmuaccordionSidebarChild');
                    $sidebar.empty(); // Bersihkan sidebar sebelum render

                    $.each(rows, function (index, value) {
                        let parentHtml = '';
                        let icon = $ummu.sidebar.sbadmin2.decodeIcon(value.icon);
                        let modulUrl = value.sub_module ? "#" : $ummu.sidebar.sbadmin2.getUrl(value.kode);
                        let g = $ummu.url.getParam('g') ? $ummu.url.getParam('g') : "";
                        let g2 = $ummu.url.getParam('g2') ? $ummu.url.getParam('g2') : "";
                        let activeClass = (g === value.kode) ? 'active' : '';


                        if (!value.sub_module || value.sub_module.length === 0) {
                            // SINGLE PARENT
                            parentHtml = `
                                <li class="nav-item">
                                    <a class="nav-link" href="${modulUrl}">
                                        ${icon} <span>${value.name}</span>
                                    </a>
                                </li>`
                            ;
                        } else {
                            // PARENT WITH SUB-MODULE
                            let subModuleHtml = '';

                            $.each(value.sub_module, function (index2, value2) {
                                let icon2 = $ummu.sidebar.sbadmin2.decodeIcon(value2.icon);
                                let subSubModule = value2.sub_sub_module || null;
                                let subModuleUrl = subSubModule ? "#" : $ummu.sidebar.sbadmin2.getUrl(value2.kode);
                                let activeClass2 = ($ummu.vars.module_kode === value2.kode) ? 'active' : '';
                                let activeClassGroup2 = (g2 === value2.kode) ? 'active' : '';

                                if (!subSubModule) {
                                    // SINGLE CHILD
                                    subModuleHtml += `<a class="collapse-item ${activeClass2}" href="${subModuleUrl}">${value2.name}</a>`;
                                } else {
                                    // CHILD WITH GRANDCHILD (SUB-SUB-MODULE)
                                    let grandchildHtml = '';
                                    $.each(subSubModule, function (index3, value3) {
                                        let gChildUrl = $ummu.sidebar.sbadmin2.getUrl(value3.kode);
                                        let activeClass3 = ($ummu.vars.module_kode === value3.kode) ? 'active' : '';
                                        grandchildHtml += `<a class="nav-link2 collapse-item ${activeClass3}" href="${gChildUrl}">${value3.name}</a>`;
                                    });

                                    subModuleHtml += `
                                        <a class="nav-link2 collapsed collapse-item ${activeClassGroup2}" href="javascript:void(0);" 
                                        data-toggle="collapse" data-target="#grandchild_${value2.kode}">
                                            <span>${value2.name}</span> <i class="bi bi-caret-right-fill"></i>
                                        </a>
                                        <nav class="sidenav-menu-nestedz navz accordionz" id="accordionSidenavAppsMenu${value2.kode}">
                                            <div class="collapse" id="grandchild_${value2.kode}" data-parent="#accordionSidenavAppsMenu${value2.kode}">
                                                <nav class="sidenav-menu-nested nav">
                                                    ${grandchildHtml}
                                                </nav>
                                            </div>
                                        </nav>`
                                    ;
                                }
                            });

                            parentHtml = `
                                <li class="nav-item ${activeClass}">
                                    <a class="nav-link collapsed" href="${modulUrl}" data-toggle="collapse" 
                                    data-target="#child_${value.kode}" aria-expanded="false">
                                        ${icon} <span>${value.name}</span>
                                    </a>
                                    <div id="child_${value.kode}" class="collapse" data-parent="#accordionSidebar">
                                        <div class="bg-white py-2 collapse-inner rounded">
                                            <h6 class="collapse-header">${value.category_name}</h6>
                                            ${subModuleHtml}
                                        </div>
                                    </div>
                                </li>`
                            ;
                        }

                        $sidebar.append(parentHtml);
                    });
                } else {
                    console.log("Data menu tidak ditemukan di localStorage");
                }
            },

            renderSidebar: function () {
                const rawData = localStorage.getItem('ummu_sidebar_menu');

                if (rawData) {
                    const rows = JSON.parse(rawData);
                    const $sidebar = $('#UmmuaccordionSidebarChild');
                    $sidebar.empty(); // Bersihkan sidebar sebelum render

                    $.each(rows, function (index, value) {
                        let parentHtml = '';
                        let icon = $ummu.sidebar.sbadmin2.decodeIcon(value.icon);
                        let modulUrl = value.sub_module ? "#" : $ummu.sidebar.sbadmin2.getUrl(value.kode);
                        let g = $ummu.url.getParam('g') ? $ummu.url.getParam('g') : "";
                        let g2 = $ummu.url.getParam('g2') ? $ummu.url.getParam('g2') : "";
                        let activeClass = (g === value.kode) ? 'active' : '';


                        if (!value.sub_module || value.sub_module.length === 0) {
                            // SINGLE PARENT
                            parentHtml = `
                                <li class="nav-item">
                                    <a class="nav-link" href="${modulUrl}">
                                        ${icon} <span>${value.name}</span>
                                    </a>
                                </li>
                            `;
                        } else {
                            // PARENT WITH SUB-MODULE
                            let subModuleHtml = '';

                            $.each(value.sub_module, function (index2, value2) {
                                let icon2 = $ummu.sidebar.sbadmin2.decodeIcon(value2.icon);
                                let subSubModule = value2.sub_sub_module || null;
                                let subModuleUrl = subSubModule ? "#" : $ummu.sidebar.sbadmin2.getUrl(value2.kode);
                                let activeClass2 = ($ummu.vars.module_kode === value2.kode) ? 'active' : '';
                                let activeClassGroup2 = (g2 === value2.kode) ? 'active' : '';

                                if (!subSubModule) {
                                    // SINGLE CHILD
                                    subModuleHtml += `<a class="collapse-item ${activeClass2}" href="${subModuleUrl}">${value2.name}</a>`;
                                    // <!-- Anak Level 1 (Bisa berupa link atau dropdown lagi) -->
                                    // <a class="collapse-item" href="#">Anak Level 1.1</a>
                                } else {
                                    // CHILD WITH GRANDCHILD (SUB-SUB-MODULE)
                                    let grandchildHtml = '';
                                    $.each(subSubModule, function (index3, value3) {
                                        let gChildUrl = $ummu.sidebar.sbadmin2.getUrl(value3.kode);
                                        let activeClass3 = ($ummu.vars.module_kode === value3.kode) ? 'active' : '';
                                        grandchildHtml += `<a class="collapse-item ${activeClass3}" href="${gChildUrl}">${value3.name}</a>`;
                                    });

                                        // <a class="nav-link collapsed ${activeClassGroup2}" href="javascript:void(0);" 
                                        // data-toggle="collapse" data-target="#grandchild_${value2.kode}">
                                        //     <span>${value2.name}</span> <i class="bi bi-caret-right-fill"></i>
                                        // </a>
                                        // <div class="collapse" id="accordionSidenavAppsMenu${value2.kode}">
                                        //     <div class="collapse" id="grandchild_${value2.kode}" data-parent="#accordionSidenavAppsMenu${value2.kode}">
                                        //         <nav class="sidenav-menu-nested nav">
                                        //             ${grandchildHtml}
                                        //         </nav>
                                        //     </div>
                                        // </div>
                                    // <!-- Sub-dropdown Anak Level 1 ke Level 2 -->
                                    subModuleHtml += `
                                        <a class="nav-link collapsed ${activeClassGroup2}" href="#" data-toggle="collapse" data-target="#menuLevel2_${value2.kode}">
                                            <span>${value2.name}</span>
                                        </a>
                                        <div id="menuLevel2_${value2.kode}" class="collapse">
                                            <div class="collapse-inner">
                                                ${grandchildHtml}
                                            </div>
                                        </div>
                                    `;
                                }
                            });

                                    // <a class="nav-link collapsed" href="${modulUrl}" data-toggle="collapse" 
                                    // data-target="#child_${value.kode}" aria-expanded="false">
                                    //     ${icon} <span>${value.name}</span>
                                    // </a>
                                    // <div id="child_${value.kode}" class="collapse" data-parent="#accordionSidebar">
                                    //     <div class="collapse-inner">
                                    //         <h6 class="collapse-header">${value.category_name}</h6>
                                    //         ${subModuleHtml}
                                    //     </div>
                                    // </div>
                            parentHtml = `
                                <li class="nav-item ${activeClass}">
                                    <a class="nav-link collapsed" href="${modulUrl}" data-toggle="collapse" data-target="#menuLevel1_${value.kode}">
                                        ${icon}
                                        <span>${value.name}</span>
                                    </a>
                                  
                                    <div id="menuLevel1_${value.kode}" class="collapse">
                                        <div class="collapse-inner">
                                            ${subModuleHtml}
                                        </div>
                                    </div>
                                </li>
                            `;
                        }

                        $sidebar.append(parentHtml);
                    });
                } else {
                    console.log("Data menu tidak ditemukan di localStorage");
                }
            },
        },
    },

    topbar: {
        renderTopbar: function() {
            const navbar = $('#navbars02 ul');
            navbar.empty(); // Bersihkan sidebar sebelum render

            if ($ummu.sidebar.group) {
                const rawData = localStorage.getItem('ummu_sidebar_menu');

                if (rawData) {
                    const menuList = JSON.parse(rawData) || [];

                    // Menggabungkan parent dan semua sub_module ke dalam 1 array
                    const allModules = menuList.flatMap(item => [
                      item, 
                      ...(item.sub_module || [])
                    ]);

                    // Cari item dengan kode dari $ummu.sidebar.group
                    const dataGroup = allModules.find(item => item.kode === $ummu.sidebar.group);

                    if (dataGroup) {
                        // console.log(dataGroup);

                        let icon = $ummu.sidebar.sbadmin2.decodeIcon(dataGroup.icon);
                        let groupName = dataGroup.name;
                        let subModule = dataGroup.sub_module;
                        let rows = subModule;
                        let listModule = '';

                        $.each(rows, function (index, value) {
                            listModule += `
                                <a class="dropdown-item" href="${$ummu.sidebar.sbadmin2.getUrl(value.kode)}">
                                    ${value.name}
                                </a>
                            `;
                        });

                        var htmlGroup = `<li class="nav-item dropdown">
                                <a class="nav-link dropdown-toggle" href="#" data-toggle="dropdown" aria-expanded="false">
                                    ${icon} 
                                    <span class="d-none d-lg-inline ml-2">${groupName}</span>
                                </a>
                                <div class="dropdown-menu dropdown-menu-right shadow animated--grow-in dropdown-scroll" aria-labelledby="customDropdown">
                                    ${listModule}
                                </div>
                            </li>
                        `;

                        navbar.append(htmlGroup);

                        // console.log(groupName);
                        // console.log(subModule);
                    }else{
                        console.log('Tidak ada Sub-Module pada Module ini.')
                    }
                }
            }
        }
    },

    loader: function (modal) {
        $("#modal_loader").modal(modal);
    },

    loaderShow: function () {
        $("#modal_loader").modal("show");
    },

    loaderHide: function (intvl) {
        if (intvl) {
            setTimeout(function () {
                $("#modal_loader").modal("hide");
            }, intvl);
        } else {
            $("#modal_loader").modal("hide");
        }
    },

    // Helper functions
    showLoader: function(message = 'Memproses...') {
        if ($('#global-loader').length === 0) {
            $('body').append(`
                <div id="global-loader" style="
                    position: fixed; inset: 0; z-index: 9999;
                    background: rgba(0,0,0,0.5);
                    display: flex; align-items: center; justify-content: center;
                    flex-direction: column; color: #fff; font-family: sans-serif;
                ">
                    <div class="loader-spinner" style="
                        width: 50px; height: 50px;
                        border: 5px solid rgba(255,255,255,0.3);
                        border-top-color: #fff;
                        border-radius: 50%;
                        animation: spin 0.8s linear infinite;
                    "></div>
                    <p style="margin-top: 15px; font-size: 16px;">${message}</p>
                    <style>
                        @keyframes spin { to { transform: rotate(360deg); } }
                    </style>
                </div>
            `);
        }
    },

    hideLoader: function() {
        $('#global-loader').remove();
    },

    newURL: function () {
        return new URL(window.location.href)
    }
};

$(document).ready(function () {
    $ummu.register.apply();
});

/**
 * Functions
 * */
function resdel() {
    $("#response_deleted").modal("show");
}

function newURL() {
    return new URL(window.location.href)
}
/**
 * End Function
 * */

/**
* GLOBAL VARIABLE
* */
var $globalVar = {
    page: null,
    class: null,
    location_hash: null,
};

/**
* GLOBAL FUNCTION
* */
var $globFunc = {
    ch_message: function (message) {
        const text = '<i class="fas fa-info-circle"></i> ' + message + " . . .";
        $("#response_message").html(text).addClass("text-success msg_animation");
    },

    ch_message_modal: function (message) {
        const text = '<i class="fas fa-info-circle"></i> ' + message + " . . .";
        $("#response_message_modal")
            .html(text)
            .addClass("text-success msg_animation");
    },

    ch_message_modal_modal: function (message) {
        const text = '<i class="fas fa-info-circle"></i> ' + message + " . . .";
        $("#response_message_modal_modal")
            .removeClass()
            .html(text)
            .addClass("text-success msg_animation");
    },

    countDate: function (datetime1, datetime2) {
        var inDetik = new Date(datetime2) - new Date(datetime1);
        var inMenit = Math.floor(inDetik / 60000);
        var inJam = Math.floor(inMenit / 60);
        var inHari = Math.floor(inJam / 24);

        var menit = inMenit - inJam * 60;
        var jam = inJam - inHari * 24;

        var response = inHari + " days, " + jam + " hours, " + menit + " minutes";

        return response;
    },
    countDate2: function (datetime1, datetime2) {
        var inDetik = new Date(datetime2) - new Date(datetime1);
        var inMenit = Math.floor(inDetik / 60000);
        var inJam = Math.floor(inMenit / 60);
        var inHari = Math.floor(inJam / 24);

        var menit = inMenit - inJam * 60;
        var jam = inJam - inHari * 24;

        var response =
            inHari +
            " <span class='text-muted'>days</span>, " +
            jam +
            " <span class='text-muted'>hours</span>, " +
            menit +
            " <span class='text-muted'>minutes</span>";

        return response;
    },
    countDate3: function (datetime1, datetime2) {
        var inDetik = new Date(datetime2) - new Date(datetime1);
        var inMenit = Math.floor(inDetik / 60000);
        var inJam = Math.floor(inMenit / 60);
        var inHari = Math.floor(inJam / 24);

        var menit = inMenit - inJam * 60;
        var jam = inJam - inHari * 24;

        var response = inHari + " day, " + jam + " hour, " + menit + " minute";

        return response;
    },
    getIdSelections: function () {
        return $.map($table.bootstrapTable("getSelections"), function (row) {
            return row.id;
        });
    },
    set_value_to_option: function (rows, element_id, kode) {
        $("#" + element_id).empty();
        $("#" + element_id).append(
            "<option value='' selected disabled>Choose...</option>"
        );
        for (let index in rows) {
            if (kode == 1) {
                var text = rows[index].kode + " - " + rows[index].name;
            } else {
                var text = rows[index].name;
            }
            $("#" + element_id).append(
                "<option value='" + rows[index].id + "'>" + text + "</option>"
            );
        }
    },
    set_value_to_option2: function (rows, element_id, kode) {
        $("#" + element_id).empty();
        $("#" + element_id).append(
            "<option value='' selected disabled>Choose...</option>"
        );
        for (let index in rows) {
            if (kode == 1) {
                var text = rows[index].kode + " | " + rows[index].name;
            } else {
                var text = rows[index].name;
            }
            $("#" + element_id).append(
                "<option value='" + rows[index].id + "'>" + text + "</option>"
            );
        }
    },
    set_value_to_option3: function (params) {
        var rows = params.rows;
        var element_id = params.element_id;
        var kode = params.kode;

        $("#" + element_id).empty();
        $("#" + element_id).append(
            "<option value='' selected disabled>Choose...</option>"
        );
        for (let index in rows) {
            if (kode == 1) {
                var text = rows[index].kode + " - " + rows[index].name;
            } else {
                var text = rows[index].name;
            }
            $("#" + element_id).append(
                "<option value='" + rows[index].id + "'>" + text + "</option>"
            );
        }
    },
    date_ymd: function (data) {
        var d = new Date(data),
            month = "" + (d.getMonth() + 1),
            day = "" + d.getDate(),
            year = d.getFullYear();

        if (month.length < 2) month = "0" + month;
        if (day.length < 2) day = "0" + day;

        return [year, month, day].join("-");
    },
    img_ratio: function (element_id) {
        var aspectRatio =
            $("#" + element_id + " img").width() /
            $("#" + element_id + " img").height();

        if (aspectRatio > 1) {
            $("#" + element_id).addClass("circular--landscape");
        } else if (aspectRatio < 1) {
            $("#" + element_id).addClass("circular--portrait");
        } else {
            $("#" + element_id).addClass("circular--square");
        }
    },
    header_avatar_ratio: function (element_id) {
        var aspectRatio = $(element_id).width() / $(element_id).height();

        if (aspectRatio > 1) {
            $(element_id).addClass("circular--landscape-35");
        } else if (aspectRatio < 1) {
            $(element_id).addClass("circular--portrait-35");
        } else {
            $(element_id).addClass("circular--square-35");
        }
    },
    modal_fullscreen: function (element_id) {
        var el = $(element_id);
        var hasClass = el.hasClass("modal-fullscreen");

        if (hasClass == true) {
            el.removeClass("modal-fullscreen");
        } else {
            el.addClass("modal-fullscreen");
        }
    },
};

/**
* GLOBAL HELPERS
* */
var $globalHelper = {
    currency: {
        // format number to US dollar
        us: function (data) {
            let USDollar = new Intl.NumberFormat("en-US", {
                minimumFractionDigits: 2,
                // style: 'currency',
                // currency: ' ',
            });

            return USDollar.format(data);
        },
    },
};

/**
* GLOBAL UPLOAD
* */
var $globalUpload = {
    filename: null,
    randomname: null,
    input_id: null,
    image_id: null,
    ids: [],
    filenames: [],
};

/**
* GLOBAL DATATABLES
* */
var $datatable = {
    umma: function (url, payload) {
        var table = $("#dataTable").DataTable({
            ajax: "/test/0",
            processing: true,
            language: {
                loadingRecords: "&nbsp;",
                processing: '<div class="spinner"></div>',
            },
        });
    },

    config: function (col) {
        return {
            deferLoading: 57,
            processing: true,
            lengthMenu: [10, 50, 100, { label: "All", value: -1 }],
            select: true,
            layout: {
                topStart: {
                    buttons: [
                        "pageLength",
                        {
                            text: "Approve",
                            action: function (e, dt, node, config) {
                                alert("Button activated");
                            },
                        },
                    ],
                },
            },
            columnDefs: [
                {
                    orderable: false,
                    render: DataTable.render.select(),
                    targets: 0,
                },
            ],
            fixedColumns: {
                start: 2,
            },
            order: [[1, "asc"]],
            scrollCollapse: true,
            scrollX: true,
            scrollY: 300,
            select: {
                style: "multi",
                selector: "td:first-child",
            },
            columns: [
                { data: "" },
                {
                    data: "doc_code",
                    render: function (data, type) {
                        return (
                            '<a href="#">' +
                            data +
                            ' <i class="fas fa-external-link-alt ml-2"></i></a>'
                        );
                    },
                },
                {
                    data: "doc_date",
                    render: function (data, type) {
                        return $globFunc.date_ymd(data);
                    },
                },
                { data: "category" },
                { data: "CostCenterName" },
                { data: "receive_name" },
                { data: "aprove_name" },
                { data: "doc_remark" },
            ],
        };
    },
};

/**
* GLOBAL AJAX
* */
var $globalAjax = {
    ummu: function (url, payload) {
        var jqXHR = $.ajax({
            url: url,
            method: payload.type,
            timeout: 0,
            headers: {
                "Content-Type": payload.contentType,
            },
            data: payload.data,
            prossesing: true,
            language: {
                loadingRecords: "&nbsp;",
                processing: '<div class="spinner"></div>',
            },
            beforeSend: function (e) {
                if (payload.action == "delete") {
                    $("#loader_delete").show();
                } else if (payload.action == "multiple_delete") {
                    $("#loader_mulitple_delete").show();
                } else if (payload.action == "insert" || payload.action == "update") {
                    $("#modal_loader_input").show();
                }

                if (e && e.overrideMimeType) {
                    e.overrideMimeType("application/jsoncharset=UTF-8");
                }
                $(
                    "#response_message, #response_message_modal, #response_message_modal_modal"
                ).removeClass("text-success msg_animation");
            },
            complete: function () {
                if (payload.action == "delete") {
                    $("#loader_delete").hide();
                } else if (payload.action == "multiple_delete") {
                    $("#loader_mulitple_delete").hide();
                } else if (payload.action == "insert" || payload.action == "update") {
                    $("#modal_loader_input").hide();
                }
            },
            success: function (response) {
            },
            error: function (xhr, ajaxOptions, thrownError) {
                alert(xhr.responseText);
            },
        });

        return jqXHR;
    },

    ummay: function (url, payload) {
        var jqXHR = $.ajax({
            url: url,
            method: payload.type,
            timeout: 0,
            headers: {
                "Content-Type": payload.contentType,
            },
            data: payload.data,
            beforeSend: function (e) {
                if (payload.action == "delete") {
                    $("#loader_delete").show();
                } else if (payload.action == "multiple_delete") {
                    $("#loader_mulitple_delete").show();
                } else if (payload.action == "insert" || payload.action == "update") {
                    $("#modal_loader_input").show();
                }

                if (e && e.overrideMimeType) {
                    e.overrideMimeType("application/jsoncharset=UTF-8");
                }
            },
            complete: function () {
                if (payload.action == "delete") {
                    $("#loader_delete").hide();
                } else if (payload.action == "multiple_delete") {
                    $("#loader_mulitple_delete").hide();
                } else if (payload.action == "insert" || payload.action == "update") {
                    $("#modal_loader_input").hide();
                }
            },
            success: function (response) {
            },
            error: function (xhr, ajaxOptions, thrownError) {
                alert(xhr.responseText);
            },
        });

        return jqXHR;
    },

    show: function (url, payload) {
        console.log(payload);
        var jqXHR = $.ajax({
            url: url,
            method: payload.type,
            timeout: 0,
            headers: {
                "Content-Type": payload.contentType,
            },
            data: payload.data,
            beforeSend: function (e) {
                $("#modal_loader_input").show();
                if (e && e.overrideMimeType) {
                    e.overrideMimeType("application/jsoncharset=UTF-8");
                }
                $("#response_message").removeClass("text-success msg_animation");
            },
            complete: function () {
                $("#modal_loader_input").hide();
            },
            success: function (response) {
            },
            error: function (xhr, ajaxOptions, thrownError) {
                alert(xhr.responseText);
            },
        });

        return jqXHR;
    },

    findAll: function (params, url) {
        var data = params.data;

        if (data.sort) {
            var sort = data.sort;
        } else {
            var sort = "id";
        }

        if (data.order) {
            var order = data.order;
        } else {
            var order = "desc";
        }

        var jqXHR = $.ajax({
            url:
                $base_url +
                url +
                "/findAll?limit=" +
                data.limit +
                "&offset=" +
                data.offset +
                "&sort=" +
                sort +
                "&order=" +
                order +
                "&search=" +
                data.search,
            method: "GET",
            timeout: 0,
        });

        return jqXHR;
    },

    save: function (url, method, payload) {
        console.log(payload);
    },

    create: function (url, payload) {
        var jqXHR = $.ajax({
            url: url,
            method: "POST",
            timeout: 0,
            headers: {
                "Content-Type": "application/json",
            },
            data: payload,
            beforeSend: function (e) {
                $("#modal_loader_input").show();
                if (e && e.overrideMimeType) {
                    e.overrideMimeType("application/jsoncharset=UTF-8");
                }
                $("#response_message").html("");
                $("#response_message").removeClass("text-success msg_animation");
            },
            complete: function () {
                $("#modal_loader_input").hide();
            },
            success: function (response) {
            },
            error: function (xhr, ajaxOptions, thrownError) {
                alert(xhr.responseText);
            },
        });

        return jqXHR;
    },

    update: function (url, payload) {
        var jqXHR = $.ajax({
            url: url,
            method: "PUT",
            timeout: 0,
            headers: {
                "Content-Type": "application/json",
            },
            data: payload,
            beforeSend: function (e) {
                $("#modal_loader_input").show();
                if (e && e.overrideMimeType) {
                    e.overrideMimeType("application/jsoncharset=UTF-8");
                }
                $("#response_message").html("");
                $("#response_message").removeClass("text-success msg_animation");
            },
            complete: function () {
                $("#modal_loader_input").hide();
            },
            success: function (response) {
            },
            error: function (xhr, ajaxOptions, thrownError) {
                alert(xhr.responseText);
            },
        });

        return jqXHR;
    },

    delete: function (url, params) { },

    wilayahIndonesia: {
        getRegencies: function (provincie_id, auto_slected) {
            $.ajax({
                type: "GET",
                url:
                    $base_url +
                    "admin/referensi/wilayah_indonesia/regencies/" +
                    provincie_id,
                dataType: "JSON",
                contentType: false,
                processData: false,
            })
                .done(function (result) {
                    var data = result;
                    console.log(data);
                    for (let index in data) {
                        if (data[index].id == auto_slected) {
                            var selected_auto = "selected";
                        } else {
                            var selected_auto = "";
                        }
                        $("#regencies").append(
                            "<option value='" +
                            data[index].id +
                            "'" +
                            selected_auto +
                            " >" +
                            data[index].name +
                            "</option>"
                        );
                    }
                    $("#regencies").attr("disabled", false);

                    $("#regencies").select2({
                        dropdownParent: $("#InsertModal"),
                        theme: "bootstrap4",
                    });
                })
                .fail(function () {
                });
        },

        getDistricts: function (regencie_id, auto_slected) {
            $.ajax({
                type: "GET",
                url:
                    $base_url +
                    "admin/referensi/wilayah_indonesia/districts/" +
                    regencie_id,
                dataType: "JSON",
                contentType: false,
                processData: false,
            })
                .done(function (result) {
                    var data = result;
                    console.log(data);
                    for (let index in data) {
                        if (data[index].id == auto_slected) {
                            var selected_auto = "selected";
                        } else {
                            var selected_auto = "";
                        }
                        $("#districts").append(
                            "<option value='" +
                            data[index].id +
                            "'" +
                            selected_auto +
                            ">" +
                            data[index].name +
                            "</option>"
                        );
                    }
                    $("#districts").attr("disabled", false);

                    $("#districts").select2({
                        dropdownParent: $("#InsertModal"),
                        theme: "bootstrap4",
                    });
                })
                .fail(function () {
                });
        },

        getVillages: function (district_id, auto_slected) {
            $.ajax({
                type: "GET",
                url:
                    $base_url +
                    "admin/referensi/wilayah_indonesia/villages/" +
                    district_id,
                dataType: "JSON",
                contentType: false,
                processData: false,
            })
                .done(function (result) {
                    var data = result;
                    console.log(data);
                    for (let index in data) {
                        if (data[index].id == auto_slected) {
                            var selected_auto = "selected";
                        } else {
                            var selected_auto = "";
                        }
                        $("#villages").append(
                            "<option value='" +
                            data[index].id +
                            "'" +
                            selected_auto +
                            ">" +
                            data[index].name +
                            "</option>"
                        );
                    }
                    $("#villages").attr("disabled", false);

                    $("#villages").select2({
                        dropdownParent: $("#InsertModal"),
                        theme: "bootstrap4",
                    });
                })
                .fail(function () {
                });
        },
    },

    masterData: {},

    getRefStatusMahasiswa: function () {
        var jqXHR = $.ajax({
            type: "GET",
            url: $base_url + "admin/referensi/get_ref_status_mahasiswa/",
            dataType: "JSON",
            contentType: false,
            processData: false,
        });

        return jqXHR;
    },

    getRefJenisTinggal: function () {
        var jqXHR = $.ajax({
            type: "GET",
            url: $base_url + "admin/referensi/jenis_tinggal/",
            dataType: "JSON",
            contentType: false,
            processData: false,
        });

        return jqXHR;
    },

    getRefAlatTransportasi: function () {
        var jqXHR = $.ajax({
            type: "GET",
            url: $base_url + "admin/referensi/alat_transportasi/",
            dataType: "JSON",
            contentType: false,
            processData: false,
        });

        return jqXHR;
    },

    getRefPekerjaan: function () {
        var jqXHR = $.ajax({
            type: "GET",
            url: $base_url + "admin/referensi/pekerjaan/",
            dataType: "JSON",
            contentType: false,
            processData: false,
        });

        return jqXHR;
    },

    getRefPenghasilan: function () {
        var jqXHR = $.ajax({
            type: "GET",
            url: $base_url + "admin/referensi/penghasilan/",
            dataType: "JSON",
            contentType: false,
            processData: false,
        });

        return jqXHR;
    },

    getRefPendidikan: function () {
        var jqXHR = $.ajax({
            type: "GET",
            url: $base_url + "admin/referensi/pendidikan/",
            dataType: "JSON",
            contentType: false,
            processData: false,
        });

        return jqXHR;
    },

    getProdi: function () {
        var jqXHR = $.ajax({
            type: "GET",
            url:
                $base_url +
                "admin/prodi/findAll?limit=10&offset=0&sort=id&order=desc&search=",
            dataType: "JSON",
            contentType: false,
            processData: false,
        });

        return jqXHR;
    },
};

/**
* GLOBAL REFERENCES
* */
var $globalRef = {
    getAll: function () {
        $globalRef.getProvinces();
        $globalRef.getRefAgama();
        $globalRef.getRefStatusMahasiswa();
        $globalRef.getRefJenisTinggal();
        $globalRef.getRefAlatTransportasi();
        $globalRef.getRefPendidikan();
        $globalRef.getRefPekerjaan();
        $globalRef.getRefPenghasilan();
        $globalRef.getRoles();
    },

    getProvinces: function (selectedID = null) {
        var $data = $ref.provinces;
        $("#provinces").empty();
        if (selectedID === null) {
            $("#provinces").append(
                "<option value='' selected disabled>Choose...</option>"
            );
            for (let index in $data) {
                $("#provinces").append(
                    "<option value='" +
                    $data[index].id +
                    "'>" +
                    $data[index].name +
                    "</option>"
                );
            }
        } else {
            $("#provinces").append("<option value='' disabled>Choose...</option>");
            for (let index in $data) {
                $("#provinces").append(
                    "<option value='" +
                    $data[index].id +
                    "'" +
                    selectedID +
                    ">" +
                    $data[index].name +
                    "</option>"
                );
            }
        }
        $("#provinces").select2({
            dropdownParent: $("#InsertModal"),
            theme: "bootstrap4",
            // placeholder: "Buscar y Selecionar",
            // width: 'auto',
            // dropdownAutoWidth: true,
            // allowClear: true,
        });
    },

    getRefAgama: function () {
        var $referensi = localStorage.getItem("referensi");
        var $ref = JSON.parse($referensi);
        var $data = $ref.agama;

        $("#agama").empty();
        $("#agama").append("<option value='' selected disabled>Choose...</option>");
        for (let index in $data) {
            $("#agama").append(
                "<option value='" +
                $data[index].id +
                "'>" +
                $data[index].name +
                "</option>"
            );
        }
        $("#agama").select2({
            dropdownParent: $("#InsertModal"),
            theme: "bootstrap4",
        });
    },

    getRefStatusMahasiswa: function () {
        var $data = $ref.status_mhs;

        $("#status").empty();
        $("#status").append(
            "<option value='' selected disabled>Choose...</option>"
        );
        for (let index in $data) {
            $("#status").append(
                "<option value='" +
                $data[index].id +
                "'>" +
                $data[index].name +
                "</option>"
            );
        }
    },

    getRefJenisTinggal: function () {
        var $data = $ref.jenis_tinggal;

        $("#jenis_tinggal").empty();
        $("#jenis_tinggal").append(
            "<option value='' selected disabled>Choose...</option>"
        );
        for (let index in $data) {
            $("#jenis_tinggal").append(
                "<option value='" +
                $data[index].id +
                "'>" +
                $data[index].name +
                "</option>"
            );
        }
        $("#jenis_tinggal").select2({
            dropdownParent: $("#InsertModal"),
            theme: "bootstrap4",
        });
    },

    getRefAlatTransportasi: function () {
        var $data = $ref.alat_transportasi;

        $("#alat_transportasi").empty();
        $("#alat_transportasi").append(
            "<option value='' selected disabled>Choose...</option>"
        );
        for (let index in $data) {
            $("#alat_transportasi").append(
                "<option value='" +
                $data[index].id +
                "'>" +
                $data[index].name +
                "</option>"
            );
        }
        $("#alat_transportasi").select2({
            dropdownParent: $("#InsertModal"),
            theme: "bootstrap4",
        });
    },

    getRefPendidikan: function () {
        var $data = $ref.tingkat_pendidikan;

        $("#pendidikan_ayah, #pendidikan_ibu, #pendidikan_wali").empty();
        $("#pendidikan_ayah, #pendidikan_ibu, #pendidikan_wali").append(
            "<option value='' selected disabled>Choose...</option>"
        );
        for (let index in $data) {
            $("#pendidikan_ayah, #pendidikan_ibu, #pendidikan_wali").append(
                "<option value='" +
                $data[index].id +
                "'>" +
                $data[index].name +
                "</option>"
            );
        }
        $("#pendidikan_ayah, #pendidikan_ibu, #pendidikan_wali").select2({
            dropdownParent: $("#InsertModal"),
            theme: "bootstrap4",
        });
    },

    getRefPekerjaan: function () {
        var $data = $ref.jenis_pekerjaan;

        $("#pekerjaan_ayah, #pekerjaan_ibu, #pekerjaan_wali").empty();
        $("#pekerjaan_ayah, #pekerjaan_ibu, #pekerjaan_wali").append(
            "<option value='' selected disabled>Choose...</option>"
        );
        for (let index in $data) {
            $("#pekerjaan_ayah, #pekerjaan_ibu, #pekerjaan_wali").append(
                "<option value='" +
                $data[index].id +
                "'>" +
                $data[index].name +
                "</option>"
            );
        }
        $("#pekerjaan_ayah, #pekerjaan_ibu, #pekerjaan_wali").select2({
            dropdownParent: $("#InsertModal"),
            theme: "bootstrap4",
        });
    },

    getRefPenghasilan: function () {
        var $data = $ref.penghasilan;

        $("#penghasilan_ayah, #penghasilan_ibu, #penghasilan_wali").empty();
        $("#penghasilan_ayah, #penghasilan_ibu, #penghasilan_wali").append(
            "<option value='' selected disabled>Choose...</option>"
        );
        for (let index in $data) {
            $("#penghasilan_ayah, #penghasilan_ibu, #penghasilan_wali").append(
                "<option value='" +
                $data[index].id +
                "'>" +
                $data[index].name +
                "</option>"
            );
        }
    },
};

/**
* GLOBAL FORMATTER
* */
var $globalFormatter = {
    jenis_kelamin: function (id) {
        if (id == 0) {
            return "Perempuan";
        } else if (id == 1) {
            return "Laki-laki";
        } else {
            return "-";
        }
    },

    sesi_kelas: function (id) {
        if (id == 1) {
            return "Pagi";
        } else if (id == 2) {
            return "Malam";
        } else {
            return "-";
        }
    },

    status_mahasiswa: function (id) {
        if (id == 1) {
            return '<span class="badge bg-success">Active</span>';
        } else if (id == 2) {
            return '<span class="badge bg-warning">Cuti</span>';
        } else if (id == 3) {
            return '<span class="badge bg-danger">DO</span>';
        } else if (id == 4) {
            return '<span class="badge bg-secondary">Mengundurkan Diri</span>';
        } else if (id == 5) {
            return '<span class="badge bg-secondary">Pindah</span>';
        } else if (id == 6) {
            return '<span class="badge bg-secondary">Lulus</span>';
        } else {
            return "-";
        }
    },

    forntAwesome: function (data) {
        var icon = $("<textarea />").html(data).text();
        return icon;
    },

    avatar: function (name) {
        if (name) {
            var img =
                '<img class="img-thumbnail" src="' +
                $base_url +
                "uploads/" +
                name +
                '">';
        } else {
            var img = "";
        }
        return img;
    },

    active: function (id) {
        if (id) {
            return '<span class="badge bg-success">Active</span>';
        } else {
            return "-";
        }
    },

    moduleName: function (index, row) {
        if (row.is_parent == "on") {
            var html = "<strong>" + row.name + "</strong>";
        } else {
            var html = row.name;
        }
        return html;
    },

    latlng: function (index, row) {
        if (row.latitude) {
            var html =
                '<a href="http://maps.google.com/maps?q=' +
                row.latitude +
                "," +
                row.longitude +
                '&amp;t=m&amp;hl=en" target="_blank">' +
                row.latitude +
                "," +
                row.longitude +
                "</a>";
        } else {
            var html = "";
        }

        return html;
    },

    join_datetime: function (index, row) { },
};

/**
* GLOBAL EVENTS
* */
var $globalEvents = {
    onClick: {
        dorbittButton: function () {
            $("#btn_show_password").click(function () {
                var type = $("#password").attr("type");
                if (type == "password") {
                    $("#btn_show_password").html('<i class="bi bi-eye-slash-fill"></i>');
                    $("#password").attr("type", "text");
                } else {
                    $("#btn_show_password").html('<i class="bi bi-eye-fill"></i>');
                    $("#password").attr("type", "password");
                }
            });

            $("#message_modal_close").on("click", function () {
                $("#message_modal").modal("hide");
            });

            $("#btn_submit_file_upload").click(function () {
                var file = $("#file_upload").val();
                if (file != "") {
                    $globalUpload.upload_file_gallery();
                } else {
                    alert("Silahkan pilih file terlebih dahulu.");
                }
            });

            $("#btn_endis").click(function () {
                $("#password").val("");
                if ($("#password").is(":disabled")) {
                    $("#password").removeAttr("disabled");
                    $("#trash_icon").show();
                    $("#pencil_icon").hide();
                } else {
                    $("#password").attr("disabled", "disabled");
                    $("#trash_icon").hide();
                    $("#pencil_icon").show();
                }
            });

            $("#btn_modal_max").on("click", function () {
                var el = $("#modal_dialog");
                var hasClass = el.hasClass("modal-lg");
                if (hasClass == true) {
                    el.removeClass("modal-lg");
                    el.addClass("modal-fullscreen");
                } else {
                    el.removeClass("modal-fullscreen");
                    el.addClass("modal-lg");
                }
            });

            $("#dorbitt_open_gallery").click(function () {
                var dataImage = $(this).attr("data-image");
                $globalUpload.show_gallery();
                $("#modal_gallery").modal("show");
            });

            $("#dorbitt_open_gallery2").click(function () {
                var dataImage = $(this).attr("data-image");
                $globalUpload.show_gallery2();
                $("#modal_gallery").modal("show");
            });
            $("#dorbitt_tabs .nav-tabs .nav-link").click(function () {
                var urlhash = $(this).attr("data-bs-target");
                window.location.hash = urlhash;
                Cookies.set("urlhash", urlhash);
            });
        },
    },

    onChange: {
        dorbittCheckBox: function () {
            $(".dorbitt_checkbox").change(function () {
                var element_id = $(this).attr("id");
                if (this.checked) {
                    eval("globalVars." + element_id + " = 1");
                } else {
                    eval("globalVars." + element_id + " = 0");
                }
            });
        },

        dorbittInput: function () {
            $("#file_upload").change(function () {
                var $id = $("#upload_img_thumbnail");
                var $filename = $(this)[0].files[0].name;
                var reader = new FileReader();
                reader.onload = function (e) {
                    $($id).attr("src", e.target.result);
                    $globalUpload.filename = $filename;
                };
                reader.readAsDataURL($(this)[0].files[0]);
            });
        },

        dorbittRadio: function () {
            $(".dorbitt-header #rad_approve").on("change", function () {
                $globalViews.approval.status_detail(1);
            });

            $(".dorbitt-header #rad_pending").on("change", function () {
                $globalViews.approval.status_detail(3);
            });

            $(".dorbitt-header #rad_reject").on("change", function () {
                $globalViews.approval.status_detail(2);
            });
        },
    },

    location_hash: function () {
        var urlhash = window.location.hash;
        var urlhashc = Cookies.get("urlhash");

        if (urlhash == urlhashc) {
            $(".nav-tabs li .nav-link").removeClass("active");
            $("[data-bs-target='" + urlhash + "']").addClass("active");

            $(".tab-content .tab-pane").removeClass("active").removeClass("show");
            $(".tab-content " + urlhash)
                .addClass("active")
                .addClass("show");
        }
    },
};

/**
* GLOBAL VIEWS
* */
var $globalViews = {
    approval: {
        status_detail: function (status) {
            $(
                ".dorbitt-detail .rad-approve, .dorbitt-detail .rad-pending, .dorbitt-detail .rad-reject"
            ).prop("checked", false);
            $(
                ".dorbitt-detail .rad-approve, .dorbitt-detail .rad-pending, .dorbitt-detail .rad-reject"
            ).prop("disabled", false);

            if (status == 1) {
                //approve
                $(".dorbitt-detail .rad-approve").prop("checked", true);
                $(".dorbitt-detail .rad-pending").prop("disabled", true);
            }

            if (status == 2) {
                //reject
                $(".dorbitt-detail .rad-reject").prop("checked", true);
                $(".dorbitt-detail .rad-approve, .dorbitt-detail .rad-pending").prop(
                    "disabled",
                    true
                );
            }

            if (status == 3) {
                //pending
                $(".dorbitt-detail .rad-pending").prop("checked", true);
                $(".dorbitt-detail .rad-reject").prop("disabled", true);
            }
        },
        status_detail_on_load: function (status) {
            $(
                ".dorbitt-detail .rad-approve, .dorbitt-detail .rad-pending, .dorbitt-detail .rad-reject"
            ).prop("disabled", false);

            if (status == 1) {
                //approve
                $(".dorbitt-detail .rad-pending").prop("disabled", true);
            }

            if (status == 2) {
                //reject
                $(".dorbitt-detail .rad-approve, .dorbitt-detail .rad-pending").prop(
                    "disabled",
                    true
                );
            }

            if (status == 3) {
                //pending
                $(".dorbitt-detail .rad-reject").prop("disabled", true);
            }
        },
    },

    modal: {
        message: function () {
            var html =
                '<div class="modal fade" id="message_modal" tabindex="-1" style="z-index: 2000;">' +
                '<div class="modal-dialog">' +
                '<div class="modal-content">' +
                '<div class="modal-header bg-purple">' +
                '<h5 class="modal-title text-light" id="message_title">Messages</h5>' +
                '<button type="button" class="btn-close bg-light" data-bs-dismiss="modal" aria-label="Close"></button>' +
                "</div>" +
                '<div class="alert" id="text_message"></div>' +
                "</div>" +
                "</div>" +
                "</div>";
        },
    },
};

var $app = {
    controllers: {
    },

    dt: {
    }
}

// terser ummu.js -o ummu.min.js


// Pasang listener global untuk lihat apakah xhr.dt benar-benar fire
$(document).on('xhr.dt', function(e, settings, json, xhr) {
    console.log('=== xhr.dt FIRED ===');
    console.log('settings:', settings);
    console.log('json:', json);
    console.log('json.status:', json ? json.status : 'json is NULL/undefined');
});

// Cek juga xhr.dtmodal_*
$(document).on('xhr.dtmodal_crew_ranks', function(e, settings, json) {
    console.log('=== xhr.dtmodal_crew_ranks FIRED ===', json);
});

function showMap(lat, lng) {
    var url = 'https://www.google.com/maps?q=' + lat + ',' + lng + '&output=embed';
    // Tampilkan di modal
    $('#mapModal iframe').attr('src', url);
    $('#mapModal').modal('show');
}

// Event delegation — WAJIB karena DataTables re-render baris
$(document).on('click', '.btn-map', function (e) {
    e.preventDefault();
    
    var lat = $(this).data('lat');
    var lng = $(this).data('lng');
    var url = 'https://www.google.com/maps?q=' + lat + ',' + lng + '&output=embed';
    
    console.log('Opening map:', url); // untuk debug
    
    $('#mapIframe').attr('src', url);
    $('#mapModal').modal('show'); // Bootstrap 4
    // $('#mapModal').modal('show'); // Bootstrap 5 juga sama
});