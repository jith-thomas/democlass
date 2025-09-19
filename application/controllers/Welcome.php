<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class Welcome extends CI_Controller {

	public function __construct() {
        parent::__construct();
    }

	function index(){
		echo base_url();
	}

	function test(){
		$this->load->database();
		$q=$this->db->query('select * from _training');
		echo '<pre>';
		// for($i=0;$i<count($q->result_array());$i++){
		// 	echo $q->result_array()[$i]['_name'];
		// }
		foreach ($q->result_array() as $k) {
			echo $k['_name'];
		}
		$this->load->view('ftest/test');
	}
}
