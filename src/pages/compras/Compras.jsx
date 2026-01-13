export const Compras = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Liquidación de Compras</h1>
      <div className="bg-white p-6 rounded-lg shadow">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Proveedor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Lote</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Peso Neto</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Calidad</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total a Pagar</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
               <tr>
                  <td className="px-6 py-4">Agro S.A.</td>
                  <td className="px-6 py-4">#1023</td>
                  <td className="px-6 py-4">4500 kg</td>
                  <td className="px-6 py-4">A</td>
                  <td className="px-6 py-4">$2,250.00</td>
                  <td className="px-6 py-4"><span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">Pendiente Pago</span></td>
                  <td className="px-6 py-4">
                      <button className="text-blue-600 hover:text-blue-900 mr-2">Ver</button>
                      <button className="text-green-600 hover:text-green-900">Pagar</button>
                  </td>
               </tr>
            </tbody>
          </table>
      </div>
    </div>
  );
};
