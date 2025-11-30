import { useState } from "react";

const BookingSection: React.FC<{ price: number }> = ({ price }) => {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = end.getTime() - start.getTime();
    return Math.max(Math.ceil(diff / (1000 * 3600 * 24)), 0);
  };

  const nights = calculateNights();
  const total = nights * price;

  return (
    <div className="bg-white p-6 shadow-md rounded-lg sticky top-6">
      <h3 className="text-xl font-semibold mb-4">${price}/night</h3>

      <div className="mb-4">
        <label className="block mb-1">Check-in</label>
        <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className="border p-2 w-full rounded" />
      </div>

      <div className="mb-4">
        <label className="block mb-1">Check-out</label>
        <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className="border p-2 w-full rounded" />
      </div>

      <div className="mb-4">
        <p>Total payment: <strong>${total}</strong></p>
      </div>

      <button className="bg-green-500 text-white py-2 px-4 rounded w-full">Reserve now</button>
    </div>
  );
};

export default BookingSection;
