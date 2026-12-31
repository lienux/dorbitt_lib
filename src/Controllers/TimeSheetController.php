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

use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;
use PhpOffice\PhpSpreadsheet\Style\Alignment;
use PhpOffice\PhpSpreadsheet\Style\Border;
use PhpOffice\PhpSpreadsheet\Style\Fill;

class TimeSheetController extends ResourceController
{
    protected $db;
    protected $dorbitt;
    protected $module_kode;
    protected $dir_view;
    protected $request;
    protected $cH;
    protected $gHelp;
    protected $vH;
    protected $umHelp;
    protected $fileH;

    public function __construct()
    {
        $this->db = \Config\Database::connect();
        $this->dorbitt = \Config\Database::connect('dorbitt');
        $this->module_kode = 'time_sheet';
        $this->dir_view = 'pages/'. $this->module_kode .'/';
        $this->request = \Config\Services::request();
        $this->cH = new CurlHelper();
        $this->gHelp = new GlobalHelper();
        $this->vH = new ViewsHelper();
        $this->umHelp = new UmmuHelper();
        $this->fileH = new FileHelper();
    }

    public function index()
    {
        $timesheets = [];
        $show_ijo = [];
        $ijo_id = '';

        $filters = [
            'status' => $this->request->getGet('status'),
        ];

        $employee_id = session()->get('oa2_employee')->id;

        $data = [
            'page_title'    => '<i class="fas fa-users-cog text-info mr-2"></i> Time Sheet',
            'module_kode'   => $this->module_kode,
            'navlink'       => $this->module_kode,
            'group'         => ['operations','time_sheet'],
            'tmp'           => $this->gHelp->tmp(),
            'dir_views'     => $this->dir_view,
            'crud'          => null,
            'breadcrumb'    => [
                [
                    "name" => "Operations",
                    "page" => "#",
                    "active" => ""
                ],
                [
                    "name" => "Timesheet",
                    "page" => "#",
                    "active" => ""
                ],
                [
                    "name" => "IJO",
                    "page" => "#",
                    "active" => "active"
                ]
            ],
            'pager'         => [],
            'filters'       => $filters,
            'cuaca'         => $this->dorbitt->table('voyage_condition')->where('category', 'Cuaca')->get()->getResultArray()
        ];
        return view($this->vH->ummuViewPartialIndex(), $data);
    }

    public function show($id = null)
    {
        $ijo_id = $this->request->getVar('ijo_id');
        $status = $this->request->getVar('status');
        $date_from = $this->request->getVar('date_from');
        $date_to = $this->request->getVar('date_to');

        $payload = $this->umHelp->dt_payload2();
        $payload = array_merge($payload, [
            "id"        => $id,
            "date"      => [
                "from"  => $date_from,
                "to"    => $date_to
            ],
            "selects"   => "*",
            "ijo_id"    => $ijo_id,
            "status"    => $status,
            "date_from" => $date_from,
            "date_to"   => $date_to,
            "order"     => 'activity_datetime',
            "sort"      => 'ASC'
        ]);

        $urlParams = $this->cH->payload_http_build_query($payload);

        if ($id) {
            $path = "api/time_sheet/show/" . $id;
        }else{
            $path = "api/time_sheet?" . $urlParams;
        }

        $params = [
            "path"      => $path,
            "method"    => 'GET',
            "payload"   => [],
            "headers"   => $this->cH->headers3($this->module_kode)
        ];

        $builder = $this->cH->ummu2($params);

        return $this->respond($builder, 200);
    }

    public function new()
    {
        $timesheets = [];
        $show_ijo = [];
        $ijo_id = '';

        $filters = [
            'status' => $this->request->getGet('status'),
        ];

        $employee_id = session()->get('oa2_employee')->id;

        $data = [
            'page_title'    => '<i class="fas fa-users-cog text-info mr-2"></i> Time Sheet',
            'module_kode'   => $this->module_kode,
            'navlink'       => $this->module_kode,
            'group'         => ['operations','time_sheet'],
            'tmp'           => $this->gHelp->tmp(),
            'dir_views'     => $this->dir_view,
            'crud'          => null,
            'breadcrumb'    => [
                [
                    "name" => "Operations",
                    "page" => "#",
                    "active" => ""
                ],
                [
                    "name" => "Timesheet",
                    "page" => "#",
                    "active" => "active"
                ]
            ],
            'pager'         => [],
            'filters'       => $filters,
            'cuaca'         => $this->dorbitt->table('voyage_condition')->where('category', 'Cuaca')->get()->getResultArray(),
            'ummu_file_views_path'   => 'pages/time_sheet/form',
            'ummu_script_path'       => config('Ummu')->script($this->module_kode . '/form'),
        ];
        return view($this->vH->ummuViewPartialIndex(), $data);
        // var_dump($data);
    }

    /**
     * ✅ TAMBAH: Helper parsing & sanitasi field cargo dari POST.
     * Dipakai di create() dan update().
     */
    private function buildCargoPayload(array $post): array
    {
        // Deteksi apakah activity termasuk cargo (sinkron dengan JS)
        $activityName = strtolower(trim($post['activity_name'] ?? ''));
        $keywords = [
            'loading', 'complete loading', 'discharging',
            'complete discharge', 'discharge',
            'commence loading', 'commence discharge',
        ];
        $isCargoActivity = false;
        foreach ($keywords as $kw) {
            if ($activityName !== '' && strpos($activityName, $kw) !== false) {
                $isCargoActivity = true;
                break;
            }
        }

        // Jika bukan activity cargo, kosongkan semua field cargo.
        // Ini penting untuk mode EDIT: ketika user mengganti activity
        // dari "LOADING" ke "WAITING BUNKER", cargo lama otomatis null.
        if (!$isCargoActivity) {
            return [
                'cargo_total'       => null,
                'cargo_unit'        => null,
                'cargo_percent'     => null,
                'cargo_bag'         => null,
                'cargo_bag_unit'    => null,
                'cargo_volume'      => null,
                'cargo_volume_unit' => null,
                'cargo_weight'      => null,
                'cargo_weight_unit' => null,
                'cargo_remarks'     => null,
            ];
        }

        $num = function ($v) {
            return (isset($v) && $v !== '' && is_numeric($v)) ? (float) $v : null;
        };
        $int = function ($v) {
            return (isset($v) && $v !== '' && is_numeric($v)) ? (int) $v : null;
        };
        $str = function ($v, $max = 255) {
            if (!isset($v) || $v === '') return null;
            return mb_substr(trim((string) $v), 0, $max);
        };

        return [
            'cargo_total'       => $num($post['cargo_total']       ?? null),
            'cargo_unit'        => $str($post['cargo_unit']        ?? null, 20),
            'cargo_percent'     => $num($post['cargo_percent']     ?? null),
            'cargo_bag'         => $int($post['cargo_bag']         ?? null),
            'cargo_bag_unit'    => $str($post['cargo_bag_unit']    ?? null, 20),
            'cargo_volume'      => $num($post['cargo_volume']      ?? null),
            'cargo_volume_unit' => $str($post['cargo_volume_unit'] ?? null, 20),
            'cargo_weight'      => $num($post['cargo_weight']      ?? null),
            'cargo_weight_unit' => $str($post['cargo_weight_unit'] ?? null, 20),
            'cargo_remarks'     => $str($post['cargo_remarks']     ?? null),
        ];
    }

    public function create()
    {
        $post = $this->request->getPost();

        $activityTime = null;
        if (!empty($post['activity_time'])) {
            $activityTime = $post['activity_time'];
        } elseif (!empty($post['activity_hour']) && isset($post['activity_minute'])) {
            $activityTime = str_pad($post['activity_hour'], 2, '0', STR_PAD_LEFT)
                          . ':' . str_pad($post['activity_minute'], 2, '0', STR_PAD_LEFT);
        }

        $payload = [
            'ijo_id'            => $post['ijo_id'],
            'ijo_number'        => $post['ijo_number'],
            'vessel_id'         => $post['vessel_id'] ?? null,
            'tugboat_id'        => $post['vessel_id'] ?? null,
            'tugboat_name'      => $post['vessel_name'] ?? null,
            'barge_id'          => $post['barge_id'] ?? null,
            'barge_name'        => $post['barge_name'] ?? null,
            'activity_id'       => (int) ($post['activity_id'] ?? 0),
            'activity_name'     => $post['activity_name'] ?? '',
            'activity_kode'     => $post['activity_kode'] ?? null,
            'activity_date'     => $post['activity_date'] ?? null,
            'activity_time'     => $activityTime,
            'location'          => $post['location'] ?? null,
            'latitude'          => (isset($post['latitude']) && $post['latitude'] !== '') ? (float) $post['latitude'] : null,
            'longitude'         => (isset($post['longitude']) && $post['longitude'] !== '') ? (float) $post['longitude'] : null,
            'coord_format'      => $post['coord_format'] ?? 'DMS',
            'coord_source'      => $post['coord_source'] ?? 'manual',
            'distance_nm'       => !empty($post['distance_nm']) ? $post['distance_nm'] : null,
            'speed_knot'        => !empty($post['speed_knot']) ? $post['speed_knot'] : null,
            'weather_condition' => $post['weather_condition'] ?? null,
            'remarks'           => $post['remarks'] ?? null,
            'eta_date'          => !empty($post['eta_date']) ? $post['eta_date'] : null,
            'eta_time'          => !empty($post['eta_time']) ? $post['eta_time'] : null,
            'eta_remarks'       => $post['eta_remarks'] ?? null,
            'status'            => 'submitted',
            'rute'              => $post['rute'] ?? null,
            'rejection_reason'  => null,
        ];

        // ✅ TAMBAH: field cargo (hanya terisi jika activity = loading/discharging)
        $payload = array_merge($payload, $this->buildCargoPayload($post));

        $params = [
            "path"          => "api/". $this->module_kode,
            "method"        => 'POST',
            "payload"       => $payload,
            "headers"       => $this->cH->headers3($this->module_kode)
        ];

        $builder = $this->cH->ummu2($params);

        return $this->respond($builder, 200);
    }

    public function update($id = null)
    {
        $post = $this->request->getPost();

        $activityTime = null;
        if (!empty($post['activity_time'])) {
            $activityTime = $post['activity_time'];
        } elseif (!empty($post['activity_hour']) && isset($post['activity_minute'])) {
            $activityTime = str_pad($post['activity_hour'], 2, '0', STR_PAD_LEFT)
                          . ':' . str_pad($post['activity_minute'], 2, '0', STR_PAD_LEFT);
        }

        $data = [
            'ijo_id'            => $post['ijo_id'],
            'ijo_number'        => $post['ijo_number'],
            'vessel_id'         => $post['vessel_id'] ?? null,
            'tugboat_id'        => $post['vessel_id'] ?? null,
            'tugboat_name'      => $post['vessel_name'] ?? null,
            'barge_id'          => $post['barge_id'] ?? null,
            'barge_name'        => $post['barge_name'] ?? null,
            'activity_id'       => (int) ($post['activity_id'] ?? 0),
            'activity_name'     => $post['activity_name'] ?? '',
            'activity_kode'     => $post['activity_kode'] ?? null,
            'activity_date'     => $post['activity_date'] ?? null,
            'activity_time'     => $activityTime,
            'location'          => $post['location'] ?? null,
            'latitude'          => (isset($post['latitude']) && $post['latitude'] !== '') ? (float) $post['latitude'] : null,
            'longitude'         => (isset($post['longitude']) && $post['longitude'] !== '') ? (float) $post['longitude'] : null,
            'coord_format'      => $post['coord_format'] ?? 'DMS',
            'coord_source'      => $post['coord_source'] ?? 'manual',
            'distance_nm'       => !empty($post['distance_nm']) ? $post['distance_nm'] : null,
            'speed_knot'        => !empty($post['speed_knot']) ? $post['speed_knot'] : null,
            'weather_condition' => $post['weather_condition'] ?? null,
            'remarks'           => $post['remarks'] ?? null,
            'eta_date'          => !empty($post['eta_date']) ? $post['eta_date'] : null,
            'eta_time'          => !empty($post['eta_time']) ? $post['eta_time'] : null,
            'eta_remarks'       => $post['eta_remarks'] ?? null,
            'status'            => 'submitted',
            'rute'              => $post['rute'] ?? null, // ✅ UPDATE: dulu tidak ada di update()
            'rejection_reason'  => null,
        ];

        // ✅ TAMBAH: field cargo (hanya terisi jika activity = loading/discharging)
        $data = array_merge($data, $this->buildCargoPayload($post));

        $payload = $data;

        $params = [
            "path"          => "api/". $this->module_kode . '/' . $id,
            "method"        => 'PUT',
            "payload"       => $payload,
            "headers"       => $this->cH->headers3($this->module_kode)
        ];

        $builder = $this->cH->ummu2($params);

        return $this->respond($builder, 200);
    }

    public function delete($id = null)
    {
        $params = [
            "path"          => "api/" . $this->module_kode . '/' . $id,
            "method"        => 'DELETE',
            "payload"       => [],
            "headers"       => $this->cH->headers3($this->module_kode)
        ];

        $builder = $this->cH->ummu2($params);

        return $this->respond($builder, 200);
    }

    public function show_ijo()
    {
        $limitAll = $this->request->getVar('limitAll');

        $payload = $this->umHelp->dt_payload2();
        $payload = array_merge($payload, [
            "date"      => [
                "from"  => "",
                "to"    => ""
            ],
            "selects"   => "*",
            "limitAll"  => $limitAll
        ]);

        $urlParams = $this->cH->payload_http_build_query($payload);

        $params = [
            "path"          => "api/" . $this->module_kode . "/ijo?" . $urlParams,
            "method"        => "GET",
            "payload"       => $payload,
            "headers"       => $this->cH->headers3($this->module_kode)
        ];

        $builder = $this->cH->ummu2($params);

        return $this->respond($builder, 200);
    }

    /**
     * Generate laporan WhatsApp
     */
    public function reportWa()
    {
        $ijo_id         = $this->request->getGet('ijo_id');
        $date_from      = $this->request->getGet('date_from');
        $date_to        = $this->request->getGet('date_to');
        $tugboat_name   = $this->request->getGet('tugboat_name');
        $barge_name     = $this->request->getGet('barge_name');
        $client_name    = $this->request->getGet('client_name');
        $ijo_type       = $this->request->getGet('ijo_type');
        $rute           = $this->request->getGet('rute');
        $rows           = [];

        $payload = $this->umHelp->dt_payload2();
        $payload = array_merge($payload, [
            "date"      => [
                "from"  => "",
                "to"    => ""
            ],
            "selects"   => "*",
            "ijo_id"    => $ijo_id,
            "date_from" => $date_from,
            "date_to"   => $date_to,
            "client_name" => $client_name,
            "ijo_type"  => $ijo_type,
        ]);

        $urlParams = $this->cH->payload_http_build_query($payload);

        $params = [
            "path"          => "api/" . $this->module_kode . "?" . $urlParams,
            "method"        => "GET",
            "payload"       => $payload,
            "headers"       => $this->cH->headers3($this->module_kode)
        ];

        $builder = $this->cH->ummu2($params);

        $rows = $builder->rows;

        $meta = [
            'tugboat_name' => $tugboat_name ?? '',
            'barge_name'   => $barge_name ?? '',
            'client_name'  => $client_name ?? '',
            'ijo_type'     => $ijo_type ?? '',
            'rute'         => $rute ?? '',
        ];

        $text = $this->umHelp->buildWaReport($meta, $rows);

        $response = [
            'status' => true,
            'text'   => $text,
            'count'  => count($rows),
        ];

        return $this->respond($response, 200);
    }

    public function latestCoordinate()
    {
        $crewId = session()->get('crew_id');
        $ijoId = session()->get('crew')->ijo_id;

        $row = $this->timesheetModel
            ->where('ijo_id', $ijoId)
            ->where('latitude !=', null)
            ->where('longitude !=', null)
            ->orderBy('activity_date', 'DESC')
            ->orderBy('activity_time', 'DESC')
            ->orderBy('id', 'DESC')
            ->first();

        if (!$row) {
            return $this->response->setJSON(['status' => false, 'message' => 'Tidak ada koordinat.']);
        }

        return $this->response->setJSON([
            'status' => true,
            'data' => [
                'latitude'     => $row['latitude'],
                'longitude'    => $row['longitude'],
                'coord_format' => $row['coord_format'] ?? 'DMS',
                'location'     => $row['location'] ?? '',
                'activity_date'=> $row['activity_date'],
            ]
        ]);
    }

    /**
     * ✅ TAMBAH: Helper format cargo untuk export Excel.
     */
    private function formatCargoCell($r): string
    {
        $parts = [];
        if (!empty($r->cargo_percent)) $parts[] = number_format((float)$r->cargo_percent, 2) . '%';
        if (!empty($r->cargo_total))   $parts[] = number_format((float)$r->cargo_total, 2, ',', '.') . ' ' . ($r->cargo_unit ?? '');
        if (!empty($r->cargo_bag))     $parts[] = number_format((float)$r->cargo_bag, 0, ',', '.') . ' ' . ($r->cargo_bag_unit ?? 'BAG');
        if (!empty($r->cargo_volume))  $parts[] = number_format((float)$r->cargo_volume, 3, ',', '.') . ' ' . ($r->cargo_volume_unit ?? '');
        if (!empty($r->cargo_weight))  $parts[] = number_format((float)$r->cargo_weight, 3, ',', '.') . ' ' . ($r->cargo_weight_unit ?? '');
        return $parts ? implode(' / ', $parts) : '-';
    }

    public function exportExcel()
    {
        $ijoId      = $this->request->getGet('ijo_id');
        $dateFrom   = $this->request->getGet('date_from');
        $dateTo     = $this->request->getGet('date_to');
        $status     = $this->request->getGet('status');
        $rows       = [];

        if (empty($ijoId)) {
            return $this->response->setStatusCode(422)->setJSON([
                'status'  => false,
                'message' => 'IJO wajib dipilih.',
            ]);
        }

        $payload = $this->umHelp->dt_payload2();
        $payload = array_merge($payload, [
            "date"      => [
                "from"  => "",
                "to"    => ""
            ],
            "selects"   => "*",
            "ijo_id"    => $ijoId,
            "date_from" => $dateFrom,
            "date_to"   => $dateTo,
            "order"     => 'activity_datetime',
            "sort"      => 'ASC'
        ]);

        $urlParams = $this->cH->payload_http_build_query($payload);

        $params = [
            "path"          => "api/" . $this->module_kode . "?" . $urlParams,
            "method"        => "GET",
            "payload"       => $payload,
            "headers"       => $this->cH->headers3($this->module_kode)
        ];

        $builder = $this->cH->ummu2($params);

        $rows = $builder->rows;

        if (empty($rows)) {
            return $this->response->setStatusCode(404)->setJSON([
                'status'  => false,
                'message' => 'Tidak ada data untuk diexport.',
            ]);
        }

        // ============ BUILD SPREADSHEET ============
        $spreadsheet = new \PhpOffice\PhpSpreadsheet\Spreadsheet();
        $sheet = $spreadsheet->getActiveSheet();
        $sheet->setTitle('Timesheet');

        // ✅ UPDATE: range merge diperluas ke K (tambah kolom Cargo)
        $sheet->mergeCells('A1:M1');
        $sheet->setCellValue('A1', 'LAPORAN TIMESHEET');
        $sheet->mergeCells('A2:M2');
        $sheet->setCellValue('A2', 'IJO: ' . ($rows[0]->ijo_number ?? '-') . ' | Client: ' . ($rows[0]->j_client_name ?? '-'));
        $sheet->mergeCells('A3:M3');
        $sheet->setCellValue('A3', 'Tugboat: ' . ($rows[0]->j_tugboat_name ?? '-') . ' | Barge: ' . ($rows[0]->j_barge_name ?? '-'));

        $sheet->getStyle('A1:M1')->getFont()->setBold(true)->setSize(14);
        $sheet->getStyle('A1:M3')->getAlignment()->setHorizontal(\PhpOffice\PhpSpreadsheet\Style\Alignment::HORIZONTAL_CENTER);

        // ✅ UPDATE: tambah header "Cargo", Status geser ke K
        $headers = ['No','Tanggal','Jam','Durasi','Activity','Lokasi / Posisi','Cuaca','Koordinat','Speed (Knot)','Jarak (NM)','ETA','Cargo','Remark'];
        $col = 'A';
        foreach ($headers as $h) {
            $sheet->setCellValue($col . '5', $h);
            $col++;
        }
        $sheet->getStyle('A5:M5')->applyFromArray([
            'font'      => ['bold' => true, 'color' => ['rgb' => 'FFFFFF']],
            'fill'      => ['fillType' => \PhpOffice\PhpSpreadsheet\Style\Fill::FILL_SOLID, 'startColor' => ['rgb' => '4472C4']],
            'alignment' => ['horizontal' => \PhpOffice\PhpSpreadsheet\Style\Alignment::HORIZONTAL_CENTER],
            'borders'   => ['allBorders' => ['borderStyle' => \PhpOffice\PhpSpreadsheet\Style\Border::BORDER_THIN]],
        ]);

        $rowNum = 6; $no = 1;
        foreach ($rows as $r) {
            $coord = (!empty($r->latitude) && !empty($r->longitude))
                   ? $r->latitude . ', ' . $r->longitude : '-';
            $eta  = !empty($r->eta_time) ? date('Y-m-d H:i', strtotime($r->eta_time)) : '-';
            $time = !empty($r->activity_time) ? substr($r->activity_time, 0, 5) : '-';
            $date = !empty($r->activity_date) ? date('Y-m-d', strtotime($r->activity_date)) : '-';

            $sheet->setCellValue('A'.$rowNum, $no++);
            $sheet->setCellValue('B'.$rowNum, $date);
            $sheet->setCellValue('C'.$rowNum, $time);
            $sheet->setCellValue('D'.$rowNum, $r->duration_hhmm ?? '00:00');
            $sheet->setCellValue('E'.$rowNum, $r->activity_master ?? $r->activity_name ?? '-');
            $sheet->setCellValue('F'.$rowNum, $r->location ?? '-');
            $sheet->setCellValue('G'.$rowNum, $r->weather_condition);
            $sheet->setCellValue('H'.$rowNum, $coord);
            $sheet->setCellValue('I'.$rowNum, $r->speed_knot ?? 0);
            $sheet->setCellValue('J'.$rowNum, $r->distance_nm ?? 0);
            $sheet->setCellValue('K'.$rowNum, $eta);
            $sheet->setCellValue('L'.$rowNum, $this->formatCargoCell($r));   // ✅ Cargo
            $sheet->setCellValue('M'.$rowNum, $r->remarks);    // ✅ Status geser ke K
            $rowNum++;
        }

        $lastRow = $rowNum - 1;
        // ✅ UPDATE: border A5:M
        $sheet->getStyle("A5:M{$lastRow}")->applyFromArray([
            'borders' => ['allBorders' => ['borderStyle' => \PhpOffice\PhpSpreadsheet\Style\Border::BORDER_THIN]],
        ]);
        // ✅ UPDATE: autosize A...M
        foreach (range('A','M') as $c) $sheet->getColumnDimension($c)->setAutoSize(true);
        $sheet->freezePane('A6');

        // ============ SAVE KE TEMP FILE (untuk AJAX download) ============
        $filename = 'Timesheet_' . preg_replace('/[^A-Za-z0-9]/', '_', $ijoId ?? 'IJO')
                  . '_' . date('Ymd_His') . '.xlsx';

        $tmpPath = WRITEPATH . 'uploads/export/' . $filename;
        if (!is_dir(dirname($tmpPath))) mkdir(dirname($tmpPath), 0755, true);

        $writer = new \PhpOffice\PhpSpreadsheet\Writer\Xlsx($spreadsheet);
        $writer->save($tmpPath);
        $spreadsheet->disconnectWorksheets();
        unset($spreadsheet);

        return $this->response->download($tmpPath, null)
            ->setFileName($filename);
    }
}