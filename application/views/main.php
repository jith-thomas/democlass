<?php
defined('BASEPATH') OR exit('No direct script access allowed');
?><!DOCTYPE html>
<html lang="en">
<head>
	<title>Cust Edit</title>
  <link rel="stylesheet" href="<?=base_url('assets/theme/semantic-ui/semantic.min.css')?>">
  <style media="screen">
    .pointer{
      cursor:pointer;
    }

    .selfordrag{
      background-color:#95cad7!important;
    }
    .droparea:hover{
      background-color:#e2e6e7;
    }
    .igbutton{
      width:100%;
      padding:8px!important;
      background-color:white;
      border:1px solid black;
      cursor:pointer;
    }

  </style>
</head>
<body>
  <div class="ui form ">
    <div class="ui segment">
      <div class="ui horizontal divider">Excel content</div>
      <div class="fields">
          <div class="two wide field">
            <label for="">From</label>
            <input type="file"  name="" id="id_infile" accept=".csv">
          </div>
          <div class="two wide field">
            <label for="" style="visibility:hidden">d</label>
            <button id="id_load_columns" class="ui fluid  button">Load Columns</button>
          </div>
          <div class="two wide field">
            <label for="">Table Name</label>
            <input type="text" name="" id="id_tablename" placeholder="Table Name">
          </div>
          <div class="two wide field">
            <label for="" style="visibility:hidden">d</label>
            <button id="id_createtable" class="ui fluid primary button">Create Table</button>
          </div>
          <div class="three wide field">
            <label for="" style="visibility:hidden">d</label>
            <button id="id_createtableload" class="ui primary button">Create Table with rows</button>
          </div>
          <div class="three wide field">
            <label for="">Backup Path</label>
            <input type="text" id="id_pathupdate" value="<?=(isset($_SESSION['backuppath'])?$_SESSION['backuppath']:'')?>">
            <button id="id_updatebackuppath">Update</button>
            <button id="id_backupnow">Backup</button>
            <button id="id_restorelast">Restore</button>
          </div>
          <div class="two wide field">
            <label for="">File Name</label>
            <input type="text" id="id_filename" value="" placeholder="File Name">
          </div>
      </div>

    <div class="ui horizontal divider">Migrate</div>
    <div class="fields">
      <div class="three wide field">
        <label for="">From Table</label>
         <select class="ui fluid dropdown" id="id_fromtable">
            <?php for($i=0;$i<count($tables);$i++){ ?>
              <option value="<?=$tables[$i]?>"><?=$tables[$i]?></option>
            <?php } ?>
          </select>
      </div>
      <div class=" fluid wide field">
        <label for="" style="visibility:hidden">d</label>
        <button id="id_nullvalue" class=" igbutton fluid  dragarea">NULL</button>
      </div>

      <div class="two wide field">
        <label for="">Input</label>
        <input type="text" id="id_inputval" placeholder="Default Value">
      </div>
      <div class=" fluid wide field">
        <label for="" style="visibility:hidden">d</label>
        <button id="id_zerovalue" class="igbutton  fluid  dragarea">TextVal</button>
      </div>
      
      <div class=" fluid wide field">
        <label for="" style="visibility:hidden">d</label>
        <button class=" igbutton fluid  dragarea">CurDate</button>
      </div>

      <div class="two fluid wide field">
        <label for="" style="visibility:hidden">d</label>
        <button  class=" igbutton fluid  dragarea">CurDatetime</button>
      </div>


      <div class="three wide field">
        <label for="">Migration Function</label>
        <select name="" class="ui fluid search selection dropdown" id="id_function">
          <option value="save_data" data-t=''>Direct</option>
          <option value="customers"  data-t='_customers'>KYC</option>
          <option value="sloan" data-t='_secure_loans'>Secured Loan</option>
          <option value="slpay" data-t='_sl_payments'>SL Payments</option>
          <option value="fd" data-t='_fixed_deposit'>Fixed Deposit</option>
          <option value="fdpay" data-t='_fd_payments'>FD Payments</option>
          <option value="sb" data-t='_savings_account'>Savings Account</option>
          <option value="sbtrans" data-t='_sb_transactions'>SB Transactions</option>
          <option value="rd" data-t='_recurring_deposit'>Recurring Deposit</option>
          <option value="rdtransactions" data-t='_rd_transactions'>RD Transactions</option>
          <option value="shares" data-t='_shares'>Shares</option>
        </select>
      </div>

      <div class="two wide wide field">
        <label for="" style="visibility:hidden">d</label>
        <button id="id_savedatanow" class="ui red  fluid button">SAVE</button>
      </div>
    </div>
      <div class="fields">
          <div class="six wide field">
            <label for="">Query</label>
            <input type="text" name="" id="id_qrytext">
          </div>
          <div class="two wide field">
            <label style="visibility:hidden">d</label>
            <button id="id_fromqry" class="ui primary button">Load</button>
          </div>

          <div class="three wide field">
            <label for="">To Table</label>
            <select class="ui fluid dropdown" id="id_totable">
              <?php for($i=0;$i<count($tables);$i++){ ?>
                <option value="<?=$tables[$i]?>"><?=$tables[$i]?></option>
              <?php } ?>
            </select>
            <button id="id_addnomcols">Add Nom Cols</button>
            <button id="id_addpaymodecols">Add Paymode Cols</button>
            <button id="id_addchargescols">Add Charges Cols</button>
          </div>

          <div class="two wide field">
            <label for="">Col Name</label>
            <input type="text" name="" id="id_newcolname">
          </div>
          <div class="wide field">
            <label for="">Col Type</label>
            <select class="ui fluid dropdown" id="id_newcoltype">
              <option value="VARCHAR">Varchar</option>
              <option value="INT">Int</option>
              <option value="DOUBLE">Double</option>
              <option value="DATE">Date</option>
            </select>
          </div>
          <div class="wide field">
            <label for="">Col Size</label>
            <input type="text" name="" id="id_newcolsize">
          </div>
          <div class="wide field">
            <label for="" style="visibility:hidden">d</label>
            <button id="id_addnewcol" class="ui primary button">Add</button>
          </div>
          
      </div>
    </div>
  </div>

    <br>
  <div class='ui grid form'>
    <div class="eight wide column" style="border:1px dashed green">
      <div class="ui horizontal divider" style="margin:0px!important;padding:0px!important">From Table Columns</div>
      <table id="id_fromtabletbl" border="1" style="border-collapse:collapse;width:100%">
              
      </table>
    </div>

    <div class="eight wide column" style="border:1px dashed red">
      <div class="ui horizontal divider" style="margin:0px!important;padding:0px!important">To Table Columns</div>
      <table id="id_totabletbl" border="1" style="border-collapse:collapse;width:100%">
              
      </table>
    </div>
  </div>
</body>
<input type="hidden" id="id_siteurl" name="" value="<?=site_url()?>">
<script src="<?=base_url('assets/js/jquery.js')?>" charset="utf-8"></script>
<script src="<?=base_url('assets/js/jquery2.js')?>" charset="utf-8"></script>
<script src="<?=base_url('assets/main.js')?>" charset="utf-8"></script>
<script src="<?=base_url('assets/theme/semantic-ui/semantic.min.js')?>" charset="utf-8"></script>

</html>
