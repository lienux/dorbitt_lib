<?php

namespace Dorbitt\Controllers;

use App\Controllers\BaseController;
use CodeIgniter\RESTful\ResourceController;
use CodeIgniter\HTTP\IncomingRequest;
use Dorbitt\Helpers\CurlHelper;
use Dorbitt\Helpers\ViewsHelper;
use Dorbitt\Helpers\UmmuHelper;
use App\Helpers\GlobalHelper;
use Dorbitt\Helpers\FileHelper;

class IjoChangeOrderController extends ResourceController
{
    public function __construct()
    {
        $this->pathAPI = "api/ijo_change_order";
        $this->module_kode = 'ijo_change_order';
        $this->dir_view = 'pages/' . $this->module_kode . '/';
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
            'page_title' => 'IJO - Change Order',
            'module_kode' => $this->module_kode,
            'navlink' => $this->module_kode,
            'group' => ['marketing_sales','ijo_change_orders'],
            'tmp' => $this->gHelp->tmp(),
            'dir_views' => $this->dir_view,
            'crud' => null,
            'breadcrumb' => [
                [
                    "name" => "Marketing & Sales",
                    "page" => "#",
                    "active" => ""
                ],
                [
                    "name" => "IJO - Change Order",
                    "page" => "#",
                    "active" => "active"
                ]
            ]
        ];
        return view($this->vH->ummuViewPartialIndex(), $data);
    }

    public function show($id = null)
    {
        // $tugboat_id = $this->request->getVar('vessel_id');
        
        $payload = $this->umHelp->dt_payload2();
        $payload = array_merge($payload, [
            "date" => [
                "from" => "",
                "to" => ""
            ],
            "selects" => "*",
            // "tugboat_id" => $tugboat_id,
            // "type" => "fc",
            // "referensi_doc" => "manual",
        ]);

        if ($id) {
            $path = $this->pathAPI . '/show/' . $id;
        }else{
            $path = $this->pathAPI;
        }

        $params = [
            "path" => $path,
            "method" => 'GET',
            "payload" => $payload,
            "headers" => $this->cH->headers3($this->module_kode)
        ];

        $builder = $this->cH->ummu2($params);

        return $this->respond($builder, 200);
    }

    public function create()
    {
        $payload = [
            'ijo_id'         => $this->request->getJSON()->ijo_id,
            'change_type'    => $this->request->getJSON()->change_type,
            'old_vessel_id'  => $this->request->getJSON()->old_vessel_id,
            'new_vessel_id'  => $this->request->getJSON()->new_vessel_id,
            'reason'         => $this->request->getJSON()->reason ?? null,
            'initiated_by'   => $this->request->getJSON()->initiated_by ?? null,
            'request_source' => $this->request->getJSON()->request_source,
            'status'         => 'DRAFT',
            'effective_date' => $this->request->getJSON()->effective_date ?? null,
        ];

        $params = [
            "path" => $this->pathAPI,
            "method" => 'POST',
            "payload" => $payload,
            "headers" => $this->cH->headers3($this->module_kode)
        ];

        $response = $this->cH->ummu2($params);
        // $response = $params;

        return $this->respond($response, 200);
    }

    public function update($id = null)
    {
        $payload = [
            'ijo_id'         => $this->request->getJSON()->ijo_id,
            'change_type'    => $this->request->getJSON()->change_type,
            'old_vessel_id'  => $this->request->getJSON()->old_vessel_id,
            'new_vessel_id'  => $this->request->getJSON()->new_vessel_id,
            'reason'         => $this->request->getJSON()->reason ?? null,
            'initiated_by'   => $this->request->getJSON()->initiated_by ?? null,
            'request_source' => $this->request->getJSON()->request_source,
            'status'         => $this->request->getJSON()->status,
            'effective_date' => $this->request->getJSON()->effective_date ?? null,
        ];

        $params = [
            "path" => $this->pathAPI . '/' . $id,
            "method" => 'PUT',
            "payload" => $payload,
            "headers" => $this->cH->headers3($this->module_kode)
        ];

        $builder = $this->cH->ummu2($params);

        return $this->respond($builder, 200);
    }

    public function delete($id = null)
    {
        $params = [
            "path" => $this->pathAPI . "/" . $id,
            "method" => 'DELETE',
            "payload" => [],
            "headers" => $this->cH->headers3($this->module_kode)
        ];

        $builder = $this->cH->ummu2($params);

        return $this->respond($builder, 200);
    }

    public function show_dept()
    {
        $params = [
            "path"      => $this->pathAPI . "/departemen",
            "method"    => 'GET',
            "payload"   => [],
            "headers"   => $this->cH->headers3($this->module_kode)
        ];

        $builder = $this->cH->ummu2($params);

        return $this->respond($builder, 200);
    }

    public function release($id)
    {
        $params = [
            "path"      => "api/ijo/release/" . $id,
            "method" => 'PUT',
            "payload" => [],
            "headers" => $this->cH->headers3($this->module_kode)
        ];

        $builder = $this->cH->ummu2($params);

        return $this->respond($builder, 200);
    }

    public function show_vessel()
    {
        $payload = $this->umHelp->dt_payload2();
        $payload = array_merge($payload, [
            "date" => [
                "from" => "",
                "to" => ""
            ],
            "selects" => "*",
        ]);

        $queryString = http_build_query($payload);

        $path = $this->pathAPI . "/vessel";
        $headers = $this->cH->headers3($this->module_kode);

        $builder = $this->cH->ummuGet($path, $headers);

        return $this->respond($builder, 200);
    }

    public function show_ijo()
    {
        $payload = $this->umHelp->dt_payload2();
        $payload = array_merge($payload, [
            "date" => [
                "from" => "",
                "to" => ""
            ],
            "selects" => "*",
        ]);

        $queryString = http_build_query($payload);

        $path = $this->pathAPI . "/ijo";
        $headers = $this->cH->headers3($this->module_kode);

        $builder = $this->cH->ummuGet($path, $headers);

        return $this->respond($builder, 200);
    }

    public function show_clients($id = null)
    {
        $payload = $this->umHelp->dt_payload2();
        $payload = array_merge($payload, [
            "date" => [
                "from" => "",
                "to" => ""
            ],
            "selects" => "*"
        ]);

        $params = [
            "path"      => $this->pathAPI . "/clients",
            "method" => 'GET',
            "payload" => $payload,
            "headers" => $this->cH->headers3($this->module_kode)
        ];

        $builder = $this->cH->ummu2($params);

        return $this->respond($builder, 200);
    }

    public function show_barge($id = null)
    {
        $payload = $this->umHelp->dt_payload2();
        $payload = array_merge($payload, [
            "date" => [
                "from" => "",
                "to" => ""
            ],
            "selects" => "*"
        ]);

        $params = [
            "path"      => $this->pathAPI . "/barge",
            "method" => 'GET',
            "payload" => $payload,
            "headers" => $this->cH->headers3($this->module_kode)
        ];

        $builder = $this->cH->ummu2($params);

        return $this->respond($builder, 200);
    }

    public function show_referensi($func)
    {
        $payload = $this->umHelp->dt_payload2();
        $payload = array_merge($payload, [
            "date" => [
                "from" => "",
                "to" => ""
            ],
            "selects" => "*"
        ]);

        $params = [
            "path"      => $this->pathAPI . "/barge",
            "method" => 'GET',
            "payload" => $payload,
            "headers" => $this->cH->headers3($this->module_kode)
        ];

        $builder = $this->cH->ummu2($params);

        return $this->respond($builder, 200);
    }
}
