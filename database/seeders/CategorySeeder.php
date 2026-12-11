<?php
namespace Database\Seeders;

use Database\Seeders\Concerns\ReadsCsv;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CategorySeeder extends Seeder
{
    use ReadsCsv;

    public function run(): void
    {
        $rows = $this->readCsv('categories.csv');

        DB::table('categories')->insert(array_map(fn ($row) => [
            'name'        => $row['name'],
            'slug'        => $row['slug'],
            'description' => $row['description'] !== '' ? $row['description'] : null,
            'created_at'  => now(),
            'updated_at'  => now(),
        ], $rows));
    }
}
