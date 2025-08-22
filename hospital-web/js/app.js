const API_URL = "http://localhost/hospital-api/index.php/pacientes";
let pacienteEditando = null;


function showMsg(type, text) {
  const cont = document.getElementById("mensaje");
  cont.innerHTML = `<div class="alert alert-${type}">${text}</div>`;
}


function textFromSelect(selectId, value) {
  const sel = document.getElementById(selectId);
  if (!sel) return value ?? "";
  const opt = sel.querySelector(`option[value="${value}"]`);
  return opt ? opt.textContent : (value ?? "");
}


document.getElementById("pacienteForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const paciente = {
    tipo_documento_id: document.getElementById("tipo_documento_id").value,
    numero_documento: document.getElementById("numero_documento").value,
    nombre1: document.getElementById("nombre1").value,
    nombre2: document.getElementById("nombre2").value,
    apellido1: document.getElementById("apellido1").value,
    apellido2: document.getElementById("apellido2").value,
    genero_id: document.getElementById("genero_id").value,
    departamento_id: document.getElementById("departamento_id").value,
    municipio_id: document.getElementById("municipio_id").value,
    correo: document.getElementById("correo").value
  };

  try {
    let res;
    if (pacienteEditando) {
      res = await fetch(`${API_URL}/${pacienteEditando}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(paciente)
      });
      pacienteEditando = null;
    } else {
      res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(paciente)
      });
    }

    if (!res.ok) throw new Error("Error al guardar el paciente");

    showMsg("success", "Paciente guardado correctamente ✅");
    document.getElementById("pacienteForm").reset();
    cargarPacientes();
  } catch (error) {
    showMsg("danger", error.message);
  }
});

async function cargarPacientes() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("No se pudo cargar la lista de pacientes");
    const pacientes = await res.json();

    const tbody = document.querySelector("#tablaPacientes tbody");
    tbody.innerHTML = "";

    pacientes.forEach(p => {
      const generoTxt = p.genero ?? textFromSelect("genero_id", p.genero_id);
      const dptoTxt   = p.departamento ?? textFromSelect("departamento_id", p.departamento_id);
      const muniTxt   = p.municipio ?? textFromSelect("municipio_id", p.municipio_id);

      const nombreCompleto = `${p.nombre1 ?? ""} ${p.nombre2 ?? ""} ${p.apellido1 ?? ""} ${p.apellido2 ?? ""}`.replace(/\s+/g, " ").trim();

      const row = `
        <tr>
          <td>${p.id}</td>
          <td>${nombreCompleto}</td>
          <td>${p.numero_documento ?? ""}</td>
          <td>${p.correo ?? ""}</td>
          <td>${generoTxt}</td>
          <td>${dptoTxt}</td>
          <td>${muniTxt}</td>
          <td>
            <button class="btn btn-warning btn-sm" onclick="editarPaciente(${p.id})">Editar</button>
            <button class="btn btn-danger btn-sm" onclick="eliminarPaciente(${p.id})">Eliminar</button>
          </td>
        </tr>
      `;
      tbody.innerHTML += row;
    });
  } catch (error) {
    console.error("Error cargando pacientes:", error);
    showMsg("danger", "Error cargando pacientes");
  }
}

async function editarPaciente(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok) throw new Error("No se pudo cargar el paciente");
    const p = await res.json();

    document.getElementById("tipo_documento_id").value = p.tipo_documento_id;
    document.getElementById("numero_documento").value = p.numero_documento ?? "";
    document.getElementById("nombre1").value = p.nombre1 ?? "";
    document.getElementById("nombre2").value = p.nombre2 ?? "";
    document.getElementById("apellido1").value = p.apellido1 ?? "";
    document.getElementById("apellido2").value = p.apellido2 ?? "";
    document.getElementById("genero_id").value = p.genero_id;          
    document.getElementById("departamento_id").value = p.departamento_id;
    document.getElementById("municipio_id").value = p.municipio_id;
    document.getElementById("correo").value = p.correo ?? "";

    pacienteEditando = id;
    showMsg("info", `Editando paciente ID ${id}`);
  } catch (error) {
    console.error("Error cargando paciente:", error);
    showMsg("danger", "No se pudo cargar el paciente para editar");
  }
}

// Eliminar paciente
async function eliminarPaciente(id) {
  if (!confirm("¿Seguro que deseas eliminar este paciente?")) return;

  try {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Error al eliminar el paciente");

    showMsg("success", "Paciente eliminado correctamente 🗑️");
    cargarPacientes();
  } catch (error) {
    showMsg("danger", error.message);
  }
}

window.editarPaciente = editarPaciente;
window.eliminarPaciente = eliminarPaciente;

cargarPacientes();
