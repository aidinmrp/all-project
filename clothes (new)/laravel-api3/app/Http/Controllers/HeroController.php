<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\DB;

class HeroController extends Controller
{
    public function showAllApi()
    {
        $heroes = DB::table('heros')
            ->select('id', 'title', 'image')
            ->get();

        return response()->json([
            'status' => 'success',
            'message' => null,
            'data' => $heroes
        ]);
    }
}
