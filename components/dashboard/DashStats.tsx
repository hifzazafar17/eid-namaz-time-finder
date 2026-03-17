// components/dashboard/DashStats.tsx

interface Props {
  pending: number
  approved: number
  rejected: number
}

export function DashStats({ pending, approved, rejected }: Props) {
  return (
    <div className="grid grid-cols-3 gap-3 mb-8">
      {[
        { label: 'Pending Review', value: pending,  color: 'text-yellow-600' },
        { label: 'Approved',       value: approved, color: 'text-green-700'  },
        { label: 'Rejected',       value: rejected, color: 'text-red-600'    },
      ].map(kpi => (
        <div key={kpi.label} className="bg-white border border-gray-200 rounded-xl p-4 text-center">
          <div className={`font-serif text-3xl font-bold ${kpi.color}`}>{kpi.value}</div>
          <div className="text-xs text-gray-400 mt-1">{kpi.label}</div>
        </div>
      ))}
    </div>
  )
}