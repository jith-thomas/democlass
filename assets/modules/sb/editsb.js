$('.ui.dropdown').dropdown();

$('#id_sbno').change(function(){
  loaddata();
});



function loaddata(){
  $('#id_loader').addClass('active');
  $.ajax({
     url: $('#id_siteurl').val()+'start/get_transactions',
     type:"POST",
     data:{in_id:$('#id_sbno').val()},
     success:function(data){
       sbdt=JSON.parse(data);
       txt='';
       for (var i = 0; i < sbdt.length; i++) {
         s=sbdt[i];
         txt+='<tr><td>'+s._dt+'</td><td style="text-align:right">'+s._deposit+'</td><td style="text-align:right">'+s._withdraw+'</td><td style="text-align:right">'+s._fee+'</td><td style="text-align:center"><i class="red trash alternate icon pointer removetransdata" data-id="'+s._trans_id+'"></i></td></tr>';
       }
       $('#id_sbtable tbody').html(txt);
       $('#id_loader').removeClass('active');
     }
   });
}


$(document).on('click','.removetransdata',function(){
  delid=$(this).attr('data-id');
  $obj=$(this);
  if(confirm("Sure to delete?")){
    $('#id_loader').addClass('active');
    $.ajax({
       url: $('#id_siteurl').val()+'start/delete_transaction',
       type:"POST",
       data:{in_id:delid,in_no:$.trim($('#id_sbno option:selected').html())},
       success:function(data){
         data=JSON.parse(data);
         $('#id_loader').removeClass('active');
         $obj.parent().parent().remove();
       }
     });
  }
});

function numberin(str){
  str+='';
  k=str.replace(/[^\d.-]/g, '');
  res=0;
  if($.isNumeric(k))res=Number(k);
  return res;
}


$('#id_btnsave').click(function(){
  fdata={};
  fdata['sbid']=$('#id_sbnoins').val();
  fdata['date']=$('#id_datetime').val().replace('T',' ');
  fdata['slipno']=$('#id_slipno').val();
  fdata['deposit']=numberin($('#id_deposit').val());
  fdata['withdraw']=numberin($('#id_withdraw').val());
  fdata['fee']=numberin($('#id_fee').val());
  fdata['remarks']=$('#id_remarks').val();
  fdata['paymode']=$('#id_paymode').val();
  console.log(fdata);
  if(fdata['deposit']>0 && fdata['withdraw']>0){
    alert('Both Deposit and Withdraw cannot be done.');
  }else if (fdata['sbno']<=0) {
    alert('Please enter SBNO');
  }else if (fdata['deposit']<=0 && fdata['withdraw']<=0) {
    alert('Both Deposit and Withdraw cannot be 0.');
  }else if (fdata['date']=='') {
    alert('Invalid Date.');
  }else{
    $('#id_loaderins').addClass('active');
    $.ajax({
       url: $('#id_siteurl').val()+'start/insert_transaction',
       type:"POST",
       data:{in_data:JSON.stringify(fdata)},
       success:function(data){
         data=JSON.parse(data);
         $('#id_slipno').val('');
         $('#id_deposit').val('');
         $('#id_withdraw').val('');
         $('#id_fee').val('');
         $('#id_remarks').val('');
         $('#id_loaderins').removeClass('active');
         alert('Data Inserted');
       }
     });
  }
});
