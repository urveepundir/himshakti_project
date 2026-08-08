function DashboardCard({ title, value }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">

      <h3 className="text-gray-500 text-lg">
        {title}
      </h3>

      <h2 className="text-4xl font-bold text-green-700 mt-3">
        {value}
      </h2>

    </div>
  );
}

export default DashboardCard;