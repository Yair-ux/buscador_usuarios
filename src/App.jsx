import { useEffect, useState, useRef } from 'react'
import SearchInput from './components/SearchInput'
import UserCard from './components/UserCard'
import axios from 'axios'

export default function App() {
  const [usuarios, setUsuarios] = useState([])
  const [filtrados, setFiltrados] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchLoading, setSearchLoading] = useState(false)
  const [selectedUser, setSelectedUser] = useState(null)
  const timeoutRef = useRef(null)

  const API_URL = 'http://localhost:3001'

  const obtenerUsuarios = async () => {
    try {
      const response = await axios.get(`${API_URL}/usuarios`)
      setUsuarios(response.data)
      setFiltrados(response.data)
    } catch (error) {
      console.error('Error al obtener usuarios:', error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    obtenerUsuarios()
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const filtrarUsuarios = (query) => {
    setSearchLoading(true)
    
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    
    timeoutRef.current = setTimeout(() => {
      const q = query.trim().toLowerCase()
      if (!q) {
        setFiltrados(usuarios)
        setSearchLoading(false)
        return
      }
      
      const resultados = usuarios.filter((usuario) =>
        [
          usuario.nombre,
          usuario.apellidos,
          usuario.ocupacion,
          usuario.perfil,
          usuario.correo,
        ].some((campo) => String(campo).toLowerCase().includes(q))
      )
      
      setFiltrados(resultados)
      setSearchLoading(false)
    }, 500)
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-2xl font-bold mb-4 text-center">
        Buscador de usuarios
      </h1>
      <div className="max-w-md mx-auto mb-6">
        <SearchInput onSearch={filtrarUsuarios} />
      </div>

      {loading ? (
        <div className="flex justify-center items-center my-10">
          <p>Cargando usuarios...</p>
        </div>
      ) : searchLoading ? (
        <div className="flex justify-center items-center my-10">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtrados.length > 0 ? (
            filtrados.map((usuario) => (
              <div 
                key={usuario.id} 
                onClick={() => setSelectedUser(usuario)}
                className="cursor-pointer"
              >
                <UserCard usuario={usuario} />
              </div>
            ))
          ) : (
            <p className="col-span-full text-center">No se encontraron usuarios</p>
          )}
        </div>
      )}

      {/* Modal para detalles de usuario */}
      {selectedUser && (
        <div 
          className="fixed inset-0 bg-gray-900 bg-opacity-20 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-opacity duration-300"
          onClick={() => setSelectedUser(null)}
        >
          <div 
            className="bg-white rounded-lg p-6 max-w-md w-full relative mx-auto transition-all duration-300 transform scale-100 opacity-100 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold mb-4 text-center">
              {selectedUser.nombre} {selectedUser.apellidos}
            </h2>
            
            {/* Imagen del usuario en el modal */}
            <div className="flex justify-center mb-4">
              {selectedUser.foto ? (
                <img
                  src={selectedUser.foto}
                  alt={`${selectedUser.nombre} ${selectedUser.apellidos}`}
                  className="w-48 h-48 object-cover rounded-full border-4 border-white shadow-lg"
                />
              ) : (
                <div className="w-48 h-48 bg-gray-200 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                  <span className="text-gray-500">Sin imagen</span>
                </div>
              )}
            </div>
            
            <div className="space-y-3 text-center">
              <p><span className="font-semibold">Ocupación:</span> {selectedUser.ocupacion}</p>
              <p><span className="font-semibold">Perfil:</span> {selectedUser.perfil}</p>
              <p><span className="font-semibold">Correo:</span> {selectedUser.correo}</p>
            </div>
            <button
              className="absolute top-2 right-3 text-gray-500 font-bold hover:text-black text-2xl transition-colors duration-200"
              onClick={() => setSelectedUser(null)}
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </div>
  )
}