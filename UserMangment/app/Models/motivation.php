<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class motivation extends Model
{
    use HasFactory;
    protected $table = "motivations";
    protected $fillable = ['Titre', 'Description'];
    protected $hidden = ['created_at', 'updated_at'];
}
