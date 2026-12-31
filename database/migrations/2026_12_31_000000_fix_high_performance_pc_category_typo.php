<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Fix the misspelled product category "High Perfomance PC" in existing
     * rows. The typo lived only in production data (no seeder or factory in
     * this repository ever contained it), so a data migration is the fix;
     * the old URL keeps working via the 301 in ProductController::category.
     */
    public function up()
    {
        DB::table('products')
            ->where('category', 'High Perfomance PC')
            ->update(['category' => 'High Performance PC']);
    }

    public function down()
    {
        DB::table('products')
            ->where('category', 'High Performance PC')
            ->update(['category' => 'High Perfomance PC']);
    }
};
