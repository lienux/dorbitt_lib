<?php

namespace Dorbitt\Helpers;

/**
 * =============================================
 * Author: Ummu
 * Website: https://ummukhairiyahyusna.com/
 * App: DORBITT LIB
 * Description: 
 * =============================================
 */

use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;
use Config\Services;

class UmmuHelper
{
    protected $helpers = ['cookie'];

    public function __construct()
    {
        $this->request = \Config\Services::request();
        helper('cookie');
    }

    public function index($page_kode = null)
    {
        $modules = session()->get('dorbitt_modules');

        $crud = null;

        if ($page_kode) {
            if ($modules) {
                foreach ($modules as $key => $value) {
                    if ($value->kode === $page_kode) {
                        $crud = $value->crud;
                    }
                }
            }
        }
        return $crud;
    }

    public function vcrud($page_kode = null)
    {
        $modules = session()->get('dorbitt_modules');

        $crud = 0;

        if ($page_kode) {
            if ($modules) {
                foreach ($modules as $key => $value) {
                    if ($value->kode === $page_kode) {
                        $data = $value->crud;
                        if ($data) {
                            $crud = str_replace(',','-',$data);
                        }
                    }
                }
            }
        }

        $name = 'crud';
        $value = $crud;
        $expire = 0;
        $domain = '';
        $path = '/';
        $prefix = '';
        $secure = '';
        $httpOnly = false;
        $sameSite = '';
        set_cookie($name, $value, $expire, $domain, $path, $prefix, $secure, $httpOnly, $sameSite);
        return $page_kode;
    }

    public function autoHelper($page_kode = null)
    {
        $uri = service('uri');
        $modKode =  $uri->getSegment(2);

        $modules = session()->get('dorbitt_modules');

        $crud = 0;

        if ($page_kode) {
            if ($modules) {
                foreach ($modules as $key => $value) {
                    if ($value->kode === $page_kode) {
                        $data = $value->crud;
                        if ($data) {
                            $crud = str_replace(',','-',$data);
                        }
                    }
                }
            }
        }

        $name = 'crud';
        $value = $crud;
        $expire = 0;
        $domain = '';
        $path = '/';
        $prefix = '';
        $secure = '';
        $httpOnly = false;
        $sameSite = '';
        set_cookie($name, $value, $expire, $domain, $path, $prefix, $secure, $httpOnly, $sameSite);
        return $page_kode;
    }

    public function limit()
    {
        $limit = $this->request->getVar('limit');

        if (!$limit or $limit == 'undefined') {
            $limit = 0;
        } else {
            $limit = $limit;
        }

        return $limit;
    }

    public function offset()
    {
        $offset = $this->request->getVar('offset');

        if (!$offset or $offset == 'undefined' or $this->search()) {
            $offset = 0;
        } else {
            $offset = $offset;
        }

        return $offset;
    }

    public function sort()
    {
        $sort = $this->request->getVar('sort');
        $order = $this->request->getVar('order');

        if (isset($order['name'])) {
            $sort = $order['name'];
        } else {
            if (!$sort or $sort == 'undefined') {
                $sort = 0;
            } else {
                $sort = $sort;
            }
        }

        return $sort;
    }

    public function order()
    {
        $order = $this->request->getVar('order');

        if (isset($order['dir'])) {
            $order = $order['dir'];
        } else {
            if (!$order or $order == 'undefined') {
                $order = 0;
            } else {
                $order = $order;
            }
        }

        return $order;
    }

    public function search()
    {
        $search = $this->request->getVar('search');

        if (isset($search['value'])) {
            $search = $search['value'];
        }

        return $search;
    }

    public function filter_payload()
    {
        $limit = $this->request->getVar('limit');
        $offset = $this->request->getVar('offset');
        $sort = $this->request->getVar('sort');
        $order = $this->request->getVar('order');
        $search = $this->request->getVar('search');

        $payload = [
            "limit"     => (int)$limit,
            "offset"    => (int)$offset,
            "sort"      => (string)$sort,
            "order"     => (string)$order,
            "search"    => (string)$search
        ];

        return $payload;
    }

    public function dt_payload()
    {
        // $limit = $this->request->getVar('limit');
        $length = $this->request->getVar('length');
        if ($length == '-1') {
            $length = 0;
        }
        // $offset = $this->request->getVar('offset');
        $start = $this->request->getVar('start');
        $order = $this->request->getVar('order');
        $search = $this->request->getVar('search');

        $payload = [
            "limit" => $length,
            "offset" => $start,
            "sort" => $order[0]['name'],
            "order" => $order[0]['dir'],
            "search" => $search['value']
        ];

        return $payload;
    }

    public function dt_payload2()
    {
        $draw = $this->request->getVar('draw');
        $length = $this->request->getVar('length');
        if ($length == '-1') {
            $length = 0;
        }

        $start = $this->request->getVar('start');
        $columns = $this->request->getVar('columns');
        $order = $this->request->getVar('order');
        if ($order) {
            $column = $order[0]['column'];
            if ($draw == 1) {
                $sort = 'id';
                $order = 'desc';
            } else {
                $sort = $columns[$column]['data'];
                $order = $order[0]['dir'];
            }
        } else {
            $sort = 'id';
            $order = 'desc';
        }

        $search = $this->request->getVar('search');
        if ($search) {
            $search = $search['value'];
        } else {
            $search = "";
        }

        $payload = [
            "limit" => $length,
            "offset" => $start,
            "sort" => $sort,
            "order" => $order,
            "search" => $search
        ];

        return $payload;
    }

    public function dt_payload3()
    {
        $draw = $this->request->getVar('draw');
        $length = $this->request->getVar('length');
        $start = $this->request->getVar('start');

        if ($length == '-1') {
            $length = 0;
        }

        $orderVar = $this->request->getVar('order');
        if ($orderVar) {
            $column = $orderVar[0]['column'];
            $order = $orderVar[0]['dir'];
        } else {
            $order = 'desc';
        }

        $columns = $this->request->getVar('columns');
        if ($columns) {
            $sort = $columns[$column]['data'];
        } else {
            $sort = 'id';
        }

        if ($draw == 1) {
            $sort = 'id';
            $order = 'desc';
        } else {
            $sort = $sort;
            $order = $order;
        }

        $searchVar = $this->request->getVar('search');
        if ($searchVar) {
            $search = $searchVar['value'];
        } else {
            $search = "";
        }

        $payload = [
            "limit" => $length,
            "offset" => $start,
            "sort" => $sort,
            "order" => $order,
            "search" => $search
        ];

        return $payload;
    }

    public function dt_payload4()
    {
        $draw = $this->request->getVar('draw');
        $length = $this->request->getVar('length');
        $start = $this->request->getVar('start');

        if ($length == '-1') {
            $length = 0;
        }

        $orderVar = $this->request->getVar('order');
        if ($orderVar) {
            $column = $orderVar[0]['column'];
            $order = $orderVar[0]['dir'];
        } else {
            $order = 'desc';
        }

        $columns = $this->request->getVar('columns');
        if ($columns) {
            if (isset($column)) {
                $sort = $columns[$column]['data'];
            } else {
                $sort = 'id';
            }
        } else {
            $sort = 'id';
        }

        if ($draw == 1) {
            $sort = 'id';
            $order = 'desc';
        } else {
            $sort = $sort;
            $order = $order;
        }

        $searchVar = $this->request->getVar('search');
        if ($searchVar) {
            $search = $searchVar['value'];
        } else {
            $search = "";
        }

        $payload = [
            "limit" => $length,
            "offset" => $start,
            "sort" => $sort,
            "order" => $order,
            "search" => $search
        ];

        return $payload;
    }

    public function dt_payload5($p_sort = null, $p_order = null)
    {
        $draw = $this->request->getVar('draw');
        $length = $this->request->getVar('length');
        if ($length == '-1') {
            $length = 0;
        }

        $start = $this->request->getVar('start');
        $columns = $this->request->getVar('columns');
        $order = $this->request->getVar('order');
        if ($p_sort AND $p_order) {
            $sort = $p_sort;
            $order = $p_order;
        }else{
            $column = $order[0]['column'];
            if ($draw == 1) {
                $sort = 'id';
                $order = 'desc';
            } else {
                $sort = $columns[$column]['data'];
                $order = $order[0]['dir'];
            }
        }

        $search = $this->request->getVar('search');
        if ($search) {
            $search = $search['value'];
        } else {
            $search = "";
        }

        $payload = [
            "limit" => $length,
            "offset" => $start,
            "sort" => $sort,
            "order" => $order,
            "search" => $search
        ];

        return $payload;
    }

    public function totalcount($query)
    {
        $total = $query->countAllResults(false);
        $builder = $query->findAll($this->limit(), $this->offset());
        $count = count($builder);

        $response = [
            "rows" => $builder,
            "total" => $total,
            "count" => $count,
        ];

        return $response;
    }

    public function _total($builder)
    {
        $total = $builder->countAllResults(false);
        return $total;
    }

    public function _total2($builder)
    {
        $total = count($builder);
        return $total;
    }

    public function _limit($builder)
    {
        $limit = $builder->limit($this->limit(), $this->offset());
        return $limit;
    }

    public function _rows($builder)
    {
        $rows = $builder->findAll($this->limit(), $this->offset());
        return $rows;
    }

    public function _rowsBui($builder)
    {
        $rows = $builder->limit($this->limit(), $this->offset())
        ->get()->getResult();
        return $rows;
    }

    // untuk menjumlahkan rows data
    public function _count($rows)
    {
        $count = count($rows);
        return $count;
    }

    public function orderBy($builder, $allowedFields = null)
    {
        $sort = $this->request->getJsonVar('sort');

        if (strpos($sort, ".")) {
            $sort = explode(".", $sort);
            $sortCount = count($sort);
            $sort = $sort[$sortCount - 1];
        }
        $order = $this->request->getJsonVar('order');

        if ($sort && $order) {
            if ($allowedFields) {
                if (in_array($sort, $allowedFields)) {
                    $builder = $builder->orderBy($sort, $order);
                }
            }
        } else {
            if ($allowedFields) {
                if (in_array("id", $allowedFields)) {
                    $builder = $builder->orderBy('id', 'desc');
                }
            }
        }

        return $builder;
    }

    public function orderBy_j($builder, $allowedFields = null)
    {
        $sort = $this->request->getJsonVar('sort');

        if (strpos($sort, ".")) {
            $sort = explode(".", $sort);
            $sortCount = count($sort);
            $sort = $sort[$sortCount - 1];
        }
        $order = $this->request->getJsonVar('order');

        if ($sort && $order) {
            if ($allowedFields) {
                if (in_array($sort, $allowedFields)) {
                    $builder = $builder->orderBy('a.' . $sort, $order);
                }
            }
        } else {
            if ($allowedFields) {
                if (in_array("id", $allowedFields)) {
                    $builder = $builder->orderBy('a.id', 'desc');
                }
            }
        }

        return $builder;
    }

    // untuk membuat list select otomatis saat join table
    public function select_j($fields, $alias)
    {
        $fsl = [];
        foreach ($fields as $key => $value) {
            $fsl[] = $alias . '.' . $value;
        }

        return implode(", ", $fsl);
    }

    public function array_where($array, $field, $val)
    {
        $rows = [];
        foreach ($array as $key => $value) {

            if ($value[$field] == $val) {
                $rows[] = $value;
            }
        }

        return $rows;
    }

    public function array_search($array, $params)
    {
        $search = $this->request->getJsonVar('search');

        if ($search) {

            $rows = [];
            foreach ($array as $key => $value) {

                foreach ($params as $key2 => $value2) {
                    // $contain = str_contains($value[$value2], $search);
                    $contain = strpos(strtoupper($value[$value2]), strtoupper($search));
                    if ($contain !== false) {
                        $rows[] = $value;
                    }
                }
            }

        } else {

            $rows = $array;

        }

        return $rows;
    }

    public function array_search_dt($array, $params)
    {
        $search = $this->request->getVar('search');

        if ($search) {
            // $search = $search['value'];
            $rows = [];
            foreach ($array as $key => $value) {

                foreach ($params as $key2 => $value2) {
                    $contain = strpos(strtoupper($value[$value2]), strtoupper($search));
                    if ($contain !== false) {
                        $rows[] = $value;
                    }
                }
            }

        } else {
            $rows = $array;
        }

        return $rows;
    }

    public function array_paging($array)
    {
        $limit = $this->request->getJsonVar('limit');
        $offset = $this->request->getJsonVar('offset');
        $search = $this->request->getJsonVar('search');

        if ($search) {
            $offset = 0;
        }

        if ($limit == 0 or $limit == 'undefined') {
            $rows = $array;
        } else {
            $rows = array_slice($array, $offset, $limit);
        }

        $response = [
            "rows" => $rows,
            "count" => count($rows),
            "total" => count($array)
        ];

        return $response;
    }

    public function response_true($rows, $count, $total)
    {
        $response = [
            "status" => true,
            "message" => 'Get data success',
            "rows" => $rows,
            "count" => $count,
            "total" => $total
        ];

        return $response;
    }

    public function response_false()
    {
        $response = [
            "status" => false,
            "message" => 'Data not found.',
            "rows" => [],
        ];

        return $response;
    }

    public function restrue($rows, $count, $total)
    {
        if ($count == 0) {
            $msg = 'Data not found';
        } else {
            $msg = 'Get data success';
        }

        $response = [
            "status" => true,
            "message" => $msg,
            "rows" => $rows,
            "count" => $count,
            "total" => $total,
            "recordsTotal" => $total,
            "recordsFiltered" => $total,
        ];

        return $response;
    }

    public function resfalse($builder)
    {
        $response = [
            "status" => false,
            "message" => $builder,
        ];

        return $response;
    }

    public function install_link($mode)
    {
        if (is_link(FCPATH . "uploads")) {
            exec("rm -rf " . FCPATH . "uploads");
        }

        // if (is_link(FCPATH."vendor/dorbitt-lib")) {
        //     exec("rm -rf ".FCPATH."vendor/dorbitt-lib");
        // }

        if (is_link(FCPATH . "Gasset")) {
            exec("rm -rf " . FCPATH . "Gasset");
        }

        if (is_link(APPPATH . "Gviews")) {
            exec("rm -rf " . APPPATH . "Gviews");
        }

        if ($mode == 'dev') {
            exec("ln -s " . WRITEPATH . "uploads" . " " . FCPATH);
            exec("ln -s /var/www/html/dorbitt/dorbitt_lib/src/Gasset" . " " . FCPATH . "vendor/dorbitt-lib");
            exec("ln -s /var/www/html/dorbitt/dorbitt_lib/src/Gasset" . " " . FCPATH . "Gasset");
            exec("ln -s /var/www/html/dorbitt/dorbitt_lib/src/Gviews" . " " . APPPATH . "Gviews");
        } else {
            exec("ln -s " . WRITEPATH . "uploads" . " " . FCPATH);
            exec("sudo ln -s " . ROOTPATH . "vendor/dorbitt/lib/src/Gasset" . " " . FCPATH . "vendor/dorbitt-lib");
            exec("sudo ln -s " . ROOTPATH . "vendor/dorbitt/lib/src/Gasset" . " " . FCPATH . "Gasset");
            exec("sudo ln -s " . ROOTPATH . "vendor/dorbitt/lib/src/Gviews" . " " . APPPATH . "Gviews");
        }
    }

    public function token()
    {
        $header = $this->request->getServer('HTTP_AUTHORIZATION');
        if ($header) {
            $token = explode(' ', $header)[1];
        } else {
            $token = 'Token Required';
        }
        return $token;
    }

    public function msdbToken()
    {
        $msdb_token = getenv('msdb_token_default');

        if ($this->request->isCLI()) {
            $msdbTokenCli = $this->request->getOption('msdb_token');
            if ($msdbTokenCli) {
                $msdb_token = $msdbTokenCli;
            }
        } else {
            $msdbTokenHttp = $this->request->getVar("msdb_token");
            if ($msdbTokenHttp) {
                $msdb_token = $msdbTokenHttp;
            }
        }

        return $msdb_token;
    }

    public function crud_from_modules($modules, $nay)
    {
        if ($modules == 'dorbitt_modules') {
            $modules = session()->get('dorbitt_modules');
        }
        else{
            $modules = [];
        }

        $data = null;

        if ($modules) {
            foreach ($modules as $key => $value) {
                if ($value->kode === $nay) {
                    $data = $value->crud;
                }
            }

            return $data;
        }
    }

    public function crud_from_modules_name($modules, $nay)
    {
        if ($modules == 'dorbitt_modules') {
            $modules = session()->get('dorbitt_modules');
        }
        else{
            $modules = [];
        }

        $data = null;

        if ($modules) {
            foreach ($modules as $key => $value) {
                if ($value->kode === $nay) {
                    $data = $value->crud;
                    $data = explode(',', $data);
                    $data = [
                        "acc_create" => (isset($data[0]) ? $data[0] : 0),
                        "acc_read" => (isset($data[1]) ? $data[1] : 0),
                        "acc_update" => (isset($data[2]) ? $data[2] : 0),
                        "acc_delete" => (isset($data[3]) ? $data[3] : 0),
                        "acc_admin" => (isset($data[4]) ? $data[4] : 0)
                    ];
                }
            }
            return $data;
        }
    }

    public function setopt()
    {
        $setopt = $this->request->header("Set-Option");
        return $setopt->getValue();
    }

    public function mailtextoarr($text)
    {
        $text = str_replace(" ", "", $text); //buang semua character spasi
        $text = trim(preg_replace('/\s+/', '', $text)); //buang character enter
        $text = trim(preg_replace('/\s\s+/', '', $text)); //buang character enter
        $text = str_replace(";;", ";", $text); //buang semua character spasi
        if (substr($text,0,1) == ';') {
            $text = ltrim($text, ';');
        }
        if (substr($text,-1) == ';') {
            $text = substr($text, 0, -1); // atau // $text = substr_replace($text, '', -1);
        }
        $arr = explode(";", $text); //jadikan array
        $arr = array_filter($arr); //buang array dengan isi kosong

        $email_arr = [];
        if ($arr) {
            foreach ($arr as $key => $value) {
                $em = filter_var($value, FILTER_SANITIZE_EMAIL); // Remove all illegal characters from email
                if (filter_var($em, FILTER_VALIDATE_EMAIL)) { // Validate e-mail
                    $email_arr[] = $em;
                }
            }
        }

        return $email_arr;
    }

    public function smtp_error($message)
    {
        $smtp_error = null;

        if (strpos($message, 'SMTP Error: Could not connect to SMTP host.') !== false) {
            $smtp_error = "SMTP Error: Could not connect to SMTP host.";
        }

        if (strpos($message, 'SMTP Error: data not accepted.') !== false) {
            $smtp_error = "SMTP Error: data not accepted.";
        }

        if (strpos($message, 'SMTP Error: Could not authenticate.') !== false) {
            $smtp_error = "SMTP Error: Could not authenticate.";
        }

        if (strpos($message, 'SMTP server error: Called QUIT without being connected') !== false) {
            $smtp_error = "SMTP server error: Called QUIT without being connected";
        }

        if (strpos($message, "Kuota pengiriman email anda sudah penuh") !== false) {
            $smtp_error = "Kuota pengiriman email anda sudah penuh";
        }

        if (strpos($message, "Kuota pengiriman email anda sudah penuh") !== false) {
            $smtp_error = "Kuota pengiriman email anda sudah penuh";
        }

        if (strpos($message, "Sender address rejected: Server configuration problem") !== false) {
            $smtp_error = "Sender address rejected: Server configuration problem";
        }

        return $smtp_error;
    }

    public function page_header($data_page, $page)
    {
        $page_header = "404 Error";

        // $data_page = [
        //     "contact" => "Contact",
        //     "gallery" => "Gallery",
        //     "certificate" => "Certificate"
        // ];

        if ($data_page) {
            foreach ($data_page as $key => $value) {
                if ($key == $page) {
                    $page_header = $value;
                }
            }
        }

        return $page_header;
    }

    public function is_jsonVar()
    {
        $getJsonVar = $this->request->getJsonVar();
        $getVar = $this->request->getVar();

        if ($getJsonVar == null) {
            return false;
        }else{
            return true;
        }
    }

    public function generateRandomUsername($length = 10) {
        $characters = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'.date('Ymd');
        $charactersLength = strlen($characters);
        $randomUsername = '';
        for ($i = 0; $i < $length; $i++) {
            // Use random_int for better randomness (requires PHP 7.0+)
            $randomUsername .= $characters[random_int(0, $charactersLength - 1)];
        }
        return $randomUsername;
    }

    /**
     * Bangun format laporan WhatsApp
     */
    /*public function buildWaReportz(array $meta, array $rows): string
    {
        if (empty($rows)) {
            return "Belum ada data timesheet untuk dilaporkan, silahkan pilih tanggal lain.";
        }

        $lines = [];

        // Header
        $lines[] = '*Tugboat: ' . ($rows[0]->j_tugboat_name ?: 'TB: -') . '*';
        $lines[] = '*Barge: ' . ($rows[0]->j_barge_name ?: 'BG: -') . '*';
        $lines[] = '================';

        // Status terkini
        $latest = $rows[0];
        $lines[] = 'Tanggal:*' . $this->formatTanggalIndo($latest->activity_date) . '*';
        $lines[] = 'Time:' . (!empty($latest->activity_time) ? substr($latest->activity_time, 0, 5) : '-');
        $lines[] = 'Posisi:' . ($latest->location ?: '-');
        $lines[] = 'Status:' . ($latest->activity_name ?: '-');
        if (!empty($latest->weather_condition)) {
            $lines[] = 'Cuaca:' . $latest->weather_condition;
        }
        $lines[] = '';
        $lines[] = '';

        // Group per tanggal
        $grouped = [];
        foreach ($rows as $r) {
            $grouped[$r->activity_date][] = $r;
        }
        ksort($grouped);

        foreach ($grouped as $date => $items) {
            $lines[] = '*' . $this->formatTanggalIndo($date) . '*';

            usort($items, function ($a, $b) {
                return strcmp($a->activity_time ?? '', $b->activity_time ?? '');
            });

            foreach ($items as $it) {
                $time = !empty($it->activity_time) ? substr($it->activity_time, 0, 5) : '--:--';
                $activity = $it->activity_name ?? '-';
                $remark = !empty($it->remarks) ? ' `' . $it->remarks . '`' : '';
                $lines[] = '* ' . $time . ' `->` ' . $activity . ' ' . $remark;
            }
        }

        // Note
        $lines[] = '';
        $lines[] = 'Note:';
        $lines[] = !empty($latest->remarks) ? $latest->remarks : '-';

        return implode("\n", $lines);
    }*/

    public function buildWaReport(array $meta, array $rows): string
    {
        if (empty($rows)) {
            return "Belum ada data timesheet untuk dilaporkan, silahkan pilih tanggal lain.";
        }

        $tugboatName = (isset($rows[0]->j_tugboat_name) ? $rows[0]->j_tugboat_name : $meta['tugboat_name']);
        $bargeName = (isset($rows[0]->j_barge_name) ? $rows[0]->j_barge_name : $meta['barge_name']);

        $lines = [];

        // Header
        $lines[] = '*Tugboat: ' . ($tugboatName ?: 'TB: -') . '*' . ', Conditions: -';
        $lines[] = '*Barge: ' . ($bargeName ?: 'BG: -') . '*' . ', Conditions: -';
        // $lines[] = '*Conditions: ' . ('-') . '*';
        $lines[] = '*POL: ' . ('-') . '*';
        $lines[] = '*POD: ' . ('-') . '*';
        $lines[] = '*Rute: ' .$meta['rute']. '*';
        $lines[] = '*Total Cargo: ' . ('-') . '*';
        $lines[] = '*'.strtoupper($meta['ijo_type']).': ' . ($meta['client_name']) . '*';
        $lines[] = '====================';

        // Status terkini
        $latest = (object) $rows[0];
        $lines[] = 'Tanggal: *' . $this->formatTanggalIndo($latest->activity_date) . '*';
        $lines[] = 'Time: ' . (!empty($latest->activity_time) ? substr($latest->activity_time, 0, 5) : '-');
        $lines[] = 'Posisi: ' . ($this->cleanText($latest->location) ?: '-');
        $lines[] = 'Status: ' . ($latest->activity_name ?: '-');
        if (!empty($latest->weather_condition)) {
            $lines[] = 'Cuaca: ' . $this->cleanText($latest->weather_condition);
        }
        $lines[] = 'ETA: ' . ($latest->eta_date.' '.$latest->eta_time);
        $lines[] = '';
        $lines[] = '';

        // Group per tanggal
        $grouped = [];
        foreach ($rows as $r) {
            $r = (object) $r;
            $grouped[$r->activity_date][] = $r;
        }
        ksort($grouped);

        foreach ($grouped as $date => $items) {
            $lines[] = '*' . $this->formatTanggalIndo($date) . '*';

            usort($items, function ($a, $b) {
                return strcmp($a->activity_time ?? '', $b->activity_time ?? '');
            });

            // foreach ($items as $it) {
            //     $time = !empty($it->activity_time) ? substr($it->activity_time, 0, 5) : '--:--';
            //     $activity = $it->activity_name ?? '-';
            //     $remarkText = $this->cleanText($it->remarks);
            //     $remark = $remarkText !== '' ? ' `' . $remarkText . '`' : '';
            //     $lines[] = '* ' . $time . ' `->` ' . $activity . ' ' . $remark;
            // }

            foreach ($items as $it) {
                $time = !empty($it->activity_time) ? substr($it->activity_time, 0, 5) : '--:--';
                $activity = $it->activity_name ?? '-';
                $remarkText = $this->cleanText($it->remarks);
                $remark = $remarkText !== '' ? ' : ' . $remarkText . '' : '';
                $lines[] = '* ' . $time . ' ' . $activity . ' ' . $remark;
            }
        }

        // Note
        $lines[] = '';
        $lines[] = 'Note:';
        $noteText = $this->cleanText($latest->remarks);
        $lines[] = $noteText !== '' ? $noteText : '-';

        return implode("\n", $lines);
    }

    /**
     * Format tanggal Indonesia: "Selasa 29/09/2026"
     */
    private function formatTanggalIndo(string $date): string
    {
        $hari = [
            'Sunday'    => 'Minggu',
            'Monday'    => 'Senin',
            'Tuesday'   => 'Selasa',
            'Wednesday' => 'Rabu',
            'Thursday'  => 'Kamis',
            'Friday'    => 'Jumat',
            'Saturday'  => 'Sabtu',
        ];

        $ts = strtotime($date);
        $dayEn = date('l', $ts);
        $dayId = $hari[$dayEn] ?? $dayEn;

        return $dayId . ' ' . date('d/m/Y', $ts);
    }

    /**
     * Bersihkan teks dari textarea: ganti newline/tab dengan spasi,
     * rapikan spasi ganda, dan trim.
     */
    private function cleanText(?string $text): string
    {
        if ($text === null || $text === '') {
            return '';
        }

        // Ganti semua jenis newline & tab dengan spasi
        $text = preg_replace('/[\r\n\t\x{2028}\x{2029}\x{0085}]+/u', ' ', $text);

        // Rapikan spasi ganda (termasuk non-breaking space)
        $text = preg_replace('/[ \x{00A0}]+/u', ' ', $text);

        return trim($text);
    }

    /**
     * Format cargo untuk laporan WA.
     * Prioritas: percent > total > bag > volume > weight.
     * Mengembalikan string ringkas, mis: "100% (2.995 BAG)".
     */
    private function formatCargoForWa($row): string
    {
        if (!$row) return '-';

        $percent = isset($row->cargo_percent) ? (float)$row->cargo_percent : null;
        $total   = isset($row->cargo_total)   ? (float)$row->cargo_total   : null;
        $bag     = isset($row->cargo_bag)     ? (float)$row->cargo_bag     : null;
        $vol     = isset($row->cargo_volume)  ? (float)$row->cargo_volume  : null;
        $wt      = isset($row->cargo_weight)  ? (float)$row->cargo_weight  : null;

        $unit    = $row->cargo_unit        ?? '';
        $bagU    = $row->cargo_bag_unit    ?? 'BAG';
        $volU    = $row->cargo_volume_unit ?? '';
        $wtU     = $row->cargo_weight_unit ?? '';

        $parts = [];
        if ($percent !== null && $percent > 0) {
            $parts[] = number_format($percent, 2) . '%';
        }
        if ($total !== null && $total > 0) {
            $parts[] = number_format($total, 2, ',', '.') . ($unit ? ' ' . $unit : '');
        }
        if ($bag !== null && $bag > 0) {
            $parts[] = number_format($bag, 0, ',', '.') . ' ' . $bagU;
        }
        if ($vol !== null && $vol > 0) {
            $parts[] = number_format($vol, 3, ',', '.') . ($volU ? ' ' . $volU : '');
        }
        if ($wt !== null && $wt > 0) {
            $parts[] = number_format($wt, 3, ',', '.') . ($wtU ? ' ' . $wtU : '');
        }

        return $parts ? implode(' / ', $parts) : '-';
    }

    /**
     * Agregasi cargo dari seluruh $rows (Opsi B).
     * - percent : ambil nilai maksimum (biasanya sama di semua baris cargo)
     * - total   : jumlahkan (kecuali null)
     * - bag     : jumlahkan
     * - volume  : jumlahkan
     * - weight  : jumlahkan
     * - unit    : ambil dari baris pertama yang punya nilai
     */
    private function aggregateCargoForWa(array $rows): string
    {
        if (empty($rows)) return '-';

        $percent = 0; $total = 0; $bag = 0; $vol = 0; $wt = 0;
        $unit = ''; $bagU = ''; $volU = ''; $wtU = '';

        foreach ($rows as $r) {
            $r = (object) $r;
            if (!empty($r->cargo_percent)) $percent = max($percent, (float)$r->cargo_percent);
            if (!empty($r->cargo_total))   $total   += (float)$r->cargo_total;
            if (!empty($r->cargo_bag))     $bag     += (float)$r->cargo_bag;
            if (!empty($r->cargo_volume))  $vol     += (float)$r->cargo_volume;
            if (!empty($r->cargo_weight))  $wt      += (float)$r->cargo_weight;

            if ($unit === '' && !empty($r->cargo_unit))         $unit = $r->cargo_unit;
            if ($bagU === '' && !empty($r->cargo_bag_unit))     $bagU = $r->cargo_bag_unit;
            if ($volU === '' && !empty($r->cargo_volume_unit))  $volU = $r->cargo_volume_unit;
            if ($wtU  === '' && !empty($r->cargo_weight_unit))  $wtU  = $r->cargo_weight_unit;
        }

        $parts = [];
        if ($percent > 0) $parts[] = number_format($percent, 2) . '%';
        if ($total > 0)   $parts[] = number_format($total, 2, ',', '.') . ($unit ? ' ' . $unit : '');
        if ($bag > 0)     $parts[] = number_format($bag, 0, ',', '.') . ($bagU ? ' ' . $bagU : ' BAG');
        if ($vol > 0)     $parts[] = number_format($vol, 3, ',', '.') . ($volU ? ' ' . $volU : '');
        if ($wt > 0)      $parts[] = number_format($wt, 3, ',', '.') . ($wtU ? ' ' . $wtU : '');

        return $parts ? implode(' / ', $parts) : '-';
    }
}
