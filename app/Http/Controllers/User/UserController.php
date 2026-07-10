<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\Request;
use RealRashid\SweetAlert\Facades\Alert;

use App\Models\History;

class UserController extends Controller
{
    public function index()
    {
        $products = Product::all();
        return view('pages.user.index', compact('products'));
    }

    public function detail_product($id)
    {
        $product = Product::findOrFail($id);

        return view('pages.user.detail', compact('product'));
    }

    public function purchase($productId, $userId)
    {
        $product = Product::findOrFail($productId);
        $user = User::findOrFail($userId);

        $priceToPay = ($product->is_flash_sale && !is_null($product->discount_price)) ? $product->discount_price : $product->price;

        if ($user->point >= $priceToPay) {
            $totalPoints = $user->point - $priceToPay;

            $user->update([
                'point' => $totalPoints,
            ]);

            // Save history
            History::create([
                'id_user' => $userId,
                'id_product' => $productId,
            ]);

            Alert::success('Berhasil!', 'Produk berhasil dibeli!');
            return redirect()->back();
        } else {
            Alert::error('Gagal!', 'Point anda tidak cukup!');
            return redirect()->back();
        }
    }

    public function flashSale()
    {
        $products = Product::where('is_flash_sale', 1)->get();
        return view('pages.user.flash_sale', compact('products'));
    }

    public function history($id)
    {
        $data = History::join('products', 'products.id', '=', 'histories.id_product')
            ->select('products.*', 'histories.*')
            ->where('histories.id_user', $id)
            ->get();

        return view('pages.user.history', compact('data'));
    }

    public function detail_history($id)
    {
        $data = History::join('products', 'products.id', '=', 'histories.id_product')
            ->select('products.*', 'histories.*')
            ->where('histories.id', $id)
            ->firstOrFail();

        return view('pages.user.detail-history', compact('data'));
    }
}
