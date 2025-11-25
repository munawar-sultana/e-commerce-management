export default function Orders() {
  return (
    <div className="bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Orders</h1>

      <ul className="space-y-3">
        <li className="p-3 bg-gray-100 rounded">Order #1021 - Pending</li>
        <li className="p-3 bg-gray-100 rounded">Order #1022 - Completed</li>
        <li className="p-3 bg-gray-100 rounded">Order #1023 - Processing</li>
      </ul>
    </div>
  );
}
