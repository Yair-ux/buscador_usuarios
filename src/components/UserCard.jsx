export default function UserCard({ usuario }) {
    return (
        <div className="p-4 bg-white shadow-md rounded hover:shadow-lg transition-shadow cursor-pointer text-center">
            <img className="w-24 h-24 object-cover rounded-full mx-auto mb-2" src={usuario.foto} alt={usuario.nombre} />
            <h3 className="font-bold mt-2">{usuario.nombre} {usuario.apellidos}</h3>
            <p className="text-gray-600">{usuario.ocupacion}</p>
            <p className="text-gray-600">{usuario.perfil}</p>
            <p className="text-xs text-blue-500 mt-1">{usuario.correo}</p>
        </div>
    );
}