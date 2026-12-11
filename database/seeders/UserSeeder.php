<?php
namespace Database\Seeders;

use App\Models\User;
use Database\Seeders\Concerns\ReadsCsv;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    use ReadsCsv;

    public function run(): void
    {
        $rows = $this->readCsv('users.csv');

        foreach ($rows as $row) {
            $user = User::create([
                'name'              => $row['name'],
                'email'             => $row['email'],
                'phone'             => ($row['phone'] ?? '') !== '' ? $row['phone'] : null,
                'password'          => $row['password'],  // hashed by cast
                'role'              => $row['role'],
                'username'          => $row['username'] !== '' ? $row['username'] : null,
                'bio'               => $row['bio'] !== '' ? $row['bio'] : null,
                'email_verified_at' => $this->csvDate($row['email_verified_at']),
            ]);

            SeedData::$users[strtolower($row['email'])] = $user->id;
        }
    }
}
