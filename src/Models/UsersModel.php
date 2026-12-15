<?php

namespace Dorbitt\Models;

use CodeIgniter\Model;

class UsersModel extends Model
{
    protected $table            = 'users';
    protected $primaryKey       = 'id';
    protected $useAutoIncrement = true;
    protected $returnType       = 'array';
    
    // Fitur Soft Delete bawaan CI4
    protected $useSoftDeletes   = true;
    protected $deletedField     = 'deleted_at';

    // Dates
    protected $useTimestamps    = true;
    protected $dateFormat       = 'datetime';
    protected $createdField     = 'created_at';
    protected $updatedField     = 'updated_at';

    protected $allowedFields    = [
        'id',
        'company_id',
        'account_id',
        'identity_id',
        'nik',
        'name',
        'username',
        'username2',
        'password',
        'email',
        'email2',
        'phone_number',
    ];

    // =========================================================================
    // CALLBACKS
    // =========================================================================
    protected $allowCallbacks = true;
    protected $beforeInsert   = [];
    protected $afterInsert    = [];
    protected $beforeUpdate   = [];
    protected $afterUpdate    = [];
    protected $beforeFind     = ['scopeCompanyId'];
    protected $afterFind      = [];
    protected $beforeDelete   = [];
    protected $afterDelete    = [];

    /**
     * Otomatis tambahkan where company_id saat find.
     * Berlaku untuk: find(), findAll(), first(), where()->findAll(), dll.
     */
    protected function scopeCompanyId(array $data)
    {
        $companyId = session()->get('company_id');

        if ($companyId !== null && $companyId !== '') {
            $this->where($this->table . '.company_id', $companyId);
        }

        return $data;
    }
}