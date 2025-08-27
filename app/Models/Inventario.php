<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Inventario extends Model
{
    protected $table = 'inventario'; // forzamos el nombre exacto


protected $fillable = [
'nombre', 'cantidad', 'precio'
];
}
