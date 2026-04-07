export default function HotelCard({ hotel }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">

      <div className="h-40 bg-gray-300 flex items-center justify-center">
        Image
      </div>

      <div className="p-4">
        <h2 className="text-lg font-bold">{hotel.hotelName}</h2>
        <p className="text-gray-500">{hotel.city}</p>

        <div className="flex justify-between items-center mt-3">
          <span className="text-xl font-semibold text-green-600">
            ₹ {hotel.price}
          </span>

          <button className="bg-blue-600 text-white px-4 py-1 rounded-lg hover:bg-blue-700">
            View
          </button>
        </div>
      </div>
    </div>
  );
}