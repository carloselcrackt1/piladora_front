export const Descargue = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Módulo de Descargue</h1>
      <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Asignación de Silos</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             {[1, 2, 3].map(i => (
                <div key={i} className="border border-gray-200 p-4 rounded text-center hover:bg-gray-50 cursor-pointer">
                    <h3 className="font-bold text-lg">Silo {i}</h3>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 my-2">
                      <div className="bg-green-600 h-2.5 rounded-full" style={{width: '45%'}}></div>
                    </div>
                    <p className="text-sm text-gray-500">45% Ocupado</p>
                    <button className="mt-2 text-sm text-blue-600 hover:underline">Asignar Descargue</button>
                </div>
             ))}
          </div>
      </div>
    </div>
  );
};
