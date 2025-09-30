
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const app = express();
const port = 3000;

app.use(express.json());

app.use(bodyParser.urlencoded({ extended: true }));

// MongoDB connection
mongoose.connect("mongodb://localhost:27017/Book_Store", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.error("MongoDB connection error:", err));


const User = mongoose.model("users", {
    user_name: String,
    user_email: String,
    Password: String,
    age: Number,
    books_bought_amount: {
        type: Number,
        default: 0
    },
    role: String
});
// Route to handle form submission
app.post("/submit", async (req, res) => {
    try {
        const { user_name, user_email, Password, age, role } = req.body;

        const user = new User({ user_name, user_email, Password, age, role });
        await user.save();

        res.send("Data saved successfully!");
    } catch (err) {
        res.status(500).send("Error saving data: " + err.message);
    }
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});

function showLoginForm() {
    document.getElementById("register_form").style.display = "none";
    document.getElementById("login_form").style.display = "block";
}

function showRegisterForm() {
    document.getElementById("login_form").style.display = "none";
    document.getElementById("register_form").style.display = "block";
}
// const User = mongoose.model("User", { name: String });

// async function run() {
//   const user = new User({ name: "Alice" });
//   await user.save();
//   console.log("User saved!");
// }

// run();
