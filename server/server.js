const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(
  "mongodb+srv://ganeshkolakanuru_db_user:YoyDII24wNqnB5CL@cluster0.qhgueyo.mongodb.net/nutrition?retryWrites=true&w=majority"
)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

const MealSchema = new mongoose.Schema({
  name: String,
  calories: Number,
  protein: Number,
  fats: Number
});

const Meal = mongoose.model("Meal", MealSchema);

app.get("/", (req, res) => {
  res.send("Backend Running Successfully");
});

app.post("/save", async (req, res) => {

  try {

    const meal = new Meal(req.body);

    await meal.save();

    res.json({
      message: "Meal Saved"
    });

  } catch (error) {

    res.status(500).json({
      message: "Error"
    });

  }

});

app.get("/meals", async (req, res) => {

  try {

    const meals = await Meal.find();

    res.json(meals);

  } catch (error) {

    res.status(500).json({
      message: "Error"
    });

  }

});

app.delete("/delete/:id", async (req, res) => {

  try {

    await Meal.findByIdAndDelete(req.params.id);

    res.json({
      message: "Meal Deleted"
    });

  } catch (error) {

    res.status(500).json({
      message: "Delete Error"
    });

  }

});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});