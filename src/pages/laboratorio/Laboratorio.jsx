export const Laboratorio = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Laboratorio de Calidad</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Análisis Pendientes</h2>
          <ul className="divide-y divide-gray-200">
            <li className="py-4 flex justify-between items-center">
              <div>
                <p className="font-medium">Agro S.A.</p>
                <p className="text-sm text-gray-500">Lote #1023 - 08:30 AM</p>
              </div>
              <button className="text-blue-600 hover:text-blue-900">Analizar</button>
            </li>
          </ul>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Registro de Resultados</h2>
          <form className="space-y-4">
             <div>
              <label className="block text-sm font-medium text-gray-700">Humedad (%)</label>
              <input type="number" className="mt-1 block w-full p-2 border border-gray-300 rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Impurezas (%)</label>
              <input type="number" className="mt-1 block w-full p-2 border border-gray-300 rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Grano Partido (%)</label>
              <input type="number" className="mt-1 block w-full p-2 border border-gray-300 rounded" />
            </div>
             <button className="w-full bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700">Guardar Análisis</button>
          </form>
        </div>
      </div>
    </div>
  );
};
