
<?php
function check_exist($arr,$indx){
  if(isset($arr[$indx])){
    return $arr[$indx];
  }else{
    echo 'ERRORRR ****************************'.$indx.'<br><br>';
    exit;
  }
}


function pad_custno($num)
{
  return str_pad(trim($num),floatval(5),"0",STR_PAD_LEFT);
}

function pad_fdno($prefix,$num)
{
  $no=str_pad(trim($num),floatval(5),"0",STR_PAD_LEFT);
  return str_replace('@N@',$no,$prefix);
}

function pad_sbno($prefix,$num)
{
  $no=str_pad(trim($num),floatval(5),"0",STR_PAD_LEFT);
  return str_replace('@N@',$no,$prefix);
}


function pad_lodno($prefix,$num)
{
  $no=str_pad(trim($num),floatval(5),"0",STR_PAD_LEFT);
  return str_replace('@N@',$no,$prefix);
}

function pad_rdno($prefix,$num)
{
  $no=str_pad(trim($num),floatval(5),"0",STR_PAD_LEFT);
  return str_replace('@N@',$no,$prefix);
}

function pad_glno($prefix,$num)
{
  $no=str_pad(trim($num),floatval(5),"0",STR_PAD_LEFT);
  return str_replace('@N@',$no,$prefix);
}

function pad_slno($prefix,$num)
{
  $no=str_pad(trim($num),floatval(5),"0",STR_PAD_LEFT);
  return str_replace('@N@',$no,$prefix);
}

function ddmmyyyy($date)
{
  return date('d/m/Y',strtotime($date));
}

function ddmmyyyyhia($date)
{
  return date('d/m/Y h:ia',strtotime($date));
}


function yyyymmdd($date){
  return date('Y-m-d',strtotime($date));
}

function getage($date)
{
  $dateOfBirth = $date;
  $today = date("Y-m-d",strtotime($_SESSION['apptime']));
  $diff = date_diff(date_create($dateOfBirth), date_create($today));
  return $diff->format('%y');
}


function log_activity($log){
  $lg  = date("Y-m-d H:i:s")." - (APPTIME:".$_SESSION['apptime'].") - ".$log." By ".unserialize($_SESSION['activeuser'])['_full_name'].PHP_EOL;
  file_put_contents('dynamic_assets/logs/activity/activity_'.date("Y.m.d").'.log', $lg, FILE_APPEND);
}

function log_sms($sms,$number){
  $lg  = date("Y-m-d H:i:s")." - (APPTIME:".$_SESSION['apptime'].") Mobile:".$number.PHP_EOL."SMS:".$sms.PHP_EOL;
  file_put_contents('dynamic_assets/logs/sms/sms_'.date("Y.m.d").'.log', $lg, FILE_APPEND);
}

function log_trash_data($type,$log){
  $lg  = date("Y-m-d H:i:s")." - (APPTIME:".$_SESSION['apptime'].") - ".$type."  By ".unserialize($_SESSION['activeuser'])['_full_name'].PHP_EOL."Deleted Data".PHP_EOL;
  $lg.=json_encode($log).PHP_EOL.PHP_EOL;
  file_put_contents('dynamic_assets/logs/trash/trash_'.date("Y.m.d").'.log', $lg, FILE_APPEND);
  $lg  = date("Y-m-d H:i:s")." - ".$type." By ".unserialize($_SESSION['activeuser'])['_full_name'].PHP_EOL;
  file_put_contents('dynamic_assets/logs/activity/activity_'.date("Y.m.d").'.log', $lg, FILE_APPEND);
}


function startsWith($haystack, $needle)
{
   $length = strlen($needle);
   return (substr($haystack, 0, $length) === $needle);
}

function ig_transid(){
  return uniqid(rand(1111,9999),TRUE);
}

function get_accountsbook_array($userid,$transdate,$voucherno,$transactionsid,$amount,$vtype,$fromacc,$toacc,$chequeno,$chequedate,$remarks,$sys,$session,$refno=''){
  return [
    '_transdate' => $transdate,
    '_voucher_no' => $voucherno,
    '_trans_id' => $transactionsid,
    '_amount' => round(doubleval($amount),2),
    '_v_type' => $vtype,
    '_debit' => $fromacc,
    '_credit' => $toacc,
    '_cheque_no' => trim($chequeno),
    '_cheque_date' => $chequedate,
    '_remarks' => $remarks,
    '_sys_remarks' => $sys,
    '_branch' => 1,
    '_session' => $session,
    '_user_id' => $userid,
    '_ref_no' => $refno
  ];
}

function get_ledger_array($id,$name,$customer,$type,$lock,$branch,$sess,$under,$fund,$order){
  return [
    '_ledger_id' => $id,
    '_ledger_name' => $name,
    '_customer_name' => $customer,
    '_ledger_type' => $type,
    '_applock' => $lock,
    '_branch' => $branch,
    '_session' => $sess,
    '_ledger_under' => $under,
    '_fund' => $fund,
    '_order' => $order
  ];
}


function get_sb_transaction_array($user,$sbid,$transdate,$deposit,$withdraw,$fee,$fine,$other,$transactionid,$session,$type,$remarks,$slipno,$sbtransid='',$executive=0){
  return [
    '_transaction_id' => $sbtransid,
    '_sb_id' => $sbid,
    '_datetime' => $transdate,
    '_deposit' => doubleval($deposit),
    '_withdraw' => doubleval($withdraw),
    '_fee' => doubleval($fee),
    '_fine' => doubleval($fine),
    '_other' => doubleval($other),
    '_trans_id' => $transactionid,
    '_user' => $user,
    '_session' => $session,
    '_branch' => 1,
    '_type' => $type,
    '_remarks' => $remarks,
    '_slip' => $slipno
  ];
}


function ig_all_transaction_array($customer,$service,$date,$deposit,$withdraw,$repay,$loan,$income,$expense,$sess,$branch,$type,$servid,$transid){
  return [
    '_customer_id' => $customer,
    '_service' => $service,
    '_datetime' => $date,
    '_deposit' => $deposit,
    '_withdraw' => $withdraw,
    '_repay' => $repay,
    '_loan' => $loan,
    '_income' => $income,
    '_expense' => $expense,
    '_session' => $sess,
    '_branch' => $branch,
    '_type' => $type,
    '_trans_id' => $transid,
    '_service_id' => $servid
  ];
}


function deposit_expiry_date($date,$months)
{
  return date('d-m-Y', strtotime("+{$months} months", strtotime($date)));
}


function numberToWords($num){
   $no = doubleval($num);
   $point = 0;
   $hundred = null;
   $digits_1 = strlen($no);
   $i = 0;
   $str = array();
   $words = array('0' => '', '1' => 'one', '2' => 'two',
    '3' => 'three', '4' => 'four', '5' => 'five', '6' => 'six',
    '7' => 'seven', '8' => 'eight', '9' => 'nine',
    '10' => 'ten', '11' => 'eleven', '12' => 'twelve',
    '13' => 'thirteen', '14' => 'fourteen',
    '15' => 'fifteen', '16' => 'sixteen', '17' => 'seventeen',
    '18' => 'eighteen', '19' =>'nineteen', '20' => 'twenty',
    '30' => 'thirty', '40' => 'forty', '50' => 'fifty',
    '60' => 'sixty', '70' => 'seventy',
    '80' => 'eighty', '90' => 'ninety');
   $digits = array('', 'hundred', 'thousand', 'lakh', 'crore');
   while ($i < $digits_1) {
     $divider = ($i == 2) ? 10 : 100;
     $number = floor($no % $divider);
     $no = floor($no / $divider);
     $i += ($divider == 10) ? 1 : 2;
     if ($number) {
        $plural = (($counter = count($str)) && $number > 9) ? 's' : null;
        $hundred = ($counter == 1 && $str[0]) ? ' and ' : null;
        $str [] = ($number < 21) ? $words[$number] .
            " " . $digits[$counter] . $plural . " " . $hundred
            :
            $words[floor($number / 10) * 10]
            . " " . $words[$number % 10] . " "
            . $digits[$counter] . $plural . " " . $hundred;
     } else $str[] = null;
  }
  $str = array_reverse($str);
  $result = implode('', $str);
  return  ucwords($result."Rupees Only");
}


function get_date($in){
  $in=trim($in);
  if($in=='')return '';
  $dt='1970-01-01';
  if(substr_count($in,'-')==2){
    $out=explode('-',$in);
    if(strlen($out[0])==4){
      $dt=$out[0].'-'.$out[1].'-'.$out[2];
    }elseif (strlen($out[2])==4) {
      $dt=$out[2].'-'.$out[1].'-'.$out[0];
    }
  }


  if(substr_count($in,'/')==2){
    $out=explode('/',$in);
    if(strlen($out[0])==4){
      $dt=$out[0].'-'.$out[1].'-'.$out[2];
    }elseif (strlen($out[2])==4) {
      $dt=$out[2].'-'.$out[1].'-'.$out[0];
    }
  }


  if(substr_count($in,'.')==2){
    $out=explode('.',$in);
    if(strlen($out[0])==4){
      $dt=$out[0].'-'.$out[1].'-'.$out[2];
    }elseif (strlen($out[2])==4) {
      $dt=$out[2].'-'.$out[1].'-'.$out[0];
    }
  }

  return $dt;

}
