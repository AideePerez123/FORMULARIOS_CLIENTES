import { useState, useEffect } from 'react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

interface Cliente {
  nombre: string;
  segundoNombre?: string;
  apellido: string;
  segundoApellido?: string;
  correo: string;
  telefono: string;
  direccion: string;
}

const validarCliente = z.object({
  nombre: z.string().min(1, { message: 'Falta el nombre' }),
  segundoNombre: z.string().optional(),
  apellido: z.string().min(1, { message: 'Falta el apellido' }),
  segundoApellido: z.string().optional(),
  correo: z.string().email({ message: 'Correo no válido' }),
  telefono: z.string().min(7, { message: 'Teléfono debe tener 7 dígitos o más' }),
  direccion: z.string().min(5, { message: 'Dirección muy corta' }),
});

function App() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [modal, setModal] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Cliente>({
    resolver: zodResolver(validarCliente),
  });

  useEffect(() => {
    const cerrarConEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModal(false);
      }
    };
    window.addEventListener('keydown', cerrarConEscape);
    return () => window.removeEventListener('keydown', cerrarConEscape);
  }, []);

  const guardar = (data: Cliente) => {
    setClientes([...clientes, data]);
    reset();
    setModal(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-4">
      <h1 className="text-xl">Clientes</h1>
      <button className="btn btn-primary mt-2" onClick={() => setModal(true)}>
        Agregar Cliente
      </button>
      <table className="w-full max-w-4xl">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Segundo Nombre</th>
            <th>Apellido</th>
            <th>Segundo Apellido</th>
            <th>Correo</th>
            <th>Teléfono</th>
            <th>Dirección</th>
          </tr>
        </thead>
        <tbody>
          {clientes.length === 0 ? (
            <tr>
              <td colSpan={7} className="text-center">
                Sin clientes
              </td>
            </tr>
          ) : (
            clientes.map((cliente, i) => (
              <tr key={i}>
                <td>{cliente.nombre}</td>
                <td>{cliente.segundoNombre || '-'}</td>
                <td>{cliente.apellido}</td>
                <td>{cliente.segundoApellido || '-'}</td>
                <td>{cliente.correo}</td>
                <td>{cliente.telefono}</td>
                <td>{cliente.direccion}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      {modal && (
        <div className="fixed top-0 left-0 w-full h-full bg-gray-500 bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-4 rounded w-96">
            <h2 className="text-lg">Nuevo Cliente</h2>
            <form onSubmit={handleSubmit(guardar)} className="mt-2">
              <div className="mb-2">
                <label className="block">Nombre</label>
                <input
                  type="text"
                  className="input input-bordered w-full"
                  {...register('nombre')}
                  autoComplete="off"
                />
                {errors.nombre && <p className="text-red-500">{errors.nombre.message}</p>}
              </div>
              <div className="mb-2">
                <label className="block">Segundo Nombre</label>
                <input
                  type="text"
                  className="input input-bordered w-full"
                  {...register('segundoNombre')}
                  autoComplete="off"
                />
              </div>
              <div className="mb-2">
                <label className="block">Apellido</label>
                <input
                  type="text"
                  className="input input-bordered w-full"
                  {...register('apellido')}
                  autoComplete="off"
                />
                {errors.apellido && <p className="text-red-500">{errors.apellido.message}</p>}
              </div>
              <div className="mb-2">
                <label className="block">Segundo Apellido</label>
                <input
                  type="text"
                  className="input input-bordered w-full"
                  {...register('segundoApellido')}
                  autoComplete="off"
                />
              </div>
              <div className="mb-2">
                <label className="block">Correo</label>
                <input
                  type="email"
                  className="input input-bordered w-full"
                  {...register('correo')}
                  autoComplete="off"
                />
                {errors.correo && <p className="text-red-500">{errors.correo.message}</p>}
              </div>
              <div className="mb-2">
                <label className="block">Teléfono</label>
                <input
                  type="text"
                  className="input input-bordered w-full"
                  {...register('telefono')}
                  autoComplete="off"
                />
                {errors.telefono && <p className="text-red-500">{errors.telefono.message}</p>}
              </div>
              <div className="mb-2">
                <label className="block">Dirección</label>
                <input
                  type="text"
                  className="input input-bordered w-full"
                  {...register('direccion')}
                  autoComplete="off"
                />
                {errors.direccion && <p className="text-red-500">{errors.direccion.message}</p>}
              </div>
              <div className="flex justify-end mt-4">
                <button
                  type="button"
                  className="btn mr-2"
                  onClick={() => setModal(false)}
                >
                  Cerrar
                </button>
                <button type="submit" className="btn btn-primary">
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;