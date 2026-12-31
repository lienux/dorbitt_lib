<?php
/**
    * =============================================
    * Author:       Ummu Ky
    * Website:      https://openapi2.com/
    * Email :       
    * Create date:  
    * Description:  
    * =============================================
*/

$routes->get('/', 'UmmuController::index', ['namespace' => 'Dorbitt\Controllers']);

$routes->group('form_konfirmasi_kehadiran_pertemuan_supplier', ['namespace' => 'Dorbitt\Controllers'], static function ($routes) {
    $routes->get('/', 'FormKehadiranController::index');
    $routes->post('create', 'FormKehadiranController::create');
});

$routes->group('encrypter', function ($routes) {
    $routes->get('generate_password', 'EncrypterController::generate_password');
    $routes->get('jwtEncrypt', 'EncrypterController::jwtEncrypt');
    $routes->get('jwtDecrypt', 'EncrypterController::jwtDecrypt');
});

$routes->group('mygallery', ['filter' => 'auth'], function ($routes) {
    $routes->group('photos', ['namespace' => 'Dorbitt\Controllers\MyGallery'], static function ($routes) {
        $routes->get('/', 'PhotosController::index');
        $routes->get('show', 'PhotosController::show');
        $routes->post('create', 'PhotosController::create');
        $routes->post('upload', 'PhotosController::upload');
        $routes->delete('delete/(:num)', 'PhotosController::delete/$1');
    });
});


// START ADMIN -----------------------------
$routes->group('admin', ['namespace' => 'Dorbitt\Controllers', 'filter' => 'auth'], static function($routes) {
    // g/{{module_kode}}/{{function}}
    $routes->get('g/(:any)', 'GlobalController::showAll/$1');

    # Dashboard ===========
    $routes->get('dash_vessel_monitoring', 'DashboardVesselController::index');
    $routes->get('dash_vessel_utilisasi', 'DashboardVesselController::utilisasi');
    $routes->get('pms_dashboard', 'DashboardController::pms_dashboard');

    $routes->group('', ['namespace' => 'App\Controllers\Api\Admin'], function($r) {
        $r->get('utilization/summary',     'Utilization::summary');
        $r->get('utilization/trend',       'Utilization::trend');
        $r->get('utilization/status',      'Utilization::statusBreakdown');
        $r->get('utilization/by-vessel',   'Utilization::byVessel');
        $r->get('utilization/heatmap',     'Utilization::heatmap');
        $r->get('utilization/table',       'Utilization::table');
        $r->get('utilization/alerts',      'Utilization::alerts');
        $r->get('vessels',                 'Utilization::vesselsList');
    });
    
    # Report ==============
    $routes->get('report_tce', 'ReportController::tce');
    $routes->get('report_voyage', 'ReportVoyageController::index');

    $routes->group('config_profile', function ($routes) {
        $routes->get('/', 'ProfileController::index');
        $routes->get('show', 'ProfileController::show');
        $routes->post('sync_to_herp', 'ProfileController::sync_to_herp');
        $routes->post('update_profile', 'ProfileController::update_profile');
        $routes->post('update_password', 'ProfileController::update_password');
        $routes->get('session', 'ProfileController::session');
        $routes->get('session_get', 'ProfileController::session_get');
    });

    $routes->group('jenis_muatan', function ($routes) {
        $routes->get('/', 'JenisMuatanController::index');
        $routes->get('show', 'JenisMuatanController::show');
        $routes->post('create', 'JenisMuatanController::create');
        $routes->post('update/(:num)', 'JenisMuatanController::update/$1');
        $routes->post('delete/(:num)', 'JenisMuatanController::delete/$1');
    });

    $routes->group('ms_category', function ($routes) {
        $routes->get('/', 'MsCategoryController::index');
        $routes->get('show', 'MsCategoryController::show');
        $routes->post('create', 'MsCategoryController::create');
        $routes->post('update/(:num)', 'MsCategoryController::update/$1');
        $routes->post('delete/(:num)', 'MsCategoryController::delete/$1');
    });

    $routes->group('owner', function ($routes) {
        $routes->get('/', 'OwnerController::index');
        $routes->get('show', 'OwnerController::show');
        $routes->post('create', 'OwnerController::create');
        $routes->post('update/(:num)', 'OwnerController::update/$1');
        $routes->post('delete/(:num)', 'OwnerController::delete/$1');
    });

    $routes->group('employee', function ($routes) {
        $routes->get('/', 'EmployeeController::index');
        $routes->get('show', 'EmployeeController::show');
        $routes->post('show', 'EmployeeController::show');
        $routes->post('create', 'EmployeeController::create');
        $routes->post('update/(:num)', 'EmployeeController::update/$1');
        $routes->post('delete/(:num)', 'EmployeeController::delete/$1');
    });

    $routes->group('department', function ($routes) {
        $routes->get('/', 'DepartmentController::index');
        $routes->get('show', 'DepartmentController::show');
        $routes->post('show', 'DepartmentController::show');
        $routes->post('create', 'DepartmentController::create');
        $routes->post('update/(:num)', 'DepartmentController::update/$1');
        $routes->post('delete/(:num)', 'DepartmentController::delete/$1');
    });

    $routes->group('clients', function ($routes) {
        $routes->get('/', 'MsClientController::index');
        $routes->get('show', 'MsClientController::show');
        $routes->post('show', 'MsClientController::show');
        $routes->post('create', 'MsClientController::create');
        $routes->post('update/(:num)', 'MsClientController::update/$1');
        $routes->post('delete/(:num)', 'MsClientController::delete/$1');
    });

    $routes->group('ms_barge', function ($routes) {
        $routes->get('/', 'BargeController::index');
        $routes->get('show', 'BargeController::show');
        $routes->post('show', 'BargeController::show');
        $routes->post('create', 'BargeController::create');
        $routes->post('update/(:num)', 'BargeController::update/$1');
        $routes->post('delete/(:num)', 'BargeController::delete/$1');
    });

    $routes->group('tugboat', function ($routes) {
        $routes->get('/', 'TugboatController::index');
        $routes->get('show', 'TugboatController::show');
        $routes->post('show', 'TugboatController::show');
        $routes->post('create', 'TugboatController::create');
        $routes->post('update/(:num)', 'TugboatController::update/$1');
        $routes->post('delete/(:num)', 'TugboatController::delete/$1');
    });

    $routes->group('vessel', function ($routes) {
        $routes->get('/', 'VesselController::index');
        $routes->get('show', 'VesselController::show');
        $routes->post('show', 'VesselController::show');
        $routes->post('create', 'VesselController::create');
        $routes->post('update/(:num)', 'VesselController::update/$1');
        $routes->post('delete/(:num)', 'VesselController::delete/$1');

        $routes->get('show_data', 'VesselController::show_data');
        $routes->get('show_owner', 'VesselController::show_owner');
    });

    $routes->group('master-data-pelabuhan', function ($routes) {
        $routes->get('/', 'PelabuhanController::index');
        $routes->get('show', 'PelabuhanController::show');
        $routes->post('show', 'PelabuhanController::show');
        $routes->post('create', 'PelabuhanController::create');
        $routes->post('update/(:num)', 'PelabuhanController::update/$1');
        $routes->post('delete/(:num)', 'PelabuhanController::delete/$1');

        $routes->get('show-country', 'PelabuhanController::showCountry');
        $routes->get('show-province', 'PelabuhanController::showProvince');
        $routes->get('show-ms-cost', 'PelabuhanController::showMsCost');
    });

    $routes->group('voyage_route', function ($routes) {
        $routes->get('/', 'VoyageRouteController::index');
        $routes->get('show', 'VoyageRouteController::show');
        $routes->post('show', 'VoyageRouteController::show');
        $routes->post('create', 'VoyageRouteController::create');
        $routes->post('update/(:num)', 'VoyageRouteController::update/$1');
        $routes->post('delete/(:num)', 'VoyageRouteController::delete/$1');

        $routes->get('show-pelabuhan', 'VoyageRouteController::show_pelabuhan');
        $routes->post('create-waypoint', 'VoyageRouteController::create_waypoint');
        $routes->post('update-waypoint/(:num)', 'VoyageRouteController::update_waypoint/$1');

        $routes->post('waypoint', 'VoyageRouteController::create_waypoint');
        $routes->put('waypoint/(:num)', 'VoyageRouteController::update_waypoint/$1');
        $routes->delete('waypoint/(:num)', 'VoyageRouteController::delete_waypoint/$1');
    });

    $routes->group('ms_rute', function ($routes) {
        $routes->get('/', 'VoyageRouteController::index');
        $routes->get('show', 'VoyageRouteController::show');
        $routes->post('show', 'VoyageRouteController::show');
        $routes->post('create', 'VoyageRouteController::create');
        $routes->post('update/(:num)', 'VoyageRouteController::update/$1');
        $routes->post('delete/(:num)', 'VoyageRouteController::delete/$1');

        $routes->get('show-pelabuhan', 'VoyageRouteController::show_pelabuhan');
        $routes->post('create-waypoint', 'VoyageRouteController::create_waypoint');
        $routes->post('update-waypoint/(:num)', 'VoyageRouteController::update_waypoint/$1');

        $routes->post('waypoint', 'VoyageRouteController::create_waypoint');
        $routes->put('waypoint/(:num)', 'VoyageRouteController::update_waypoint/$1');
        $routes->delete('waypoint/(:num)', 'VoyageRouteController::delete_waypoint/$1');
    });

    $routes->group('ms_activity', function ($routes) {
        $routes->get('/', 'MsActivityController::index');
        $routes->get('show', 'MsActivityController::show');
        $routes->post('create', 'MsActivityController::create');
        $routes->post('update/(:num)', 'MsActivityController::update/$1');
        $routes->post('delete/(:num)', 'MsActivityController::delete/$1');

        $routes->get('domains', 'MsActivityController::domains');
        $routes->get('category', 'MsActivityController::category');
        $routes->get('tcode', 'MsActivityController::tcode');
        $routes->get('responsibility', 'MsActivityController::responsibility');
    });

    $routes->group('vessel_activity', function ($routes) {
        $routes->get('/', 'VesselActivityController::index');
        $routes->get('show', 'VesselActivityController::show');
        $routes->post('create', 'VesselActivityController::create');
        $routes->post('update/(:num)', 'VesselActivityController::update/$1');
        $routes->post('delete/(:num)', 'VesselActivityController::delete/$1');

        $routes->get('category', 'VesselActivityController::category');
        $routes->get('tcode', 'VesselActivityController::tcode');
        $routes->get('responsibility', 'VesselActivityController::responsibility');
    });

    $routes->group('equipment', function ($routes) {
        $routes->get('/', 'MsEquipmentController::index');
        $routes->get('show', 'MsEquipmentController::show');
        $routes->post('show', 'MsEquipmentController::show');
        $routes->post('create', 'MsEquipmentController::create');
        $routes->post('update/(:num)', 'MsEquipmentController::update/$1');
        $routes->post('delete/(:num)', 'MsEquipmentController::delete/$1');
    });

    $routes->group('ms_location', function ($routes) {
        $routes->get('/', 'MsLocationController::index');
        $routes->get('show', 'MsLocationController::show');
        $routes->post('show', 'MsLocationController::show');
    });

    $routes->group('project_site', function ($routes) {
        $routes->get('/', 'MsProjectSiteController::index');
        $routes->get('show', 'MsProjectSiteController::show');
        $routes->post('show', 'MsProjectSiteController::show');
    });

    $routes->group('sounding_report', function ($routes) {
        $routes->get('/', 'SoundingReportController::index');
        $routes->get('show', 'SoundingReportController::show');
        $routes->post('show', 'SoundingReportController::show');
    });

    $routes->group('barge_inspection_checklist', function ($routes) {
        $routes->get('/', 'BargeInspectionController::index');
        $routes->get('show', 'BargeInspectionController::show');
        $routes->post('show', 'BargeInspectionController::show');

        $routes->get('show_equipment', 'BargeInspectionController::show_equipment');
        $routes->get('show_barge', 'BargeInspectionController::show_barge');
        $routes->get('show_ijo', 'BargeInspectionController::show_ijo');
    });

    $routes->group('shipping_instruction', function ($routes) {
        $routes->get('/', 'ShippingInstructionController::index');
        $routes->get('show', 'ShippingInstructionController::show');
        $routes->post('show', 'ShippingInstructionController::show');
        $routes->post('create', 'ShippingInstructionController::create');
        $routes->post('update/(:num)', 'ShippingInstructionController::update/$1');
        $routes->post('delete/(:num)', 'ShippingInstructionController::delete/$1');

        $routes->get('show_clients', 'ShippingInstructionController::show_clients');
        $routes->get('show_tugboat', 'ShippingInstructionController::show_tugboat');
        $routes->get('show_barge', 'ShippingInstructionController::show_barge');
        $routes->get('show_uom', 'ShippingInstructionController::show_uom');
        $routes->get('voyage-route', 'ShippingInstructionController::showVoyageRoute');
        $routes->get('show_jenis_muatan', 'ShippingInstructionController::show_jenis_muatan');
        $routes->get('show_location', 'ShippingInstructionController::show_location');
    });

    $routes->group('spal_standard', function ($routes) {
        $routes->get('/', 'SpalController::index');
        $routes->get('show', 'SpalController::show');
        $routes->post('show', 'SpalController::show');
        $routes->post('create', 'SpalController::create');
        $routes->post('update/(:num)', 'SpalController::update/$1');
        $routes->post('delete/(:num)', 'SpalController::delete/$1');

        $routes->get('show_clients', 'SpalController::show_clients');
        $routes->get('show_tugboat', 'SpalController::show_tugboat');
        $routes->get('show_barge', 'SpalController::show_barge');
        $routes->get('show_uom', 'SpalController::show_uom');
        $routes->get('show_si', 'SpalController::show_si');
    });

    $routes->group('freight_charter', function ($routes) {
        $routes->get('/', 'FreightCharterController::index');
        $routes->get('show', 'FreightCharterController::show');
        $routes->post('show', 'FreightCharterController::show');
        $routes->post('create', 'FreightCharterController::create');
        $routes->post('update/(:num)', 'FreightCharterController::update/$1');
        $routes->post('delete/(:num)', 'FreightCharterController::delete/$1');

        $routes->get('show_clients', 'FreightCharterController::show_clients');
        $routes->get('show_tugboat', 'FreightCharterController::show_tugboat');
        $routes->get('show_barge', 'FreightCharterController::show_barge');
        $routes->get('show_uom', 'FreightCharterController::show_uom');
        $routes->get('show_si', 'FreightCharterController::show_si');
    });

    $routes->group('time_charter', function ($routes) {
        $routes->get('/', 'TimeCharterController::index');
        $routes->get('show', 'TimeCharterController::show');
        $routes->post('show', 'TimeCharterController::show');
        $routes->post('create', 'TimeCharterController::create');
        $routes->post('update/(:num)', 'TimeCharterController::update/$1');
        $routes->post('delete/(:num)', 'TimeCharterController::delete/$1');

        $routes->get('show_clients', 'TimeCharterController::show_clients');
        $routes->get('show_tugboat', 'TimeCharterController::show_tugboat');
        $routes->get('show_barge', 'TimeCharterController::show_barge');
        $routes->get('show_uom', 'TimeCharterController::show_uom');
        $routes->get('show_si', 'TimeCharterController::show_si');
    });

    $routes->group('ijo_from_spal', function ($routes) {
        $routes->get('/', 'IjoFromSpalController::index');
        $routes->get('show', 'IjoFromSpalController::show');
        $routes->post('show', 'IjoFromSpalController::show');
        $routes->post('create', 'IjoFromSpalController::create');
        $routes->post('update/(:num)', 'IjoFromSpalController::update/$1');
        $routes->post('delete/(:num)', 'IjoFromSpalController::delete/$1');
        $routes->post('release/(:num)', 'IjoFromSpalController::release/$1');

        $routes->get('show_si', 'IjoFromSpalController::show_si');
        $routes->get('show_spal', 'IjoFromSpalController::show_spal');
        $routes->get('show_dept', 'IjoFromSpalController::show_dept');
        $routes->get('tugboat', 'IjoFromSpalController::show_tugboat');
    });

    $routes->group('ijo_manual', function ($routes) {
        $routes->get('/', 'IjoManualController::index');
        $routes->get('show', 'IjoManualController::show');
        $routes->get('show/(:num)', 'IjoManualController::show/$1');
        $routes->post('create', 'IjoManualController::create');
        $routes->put('update/(:num)', 'IjoManualController::update/$1');
        $routes->delete('delete/(:num)', 'IjoManualController::delete/$1');
        $routes->post('release/(:num)', 'IjoManualController::release/$1');

        $routes->get('show_dept', 'IjoManualController::show_dept');
        $routes->get('show_clients', 'IjoManualController::show_clients');
        $routes->get('show_tugboat', 'IjoManualController::show_tugboat');
        $routes->get('show_barge', 'IjoManualController::show_barge');
        $routes->get('show_rute', 'IjoManualController::show_rute');
    });

    $routes->group('ijo_change_order', function ($routes) {
        $routes->get('/', 'IjoChangeOrderController::index');
        $routes->get('show', 'IjoChangeOrderController::show');
        $routes->get('show/(:num)', 'IjoChangeOrderController::show/$1');
        $routes->post('create', 'IjoChangeOrderController::create');
        $routes->put('update/(:num)', 'IjoChangeOrderController::update/$1');
        $routes->delete('delete/(:num)', 'IjoChangeOrderController::delete/$1');
        $routes->post('release/(:num)', 'IjoChangeOrderController::release/$1');

        $routes->get('show_ijo', 'IjoChangeOrderController::show_ijo');
        // $routes->get('show_clients', 'IjoManualController::show_clients');
        $routes->get('show_vessel', 'IjoChangeOrderController::show_vessel');
        // $routes->get('show_barge', 'IjoManualController::show_barge');
        // $routes->get('show_rute', 'IjoManualController::show_rute');
    });

    $routes->group('gallery_photos', function ($routes) {
        $routes->get('/', 'MyGallery\PhotosController::index');
        $routes->get('show', 'MyGallery\PhotosController::show');
        $routes->post('show', 'MyGallery\PhotosController::show');
        $routes->post('create', 'MyGallery\PhotosController::create');
        $routes->post('upload', 'MyGallery\PhotosController::upload');
        $routes->delete('delete/(:num)', 'MyGallery\PhotosController::delete/$1');
    });

    $routes->group('gallery_files', function ($routes) {
        $routes->get('/', 'MyGallery\FilesController::index');
        $routes->get('show', 'MyGallery\FilesController::show');
        $routes->post('show', 'MyGallery\FilesController::show');
        $routes->post('create', 'MyGallery\FilesController::create');
        $routes->post('upload', 'MyGallery\FilesController::upload');
        $routes->delete('delete/(:num)', 'MyGallery\FilesController::delete/$1');
    });

    $routes->group('file_pomailer', function ($routes) {
        $routes->get('/', 'FilePomailerController::index');
        $routes->get('show', 'FilePomailerController::show');
        $routes->post('show', 'FilePomailerController::show');
    });

    $routes->group('passage_plan', function ($routes) {
        $routes->get('/', 'PassagePlanController::index');
        $routes->get('show', 'PassagePlanController::show');
        $routes->post('show', 'PassagePlanController::show');

        $routes->get('show_ijo', 'PassagePlanController::show_ijo');
        $routes->post('show_ijo', 'PassagePlanController::show_ijo');
    });

    $routes->group('time_sheet', function ($routes) {
        $routes->get('/', 'TimeSheetController::index');
        $routes->get('new', 'TimeSheetController::new');
        $routes->get('show', 'TimeSheetController::show');
        $routes->get('show/(:num)', 'TimeSheetController::show/$1');
        $routes->post('create', 'TimeSheetController::create');
        $routes->post('update/(:num)', 'TimeSheetController::update/$1');
        $routes->post('delete/(:num)', 'TimeSheetController::delete/$1');

        $routes->get('report-wa',         'TimeSheetController::reportWa');
        $routes->get('latest-coordinate', 'TimeSheetController::latestCoordinate');
        $routes->get('export-excel', 'TimeSheetController::exportExcel');
        // $routes->get('my-ijo', 'TimeSheetKapal::show_myIjo');
        // $routes->get('me-crew', 'TimeSheetKapal::show_meCrew');

        $routes->get('show_clients', 'TimeSheetController::show_clients');
        $routes->get('show_tugboat', 'TimeSheetController::show_tugboat');
        $routes->get('show_barge', 'TimeSheetController::show_barge');
        $routes->get('show_uom', 'TimeSheetController::show_uom');
        $routes->get('show_si', 'TimeSheetController::show_si');
        $routes->get('ijo', 'TimeSheetController::show_ijo');
    });

    $routes->group('vendor_verification', function ($routes) {
        $routes->get('/', 'VendorController::index_verification');
        $routes->get('show', 'VendorVerificationController::show_verification');
        $routes->post('show', 'VendorVerificationController::show_verification');
        // $routes->post('create', 'VendorController::create');
        // $routes->post('update/(:num)', 'VendorController::update/$1');
        // $routes->post('delete/(:num)', 'VendorController::delete/$1');
    });

    $routes->group('blast_whatsapp', function ($routes) {
        $routes->get('/', 'BlastWhatsappController::index');
        $routes->get('show', 'BlastWhatsappController::show');
        $routes->post('show', 'BlastWhatsappController::show');
        // $routes->post('create', 'BlastWhatsappController::create');
        // $routes->post('update/(:num)', 'BlastWhatsappController::update/$1');
        // $routes->post('delete/(:num)', 'BlastWhatsappController::delete/$1');
        $routes->post('send', 'BlastWhatsappController::send');
    });

    $routes->group('port-charges', function ($routes) {
        $routes->get('/', 'PortChargesController::index');
        $routes->get('show', 'PortChargesController::show');
        $routes->post('show', 'PortChargesController::show');
        $routes->post('create', 'PortChargesController::create');
        $routes->post('update/(:num)', 'PortChargesController::update/$1');
        $routes->post('delete/(:num)', 'PortChargesController::delete/$1');

        $routes->get('show-ijo', 'PortChargesController::show_ijo');
        $routes->get('show-port', 'PortChargesController::show_port');
        $routes->get('show-cost', 'PortChargesController::show_cost');
    });

    $routes->group('ms-costs', function ($routes) {
        $routes->get('/', 'MsCostsController::index');
        $routes->get('show', 'MsCostsController::show');
        $routes->post('show', 'MsCostsController::show');
        $routes->post('create', 'MsCostsController::create');
        $routes->post('update/(:num)', 'MsCostsController::update/$1');
        $routes->post('delete/(:num)', 'MsCostsController::delete/$1');
    });

    $routes->group('voyage-estimation-cost', function ($routes) {
        $routes->get('/', 'VoyageEstimationCostController::index');
        $routes->get('show', 'VoyageEstimationCostController::show');
        $routes->post('show', 'VoyageEstimationCostController::show');
        $routes->post('create', 'VoyageEstimationCostController::create');
        $routes->post('update/(:num)', 'VoyageEstimationCostController::update/$1');
        $routes->post('delete/(:num)', 'VoyageEstimationCostController::delete/$1');
    });

    $routes->group('unit_of_measure', function ($routes) {
        $routes->get('/', 'UomController::index');
        $routes->get('show', 'UomController::show');
        $routes->post('show', 'UomController::show');
        $routes->post('create', 'UomController::create');
        $routes->put('update/(:num)', 'UomController::update/$1');
        $routes->delete('delete/(:num)', 'UomController::delete/$1');
    });

    $routes->group('crew_assignment', function ($routes) {
        $routes->get('/', 'CrewAssignmentController::index');
        $routes->get('show', 'CrewAssignmentController::show');
        $routes->post('show', 'CrewAssignmentController::show');
        $routes->post('/', 'CrewAssignmentController::create');
        // $routes->post('show', 'CrewAssignmentController::show');
        // $routes->post('create', 'CrewAssignmentController::create');
        // $routes->post('update/(:num)', 'CrewAssignmentController::update/$1');
        // $routes->post('delete/(:num)', 'CrewAssignmentController::delete/$1');

        $routes->get('tugboat', 'CrewAssignmentController::show_tugboat');
        $routes->get('crew', 'CrewAssignmentController::show_crew');
        $routes->get('crew-ranks', 'CrewAssignmentController::show_crew_ranks');
    });

    $routes->group('ms_crew', function ($routes) {
        $routes->get('/', 'CrewController::index');
        $routes->get('show', 'CrewController::show');
        // $routes->post('show', 'CrewController::show');
        $routes->post('create', 'CrewController::create');
        $routes->post('update/(:num)', 'CrewController::update/$1');
        $routes->delete('delete/(:num)', 'CrewController::delete/$1');

        $routes->get('show_tr_sign_on_off', 'CrewController::show_tr_sign_on_off');
        $routes->post('tr_sign_crew', 'CrewController::tr_sign_crew');
        $routes->delete('delete_last_tr_sign/(:num)', 'CrewController::delete_last_tr_sign/$1');

        $routes->post('tr_gapok', 'CrewController::tr_gapok');

        $routes->get('crew-ranks', 'CrewController::show_ranks');
        $routes->get('show_tugboat', 'CrewController::show_vessel');
        $routes->get('show_keahlian', 'CrewController::show_keahlian');
        $routes->get('bank', 'CrewController::show_bank');
    });

    // $routes->group('crew_payroll', function ($routes) {
    //     // $routes->get('/', 'CrewPayrollController::index');
    //     // $routes->get('show', 'CrewPayrollController::show');
    //     // $routes->post('create', 'CrewPayrollController::create');
    //     // $routes->post('update/(:num)', 'CrewPayrollController::update/$1');
    //     // $routes->delete('delete/(:num)', 'CrewPayrollController::delete/$1');

    //     // $routes->get('crew-ranks', 'CrewController::show_ranks');
    //     // $routes->get('show_tugboat', 'CrewController::show_vessel');

    //     $routes->get('/', 'Payroll::index');
    //     $routes->get('show', 'Payroll::show');
    //     $routes->post('create', 'Payroll::create');
    //     $routes->post('update/(:num)', 'Payroll::update/$1');
    //     $routes->delete('delete/(:num)', 'Payroll::delete/$1');
    // });

    $routes->group('crew_payroll', ['namespace' => 'App\Controllers', 'filter' => 'auth'], function ($routes) {
        // --- BASIC SALARY (jawaban pertama) ---
        $routes->get('/',                'Payroll::index');           // GET  /payroll
        $routes->get('data',             'Payroll::data');            // GET  /payroll/data
        $routes->get('create',           'Payroll::create');          // GET  /payroll/create
        $routes->post('store',           'Payroll::store');           // POST /payroll/store
        $routes->get('edit/(:num)',      'Payroll::edit/$1');         // GET  /payroll/edit/1
        $routes->post('update/(:num)',   'Payroll::update/$1');       // POST /payroll/update/1
        $routes->post('delete/(:num)',   'Payroll::delete/$1');       // POST /payroll/delete/1
        $routes->get('history/(:num)',   'Payroll::history/$1');      // GET  /payroll/history/1
        $routes->get('history-data/(:num)','Payroll::historyData/$1');// GET  /payroll/history-data/1

        // --- PERIODE PAYROLL & SHEET GAJI (jawaban kedua) ---
        $routes->get('periods',            'Payroll::periods');       // GET  /payroll/periods
        $routes->get('periods-data',       'Payroll::periodsData');   // GET  /payroll/periods-data
        $routes->get('sheet/(:num)',       'Payroll::sheet/$1');      // GET  /payroll/sheet/1
        $routes->get('sheet_bank/(:num)',  'Payroll::sheet_bank/$1'); // GET  /payroll/sheet/1
        $routes->get('sheet_finance/(:num)',  'Payroll::sheet_finance/$1'); // GET  /payroll/sheet/1
        $routes->get('sheet-data/(:num)',  'Payroll::sheetData/$1');  // GET  /payroll/sheet-data/1
        $routes->get('generate/(:num)',   'Payroll::generate/$1');   // POST /payroll/generate/1
        $routes->post('generate/(:num)',   'Payroll::generate/$1');   // POST /payroll/generate/1
        $routes->post('finalize/(:num)',   'Payroll::finalize/$1');   // POST /payroll/finalize/1

        // --- CRUD PERIODE (opsional, belum saya buat controller-nya) ---
        $routes->get('period/create',      'Payroll::periodCreate');  // GET  /payroll/period/create
        $routes->post('period/store',      'Payroll::periodStore');   // POST /payroll/period/store

        $routes->get('crew/(:num)', 'Payroll::crewByVessel/$1');
        $routes->get('debug-crew/(:num)', 'Payroll::debugCrew/$1');
        $routes->get('search-vessel', 'Payroll::searchVessel');

        // Adjustment per periode
        $routes->get('adjustment/(:num)',              'Payroll::adjustment/$1');
        $routes->get('adjustment-data/(:num)',         'Payroll::adjustmentData/$1');
        $routes->post('adjustment/store',              'Payroll::adjustmentStore');
        $routes->post('adjustment/delete/(:num)',      'Payroll::adjustmentDelete/$1');

        $routes->post('sheet/update-keterangan/(:num)', 'Payroll::updateKeterangan/$1');
        $routes->get('export-pdf/(:num)', 'Payroll::exportPdf/$1');
    });

    $routes->group('ops_ijo', function ($routes) {
        $routes->get('/', 'OpsIjoController::index');
        $routes->get('show', 'OpsIjoController::show');
        // $routes->post('create', 'OpsIjoController::create');
        $routes->post('update/(:num)', 'OpsIjoController::update/$1');
        // $routes->delete('delete/(:num)', 'OpsIjoController::delete/$1');
        $routes->get('tugboat', 'OpsIjoController::show_tugboat');
    });

    $routes->group('payslip', function ($routes) {
        $routes->get('/', 'PayslipController::index');
        $routes->get('show', 'PayslipController::show');
        // $routes->get('show/(:num)', 'PayslipController::show/$1');
        // $routes->get('print', 'PayslipController::print');
        // $routes->get('print/(:num)', 'PayslipController::print/$1');
        // $routes->get('download_pdf', 'PayslipController::download_pdf');
        // $routes->get('download_pdf/(:num)', 'PayslipController::download_pdf/$1');
        // $routes->get('delete_pdf', 'PayslipController::delete_pdf');
        // $routes->get('delete_pdf/(:num)', 'PayslipController::delete_pdf/$1');
        $routes->get('show_periode', 'PayslipController::show_periode');

        $routes->get('create_pdf', 'PayslipController::create_pdf');
        $routes->post('create_pdf', 'PayslipController::create_pdf');

        $routes->get('version1Alya_create_pdf', 'PayslipController::version1Alya_create_pdf');
        $routes->post('version1Alya_create_pdf', 'PayslipController::version1Alya_create_pdf');
        
        $routes->get('version1Alya_print_payslip_template', 'PayslipController::version1Alya_print_payslip_template');
        $routes->post('version1Alya_print_payslip_template', 'PayslipController::version1Alya_print_payslip_template');
    });

    $routes->group('user_captain', function ($routes) {
        $routes->get('/', 'UserCaptainController::index');
        $routes->get('show', 'UserCaptainController::show');
        $routes->post('create', 'UserCaptainController::create');
        $routes->post('update/(:num)', 'UserCaptainController::update/$1');
        $routes->delete('delete/(:num)', 'UserCaptainController::delete/$1');

        $routes->get('captain', 'CrewController::show_captain');
    });

    $routes->group('pms', function ($routes) {
        $routes->get('/', 'PmsController::index');
        $routes->get('show', 'PmsController::show');
        $routes->post('create', 'PmsController::create');
        $routes->post('update/(:num)', 'PmsController::update/$1');
        $routes->delete('delete/(:num)', 'PmsController::delete/$1');
    });

    $routes->group('ae_hour_meter', function ($routes) {
        $routes->get('/', 'AeHourMeterController::index');
        $routes->get('show', 'AeHourMeterController::show');
        $routes->post('create', 'AeHourMeterController::create');
        $routes->post('update/(:num)', 'AeHourMeterController::update/$1');
        $routes->delete('delete/(:num)', 'AeHourMeterController::delete/$1');
    });

    $routes->group('damage_report', function ($routes) {
        $routes->get('/', 'DamageReportController::index');
        $routes->get('show', 'DamageReportController::show');
        $routes->post('create', 'DamageReportController::create');
        $routes->post('update/(:num)', 'DamageReportController::update/$1');
        $routes->delete('delete/(:num)', 'DamageReportController::delete/$1');
    });

    // ============================================
    // ROUTES: PIC KAPAL MANAGEMENT
    // ============================================
    $routes->group('pic_kapal', ['namespace' => 'App\Controllers'], function ($routes) {
        $routes->get('/', 'PicKapal::index');
        $routes->get('list', 'PicKapal::list');
        $routes->get('vessels', 'PicKapal::vessels');
        $routes->get('available-accounts', 'PicKapal::availableAccounts');
        $routes->get('detail/(:num)', 'PicKapal::detail/$1');
        $routes->post('save', 'PicKapal::save');
        $routes->delete('delete/(:num)', 'PicKapal::delete/$1');
    });

    // ===========
    $routes->group('dorbitt', function ($routes) {
        // $routes->get('/', 'DorbittController::index');
        
        $routes->group('encrypter', function ($routes) {
            $routes->get('generate_password', 'EncrypterController::generate_password');
        });
    });

    // Config
    $routes->group('config', function ($routes) {
        $routes->get('show_hierarchy_modules', 'ConfigController::show_hierarchy_modules');
        // $routes->group('config', function ($routes) {
        //     $routes->get('', 'PassagePlanController::index');
        // });
        $routes->group('update_password', function ($routes) {
            $routes->get('/', 'ConfigController::index_update_password');
            $routes->post('/', 'ConfigController::update_password');
        });
    });

    $routes->group('she_hazard_report', function ($routes) {
        $routes->get('/', 'HazardReportController::index');
        $routes->get('show', 'HazardReportController::show');
        $routes->post('show', 'HazardReportController::show');
        $routes->get('kosong', 'HazardReportController::kosong');
        // $routes->get('show/(:any)', 'HazardReportController::show/$1');
        $routes->post('create', 'HazardReportController::create');
        $routes->put('update/(:num)', 'HazardReportController::update/$1');
        $routes->put('release', 'HazardReportController::release');
        $routes->put('approve', 'HazardReportController::approve');
        $routes->put('reject', 'HazardReportController::reject');
        $routes->delete('delete', 'HazardReportController::delete');

        $routes->get('number', 'HazardReportController::number');
    });

    // =============== openapi2 group ====================
    $routes->group('openapi2', function($routes) {
        $routes->get('/', 'Openapi2Controller::index');
        // $routes->get('show', 'AccountsController::show');
        // $routes->get('show/(:num)', 'AccountsController::show/$1');
        // $routes->post('create', 'AccountsController::create');
        // $routes->post('import', 'AccountsController::import');
        // $routes->put('update/(:num)', 'AccountsController::update/$1');
        // $routes->delete('delete/(:num)', 'AccountsController::delete/$1');
        
        // $routes->delete('multiple_delete', 'AccountsController::multiple_delete');
        // $routes->get('show_roles', 'AccountsController::show_roles');
        // // $routes->put('update_by_profile', 'AccountsController::update_by_profile');
    });

    // =============== include area ======================
    $routes->group('mcp_report', function ($routes) {
        require ROOTPATH . "vendor/dorbitt/lib/src/Config/mcp_report_routes.php";
    });

    // Halaman notifikasi (web, bukan API)
    $routes->group('service_notification', function ($routes) {
        $routes->get('/', 'NotificationController::index');
        $routes->get('show', 'NotificationController::show');
        $routes->get('count', 'NotificationController::count');
        $routes->post('read/(:num)', 'NotificationController::read/$1');
        $routes->post('read-all', 'NotificationController::readAll');
    });

    require ROOTPATH . "vendor/dorbitt/lib/src/Config/mcp_report_routes.php";
});
// END ADMIN -------------------------------


// WITH VERSION ----------------------------
$routes->group('v1-alya', function ($routes) {
    $routes->group('payslip-print', ['namespace' => 'Dorbitt\Controllers'], static function ($routes) {
        $routes->get('/', 'PayslipController::print');
        $routes->post('/', 'PayslipController::print');

        $routes->post('show_print', 'PayslipController::show_print');

        $routes->get('(:num)', 'PayslipController::print/$1');
        $routes->post('(:num)', 'PayslipController::print/$1');

        // $routes->get('/payslip_print', 'PayslipController::print');
        // $routes->post('/payslip_print', 'PayslipController::print');
        // $routes->get('/payslip_print/(:num)', 'PayslipController::print/$1');
    });

    $routes->group('auth', function ($routes) {
        // 
    });

    $routes->group('admin', ['filter' => 'auth'], function ($routes) {
        // 
    });

    $routes->group('api', ['namespace' => 'Dorbitt\Controllers\Alya\Api', 'filter' => 'auth'], static function($routes) {
        $routes->group('master-data', function($routes) {
            $routes->get('activity', 'ActivityApi::index');
            $routes->get('pelabuhan', 'PelabuhanApi::index');
        });

        $routes->group('sounding', function($routes) {
            $routes->get('/', 'SoundingReportApi::index');
            $routes->get('(:num)', 'SoundingReportApi::show/$1');
            $routes->post('store', 'SoundingReportApi::store');
            $routes->put('update/(:num)', 'SoundingReportApi::update/$1');
            $routes->delete('delete/(:num)', 'SoundingReportApi::delete/$1');
            $routes->post('submit/(:num)', 'SoundingReportApi::submit/$1');
            $routes->post('approve/(:num)', 'SoundingReportApi::approve/$1');
            $routes->post('reject/(:num)', 'SoundingReportApi::reject/$1');
            
            // Charts & comparison
            $routes->get('chart/consumption', 'SoundingReportApi::chartConsumption');
            $routes->get('chart/trend/(:num)', 'SoundingReportApi::chartTrend/$1');
            $routes->get('comparison/(:num)', 'SoundingReportApi::comparison/$1');
            $routes->get('compare/(:num)/(:num)', 'SoundingReportApi::compareTwo/$1/$2');
            
            // Master data
            $routes->get('master/vessels', 'SoundingReportApi::vessels');
            $routes->get('master/tanks/(:num)', 'SoundingReportApi::tanks/$1');
            $routes->get('master/voyages', 'SoundingReportApi::voyages');
        });
    });
});

$routes->group('v2-aini', function ($routes) {
    // 
});

$routes->group('v3-ummu', function ($routes) {
    // 
});
// END VERSION -----------------------------


if (is_file(ROOTPATH . "vendor/dorbitt/lib/src/Config/auth.routes.php")) {
    require ROOTPATH . "vendor/dorbitt/lib/src/Config/auth.routes.php";
}

if (is_file(ROOTPATH . "vendor/dorbitt/lib/src/Config/imongali.routes.php")) {
    require ROOTPATH . "vendor/dorbitt/lib/src/Config/imongali.routes.php";
}