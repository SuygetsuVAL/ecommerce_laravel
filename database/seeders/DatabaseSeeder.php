<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Admin;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    // use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::create([
            'name' => 'user1',
            'username' => 'user1',
            'email' => 'user@gmail.com',
            'password' => bcrypt('123456789'),
            'point' => 10000,
        ]);

        Admin::create([
            'name' => 'admin',
            'username' => 'Admin',
            'email' => 'admin@gmail.com',
            'password' => bcrypt('123456789'),
        ]);

        $distributor = \App\Models\Distributor::create([
            'nama_distributor' => 'Distributor Utama',
            'kota' => 'Bengkalis',
            'provinsi' => 'Riau',
            'kontak' => '081234567890',
            'email' => 'distributor@gmail.com',
        ]);

        \App\Models\Product::create([
            'id_distributor' => $distributor->id,
            'name' => 'Advan Workplay',
            'price' => 4500,
            'stock' => 10,
            'category' => 'Laptop',
            'image' => 'advan-workplay.jpeg',
            'description' => 'Laptop Advan Workplay dengan processor AMD Ryzen 5 6600H dan Radeon Graphics. Cocok untuk produktivitas sehari-hari dan gaming ringan.',
            'is_flash_sale' => 0,
        ]);

        \App\Models\Product::create([
            'id_distributor' => $distributor->id,
            'name' => 'ASUS Gaming V16 (V3607VM-I7N56B6T-HM)',
            'price' => 8500,
            'stock' => 5,
            'category' => 'Laptop',
            'image' => 'asus-gaming-v16.webp',
            'description' => 'Laptop ASUS Gaming V16 dengan processor Intel Core 7 240H, NVIDIA GeForce RTX 5060 8GB, RAM 16GB DDR5, dan SSD 512GB PCIe NVMe M.2. Layar 16" WUXGA 144Hz. Garansi Resmi Asus 2 Tahun.',
            'is_flash_sale' => 0,
        ]);

        \App\Models\Product::create([
            'id_distributor' => $distributor->id,
            'name' => 'Lenovo LOQ 15',
            'price' => 7500,
            'stock' => 8,
            'category' => 'Laptop',
            'image' => 'lenovo-loq-15.png',
            'description' => 'Laptop Lenovo LOQ 15 dengan processor AMD Ryzen 7-7735HS, NVIDIA GeForce RTX 4050 6GB, RAM 16GB, dan SSD 512GB. Layar 15.6" FHD 144Hz. Dilengkapi Windows 11 + Office Home & Student.',
            'is_flash_sale' => 0,
        ]);
    }
}
