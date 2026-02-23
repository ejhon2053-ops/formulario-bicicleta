import { useState } from "react";

function Formulario() {
    const [profesion, setProfesion] = useState("");
    const [guardar, setGuardar] = useState([]);

    return (
        <div>
            <label>Nombre de la profesion:</label>
            <input 
                type="text" 
                onChange={(event) => setProfesion(event.target.value)} 
            />

            <p>{profesion}</p>

            <button onClick={() => setGuardar([...guardar, profesion])}>
                Guardar
            </button>

            {guardar.map((pr, index) => (
                <p key={index}>{pr}</p>
            ))}
        </div>
    );
}

export default Formulario;