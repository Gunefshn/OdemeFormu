import React, { useState } from "react";

const PaymentForm = () => {
  const [name, setName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [cvv, setCvv] = useState("");
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 20 }, (_, i) => currentYear + i);

  const handleSubmit = (event) => {
    event.preventDefault(); // Sayfanın yenilenmesini engellemek için kullanılır.
    alert(`
      Kart Üzerindeki İsim: ${name}
      Kart Numarası: ${cardNumber}
      Son Kullanma Tarihi: ${month}/${year}
      CVV: ${cvv}
    `);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-300">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md w-96"
      >
        <h2 className="text-xl font-bold mb-1">Ödeme Bilgileri</h2>
        <p className="text-gray-500 text-sm mb-4">
          Kredi kartı bilgilerinizi giriniz
        </p>

        {/* User Name*/}
        <label className="block mb-1 font-medium">Kart Üzerindeki İsim</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ahmet Yılmaz"
          className="w-full border rounded-md p-2 mb-4"
          required
        />

        {/* Card Number */}
        <label className="block mb-1 font-medium">Kart Numarası</label>
        <input
          type="text"
          value={cardNumber}
          onChange={(e) => setCardNumber(e.target.value)}
          placeholder="0000 0000 0000 0000"
          className="w-full border rounded-md p-2 mb-4"
          required
        />

        {/* Month Year CVV */}
        <div className="flex space-x-2 mb-4">
          <div className="flex-1">
            <label className="block mb-1 font-medium">Ay</label>
            <select
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="w-full border rounded-md p-2"
              required
            >
              <option value="">AA</option>
              {Array.from({ length: 12 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1">
            <label className="block mb-1 font-medium">Yıl</label>
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full border rounded-md p-2"
              required
            >
              <option value="">YY</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1">
            <label className="block mb-1 font-medium">Güvenlik Kodu</label>
            <input
              type="text"
              value={cvv}
              onChange={(e) => setCvv(e.target.value)}
              placeholder="123"
              className="w-full border rounded-md p-2"
              required
            />
          </div>
        </div>

        {/* Ödeme Butonu */}
        <button
          type="submit"
          className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800"
        >
          Şimdi Öde
        </button>
      </form>
    </div>
  );
};

export default PaymentForm;
