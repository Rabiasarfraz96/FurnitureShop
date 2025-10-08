<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Navbar;
use Illuminate\Http\Request;

class NavbarController extends Controller
{
    public function index()
    {
        return Navbar::where('is_visible', true)->orderBy('id')->get();
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string',
            'url' => 'required|string',
            'is_visible' => 'boolean'
        ]);

        $navbar = Navbar::create($request->all());
        return response()->json($navbar, 201);
    }

    public function update(Request $request, $id)
    {
        $navbar = Navbar::findOrFail($id);
        $navbar->update($request->all());
        return response()->json($navbar);
    }

    public function destroy($id)
    {
        Navbar::findOrFail($id)->delete();
        return response()->json(['message' => 'Deleted successfully']);
    }
}
