import { PrismaClient } from "@prisma/client";
import { Home, Hotel, Bed } from "lucide-react";

const prisma = new PrismaClient();

export default async function UnitsPage() {
  const properties = await prisma.property.findMany({
    include: {
      units: true,
    },
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Units & Properties
        </h1>
        <p className="text-muted-foreground">
          Διαχείριση των ακινήτων και των δωματίων σας.
        </p>
      </div>

      <div className="grid gap-8">
        {properties.map((property) => (
          <div key={property.id} className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b">
              <Hotel className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-semibold italic text-gray-800">
                {property.name}
              </h2>
              <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-500 uppercase tracking-widest">
                {property.address}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {property.units.map((unit) => (
                <div
                  key={unit.id}
                  className="bg-white p-4 rounded-lg border shadow-sm hover:border-blue-300 transition-all group"
                >
                  <div className="flex justify-between items-start">
                    <div className="p-2 bg-blue-50 rounded-lg group-hover:bg-blue-600 transition-colors">
                      <Bed className="w-4 h-4 text-blue-600 group-hover:text-white" />
                    </div>
                  </div>
                  <div className="mt-3">
                    <h3 className="font-bold text-gray-900">{unit.name}</h3>
                    <p className="text-sm text-gray-500 capitalize">
                      {unit.type.toLowerCase()}
                    </p>
                  </div>
                  <div className="mt-4 pt-4 border-t flex justify-between items-center text-xs">
                    <span className="text-gray-400">Base Price</span>
                    <span className="font-bold text-green-600">
                      €{Number(unit.basePrice).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
