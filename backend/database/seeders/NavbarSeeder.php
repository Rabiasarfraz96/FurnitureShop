<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Navbar;

class NavbarSeeder extends Seeder
{
    public function run(): void
    {
        $links = [
            ['name' => 'Home', 'url' => '/'],
            ['name' => 'About', 'url' => '/about'],
            ['name' => 'Services', 'url' => '/services'],
            ['name' => 'Contact', 'url' => '/contact'],
        ];

        foreach ($links as $link) {
            Navbar::create($link);
        }
    }
}
