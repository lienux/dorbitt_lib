<?php

namespace Dorbitt\Controllers;

use App\Controllers\BaseController;
use App\Helpers\GlobalHelper;
use CodeIgniter\RESTful\ResourceController;
use CodeIgniter\HTTP\IncomingRequest;
use Dorbitt\Helpers\CurlHelper;
use Dorbitt\Helpers\ViewsHelper;
use Dorbitt\Helpers\UmmuHelper;
use Dorbitt\Helpers\FileHelper;

class UserCaptainController extends ResourceController
{
    public function __construct()
    {
        $this->pathAPI = "api/user_captain";
        $this->moduleKodeAPI = "user_captain";
        $this->module_kode = 'user_captain';
        $this->dir_view = 'pages/'. $this->module_kode .'/';
        $this->request = \Config\Services::request();
        $this->cH = new CurlHelper();
        $this->db = \Config\Database::connect();
        $this->gHelp = new GlobalHelper();
        $this->vH = new ViewsHelper();
        $this->umHelp = new UmmuHelper();
        $this->fileH = new FileHelper();
    }

    public function index()
    {
        $data = [
            'page_title' => '<i class="fas fa-users-cog text-info mr-2"></i> Master Crew Database',
            'module_kode' => $this->module_kode,
            'navlink' => $this->module_kode,
            'group' => ['config'],
            'tmp' => $this->gHelp->tmp(),
            'dir_views' => $this->dir_view,
            'crud' => null,
            'breadcrumb' => [
                [
                    "name" => "Config",
                    "page" => "#",
                    "active" => ""
                ],
                [
                    "name" => "User Captain",
                    "page" => "#",
                    "active" => "active"
                ]
            ],
        ];
        return view($this->vH->ummuViewPartialIndex(), $data);
    }

    public function show($id = null)
    {
        $vessel_id = $this->request->getVar('vessel_id');
        $rank_id = $this->request->getVar('rank_id');
        
        $payload = $this->umHelp->dt_payload2();
        $payload = array_merge($payload, [
            "date" => [
                "from" => "",
                "to" => ""
            ],
            "selects" => "*",
            "type_id" => 1,
            "vessel_id" => $vessel_id,
            "rank_id" => $rank_id,
        ]);
        $queryString = http_build_query($payload);

        $path = $this->pathAPI . "?" . $queryString;
        $headers = $this->cH->headers3($this->module_kode);

        $builder = $this->cH->ummuGet($path, $headers);

        return $this->respond($builder, 200);
    }

    public function create()
    {
        // $full_name = $this->request->getPost('full_name');
        // $seafarer_code = $this->request->getPost('seafarer_code');

        // $payload = [
        //     "phone_number" => '',
        //     "password" => ''
        // ];

        // $params = [
        //     "path" => $this->pathAPI,
        //     "method" => 'POST',
        //     "payload" => $payload,
        //     "headers" => $this->cH->headers3($this->module_kode)
        // ];

        // $builder = $this->cH->ummu2($params);

        // return $this->respond($builder, 200);
    }

    public function update($id = null)
    {
        $employee_id = $this->request->getPost('employee_id');
        $phone_number = $this->request->getPost('phone_number');
        $password = $this->request->getPost('password');

        $payload = [
            "employee_id" => $employee_id,
            "phone_number" => $phone_number,
            "password" => $password
        ];

        $params = [
            "path" => $this->pathAPI . "/" . $id,
            "method" => 'PUT',
            "payload" => $payload,
            "headers" => $this->cH->headers3($this->module_kode)
        ];

        $builder = $this->cH->ummu2($params);
        // $builder = $params;

        return $this->respond($builder, 200);
    }

    public function delete($id = null)
    {
        /*$params = [
            "path" => $this->pathAPI . "/" . $id,
            "method" => 'DELETE',
            "payload" => [],
            "headers" => $this->cH->headers3($this->module_kode)
        ];

        $builder = $this->cH->ummu2($params);

        return $this->respond($builder, 200);*/
    }
}
