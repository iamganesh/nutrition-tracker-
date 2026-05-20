import React, { useState, useEffect } from "react";
import axios from "axios";
import BarcodeScanner from "./BarcodeScanner";

function App() {

  const [food, setFood] = useState("");
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState("");
  const [meals, setMeals] = useState([]);

  const searchFood = async () => {

    try {

      const response = await axios.get(
        `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${food}&search_simple=1&json=1`
      );

      const validProducts = response.data.products.filter(
        item =>
          item.product_name &&
          item.nutriments &&
          item.nutriments["energy-kcal_100g"]
      );

      if (validProducts.length === 0) {

        alert("Food not found");
        return;

      }

      const product = validProducts[0];

      setResult({
        name: food.charAt(0).toUpperCase() + food.slice(1),
        calories: product.nutriments["energy-kcal_100g"] || 0,
        protein: product.nutriments.proteins_100g || 0,
        fats: product.nutriments.fat_100g || 0
      });

      setMessage("");

    } catch (error) {

      alert("Food not found");

    }

  };

  const saveMeal = async () => {

    try {

      await axios.post(
        "http://localhost:5000/save",
        result
      );

      setMessage("Meal Saved Successfully");

      fetchMeals();

    } catch (error) {

      setMessage("Error Saving Meal");

    }

  };

  const fetchMeals = async () => {

    try {

      const response = await axios.get(
        "http://localhost:5000/meals"
      );

      setMeals(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  const deleteMeal = (index) => {

    const updatedMeals = meals.filter(
      (_, i) => i !== index
    );

    setMeals(updatedMeals);

  };

  useEffect(() => {

    fetchMeals();

  }, []);

  return (

    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#121212",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px"
      }}
    >

      <div
        style={{
          width: "700px",
          backgroundColor: "#1e1e1e",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0px 0px 20px rgba(0,0,0,0.5)"
        }}
      >

        <h1
          style={{
            textAlign: "center",
            color: "#00ff99",
            marginBottom: "30px"
          }}
        >
          Smart Nutrition Tracker
        </h1>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px"
          }}
        >

          <input
            type="text"
            placeholder="Enter food name"
            value={food}
            onChange={(e) => setFood(e.target.value)}
            style={{
              padding: "12px",
              width: "300px",
              borderRadius: "8px",
              border: "none",
              fontSize: "16px"
            }}
          />

          <button
            onClick={searchFood}
            style={{
              padding: "12px 20px",
              backgroundColor: "#00ff99",
              border: "none",
              borderRadius: "8px",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            Search
          </button>

        </div>

        {result && (

          <div
            style={{
              marginTop: "30px",
              backgroundColor: "#2c2c2c",
              padding: "20px",
              borderRadius: "10px"
            }}
          >

            <h2 style={{ color: "#00ff99" }}>
              {result.name}
            </h2>

            <p>🔥 Calories: {result.calories}</p>

            <p>💪 Protein: {result.protein} g</p>

            <p>🥑 Fats: {result.fats} g</p>

            <button
              onClick={saveMeal}
              style={{
                marginTop: "10px",
                padding: "10px 20px",
                backgroundColor: "#ff9800",
                border: "none",
                borderRadius: "8px",
                fontWeight: "bold",
                cursor: "pointer"
              }}
            >
              Save Meal
            </button>

            <p style={{ marginTop: "10px", color: "#00ff99" }}>
              {message}
            </p>

          </div>

        )}

        <h2
          style={{
            marginTop: "40px",
            color: "#00ff99"
          }}
        >
          Meal History
        </h2>

        {meals.map((meal, index) => (

          <div
            key={index}
            style={{
              backgroundColor: "#2c2c2c",
              padding: "15px",
              marginTop: "15px",
              borderRadius: "10px"
            }}
          >

            <h3>{meal.name}</h3>

            <p>🔥 Calories: {meal.calories}</p>

            <p>💪 Protein: {meal.protein} g</p>

            <p>🥑 Fats: {meal.fats} g</p>

            <button
              onClick={() => deleteMeal(index)}
              style={{
                marginTop: "10px",
                padding: "8px 15px",
                backgroundColor: "red",
                border: "none",
                borderRadius: "8px",
                color: "white",
                cursor: "pointer"
              }}
            >
              Delete
            </button>

          </div>

        ))}

        <div style={{ marginTop: "40px" }}>
          <BarcodeScanner />
        </div>

      </div>

    </div>

  );

}

export default App;