'use client';
import { useState } from "react";

const weeklyMenu = [
  { day: "Monday",    items: ["Chapati", "Dal Tadka", "Rice", "Raita"] },
  { day: "Tuesday",   items: ["Idli", "Sambar", "Chutney", "Filter Coffee"] },
  { day: "Wednesday", items: ["Veg Biryani", "Salad", "Papad", "Curd"] },
  { day: "Thursday",  items: ["Masala Dosa", "Chutney", "Sambar", "Tea"] },
  { day: "Friday",    items: ["Paneer Butter Masala", "Naan", "Rice", "Gulab Jamun"] },
  { day: "Saturday",  items: ["Pizza", "Pasta", "Green Salad", "Soft Drink"] },
];

export default function Stage2() {
  const [ratings, setRatings] = useState(
    weeklyMenu.reduce((acc, { day }) => ({ ...acc, [day]: 0 }), {})
  );

  const handleRating = (day, value) => {
    setRatings(prev => ({ ...prev, [day]: value }));
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-gray-800 rounded-lg text-white">
      <h2 className="text-2xl font-semibold mb-6">This Week’s Menu & Ratings</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {weeklyMenu.map(({ day, items }) => (
          <div key={day} className="bg-gray-700 p-4 rounded-lg">
            <h3 className="text-xl font-medium mb-2">{day}</h3>

            <ul className="list-disc list-inside text-gray-200 mb-4">
              {items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <div className="flex items-center">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  onClick={() => handleRating(day, star)}
                  className="focus:outline-none"
                >
                  <span
                    className={
                      ratings[day] >= star
                        ? "text-yellow-400 text-2xl mr-1"
                        : "text-gray-500 text-2xl mr-1"
                    }
                  >
                    ★
                  </span>
                </button>
              ))}
              <span className="ml-2 text-gray-300">{ratings[day]}/5</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}