


require("dotenv").config();
const port = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET;

const express = require("express");
const app = express();

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const cors = require("cors");


// ======================================
// Middleware
// ======================================

app.use(express.json());

app.use(cors());


// ======================================
// MongoDB Connection
// ======================================

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("mongoose connected successfully");
  })
  .catch((err) => {
    console.log("MongoDB Error:", err);
  });


// ======================================
// Test Route
// ======================================

app.get("/", (req, res) => {

  res.send("Server is running successfully!");

});


// ======================================
// IMAGE UPLOAD
// ======================================

// Storage Engine

const storage = multer.diskStorage({

  destination: (req, file, cb) => {

    cb(null, "./upload/images");

  },

  filename: (req, file, cb) => {

    cb(
      null,
      `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`
    );

  }

});


// Create Multer Object

const upload = multer({
  storage: storage
});


// Upload Single Image

app.post(
  "/upload",
  upload.single("product"),
  (req, res) => {

    res.json({

      success: true,

      image_url:
        `http://localhost:${port}/images/${req.file.filename}`

    });

  }
);


// Make Images Public

app.use(
  "/images",
  express.static("./upload/images")
);


// ======================================
// PRODUCT SCHEMA
// ======================================

const Product = mongoose.model("Product", {

  id: {
    type: Number,
    required: true
  },

  name: {
    type: String,
    required: true
  },

  image: {
    type: String,
    required: true
  },

  category: {
    type: String,
    required: true
  },

  new_price: {
    type: Number,
    required: true
  },

  old_price: {
    type: Number,
    required: true
  },

  date: {
    type: Date,
    default: Date.now
  },

  available: {
    type: Boolean,
    default: true
  }

});


// ======================================
// USER SCHEMA
// ======================================

const User = mongoose.model("User", {

  name: {

    type: String,

    required: true

  },

  email: {

    type: String,

    required: true,

    unique: true

  },

  password: {

    type: String,

    required: true

  },


  // Cart belongs to the User

  cart: [

    {

      productId: {

        type: Number,

        required: true

      },

      quantity: {

        type: Number,

        default: 1

      }

    }

  ],


  date: {

    type: Date,

    default: Date.now

  }

});


// ======================================
// SIGNUP
// ======================================

app.post("/signup", async (req, res) => {

  try {

    const {
      name,
      email,
      password
    } = req.body;


    // Check all fields

    if (!name || !email || !password) {

      return res.json({

        success: false,

        message:
          "Please provide all fields"

      });

    }


    // Check existing user

    const existingUser =
      await User.findOne({

        email: email

      });


    if (existingUser) {

      return res.json({

        success: false,

        message:
          "User already exists"

      });

    }


    // Hash password

    const hashedPassword =
      await bcrypt.hash(

        password,

        10

      );


    // Create User

    const user =
      new User({

        name: name,

        email: email,

        password:
          hashedPassword,

        cart: []

      });


    // Save User

    await user.save();


    // create jwt token
        const token = jwt.sign(
           { userId: user._id, email: user.email }, 

          JWT_SECRET,

           { expiresIn: "7d" } 

          );


    // Send response

    res.json({

      success: true,

      message:
        "Signup successful",

      token:token,

      user: {

        id: user._id,

        name: user.name,

        email: user.email

      }

    });


  } catch (error) {

    console.log(
      "Signup Error:",
      error
    );


    res.status(500).json({

      success: false,

      message:
        "Server error"

    });

  }

});


// ======================================
// LOGIN
// ======================================

app.post("/login", async (req, res) => {

  try {

    const {
      email,
      password
    } = req.body;


    // Check fields

    if (!email || !password) {

      return res.json({

        success: false,

        message:
          "Please provide email and password"

      });

    }


    // Find User

    const user =
      await User.findOne({

        email: email

      });


    // User doesn't exist

    if (!user) {

      return res.json({

        success: false,

        message:
          "User not found"

      });

    }


    // Compare password

    const passwordMatch =
      await bcrypt.compare(

        password,

        user.password

      );


    // Password incorrect

    if (!passwordMatch) {

      return res.json({

        success: false,

        message:
          "Invalid password"

      });

        

    }

      
    // Create JWT Token 
    const token = jwt.sign(

      { userId: user._id,
        email: user.email
      }, 
        
         JWT_SECRET, 

      { 
          expiresIn: "7d" 
      });


    // Login successful

    res.json({

      success: true,

      message:
        "Login successful",

      token:token,

      user: {

        id: user._id,

        name: user.name,

        email: user.email

      }

    });


  } catch (error) {

    console.log(
      "Login Error:",
      error
    );


    res.status(500).json({

      success: false,

      message:
        "Server error"

    });

  }

});


// ======================================
// ADD PRODUCT
// ======================================

app.post(
  "/addproduct",
  async (req, res) => {

    try {

      // Find last product

      const last_product =
        await Product
          .findOne()
          .sort({ id: -1 });


      // Generate new ID

      const id =
        last_product
          ? last_product.id + 1
          : 1;


      // Create Product

      const product =
        new Product({

          id: id,

          name:
            req.body.name,

          image:
            req.body.image,

          new_price:
            req.body.new_price,

          old_price:
            req.body.old_price,

          category:
            req.body.category

        });


      // Save Product

      await product.save();


      console.log(
        "Product saved"
      );


      res.json({

        success: true,

        name:
          req.body.name

      });


    } catch (error) {

      console.log(
        "Add Product Error:",
        error
      );


      res.status(500).json({

        success: false,

        message:
          "Failed to add product"

      });

    }

  }
);


// ======================================
// REMOVE PRODUCT
// ======================================

app.post(
  "/removeproduct",
  async (req, res) => {

    try {

      await Product.findOneAndDelete({

        id: req.body.id

      });


      console.log(
        "Product removed"
      );


      res.json({

        success: true,

        message:
          "Product removed successfully"

      });


    } catch (error) {

      console.log(
        "Remove Product Error:",
        error
      );


      res.status(500).json({

        success: false,

        message:
          "Failed to remove product"

      });

    }

  }
);


// ======================================
// GET ALL PRODUCTS
// ======================================

app.get(
  "/listproducts",
  async (req, res) => {

    try {

      const products =
        await Product.find({});


      console.log(
        "All products fetched"
      );


      res.json(products);


    } catch (error) {

      console.log(
        "List Products Error:",
        error
      );


      res.status(500).json({

        success: false,

        message:
          "Failed to fetch products"

      });

    }

  }
);







// ======================================
// START SERVER
// ======================================

app.listen(
  port,
  () => {

    console.log(

      `Server running on http://localhost:${port}`

    );

  }
);

