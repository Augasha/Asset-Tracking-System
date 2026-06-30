export default function Dashboard() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-500 text-sm font-medium">Total Devices</h3>
          <p className="text-3xl font-bold mt-2">150</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-500 text-sm font-medium">Assigned</h3>
          <p className="text-3xl font-bold mt-2 text-blue-600">85</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-500 text-sm font-medium">Available</h3>
          <p className="text-3xl font-bold mt-2 text-green-600">45</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-500 text-sm font-medium">Maintenance</h3>
          <p className="text-3xl font-bold mt-2 text-orange-600">12</p>
        </div>
      </div>
      <p className="mt-8 text-gray-500">Dashboard implementation in progress...</p>
    </div>
  );
}
