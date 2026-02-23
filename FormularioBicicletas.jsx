import { useState } from "react";
function FormularioBicicletas() {
    const [marca, setMarca] = useState("");
    const [precio, setPrecio] = useState("");
    const [nombre, setNombre] = useState("");
    const [propietario, setPropietario] = useState("");
    const [tipo, setTipo] = useState("");
    const [color, setColor] = useState("");
    const [bicicletas, setBicicletas] = useState([]);
    const [nextId, setNextId] = useState(1); 
    function guardar() {
        let bicicleta = {
            id: nextId,marca,precio,nombre,propietario,tipo,color};
        setBicicletas([...bicicletas, bicicleta]);   
    }
    return (
        <div>
            <h1>FORMULARIO BICICLETAS</h1>
            <label>Marca:</label>
            <input value={marca} onChange={(e) => setMarca(e.target.value)}/>
            <label>Precio:</label>
            <input value={precio} onChange={(e) => setPrecio(e.target.value)}/>
            <label>Nombre:</label>
            <input value={nombre} onChange={(e) => setNombre(e.target.value)}/>
            <label>Propietario:</label>
            <input value={propietario} onChange={(e) => setPropietario(e.target.value)}/>
            <label>Tipo:</label>
            <input value={tipo} onChange={(e) => setTipo(e.target.value)}/>
            <label>Color:</label>
            <input value={color} onChange={(e) => setColor(e.target.value)}/>
            <button onClick={guardar}>Guardar</button>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Marca</th>
                        <th>Precio</th>
                        <th>Nombre</th>
                        <th>Propietario</th>
                        <th>Tipo</th>
                        <th>Color</th>
                    </tr>
                </thead>
                <tbody>
                    {bicicletas.map((b) => (
                        <tr key={b.id}>
                            <td>{b.id}</td>
                            <td>{b.marca}</td>
                            <td>{b.precio}</td>
                            <td>{b.nombre}</td>
                            <td>{b.propietario}</td>
                            <td>{b.tipo}</td>
                            <td>{b.color}</td>
                        </tr>
                    ))}
                </tbody>
        </div>
    );
}
export default FormularioBicicletas;