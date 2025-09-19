$(document).ready(function() {
    $uparr = [];
    $head = [];
    $newcols = [];
    fromtextval = 0;

    function numberin(str) {
        str += '';
        k = str.replace(/[^\d.-]/g, '');
        res = 0;
        if ($.isNumeric(k)) res = Number(k);
        return res;
    }

    $('#id_infile').bind('change', function(ev) {
        $uparr = [];
        $head = [];
        Upload();
    });



    $('.ui.dropdown').dropdown();

    $('#id_addnewcol').click(function(e) {
        $.ajax({
            url: $('#id_siteurl').val() + 'Welcome/add_field',
            type: "POST",
            data: { in_table: $('#id_totable').val(), in_colname: $.trim($('#id_newcolname').val()), in_size: numberin($('#id_newcolsize').val()), in_type: $('#id_newcoltype').val() },
            success: function(data) {
                tbl = '<tr><td style="width:50%;padding-top:8px;padding-bottom:8px">' + $.trim($('#id_newcolname').val()) + '</td><td style="border:1px solid black" class="droparea" data-t="0"></td></tr>';
                $('#id_totabletbl').append(tbl);

            },
            error: function(j, k, l) {
                // alert('Table creation Failed');
            }
        });
    });
    $('#id_createtable').click(function(e) {
        tblname = $.trim($('#id_tablename').val());
        if ($head.length == 0 || tblname == '') {
            alert('No file chosen / No table Name');
        } else {
            txt = gettabletext();
            $.ajax({
                url: $('#id_siteurl').val() + 'Welcome/create_table',
                type: "POST",
                data: { in_qry: txt, in_tbl_name: tblname },
                success: function(data) {
                    // $content=JSON.parse(data);
                    alert('Table Created');
                    tbl = '';
                    for (let i = 0; i < $newcols.length; i++) {
                        tbl += '<tr><td style="width:50%;padding:5px;" draggable="true" class="dragarea">' + $newcols[i] + '</td></tr>';
                    }
                    $('#id_fromtabletbl').html(tbl);

                },
                error: function(j, k, l) {
                    alert('Table creation Failed');
                }
            });
        }

    });

    $('#id_createtableload').click(function(e) {
        tblname = $.trim($('#id_tablename').val());
        if ($head.length == 0 || tblname == '') {
            alert('No file chosen / No table Name');
        } else {
            txt = gettabletext();

            $final = [];
            for (let i = 0; i < $uparr.length; i++) {
                $ins = {};
                for (let k = 0; k < $newcols.length; k++) {
                    $ins[$newcols[k]] = $uparr[i][k];
                }
                $final.push($ins);
            }

            $.ajax({
                url: $('#id_siteurl').val() + 'Welcome/create_table',
                type: "POST",
                data: { in_qry: txt, in_tbl_name: tblname, in_data: JSON.stringify($final) },
                success: function(data) {
                    alert('Data Upload Success');
                },
                error: function(j, k, l) {
                    alert('Table creation Failed');
                }
            });
        }

    });

    function gettabletext() {
        var txt = 'CREATE TABLE `' + tblname + '` ('; //  `a` int(11) NOT NULL,`b` double NOT NULL,`c` varchar(10) NOT NULL,`d` date NOT NULL';
        for (let i = 0; i < $head.length; i++) {
            typ = $head[i].split('_');
            colname = $head[i].split('_').splice(0, typ.length - 1).join('_');
            typ = typ[typ.length - 1];
            coltype = '';
            colsize = 0;
            switch (typ) {
                case 'i':
                    coltype = 'int';
                    colsize = 11;
                    break;
                case 'd':
                    coltype = 'double';
                    colsize = 0;
                    break;
                case 't':
                    coltype = 'TEXT';
                    colsize = 0;
                    break;
                case 'dt':
                    coltype = 'date';
                    colsize = 0;
                    break;
                default:
                    typ = typ.replace('v', '');
                    if ($.isNumeric(typ)) typ = Number(typ);
                    if (typ > 0) {
                        coltype = 'varchar';
                        colsize = typ;
                    } else {
                        alert('Column Type invalid ' + colname);
                        return;
                    }
                    break;
            }
            $newcols.push(colname);
            txt += (i > 0) ? ',' + colname : colname;
            txt += ' ' + coltype + ((colsize > 0) ? '(' + colsize + ')' : '') + ' NOT NULL';
        }
        txt += ') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4';

        return txt;
    }

    $('#id_load_columns').click(function(e) {
        for (let i = 0; i < $head.length; i++) {
            typ = $head[i].split('_');
            colname = $head[i].split('_').splice(0, typ.length - 1).join('_');
            $newcols.push(colname);
        }
        tbl = '';
        for (let i = 0; i < $newcols.length; i++) {
            tbl += '<tr><td style="width:50%;padding:5px;" draggable="true" class="dragarea" >' + $newcols[i] + '</td></tr>';
        }
        $('#id_fromtabletbl').html(tbl);

    });

    function Upload() {
        var fileUpload = document.getElementById("id_infile");
        var regex = /^([a-zA-Z0-9\s_\\.\-:])+(.csv|.txt)$/;
        if (regex.test(fileUpload.value.toLowerCase())) {
            if (typeof(FileReader) != "undefined") {
                var reader = new FileReader();
                reader.onload = function(e) {
                    headcnt = 0;
                    var rows = e.target.result.split("\r\n");
                    if (rows.length == 1) rows = e.target.result.split("\n");
                    for (var i = 0; i < rows.length; i++) {
                        cols = rows[i].split(",");
                        if (i == 0) {
                            $head = cols;
                            headcnt = cols.length;
                            continue;
                        }
                        if (cols.length != headcnt) {
                            alert('Cols mismatch in row ' + i + '--- Head :' + headcnt + " ,Row Count:" + cols.length);
                            break;
                        } else {
                            $uparr.push(cols);
                        }
                    }
                    alert('File Uploaded');
                    console.log($uparr);
                }
                reader.readAsText(fileUpload.files[0]);
            } else {
                alert("This browser does not support HTML5.");
            }
        } else {
            alert("Please upload a valid CSV file.");
        }
    }

    $('#id_totable').change(function() {
        $.ajax({
            url: $('#id_siteurl').val() + 'Welcome/get_columns',
            type: "POST",
            data: { in_table: $('#id_totable').val() },
            success: function(data) {
                tblcols = JSON.parse(data);

                tbl = '';
                for (let i = 0; i < tblcols.length; i++) {
                    tbl += '<tr><td style="width:50%;padding-top:8px;padding-bottom:8px">' + tblcols[i] + '</td><td style="border:1px solid black" class="droparea" data-t="0"></td></tr>';
                }
                $('#id_totabletbl').html(tbl);

            },
            error: function(j, k, l) {

            }
        });
    });


    $('#id_fromtable').change(function() {
        $.ajax({
            url: $('#id_siteurl').val() + 'Welcome/get_rowcolumns',
            type: "POST",
            data: { in_table: $('#id_fromtable').val() },
            success: function(data) {
                data = JSON.parse(data);
                tblcols = data.fields;
                $uparr = data.rows;
                tbl = '';
                for (let i = 0; i < tblcols.length; i++) {
                    tbl += '<tr><td style="width:50%;padding-top:8px;padding-bottom:8px" class="dragarea">' + tblcols[i] + '</td></tr>';
                }
                $('#id_fromtabletbl').html(tbl);
                $newcols = data.fields;

            },
            error: function(j, k, l) {

            }
        });
    });


    $('#id_fromqry').click(function() {
        $.ajax({
            url: $('#id_siteurl').val() + 'Welcome/get_rowcolumns',
            type: "POST",
            data: { in_table: $('#id_qrytext').val(), in_type: "qry" },
            success: function(data) {
                data = JSON.parse(data);
                tblcols = data.fields;
                $uparr = data.rows;
                tbl = '';
                for (let i = 0; i < tblcols.length; i++) {
                    tbl += '<tr><td style="width:50%;padding-top:8px;padding-bottom:8px" class="dragarea">' + tblcols[i] + '</td></tr>';
                }
                $('#id_fromtabletbl').html(tbl);
                $newcols = data.fields;

            },
            error: function(j, k, l) {

            }
        });
    });


    $(document).on('click', '.dragarea', function() {
        fromtextval = 0;
        $('.dragarea').removeClass('selfordrag');
        $(this).addClass('selfordrag');
        if ($(this).attr('id') == 'id_zerovalue') {
            fromtextval = 1;
        }
    });

    $(document).on('click', '.selfordrag', function() {
        $('.dragarea').removeClass('selfordrag');
        fromtextval = 0;
    });

    $(document).on('click', '.droparea', function() {
        $(this).attr('data-t', fromtextval);
        if (fromtextval > 0) {
            $(this).html($('#id_inputval').val());
        } else {
            $(this).html($('.selfordrag').html());
        }
    });

    $(document).on('dblclick', '.droparea', function() {
        $(this).attr('data-t', '0');
        $(this).html('');
    });


    $('#id_savedatanow').click(function() {
        $final = [];
        for (let i = 0; i < $uparr.length; i++) {
            $ins = {};
            $('#id_totabletbl tr').each(function() {
                colname = '';
                $(this).find('td').each(function() {
                    if (colname == '') {
                        colname = $(this)[0].innerHTML;
                    } else {
                        colval = $(this)[0].innerHTML;
                        $ins[colname] = '';
                        if (colval == '') {
                            $ins[colname] = '';
                        } else if (colval == "NULL") {
                            $ins[colname] = null;
                        } else if (colval == "CurDate") {
                            $ins[colname] = 'date(now())';
                        } else if (colval == "CurDatetime") {
                            $ins[colname] = 'now()';
                        } else if (Number($(this).attr('data-t')) > 0) {
                            $ins[colname] = colval;
                        } else {
                            $ins[colname] = ($uparr[i][$newcols.indexOf(colval)] != undefined) ? $uparr[i][$newcols.indexOf(colval)] : '';
                        }
                    }
                });
            });
            $final.push($ins);
        }

        if ($final.length > 0) {
            $('#id_savedatanow').addClass('disabled');
            $.ajax({
                url: $('#id_siteurl').val() + 'Welcome/' + $('#id_function').val(),
                type: "POST",
                data: { in_data: JSON.stringify($final), in_table: $('#id_totable').val() },
                success: function(data) {
                    $('#id_savedatanow').removeClass('disabled');
                    if (data == '' || data == null) data = 'Completed';
                    $('#id_savedatanow').html(data);
                    setTimeout(function() {
                        $('#id_savedatanow').html('Save');
                    }, 4000);
                },
                error: function(j, k, l) {
                    $('#id_savedatanow').removeClass('disabled');
                    $('#id_savedatanow').html('Error');
                }
            });
        }
    });


    $('#id_updatebackuppath').click(function(e) {
        $('#id_updatebackuppath').attr("disabled", true);
        $.ajax({
            url: $('#id_siteurl').val() + 'Welcome/backuppath',
            type: "POST",
            data: { in_path: $('#id_pathupdate').val() },
            success: function(data) {
                $('#id_updatebackuppath').removeAttr("disabled");
            }
        });
    });

    $('#id_backupnow').click(function(e) {
        $('#id_backupnow').attr("disabled", true);
        $.ajax({
            url: $('#id_siteurl').val() + 'Welcome/takebackup',
            type: "POST",
            data: { in_file: $('#id_filename').val() },
            success: function(data) {
                if (data != 'Done') {
                    $('#id_backupnow').removeAttr("disabled");
                } else {
                    alert(data);
                }
            }
        });
    });


    $('#id_restorelast').click(function(e) {
        $('#id_restorelast').attr("disabled", true);
        $.ajax({
            url: $('#id_siteurl').val() + 'Welcome/restorebackup',
            type: "POST",
            data: { in_file: $('#id_filename').val() },
            success: function(data) {
                if (data != 'Done') {
                    $('#id_restorelast').removeAttr("disabled");
                } else {
                    alert(data);
                }
            }
        });
    });


    $('#id_addnomcols').click(function(e) {
        $('#id_addnomcols').attr("disabled", true);
        $newfieldss = {
            '_nominee_name': { 'type': 'VARCHAR', 'constraint': 150, 'default': '', 'null': true },
            '_nominee_relationship': { 'type': 'VARCHAR', 'constraint': 100, 'default': '', 'null': true },
            '_nominee_address': { 'type': 'VARCHAR', 'constraint': 200, 'default': '', 'null': true },
            '_nominee_location': { 'type': 'VARCHAR', 'constraint': 150, 'default': '', 'null': true },
            '_nominee_pincode': { 'type': 'VARCHAR', 'constraint': 30, 'default': '', 'null': true },
            '_nominee_dob': { 'type': 'date', 'default': '0000-00-00' },
        };
        $.ajax({
            url: $('#id_siteurl').val() + 'Welcome/add_newcols',
            type: "POST",
            data: { in_table: $('#id_totable').val(), in_cols: JSON.stringify($newfieldss) },
            success: function(data) {
                $('#id_addnomcols').removeAttr("disabled");
                tbl = '<tr><td style="width:50%;padding-top:8px;padding-bottom:8px">_nominee_name</td><td style="border:1px solid black" class="droparea" data-t="0"></td></tr>';
                tbl += '<tr><td style="width:50%;padding-top:8px;padding-bottom:8px">_nominee_relationship</td><td style="border:1px solid black" class="droparea" data-t="0"></td></tr>';
                tbl += '<tr><td style="width:50%;padding-top:8px;padding-bottom:8px">_nominee_address</td><td style="border:1px solid black" class="droparea" data-t="0"></td></tr>';
                tbl += '<tr><td style="width:50%;padding-top:8px;padding-bottom:8px">_nominee_location</td><td style="border:1px solid black" class="droparea" data-t="0"></td></tr>';
                tbl += '<tr><td style="width:50%;padding-top:8px;padding-bottom:8px">_nominee_pincode</td><td style="border:1px solid black" class="droparea" data-t="0"></td></tr>';
                tbl += '<tr><td style="width:50%;padding-top:8px;padding-bottom:8px">_nominee_dob</td><td style="border:1px solid black" class="droparea" data-t="0"></td></tr>';

                $('#id_totabletbl').append(tbl);

            },
            error: function(j, k, l) {
                // alert('Table creation Failed');
            }
        });
    });

    $('#id_addpaymodecols').click(function(e) {
        $('#id_addpaymodecols').attr("disabled", true);
        $newfieldss = {
            '_paymode': { 'type': 'VARCHAR', 'constraint': 10, 'default': '', 'null': true },
            '_chequeno': { 'type': 'VARCHAR', 'constraint': 50, 'default': '', 'null': true },
            '_chequedate': { 'type': 'VARCHAR', 'constraint': 20, 'default': '', 'null': true }
        };
        $.ajax({
            url: $('#id_siteurl').val() + 'Welcome/add_newcols',
            type: "POST",
            data: { in_table: $('#id_totable').val(), in_cols: JSON.stringify($newfieldss) },
            success: function(data) {
                $('#id_addpaymodecols').removeAttr("disabled");
                tbl = '<tr><td style="width:50%;padding-top:8px;padding-bottom:8px">_paymode</td><td style="border:1px solid black" class="droparea" data-t="0"></td></tr>';
                tbl += '<tr><td style="width:50%;padding-top:8px;padding-bottom:8px">_chequeno</td><td style="border:1px solid black" class="droparea" data-t="0"></td></tr>';
                tbl += '<tr><td style="width:50%;padding-top:8px;padding-bottom:8px">_chequedate</td><td style="border:1px solid black" class="droparea" data-t="0"></td></tr>';

                $('#id_totabletbl').append(tbl);

            },
            error: function(j, k, l) {
                // alert('Table creation Failed');
            }
        });
    });

    $('#id_addchargescols').click(function(e) {
        $('#id_addchargescols').attr("disabled", true);
        $newfieldss = {
            '_document_charge': { 'type': 'double', 'default': 0, 'null': true },
            '_insurance_charge': { 'type': 'double', 'default': 0, 'null': true },
            '_collection_charge': { 'type': 'double', 'default': 0, 'null': true }
        };
        $.ajax({
            url: $('#id_siteurl').val() + 'Welcome/add_newcols',
            type: "POST",
            data: { in_table: $('#id_totable').val(), in_cols: JSON.stringify($newfieldss) },
            success: function(data) {
                $('#id_addchargescols').removeAttr("disabled");
                tbl = '<tr><td style="width:50%;padding-top:8px;padding-bottom:8px">_document_charge</td><td style="border:1px solid black" class="droparea" data-t="0"></td></tr>';
                tbl += '<tr><td style="width:50%;padding-top:8px;padding-bottom:8px">_insurance_charge</td><td style="border:1px solid black" class="droparea" data-t="0"></td></tr>';
                tbl += '<tr><td style="width:50%;padding-top:8px;padding-bottom:8px">_collection_charge</td><td style="border:1px solid black" class="droparea" data-t="0"></td></tr>';

                $('#id_totabletbl').append(tbl);

            },
            error: function(j, k, l) {
                // alert('Table creation Failed');
            }
        });
    });


    $('#id_function').change(function(e) {
        tb = $('#id_function option:selected').attr('data-t');
        $('#id_totable').dropdown('set selected', tb);
    });


});