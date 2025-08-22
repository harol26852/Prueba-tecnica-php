<?php
require_once __DIR__ . '/../db.php';

class PacienteController {
    private $db;

    public function __construct() {
        $this->db = (new Database())->connect();
    }

    public function getAll() {
        $stmt = $this->db->query("SELECT * FROM paciente");
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function get($id) {
        $stmt = $this->db->prepare("SELECT * FROM paciente WHERE id=?");
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function create($data) {
        $stmt = $this->db->prepare("INSERT INTO paciente 
            (tipo_documento_id, numero_documento, nombre1, nombre2, apellido1, apellido2, genero_id, departamento_id, municipio_id, correo) 
            VALUES (?,?,?,?,?,?,?,?,?,?)");
        return $stmt->execute([
            $data["tipo_documento_id"], $data["numero_documento"], $data["nombre1"], $data["nombre2"],
            $data["apellido1"], $data["apellido2"], $data["genero_id"], $data["departamento_id"], $data["municipio_id"], $data["correo"]
        ]);
    }

    public function update($id, $data) {
        $stmt = $this->db->prepare("UPDATE paciente SET tipo_documento_id=?, numero_documento=?, nombre1=?, nombre2=?, apellido1=?, apellido2=?, genero_id=?, departamento_id=?, municipio_id=?, correo=? WHERE id=?");
        return $stmt->execute([
            $data["tipo_documento_id"], $data["numero_documento"], $data["nombre1"], $data["nombre2"],
            $data["apellido1"], $data["apellido2"], $data["genero_id"], $data["departamento_id"], $data["municipio_id"], $data["correo"], $id
        ]);
    }

    public function delete($id) {
        $stmt = $this->db->prepare("DELETE FROM paciente WHERE id=?");
        return $stmt->execute([$id]);
    }
}
