<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class FrontendController extends Controller
{
    public function navbar()
    {
        return response()->json([
            ['name' => 'Home', 'path' => '/'],
            ['name' => 'Shop', 'path' => '/shop'],
            ['name' => 'Products', 'path' => '/products'],
            ['name' => 'Special Offers', 'path' => '/offers'],
            ['name' => 'About Us', 'path' => '/about'],
            ['name' => 'Blog', 'path' => '/blog'],
            ['name' => 'Contact', 'path' => '/contact'],
        ]);
    }

    public function hero()
    {
        return response()->json([
            'welcome' => 'Welcome to Our',
            'title' => 'Furniture Gallery',
            'description' => 'There are many variations of passages of lorem ipsum available, but the majority have suffered alteration in some form.',
            'button_text' => 'Buy Now',
            'background_image' => asset('storage/hero-bg.jpg')
        ]);
    }
}
