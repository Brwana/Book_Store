
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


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
app.post("/register", async (req, res) => {
    try {
        const { user_name, user_email, Password, age, role } = req.body;

        const hashedPassword = await bcrypt.hash(Password, 10);

        const user = new User({ user_name, user_email, Password: hashedPassword, age, role });
        await user.save();

        res.send("Data saved successfully!");
    } catch (err) {
        res.status(500).send("Error saving data: " + err.message);
    }
});

const JWT_SECRET = "mykey";
app.post("/login", async (req, res) => {
    try {
        const { user_email, Password } = req.body;

        //Check if user exists
        const user = await User.findOne({ user_email });
        if (!user) {
            return res.status(400).json({ error: "User not found" });
        }

        //Compare passwords
        const isMatch = await bcrypt.compare(Password, user.Password);
        if (!isMatch) {
            return res.status(401).json({ error: "Invalid password" });
        }

        //Generate JWT
        const token = jwt.sign(
            { id: user._id, user_email: user.user_email },
            JWT_SECRET,
            { expiresIn: "1h" }
        );

        //Send success response
        res.json({
            message: "Login successful",
            token
        });

    } catch (err) {
        console.error("Login error:", err);
        res.status(500).json({ error: "Server error" });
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

