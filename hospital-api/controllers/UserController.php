<?php
require_once __DIR__ . '/../db.php';

class UserController {
    private $db;

    public function __construct() {
        $this->db = (new Database())->connect();
    }

    public function login($username, $password) {
        $stmt = $this->db->prepare("SELECT * FROM users WHERE username=? AND password=MD5(?)");
        $stmt->execute([$username, $password]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($user) {
            session_start();
            $_SESSION["user"] = $user["username"];
            return ["status" => "success", "message" => "Login correcto"];
        }
        return ["status" => "error", "message" => "Credenciales incorrectas"];
    }
}
