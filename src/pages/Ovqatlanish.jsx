import { useState } from "react";
import "./Ovqatlanish.css";

function Ovqatlanish() {
  const [selectedFood, setSelectedFood] = useState(null);

  const foods = [
    {
      id: 1,
      name: "Osh",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFIUvLKzKZyxYMIjSIksUdOHFvavbxqsZgos5TXxCqBA&s=10",
      price: "45 000 so'm",
      rating: "⭐ 4.9",
      time: "20-30 min",
      description:
        "O'zbek milliy palovi guruch, sabzi, piyoz va mol go'shti bilan tayyorlanadi.",
      ingredients: "Guruch, go'sht, sabzi, piyoz, yog', ziravorlar",
    },
    {
      id: 2,
      name: "Somsa",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_qLxYG8RCwJmMH6wsGv8PvSI8YEEsUrRMVNq83qNd6g&s=10",
      price: "12 000 so'm",
      rating: "⭐ 4.8",
      time: "15 min",
      description:
        "Tandirda pishiriladigan, ichiga qiymali go'sht solinadigan milliy taom.",
      ingredients: "Xamir, go'sht, piyoz, ziravorlar",
    },
    {
      id: 3,
      name: "Shashlik",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcN_NSGeq8nbVY05uoKtc2dPRKy2xlQvgK8aKpP2xGng&s=10",
      price: "35 000 so'm",
      rating: "⭐ 4.9",
      time: "25 min",
      description:
        "Ko'mirda pishirilgan shirali qo'y yoki mol go'shti.",
      ingredients: "Go'sht, piyoz, tuz, ziravorlar",
    },
    {
      id: 4,
      name: "Lag'mon",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiTAG33DO1bUKakNLwus4gPiWtVMpB2fRM78lE5MVeRg&s=10",
      price: "30 000 so'm",
      rating: "⭐ 4.7",
      time: "20 min",
      description:
        "Qo'lda cho'zilgan xamir va sabzavotli sho'rva.",
      ingredients: "Xamir, go'sht, qalampir, pomidor, piyoz",
    },
    {
      id: 5,
      name: "Manti",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbtamkzwqret2FEGWsJ5xFj5vRJorHlSuIv3awqm3i2A&s=10",
      price: "28 000 so'm",
      rating: "⭐ 4.8",
      time: "30 min",
      description:
        "Bug'da pishiriladigan qiymali milliy taom.",
      ingredients: "Xamir, go'sht, piyoz",
    },
    {
      id: 6,
      name: "Norin",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUK1s7kzI5STP2Xj926ZDJ2s8cIy-J9Uevav1M6Uxm5Q&s=10",
      price: "38 000 so'm",
      rating: "⭐ 4.6",
      time: "20 min",
      description:
        "Ot go'shti va mayda kesilgan xamirdan tayyorlanadigan taom.",
      ingredients: "Ot go'shti, xamir, ziravorlar",
    },
  ];

  return (
    <div className="foods-page">
      <div className="title">
        <h1>🍽 O'zbek Milliy Taomlari</h1>
        <p>Eng mazali milliy taomlarni tanlang.</p>
      </div>

      <div className="foods-grid">
        {foods.map((food) => (
          <div className="food-card" key={food.id}>
            <img src={food.image} alt={food.name} />

            <div className="food-info">
              <div className="top">
                <h2>{food.name}</h2>
                <span>{food.rating}</span>
              </div>

              <p>🕒 {food.time}</p>

              <h3>{food.price}</h3>

              <button onClick={() => setSelectedFood(food)}>
                Batafsil →
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedFood && (
        <div
          className="modal"
          onClick={() => setSelectedFood(null)}
        >
          <div
            className="modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedFood.image}
              alt={selectedFood.name}
            />

            <h2>{selectedFood.name}</h2>

            <p>
              <b>⭐ Reyting:</b> {selectedFood.rating}
            </p>

            <p>
              <b>💰 Narxi:</b> {selectedFood.price}
            </p>

            <p>
              <b>🕒 Tayyorlanish vaqti:</b> {selectedFood.time}
            </p>

            <p>
              <b>🥘 Tarkibi:</b>
              <br />
              {selectedFood.ingredients}
            </p>

            <p>
              <b>📖 Taom haqida:</b>
              <br />
              {selectedFood.description}
            </p>

            <div className="modal-buttons">
              <button
                className="confirm"
                onClick={() =>
                  alert(
                    `${selectedFood.name} buyurtmangiz qabul qilindi!`
                  )
                }
              >
                🍽 Buyurtma berish
              </button>

              <button
                className="cancel"
                onClick={() => setSelectedFood(null)}
              >
                ❌ Yopish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Ovqatlanish;

