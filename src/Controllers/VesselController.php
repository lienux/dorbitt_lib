<?php

namespace Dorbitt\Controllers;

use App\Controllers\BaseController;
use CodeIgniter\RESTful\ResourceController;
use CodeIgniter\HTTP\IncomingRequest;
use Dorbitt\Helpers\CurlHelper;
use Dorbitt\Helpers\ViewsHelper;
use Dorbitt\Helpers\UmmuHelper;
use App\Helpers\GlobalHelper;

class VesselController extends ResourceController
{
    public function __construct()
    {
        $this->module_kode = 'vessel';
        $this->dir_view = 'pages/'. $this->module_kode .'/';
        $this->request = \Config\Services::request();
        $this->cH = new CurlHelper();
        $this->db = \Config\Database::connect();
        $this->gHelp = new GlobalHelper();
        $this->vH = new ViewsHelper();
        $this->umHelp = new UmmuHelper();
    }

    public function index()
    {
        $data = [
            'page_title' => 'Master Data Vessel',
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
                    "name" => "Vessel",
                    "page" => "#",
                    "active" => "active"
                ]
            ],
        ];
        return view($this->vH->ummuViewPartialIndex(), $data);
    }

    private function index_show()
    {
        $params = [
            "path"      => "api/". $this->module_kode,
            "method" => 'GET',
            "payload" => [],
            "headers" => $this->cH->headers3($this->module_kode)
        ];

        $builder = $this->cH->ummu2($params);

        return $builder;
    }

    public function show_data()
    {
        $params = [
            "path"      => "api/". $this->module_kode,
            "method" => 'GET',
            "payload" => [],
            "headers" => $this->cH->headers3($this->module_kode)
        ];

        $builder = $this->cH->ummu2($params);

        return $this->respond($builder, 200);
    }

    public function show($id = null)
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
            "path"      => "api/". $this->module_kode ."/show",
            "method" => 'GET',
            "payload" => $payload,
            "headers" => $this->cH->headers3($this->module_kode)
        ];

        $builder = $this->cH->ummu2($params);

        return $this->respond($builder, 200);
    }

    private function payload(): array
    {
        // 1) Baca dari JSON body (primary) — karena JS kirim application/json
        $json = $this->request->getJSON(true);
        
        // 2) Fallback ke POST (form-urlencoded)
        if (empty($json)) {
            $json = $this->request->getPost();
        }
        
        // 3) Fallback ke getVar() (GET/POST/route)
        if (empty($json)) {
            $json = [];
            // cek beberapa field kunci untuk deteksi
            foreach (['type', 'type_id', 'kode', 'name'] as $test) {
                $val = $this->request->getVar($test);
                if ($val !== null) {
                    $json[$test] = $val;
                }
            }
        }
        
        // 4) Kalau masih kosong, log & return
        if (empty($json)) {
            log_message('error', '[Dorbitt\VesselController::payload] Semua sumber kosong! Cek JS Content-Type & data format.');
            return [];
        }
        
        log_message('debug', '[Dorbitt\VesselController::payload] source: ' . 
            (!empty($json) ? 'OK' : 'EMPTY') . ' | keys: ' . json_encode(array_keys($json)));
        
        // 5) Daftar field yang dikenal (whitelist)
        $fields = [
            // GENERAL
            'type', 'type_id', 'kode', 'name', 'flag_registry', 'classification', 'yearBuild_place',
            'vessel_status', 'operational_status', 'imo_number', 'call_sign', 'mmsi', 'owner', 'owner_id', 'operator',

            // MACHINERY
            'MainEngines', 'BrandMainEngines', 'AuxiliaryEngines', 'BrandAuxiliaryEngines',
            'HorsePower', 'lightship', 'propulsion', 'ServiceSpeed',
            'me_serial_number', 'ae_serial_number', 'me_running_hours', 'ae_running_hours',
            'generator_running_hours', 'last_rh_update', 'propeller_type', 'propeller_diameter',
            'bow_thruster', 'bow_thruster_hp',

            // TANK
            'fot', 'fwt', 'lot', 'ballast_tank_capacity', 'fuel_type',

            // DIMENSION
            'loa', 'breadth', 'depth', 'MaxDraft', 'Sideboard', 'GrossTonnage',
            'Deadweight', 'DeckStrength', 'NetTonnage',
            'air_draft', 'light_displacement', 'crew_capacity', 'hull_number',

            // FUEL
            'fuelConsumtion_laden_river', 'fuelConsumtion_laden_sea',
            'fuelConsumtion_ballast_river', 'fuelConsumtion_ballast_sea',
            'fuelConsumtion_runningfree', 'fuelConsumtion_standby',
            'lube_oil_consumption', 'fuel_consumption_unit',

            // SPEED
            'speed_laden_river', 'speed_laden_sea', 'speed_ballast_river',
            'speed_ballast_sea', 'speed_runningfree',

            // SERVICE
            'me_service_interval', 'me_service_interval_month',
            'me_last_service_date', 'me_last_service_rh',
            'me_next_service_date', 'me_next_service_rh', 'me_overhaul_interval',
            'ae_service_interval', 'ae_service_interval_month',
            'ae_last_service_date', 'ae_last_service_rh',
            'ae_next_service_date', 'ae_next_service_rh',
            'oil_change_interval', 'last_oil_change_date', 'next_oil_change_date', 'lube_oil_type',
            'last_dry_docking_date', 'last_dry_docking_place',
            'next_dry_docking_date', 'dry_docking_interval_month',

            // CERTIFICATE
            'class_cert_number', 'class_issue_date', 'class_expiry_date', 'class_surveyor',
            'safety_cert_expiry', 'loadline_cert_expiry', 'tonnage_cert_expiry', 'iopp_cert_expiry',
            'last_special_survey', 'next_special_survey',
            'last_annual_survey', 'next_annual_survey',
            'insurance_company', 'insurance_policy_no', 'insurance_expiry',
        ];
        
        $payload = [];
        foreach ($fields as $field) {
            // Ambil dari $json (hasil getJSON/getPost/getVar)
            $value = $json[$field] ?? null;
            
            /*// Rename: type → type_id
            if ($field === 'type') {
                // Kalau di JSON sudah ada 'type_id', jangan overwrite
                if (!isset($json['type_id'])) {
                    $payload['type_id'] = $value;
                }
                // skip 'type' — jangan masukkan ke payload
            } else {
                $payload[$field] = $value;
            }*/
            $payload[$field] = $value;
        }
        
        return $payload;
    }

    public function create()
    {
        $payload = $this->payload();

        $params = [
            "path"      => "api/". $this->module_kode ."/create",
            "method" => 'POST',
            "payload" => $payload,
            "headers" => $this->cH->headers3($this->module_kode)
        ];

        $builder = $this->cH->ummu2($params);

        return $this->respond($builder, 200);
    }

    public function update($id = null)
    {
        $payload = $this->payload();

        $params = [
            "path"      => "api/". $this->module_kode ."/update/" . $id,
            "method" => 'PUT',
            "payload" => $payload,
            "headers" => $this->cH->headers3($this->module_kode)
        ];

        $builder = $this->cH->ummu2($params);
        // $builder = $payload;

        return $this->respond($builder, 200);
    }

    public function delete($id = null)
    {
        $params = [
            "path"      => "api/". $this->module_kode ."/delete/" . $id,
            "method" => 'DELETE',
            "payload" => [],
            "headers" => $this->cH->headers3($this->module_kode)
        ];

        $builder = $this->cH->ummu2($params);

        return $this->respond($builder, 200);
    }

    public function show_owner()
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
            "path"      => "api/". $this->module_kode ."/show_owner",
            "method" => 'GET',
            "payload" => $payload,
            "headers" => $this->cH->headers3($this->module_kode)
        ];

        $builder = $this->cH->ummu2($params);

        return $this->respond($builder, 200);
    }
}
