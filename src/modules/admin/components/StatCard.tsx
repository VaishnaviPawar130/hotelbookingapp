interface StatCardProps {
    title: string;
    value: string;
    subtitle: string;
}

export default function StatCard({ title, value, subtitle }: StatCardProps) {
    return (
        <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm font-bold text-gray-500">{title}</p>
            <h2 className="mt-3 text-3xl font-extrabold text-gray-900">{value}</h2>
            <p className="mt-2 text-sm text-gray-400">{subtitle}</p>
        </div>
    );
}