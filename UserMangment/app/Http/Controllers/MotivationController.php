<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use App\Models\motivation;



class MotivationController extends Controller
{
    public function index()
    {
        $motivation = motivation::get();
        return response()->json($motivation);
    }
    public function getmotivationById($id)
    {
        $motivation = motivation::find($id);
        if (is_null($motivation)) {
            return response()->json(['error' => 'motivations Not Found.'], 404);
        }
        return response()->json(motivation::find($id));
    }
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'Titre' => 'required|min:6|string',
            'Description' => 'required|min:12',
        ]);
        if ($validator->fails()) {
            return response()->json([
                'error' => $validator->errors()
            ], 401);
        } else {
            $obj = new motivation();
            $obj->Titre = $request->Titre;
            $obj->Description = $request->Description;
            $obj->save();
            return response()->json(['message' => 'motivation added']);
        }
    }
    public function update(Request $request, $id)
    {

        $motivation = motivation::find($id);
        if (is_null($motivation)) {
            return response()->json(['message' => 'Departement Not Found.'], 404);
        }
        $motivation->update($request->all());
        return response()->json($motivation);
    }
    public function destroy($id)
    {
        $motivation = motivation::find($id);
        if (is_null($motivation)) {
            return response()->json(['message' => 'departement not found']);
        }
        $motivation->delete();
        return response()->json(['message' => 'departement deleted']);
    }
    public function search(Request $request)
    {
        $query = $request->input('search');

        $motivation = motivation::where('Titre', 'like', "%$query%")
            ->orWhere('Description', 'like', "%$query%")

            ->get();
        return response()->json($motivation);
    }

}
