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

class OwnerController extends ResourceController
{
    protected $pathAPI;
    protected $moduleKodeAPI;
    protected $module_kode;
    protected $dir_view;
    protected $request;
    protected $cH;
    protected $db;
    protected $gHelp;
    protected $vH;
    protected $umHelp;
    protected $fileH;

    public function __construct()
    {
        $this->pathAPI = "api/master-data/owner";
        $this->moduleKodeAPI = "owner";
        $this->module_kode = 'owner';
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
            'group' => ['masterdata'],
            'tmp' => $this->gHelp->tmp(),
            'dir_views' => $this->dir_view,
            'crud' => null,
            'breadcrumb' => [
                [
                    "name" => "Master Data",
                    "page" => "#",
                    "active" => ""
                ],
                [
                    "name" => "Owner",
                    "page" => "#",
                    "active" => "active"
                ]
            ],
            // 'page_content_title' => '<div class="d-flex justify-content-between align-items-center mb-4">
            //     <div>
            //         <h3 class="text-primary mb-0">
            //             <i class="fas fa-building mr-2"></i>Master Owner
            //         </h3>
            //         <small class="text-muted">Kelola data pemilik kapal / vessel owner</small>
            //     </div>
            // </div>',
        ];
        return view($this->vH->ummuViewPartialIndex(), $data);
    }

    public function show($id = null)
    {
        $payload = $this->umHelp->dt_payload2();
        $payload = array_merge($payload, [
            "date" => [
                "from" => "",
                "to" => ""
            ],
            "selects" => "*",
            "type_id" => 1,
        ]);
        $queryString = http_build_query($payload);

        $path = $this->pathAPI . "?" . $queryString;
        $headers = $this->cH->headers3($this->module_kode);

        $builder = $this->cH->ummuGet($path, $headers);

        return $this->respond($builder, 200);
    }

    public function create()
    {
        $name = $this->request->getVar('name');
        $phone_number = $this->request->getVar('phone_number');
        $email = $this->request->getVar('email');
        $address = $this->request->getVar('address');
        $pic = $this->request->getVar('pic');
        $status = $this->request->getVar('status');
        $type = $this->request->getVar('type');
        $npwp = $this->request->getVar('npwp');

        $payload = [
            "nama_owner" => $name,
            "telepon" => $phone_number,
            "email" => $email,
            "alamat" => $address,
            "penanggung_jawab" => $pic,
            "status" => $status,
            "tipe_owner" => $type,
            "npwp" => $npwp,
        ];

        $params = [
            "path" => $this->pathAPI,
            "method" => 'POST',
            "payload" => $payload,
            "headers" => $this->cH->headers3($this->module_kode)
        ];

        $builder = $this->cH->ummu2($params);
        // $builder = $params;

        return $this->respond($builder, 200);
    }

    public function update($id = null)
    {
        $name = $this->request->getVar('name');
        $phone_number = $this->request->getVar('phone_number');
        $email = $this->request->getVar('email');
        $address = $this->request->getVar('address');
        $pic = $this->request->getVar('pic');
        $status = $this->request->getVar('status');
        $type = $this->request->getVar('type');
        $npwp = $this->request->getVar('npwp');

        $payload = [
            "nama_owner" => $name,
            "telepon" => $phone_number,
            "email" => $email,
            "alamat" => $address,
            "penanggung_jawab" => $pic,
            "status" => $status,
            "tipe_owner" => $type,
            "npwp" => $npwp,
        ];

        $params = [
            "path" => $this->pathAPI ."/". $id,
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
        $path = $this->pathAPI ."/". $id;
        $builder = $this->cH->delete($path, $this->module_kode);

        return $this->respond($builder, 200);
    }
}
