<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;


class AuthController extends Controller
{
    public function authenticate(Request $request)
    {
        $mode = $request->input('mode');
        $email = $request->input('email');
        $password = $request->input('password');

        if ($mode === 'register') {
            $username = $request->input('username');
            // Logic to save user to DB would go here
            return response()->json([
                'message' => "Welcome to SULASOK, $username! Account created."
            ], 201);
        }

        if ($mode === 'login') {
            // Logic to check credentials would go here
            return response()->json([
                'message' => "Access Granted! Welcome back."
            ], 200);
        }

        return response()->json(['message' => 'Invalid Mode'], 400);
    }
}
