export const Garita = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Módulo de Garita</h1>
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="text-xl font-semibold mb-4">Registro de Entrada</h2>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Proveedor</label>
            <input type="text" className="mt-1 block w-full p-2 border border-gray-300 rounded" placeholder="Nombre del proveedor" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Transportista</label>
            <input type="text" className="mt-1 block w-full p-2 border border-gray-300 rounded" placeholder="Nombre del chofer" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Placa Vehículo</label>
            <input type="text" className="mt-1 block w-full p-2 border border-gray-300 rounded" placeholder="ABC-1234" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Motivo</label>
            <select className="mt-1 block w-full p-2 border border-gray-300 rounded">
              <option>Entrega de Arroz</option>
              <option>Retiro de Producto</option>
              <option>Otros</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <button className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700">Registrar Ingreso</button>
          </div>
        </form>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Vehículos en Planta</h2>
        <table className="min-w-full divide-y divide-gray-200">
          <thead>
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hora</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Proveedor</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Placa</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            <tr>
              <td className="px-6 py-4 whitespace-nowrap">08:30</td>
              <td className="px-6 py-4 whitespace-nowrap">Agro S.A.</td>
              <td className="px-6 py-4 whitespace-nowrap">DEF-456</td>
              <td className="px-6 py-4 whitespace-nowrap"><span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">En Laboratorio</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
