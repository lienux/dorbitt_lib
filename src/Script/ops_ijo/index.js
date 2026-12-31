var app = {
    register: function () {
        app.config.autoload()
    },

    config: {
        autoload: function () {
            $ummu.func.location_hash()
            $ummu.config.datepicker()
            $ummu.button.sbToolbar()
            localStorage.setItem(`${$ummu.vars.module_kode}_isDtServerSide`, false)
            $ummu.config.dataTables()
            app.controllers.index();
 
            $ummu.dt.modal_list.register("vessel_id", {
                url: "tugboat",
                inputId: "vessel_id",
                inputValueField: "name",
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
                onSelect: function (row) {
                    console.log("tugboat_id dipilih:", row);
                }
            });

            $('#modal_btnUpdate_status').on('click', function(){
                app.controllers.update_status();
            })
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
        
        on_btn_getData_click: function () {
            app.controllers.show()
        },

        update_status: function () {
            var id = $("#id").val();
            var nomor_ijo = $("#nomor_ijo").val();
            var ijo_status = $("#ijo_status").val();

            $ummu.vars.formData.append("nomor_ijo", nomor_ijo);
            $ummu.vars.formData.append("ijo_status", ijo_status);
        
            var payload = {
                "ijo_status": ijo_status,
                "nomor_ijo": nomor_ijo,
            };

            var func = "update/" + id

            var params = {
                "function": 'update/' + id,
                "data": $ummu.vars.formData,
                "loader": true,
            };
           
            var ummu = $ummu.ajax.ummu7(params);   
            ummu.done(function(result) {
                const response = JSON.parse(result);
                $ummu.views.after_sbToolbar_save(response, func, id, payload);

                if (response.status == true) {
                    $('#modalForm_updateStatus').modal('hide');
                    $("#ummu_modal_message #alert").html("");
                    $("#ummu_modal_message #alert").html(response.message);
                    $("#ummu_modal_message").modal("show");
                }else{
                    $(".btn-endis").removeClass('btn-outline-secondary').addClass('btn-primary')
                }
            }).fail(function() {
                // An error occurred
                console.log(ummu)
            });
        },

        on_showLeftModal: function(id) {
            console.log(id)
            if (id == 'vessel_id') {
                $ummu.dt.modal_list.show("vessel_id");
            }
        },

        on_click_tbody_trtd_child_vessel_id: function(row) {
            // console.log(row)
            $("#vessel_id").val(row.name).attr('data-id', row.id)
        },
    },

    validation: {
        save: function() {
            var list = [];
            list = $ummu.validation.inputValidate();

            return list;
        }
    },

    views: {
        formParams: function() {
            return $("#form_input .endis");
        },

        setRow_toForm: function(row) {
            // console.log(row)
            $("#spal").val(row.spal_number).attr('data-id', row.spal_id)
            $("#iDate").val(row.tgl)
            $("#number").val(row.number)
            $("#from_dept").val(row.from_dept_name).attr('data-id', row.from_dept_id)
            $("#to_dept").val(row.to_dept_name).attr('data-id', row.to_dept_id)

            $("#client").val(row.client_name).attr('data-id', row.client_id)
            $("#tugboat").val(row.active_tugboat_name).attr('data-id', row.active_tugboat_id)
            $("#barge").val(row.barge_name).attr('data-id', row.barge_id)
            $("#ukuran_barge").val(row.barge_loa)
            // $("#load_type").val(row.load_type)
            $("#tonnage").val($ummu.formatter.id(row.qty))
            $("#uom").html(row.uom_kode).attr('data-id', row.uom_id)

            $("#eta_loading_port").val(row.eta_loading_port)
            $("#eta_loading_port_to").val(row.eta_loading_port_to)
            $("#loading_port").val(row.loading_port)
            $("#discharge_port").val(row.discharge_port)
            $(".custom-file-label").html(row.fileNameOrigin)
            $("#file_url").attr("href", row.fileUrl)

            if (row.fileNameOrigin) {
                // $("#form_input #file_url span").html(row.fileNameOrigin)
                $("#file_url").attr("href", row.fileUrl)
            }else{
                // $("#form_input #file_url span").html("File not available.")
                $(".custom-file-label").html('No file...')

            }

            $ummu.views.setIdentitiyToForm(row)
            $ummu.button.sbBtn_on_showData()

            if (row.is_release == null || row.is_release == '' || row.is_release == 0) {
                $ummu.button.sbBtnToolbar.addRemove_btnRelease('add');
                $ummu.button.sbBtnToolbar.addRemove_btnEdit('add')
                $ummu.button.sbBtnToolbar.addRemove_btnDelete('add')

                $("#status").html('<span class="badge badge-secondary">Draft</span>')
            }else{
                $ummu.button.sbBtnToolbar.addRemove_btnRelease('rm');
                // $('#btn_edit, #btn_delete').addClass('collapse')
                $ummu.button.sbBtnToolbar.addRemove_btnEdit('rm')
                $ummu.button.sbBtnToolbar.addRemove_btnDelete('rm')

                if (row.is_release == 1) {
                    $("#status").html('<span class="badge badge-secondary">Release</span>')
                }else if (row.is_release == 2) {
                    $("#status").html('<span class="badge badge-primary">Approve</span>')
                }else if (row.is_release == 3) {
                    $("#status").html('<span class="badge badge-warning">Progress</span>')
                }else if (row.is_release == 4) {
                    $("#status").html('<span class="badge badge-success">Done</span>')
                }
            }
        },

        forClear: function() {
            $("#form_input input").val('');
            $("#status, #uom").html('')

            $("#created_at").html('');
            $("#updated_at").html('');
            $("#created_by").html('');
            $("#updated_by").html('');
        },
    },

    dt: {        
        config: {
            index: function() {
                $ummu.dt.init.on("click", "tbody tr td:nth-child(3)", function () {
                    // 1. Ambil data row terlebih dahulu
                    var row = $ummu.dt.init.row(this).data();
                    console.log(row)

                    // app.controllers.onClick_nthChild_3(row);
                    $('#modalForm_updateStatus #id').val(row.id)
                    $('#modalForm_updateStatus #nomor_ijo').val(row.number)
                    $('#modalForm_updateStatus').modal('show')
                });
            },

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
                        title: "STATUS",
                        data: "release_name",
                        render: function(data, type, row) {
                            var text = '';

                            if (row.is_release == null || row.is_release == 0 || row.is_release == 1) {
                                var html = `<a class="btn btn-sm btn-secondary btn-block" href="javascript:void(0);">${data}</a>`;
                            }else if (row.is_release == 2) {
                                var html = `<a class="btn btn-sm btn-primary btn-block" href="javascript:void(0);">${data}</a>`;
                            }else if (row.is_release == 3) {
                                var html = `<a class="btn btn-sm btn-warning btn-block" href="javascript:void(0);">${data}</a>`;
                            }else{
                                var html = `<a class="btn btn-sm btn-success btn-block" href="javascript:void(0);">${data}</a>`;
                            }

                            return html;
                        }
                    },
                    {
                        title: "NO. IJO",
                        data: "number",
                        render: function (data, type, row) {
                            if (type === 'myExport') {
                                var no  = (data || '-').toString().trim();
                                var ref = (row.referensi_doc || '').toString().trim();
                                return ref ? (no + '\r\n' + ref) : no;
                            }
                            return `<div class="font-weight-bold">${$ummu.views.escapeHtml(data || '-')}</div>
                                    <small class="text-muted">${$ummu.views.escapeHtml(row.referensi_doc || '')}</small>`;
                        }
                    },
                    { 
                        title: "TGL. IJO",
                        data: "tgl",
                        render: function (data, type, row) {
                            if (type === 'myExport') {
                                // Pastikan formatnya 'YYYY-MM-DD'
                                return data ? String(data).slice(0, 10) : '';
                            }
                            return $ummu.views.escapeHtml(data || '-');
                        }
                    },
                    { 
                        title: "TYPE",
                        data: "type",
                        render: function (data, type) {
                            if (data === 'fc') {
                                var html = '<span class="badge badge-fc">FC</span>';
                            }else{
                                var html = '<span class="badge badge-tc">TC</span>';
                            }

                            return html;
                        }
                    },
                    { 
                        title: "CLIENT",
                        data: "client_name",
                        // render: function (data, type, row) {
                        //     if (row.type === 'fc') {
                        //         var type = '<span class="badge badge-fc">FC</span>';
                        //     }else{
                        //         var type = '<span class="badge badge-tc">TC</span>';
                        //     }

                        //     var html = `<div class="font-weight-bold">${data}</div>
                        //     <small class="">${type}</small>`;

                        //     return html;
                        // }
                    },
                    { 
                        title: "TUGBOAT/BARGE",
                        data: null,
                        render: function (data, type, row) {
                            var tugboat = row.tugboat_name || '-';
                            var barge   = row.barge_name || '-';
                            var html = `<div>
                                <div>${tugboat}</div>
                                <small class="text-muted">${barge}</small>
                            </div>`;

                            if (type === 'myExport') {
                                return tugboat.toString().trim() + '\r\n' + barge.toString().trim();
                            }

                            return html;
                        }
                    },
                    { 
                        title: "RUTE",
                        data: 'rute_perjalanan',
                        render: function(data, type, row) {
                            var html = `<div class="text-muted">${data}</div>`;

                            return html;
                        }
                    },
                    { 
                        title: 'POL / <i class="fas fa-map-marker-alt text-danger"></i> POD',
                        data: null,
                        render: function (data, type, row) {
                            var pol = row.loading_port || '-';
                            var pod   = row.discharge_port || '-';
                            if (pod === '-') {
                                var icon = '';
                            }else{
                                var icon = '<i class="fas fa-map-marker-alt text-danger"></i>';
                            }

                            var html = `<div>
                                <div>${pol}</div>
                                <small class="text-muted">${icon} ${pod}</small>
                            </div>`;

                            if (type === 'myExport') {
                                return pol.toString().trim() + '\r\n' + pod.toString().trim();
                            }

                            return html;
                        }
                    },
                    { 
                        title: "NO. SPAL",
                        data: 'spal_number',
                        render: function(data, type, row) {
                            var html = `<div class="text-muted">${data}</div>`;

                            return html;
                        }
                    },
                ];
        
                return columns;
            },

            on_reload_params: function (d) {
                var vessel_id = $("#form_filter #vessel_id").data('id');
                if (vessel_id) d.vessel_id = vessel_id;
            },

            onClick_nthChild_2: function(row) {
                console.log(row)
            },

            customizeMyExport: function (xlsx, options, dtApi, config) {
                var sheet  = xlsx.xl.worksheets['sheet1.xml'];
                var styles = xlsx.xl['styles.xml'];
                if (!sheet || !styles) return;

                var NS = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
                var $sheet = $(sheet);
                var $rows  = $sheet.find('row');

                // 1. Cari baris header (mendukung baris judul di atasnya)
                var headerRowIdx = -1;
                $rows.each(function (idx) {
                    var rowText = $(this).text().toUpperCase();
                    if (rowText.indexOf('NO. SPAL') !== -1 || rowText.indexOf('NO. IJO') !== -1 || rowText.indexOf('TANGGAL') !== -1) {
                        headerRowIdx = idx;
                        return false;
                    }
                });
                if (headerRowIdx === -1) headerRowIdx = 1;

                var headerRow = $rows.get(headerRowIdx);

                // 2. Font & Fill Header
                var $fonts = $(styles).find('fonts');
                var headerFontId = $fonts.children('font').length;
                var hFont = styles.createElementNS(NS, 'font');
                hFont.appendChild(styles.createElementNS(NS, 'b'));
                var hColor = styles.createElementNS(NS, 'color');
                hColor.setAttribute('rgb', 'FFFFFFFF');
                hFont.appendChild(hColor);
                var hSz = styles.createElementNS(NS, 'sz');
                hSz.setAttribute('val', '10');
                hFont.appendChild(hSz);
                $fonts[0].appendChild(hFont);
                $fonts.attr('count', headerFontId + 1);

                var $fills = $(styles).find('fills');
                var headerFillId = $fills.children('fill').length;
                var hFill = styles.createElementNS(NS, 'fill');
                var pFill = styles.createElementNS(NS, 'patternFill');
                pFill.setAttribute('patternType', 'solid');
                var fg = styles.createElementNS(NS, 'fgColor');
                fg.setAttribute('rgb', 'FF1E3A8A');
                pFill.appendChild(fg);
                hFill.appendChild(pFill);
                $fills[0].appendChild(hFill);
                $fills.attr('count', headerFillId + 1);

                // 3. CellXfs: Header, Wrap+RichText, dan Text (@) untuk TANGGAL / NO. SPAL
                var $xfs    = $(styles).find('cellXfs');
                var $baseXf = $xfs.children('xf').first();
                var baseNum = $baseXf.attr('numFmtId') || '0';
                var baseBrd = $baseXf.attr('borderId') || '0';
                var baseFnt = $baseXf.attr('fontId') || '0';
                var baseFil = $baseXf.attr('fillId') || '0';

                var headerXfId = $xfs.children('xf').length;
                var headerXf   = styles.createElementNS(NS, 'xf');
                headerXf.setAttribute('numFmtId', baseNum);
                headerXf.setAttribute('fontId', String(headerFontId));
                headerXf.setAttribute('fillId', String(headerFillId));
                headerXf.setAttribute('borderId', baseBrd);
                headerXf.setAttribute('xfId', '0');
                headerXf.setAttribute('applyFont', '1');
                headerXf.setAttribute('applyFill', '1');
                headerXf.setAttribute('applyAlignment', '1');
                var hAlign = styles.createElementNS(NS, 'alignment');
                hAlign.setAttribute('horizontal', 'left');
                hAlign.setAttribute('vertical', 'center');
                hAlign.setAttribute('wrapText', '1');
                headerXf.appendChild(hAlign);
                $xfs[0].appendChild(headerXf);

                var wrapXfId = $xfs.children('xf').length;
                var wrapXf   = styles.createElementNS(NS, 'xf');
                wrapXf.setAttribute('numFmtId', '49');
                wrapXf.setAttribute('fontId', baseFnt);
                wrapXf.setAttribute('fillId', baseFil);
                wrapXf.setAttribute('borderId', baseBrd);
                wrapXf.setAttribute('xfId', '0');
                wrapXf.setAttribute('applyNumberFormat', '1');
                wrapXf.setAttribute('applyAlignment', '1');
                var wAlign = styles.createElementNS(NS, 'alignment');
                wAlign.setAttribute('horizontal', 'left');
                wAlign.setAttribute('vertical', 'top');
                wAlign.setAttribute('wrapText', '1');
                wrapXf.appendChild(wAlign);
                $xfs[0].appendChild(wrapXf);

                var textXfId = $xfs.children('xf').length;
                var textXf   = styles.createElementNS(NS, 'xf');
                textXf.setAttribute('numFmtId', '49');
                textXf.setAttribute('fontId', baseFnt);
                textXf.setAttribute('fillId', baseFil);
                textXf.setAttribute('borderId', baseBrd);
                textXf.setAttribute('xfId', '0');
                textXf.setAttribute('applyNumberFormat', '1');
                var tAlign = styles.createElementNS(NS, 'alignment');
                tAlign.setAttribute('horizontal', 'left');
                tAlign.setAttribute('vertical', 'top');
                textXf.appendChild(tAlign);
                $xfs[0].appendChild(textXf);

                $xfs.attr('count', textXfId + 1);

                // 4. Peta huruf kolom dari header
                var colMap = {};
                $(headerRow).children('c').each(function () {
                    var label = ($(this).text() || '').trim().toUpperCase();
                    var m = (this.getAttribute('r') || '').match(/^([A-Z]+)/i);
                    if (label && m) colMap[label] = m[1].toUpperCase();
                });

                function setInlineText(cell, value, styleId) {
                    while (cell.firstChild) cell.removeChild(cell.firstChild);
                    cell.setAttribute('t', 'inlineStr');
                    cell.setAttribute('s', String(styleId));
                    var isEl = sheet.createElementNS(NS, 'is');
                    var tEl  = sheet.createElementNS(NS, 't');
                    tEl.setAttribute('xml:space', 'preserve');
                    tEl.textContent = value;
                    isEl.appendChild(tEl);
                    cell.appendChild(isEl);
                }

                function setInlineRichText(cell, rawText, styleId) {
                    var parts = rawText.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
                    while (cell.firstChild) cell.removeChild(cell.firstChild);
                    cell.setAttribute('t', 'inlineStr');
                    cell.setAttribute('s', String(styleId));

                    var isEl = sheet.createElementNS(NS, 'is');
                    for (var i = 0; i < parts.length; i++) {
                        var rEl = sheet.createElementNS(NS, 'r');
                        if (i > 0) {
                            var rPr = sheet.createElementNS(NS, 'rPr');
                            var col = sheet.createElementNS(NS, 'color');
                            col.setAttribute('rgb', 'FF6C757D');
                            rPr.appendChild(col);
                            rEl.appendChild(rPr);
                        }
                        var tEl = sheet.createElementNS(NS, 't');
                        tEl.setAttribute('xml:space', 'preserve');
                        tEl.textContent = (i < parts.length - 1) ? (parts[i] + '\n') : parts[i];
                        rEl.appendChild(tEl);
                        isEl.appendChild(rEl);
                    }
                    cell.appendChild(isEl);
                    return parts.length;
                }

                function serialToYmd(val) {
                    var s = String(val || '').trim();
                    if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
                    if (/^\d{5}$/.test(s)) {
                        var serial = parseInt(s, 10);
                        return new Date((serial - 25569) * 86400 * 1000).toISOString().slice(0, 10);
                    }
                    return s;
                }

                // 5. Terapkan warna pada header
                headerRow.setAttribute('ht', '24');
                headerRow.setAttribute('customHeight', '1');
                $(headerRow).children('c').each(function () {
                    this.setAttribute('s', String(headerXfId));
                });

                // 6. Proses baris data
                $rows.slice(headerRowIdx + 1).each(function () {
                    var row = this;
                    var maxLines = 1;

                    $(row).children('c').each(function () {
                        var cell = this;
                        var m = (cell.getAttribute('r') || '').match(/^([A-Z]+)/i);
                        var colLetter = m ? m[1].toUpperCase() : '';
                        var type = cell.getAttribute('t');
                        var raw = type === 'inlineStr'
                            ? ($(cell).find('is').text() || '')
                            : ($(cell).find('v').text() || '');

                        if (colMap['TANGGAL'] && colLetter === colMap['TANGGAL']) {
                            setInlineText(cell, serialToYmd(raw), textXfId);
                            return;
                        }

                        if (colMap['NO. SPAL'] && colLetter === colMap['NO. SPAL']) {
                            setInlineText(cell, String(raw || '').trim(), textXfId);
                            return;
                        }

                        if (/[\r\n]/.test(raw)) {
                            var lines = setInlineRichText(cell, raw, wrapXfId);
                            maxLines = Math.max(maxLines, lines);
                        }
                    });

                    if (maxLines > 1) {
                        row.setAttribute('ht', String(maxLines * 18));
                        row.setAttribute('customHeight', '1');
                    }
                });
            },
        },
    },
};

$(document).ready(function () {
    app.config.autoload()
});