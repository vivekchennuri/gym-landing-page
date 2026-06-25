import { useState } from "react";

function DietPlanner() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [age, setAge] = useState("");
  const [goal, setGoal] = useState("muscle");
  const [dietType, setDietType] = useState("veg");

  const [bmi, setBmi] = useState(null);
  const [bmiStatus, setBmiStatus] = useState("");
  const [plan, setPlan] = useState(null);

  const generatePlan = () => {
    if (!weight || !height || !age) {
      alert("Please enter Weight, Height and Age");
      return;
    }

    const bmiValue =
      Number(weight) /
      ((Number(height) / 100) * (Number(height) / 100));

    setBmi(bmiValue.toFixed(1));

    let status = "";

    if (bmiValue < 18.5) {
      status = "Underweight";
    } else if (bmiValue < 25) {
      status = "Normal Weight";
    } else if (bmiValue < 30) {
      status = "Overweight";
    } else {
      status = "Obese";
    }

    setBmiStatus(status);

    let mealPlan = "";
    let workoutPlan = "";

    // Vegetarian Muscle Gain
    if (dietType === "veg" && goal === "muscle") {
      mealPlan = `
Breakfast
• 100g Oats
• 250ml Milk
• 1 Banana

Lunch
• 150g Paneer
• 200g Rice
• Salad

Dinner
• 100g Soya Chunks
• 2 Chapati
• Vegetables
`;

      workoutPlan = `
Push Day
• Bench Press
• Shoulder Press
• Tricep Pushdown

Pull Day
• Pull Ups
• Lat Pulldown
• Bicep Curl

Leg Day
• Squats
• Leg Press
• Lunges
`;
    }

    // Vegetarian Fat Loss
    if (dietType === "veg" && goal === "fatloss") {
      mealPlan = `
Breakfast
• 50g Oats
• Green Tea

Lunch
• 100g Paneer
• Salad

Dinner
• Vegetable Soup
• 2 Chapati
`;

      workoutPlan = `
Fat Loss Routine
• 20 Min Cardio
• Burpees
• Mountain Climbers
• Jump Squats
`;
    }

    // Vegetarian Maintenance
    if (dietType === "veg" && goal === "maintenance") {
      mealPlan = `
Breakfast
• Oats
• Milk

Lunch
• Paneer
• Rice

Dinner
• Chapati
• Vegetables
`;

      workoutPlan = `
Maintenance Workout
• Pushups
• Pullups
• Squats
• Walking
`;
    }

    // Non-Veg Muscle Gain
    if (dietType === "nonveg" && goal === "muscle") {
      mealPlan = `
Breakfast
• 4 Eggs
• Oats
• Banana

Lunch
• 200g Chicken
• Rice
• Salad

Dinner
• Fish
• Vegetables
`;

      workoutPlan = `
Push Day
• Bench Press
• Incline Press
• Shoulder Press

Pull Day
• Barbell Row
• Pull Ups
• Bicep Curl

Leg Day
• Squats
• Lunges
• Leg Press
`;
    }

    // Non-Veg Fat Loss
    if (dietType === "nonveg" && goal === "fatloss") {
      mealPlan = `
Breakfast
• Egg Whites
• Black Coffee

Lunch
• Chicken Breast
• Salad

Dinner
• Grilled Fish
• Vegetables
`;

      workoutPlan = `
HIIT Workout
• Jump Rope
• Burpees
• Pushups
• Mountain Climbers
`;
    }

    // Non-Veg Maintenance
    if (dietType === "nonveg" && goal === "maintenance") {
      mealPlan = `
Breakfast
• Eggs
• Toast

Lunch
• Chicken
• Rice

Dinner
• Fish
• Vegetables
`;

      workoutPlan = `
Maintenance Routine
• Pushups
• Pullups
• Squats
• Jogging
`;
    }

    setPlan({
      mealPlan,
      workoutPlan,
    });
  };

  return (
    <div className="min-h-screen bg-black text-white px-4 py-10">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-4xl font-bold text-center mb-8">
          Smart Fitness Planner
        </h1>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            type="number"
            placeholder="Weight (kg)"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
          />

          <input
            type="number"
            placeholder="Height (cm)"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
          />

          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
          />

          <select
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"
          >
            <option value="muscle">Muscle Gain</option>
            <option value="fatloss">Fat Loss</option>
            <option value="maintenance">Maintenance</option>
          </select>

          <select
            value={dietType}
            onChange={(e) => setDietType(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white md:col-span-2"
          >
            <option value="veg">Vegetarian</option>
            <option value="nonveg">Non-Vegetarian</option>
          </select>
        </div>

        <button
          onClick={generatePlan}
          className="w-full mt-6 bg-red-500 hover:bg-red-600 py-3 rounded-lg font-semibold"
        >
          Generate Plan
        </button>

        {bmi && (
          <div className="mt-8 bg-gray-900 p-5 rounded-lg text-center">
            <h2 className="text-3xl font-bold">
              BMI: {bmi}
            </h2>

            <p className="text-red-500 font-semibold mt-2">
              {bmiStatus}
            </p>
          </div>
        )}

        {plan && (
          <div className="grid md:grid-cols-2 gap-6 mt-6">

            <div className="bg-gray-900 p-6 rounded-lg">
              <h2 className="text-2xl font-bold mb-4 text-green-400">
                Meal Plan
              </h2>

              <pre className="whitespace-pre-wrap text-sm">
                {plan.mealPlan}
              </pre>
            </div>

            <div className="bg-gray-900 p-6 rounded-lg">
              <h2 className="text-2xl font-bold mb-4 text-yellow-400">
                Workout Plan
              </h2>

              <pre className="whitespace-pre-wrap text-sm">
                {plan.workoutPlan}
              </pre>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default DietPlanner;