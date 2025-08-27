<?php

namespace App\Http\Controllers;

use App\Models\Inventario;
use Illuminate\Http\Request;

class InventarioController extends Controller
{
    public function index()
    {
        return Inventario::orderBy('id', 'desc')->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'nombre' => 'required|string|max:255',
            'cantidad' => 'required|integer|min:0',
            'precio' => 'required|numeric|min:0',
        ]);

        $item = Inventario::create($data);
        return response()->json($item, 201);
    }

    public function show($id)
    {
        return Inventario::findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $data = $request->validate([
            'nombre' => 'sometimes|required|string|max:255',
            'cantidad' => 'sometimes|required|integer|min:0',
            'precio' => 'sometimes|required|numeric|min:0',
        ]);

        $item = Inventario::findOrFail($id);
        $item->update($data);
        return response()->json($item);
    }

    public function destroy($id)
    {
        $item = Inventario::findOrFail($id);
        $item->delete();
        return response()->noContent();
    }
}
