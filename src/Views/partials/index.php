<?= (CLAYOUT == 'MPA') ? $this->extend('layout/' . config('Vh')->tmp()) : '' ?>

<!-- Style Section -->
<?= (CLAYOUT == 'MPA') ? $this->section('css') : '' ?>
    <?= $this->include(config('Ummu')->Views('plugins/dt_style_001')) ?>

    <?php
    if (is_file(ROOTPATH . 'vendor/dorbitt/lib/src/Views/' . $dir_views . 'style.php')) {
        echo $this->include(config('Ummu')->Views($dir_views . 'style'));
    }
    ?>
<?= (CLAYOUT == 'MPA') ? $this->endSection() : '' ?>

<!-- Content Section -->
<?= (CLAYOUT == 'MPA') ? $this->section('content') : '' ?>
    <?php
    /**
     * Cusotm file pada folder APPPATH -> Views*/
    if (isset($file_views_path)) {
        if (is_file(APPPATH . 'Views/' . $file_views_path . '.php')) {
            echo $this->include('Views/' . $file_views_path);
        }
    }
    /**
     * Custom file pada folder ROOTPATH -> vendor/dorbitt/lib/Views*/
    else if(isset($ummu_file_views_path)) {
        if (is_file(UMMUPATH . 'Views/' . $ummu_file_views_path . '.php')) {
            echo $this->include(config('Ummu')->view($ummu_file_views_path));
        }
    }
    /**
     * otomatis nama file pada folder ROOTPATH -> vendor/dorbitt/lib/Views/{$dir_views}/{nama_file}
     * 1. page_content.php
     * 2. dashboard.php
     * 3. content.php
     * 4. form.php
     * 5. table.php
     * 6. filter.php
     * */
    else{
        $file_views_path = ROOTPATH . 'vendor/dorbitt/lib/src/Views/' . $dir_views;
        // otomatis khusus file nomor 1
        if (is_file($file_views_path . 'page_content.php')) {
            echo $this->include(config('Ummu')->view($dir_views . 'page_content'));
        }
        // otomatis khusus file nomor 2
        else if (is_file($file_views_path . 'dashboard.php') AND isset($page) AND $page = 'dashboard') {
            echo $this->include(config('Ummu')->view($dir_views . 'dashboard'));
        }

        // otomatis khusus file nomor 4,5,6
        else{
            echo $this->include(config('Ummu')->view('partials/page_content'));
        }

        // otomtis khusus nomor 3
        if (is_file(ROOTPATH . 'vendor/dorbitt/lib/src/Views/' . $dir_views . 'content.php')) {
            echo $this->include(config('Ummu')->view($dir_views . 'content'));
        }
    }
    ?>
<?= (CLAYOUT == 'MPA') ? $this->endSection() : '' ?>

<!-- Script Section -->
<?= (CLAYOUT == 'MPA') ? $this->section('script') : '' ?>
    <script>
        // Membuat variabel global pendukung yang dinamis dari PHP
        const PHP_VARS = {
            moduleKode: '<?= $module_kode ?>'
        };
    </script>
<?= (CLAYOUT == 'MPA') ? $this->endSection() : '' ?>

<!-- Script Section -->
<?= (CLAYOUT == 'MPA') ? $this->section('script_end') : '' ?>
    <script>
        var $localStrgKey = '<?=$module_kode?>'
        $ummu.vars.page_url = $base_url + 'admin/<?=$module_kode?>/';
        var $crud = ["new","edit","delete"]
    </script>
    <?=(is_file(UMMUPATH . 'Views/' . $dir_views . 'script.php')) ? $this->include(config('Ummu')->view($dir_views . 'script')) : ''?>
    <script src="<?=(isset($ummu_script_path)) ? $ummu_script_path : config('Ummu')->script($module_kode . '/index');?>"></script>
<?= (CLAYOUT == 'MPA') ? $this->endSection() : '' ?>