interface Asistente {
    nombre: string;
    carrera: string;
    email?: string;
    asiento: number;
}

const AsistenteCompleto: Asistente = {
    nombre: "Josué Alexander",
    carrera: "Ingeniería en Desarrollo de Software",
    email: "josueAlex@gmail.com",
    asiento: 4,
};

const AsistenteBasico: Asistente = {
    nombre: "Rai",
    carrera: "Ingeniería en Sistemas",
    asiento: 5,
}

function MostrarAsistente(asistente: Asistente): void {
    console.log("Ficha del asistente:");
    console.log(`nombre: ${asistente.nombre}`);
    console.log(`carrera: ${asistente.carrera}`);
}

if (AsistenteCompleto.email) {
    console.log(`email: ${AsistenteCompleto.email}`);
} else {
    console.log(`Email: No registrado`);
}

if(AsistenteCompleto.asiento !== undefined){
    console.log(`asiento asignado: #${AsistenteCompleto.asiento}`);
} else {
    console.log(`asiento: entrada general (sin numero)`)
}

MostrarAsistente(AsistenteCompleto);
MostrarAsistente(AsistenteBasico);