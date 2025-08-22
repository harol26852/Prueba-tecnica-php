<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

header("Content-Type: application/json");
require_once "controllers/PacienteController.php";
require_once "controllers/UserController.php";

$method = $_SERVER["REQUEST_METHOD"];
$path = explode("/", trim($_SERVER["PATH_INFO"] ?? "", "/"));

if ($path[0] == "pacientes") {
    $paciente = new PacienteController();

    if ($method == "GET" && !isset($path[1])) {
        echo json_encode($paciente->getAll());
    } elseif ($method == "GET" && isset($path[1])) {
        echo json_encode($paciente->get($path[1]));
    } elseif ($method == "POST") {
        $data = json_decode(file_get_contents("php://input"), true);
        echo json_encode(["success" => $paciente->create($data)]);
    } elseif ($method == "PUT" && isset($path[1])) {
        $data = json_decode(file_get_contents("php://input"), true);
        echo json_encode(["success" => $paciente->update($path[1], $data)]);
    } elseif ($method == "DELETE" && isset($path[1])) {
        echo json_encode(["success" => $paciente->delete($path[1])]);
    }
}

if ($path[0] == "login" && $method == "POST") {
    $user = new UserController();
    $data = json_decode(file_get_contents("php://input"), true);
    echo json_encode($user->login($data["username"], $data["password"]));
}
