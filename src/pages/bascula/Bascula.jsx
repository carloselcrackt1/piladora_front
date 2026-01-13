export const Bascula = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Control de Báscula</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Pesaje</h2>
          <div className="space-y-4">
             <div className="flex justify-between items-center bg-gray-50 p-4 rounded">
                <span className="text-gray-600">Peso Actual (Simulado)</span>
                <span className="text-3xl font-mono font-bold text-gray-900">0 kg</span>
             </div>
             
             <div className="grid grid-cols-2 gap-4">
                <button className="bg-blue-600 text-white py-3 rounded hover:bg-blue-700">Capturar Peso Inicial</button>
                <button className="bg-gray-600 text-white py-3 rounded hover:bg-gray-700">Capturar Tara</button>
             </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Registros Recientes</h2>
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="text-left text-xs font-medium text-gray-500 uppercase">Placa</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase">Peso Neto</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr>
                <td className="py-2">DEF-456</td>
                <td className="py-2">--</td>
                <td className="py-2"><span className="text-orange-600">Pesando Entrada</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
