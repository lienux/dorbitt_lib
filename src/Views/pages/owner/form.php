<!-- Form -->
<div id="form_input"> 
    <div class="row">
        <div class="col">
            <div class="row">
                <label class="col-sm-3 col-form-label">Nama Owner<span class="text-danger small"> *</span></label>
                <div class="col-sm-9">
                    <input type="text" name="name" id="name" class="form-control form-control-sm" placeholder="Nama Perusahaan/Owner" required disabled>
                </div>
            </div>
            <div class="row">
                <label class="col-sm-3 col-form-label">Phone Number</label>
                <div class="col-sm-9">
                    <input type="text" name="phone" id="phone" class="form-control form-control-sm" required disabled>
                </div>
            </div>
            <div class="row">
                <label class="col-sm-3 col-form-label">Email</span></label>
                <div class="col-sm-9">
                    <input type="email" name="email" id="email" class="form-control form-control-sm" required disabled>
                </div>
            </div>
            <div class="row mb-2">
                <label class="col-sm-3 col-form-label">Address</label>
                <div class="col-sm-9">
                    <textarea type="text" id="address" class="form-control form-control-sm" required disabled></textarea>
                </div>
            </div>
        </div>
        <div class="col">
            <div class="row">
                <label class="col-sm-3 col-form-label">Type<span class="text-danger small"> *</span></label>
                <div class="col-sm-9">
                    <select class="form-control form-control-sm endis" id="type" required disabled>
                        <option value="Internal">Internal</option>
                        <option value="External/Charter">External/Charter</option>
                        <option value="Joint Venture">Joint Venture</option>
                    </select>
                </div>
            </div>
            <div class="row">
                <label class="col-sm-3 col-form-label">NPWP<span class="text-danger small"> *</span></label>
                <div class="col-sm-9">
                    <input type="text" name="npwp" id="npwp" class="form-control form-control-sm" required disabled>
                </div>
            </div>
            <div class="row">
                <label class="col-sm-3 col-form-label">Nama PIC<span class="text-danger small"> *</span></label>
                <div class="col-sm-9">
                    <input type="text" name="pic" id="pic" class="form-control form-control-sm" required disabled>
                </div>
            </div>
            <div class="row">
                <label class="col-sm-3 col-form-label">Status<span class="text-danger small"> *</span></label>
                <div class="col-sm-9">
                    <select class="form-control form-control-sm endis" id="status" required disabled>
                        <option value="Aktif">Aktif</option>
                        <option value="Nonaktif">Non-Aktif</option>
                    </select>
                </div>
            </div>
        </div>
    </div>
</div>