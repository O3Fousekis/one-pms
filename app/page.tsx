import { Users, BedDouble, CalendarCheck, TrendingUp } from "lucide-react"

export default function Dashboard() {
  const stats = [
    { label: "Check-ins Today", value: "12", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Available Units", value: "5 / 24", icon: BedDouble, color: "text-green-600", bg: "bg-green-50" },
    { label: "Active Bookings", value: "156", icon: CalendarCheck, color: "text-purple-600", bg: "bg-purple-50" },
    { label: "Monthly Revenue", value: "€14,250", icon: TrendingUp, color: "text-orange-600", bg: "bg-orange-50" },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Dashboard</h1>
        <p className="text-gray-500 mt-1">Καλώς ήρθατε στο κέντρο ελέγχου του ONE.pms.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div className={`p-3 rounded-lg ${stat.bg}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <span className="text-xs font-bold text-green-500 bg-green-50 px-2 py-1 rounded-full">+4%</span>
            </div>
            <div className="mt-4">
              <h3 className="text-sm font-medium text-gray-500">{stat.label}</h3>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-xl border border-dashed border-gray-300 flex items-center justify-center h-64">
        <p className="text-gray-400 italic">Chart & Recent Activity Coming Soon...</p>
      </div>
    </div>
  )
}