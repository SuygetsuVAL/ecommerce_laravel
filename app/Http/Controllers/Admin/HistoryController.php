<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\History;
use Illuminate\Http\Request;

class HistoryController extends Controller
{
    public function index()
    {
        $data = History::join('users', 'users.id', '=', 'histories.id_user')
            ->join('products', 'products.id', '=', 'histories.id_product')
            ->select('histories.id', 'users.name', 'products.name as nama_produk', 'products.price as total_harga')
            ->get();

        return view('pages.admin.history.index', compact('data'));
    }

    public function detail($id)
    {
        $data = History::join('users', 'users.id', '=', 'histories.id_user')
            ->join('products', 'products.id', '=', 'histories.id_product')
            ->select('histories.id', 'users.name', 'products.name as nama_produk', 'products.category', 'products.price as total_harga')
            ->where('histories.id', $id)
            ->firstOrFail();

        return view('pages.admin.history.detail', compact('data'));
    }
}
