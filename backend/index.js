require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const cors = require("cors");
const fs = require("fs");

// ======================================
// CONFIGURATION
// ======================================

const app = express();

const port = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET;
const MONGO_URI = process.env.MONGO_URI;

// Check required environment variables
if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is missing in .env file");
}

if (!MONGO_URI) {
  throw new Error("MONGO_URI is missing in .env file");
}


// ======================================
// MIDDLEWARE
// ======================================

app.use(express.json());

app.use(cors());


// ======================================
// MONGODB CONNECTION
// ======================================

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((error) => {
    console.log("MongoDB connection error:", error);
  });


// ======================================
// TEST ROUTE
// ======================================

app.get("/", (req, res) => {
  res.send("Server is running successfully!");
});


// ======================================
// IMAGE UPLOAD
// ======================================

// Create upload directory if it doesn't exist

const uploadDirectory = path.join(
  __dirname,
  "upload",
  "images"
);

if (!fs.existsSync(uploadDirectory)) {
  fs.mkdirSync(uploadDirectory, {
    recursive: true
  });
}


// ======================================
// MULTER STORAGE ENGINE
// ======================================

const storage = multer.diskStorage({

  destination: (req, file, cb) => {
    cb(null, uploadDirectory);
  },

  filename: (req, file, cb) => {

    const uniqueName =
      `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`;

    cb(null, uniqueName);
  }

});


// ======================================
// MULTER UPLOAD
// ======================================

const upload = multer({
  storage: storage,

  limits: {
    fileSize: 5 * 1024 * 1024 // 5 MB
  },

  fileFilter: (req, file, cb) => {

    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp"
    ];

    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(
        new Error(
          "Only JPG, JPEG, PNG and WEBP images are allowed"
        )
      );
    }

  }

});


// ======================================
// UPLOAD SINGLE IMAGE
// ======================================

app.post(
  "/upload",
  upload.single("product"),
  (req, res) => {

    try {

      if (!req.file) {

        return res.status(400).json({
          success: false,
          message: "No image uploaded"
        });

      }

      res.json({

        success: true,

        image_url:
          `http://localhost:${port}/images/${req.file.filename}`

      });

    } catch (error) {

      console.log(
        "Image upload error:",
        error
      );

      res.status(500).json({

        success: false,

        message:
          "Image upload failed"

      });

    }

  }
);


// ======================================
// MAKE IMAGES PUBLIC
// ======================================

app.use(
  "/images",
  express.static(uploadDirectory)
);


// ======================================
// PRODUCT SCHEMA
// ======================================

const Product = mongoose.model(
  "Product",
  {

    id: {
      type: Number,
      required: true,
      unique: true
    },

    name: {
      type: String,
      required: true,
      trim: true
    },

    image: {
      type: String,
      required: true
    },

    category: {
      type: String,
      required: true,
      trim: true
    },

    new_price: {
      type: Number,
      required: true,
      min: 0
    },

    old_price: {
      type: Number,
      required: true,
      min: 0
    },

    date: {
      type: Date,
      default: Date.now
    },

    available: {
      type: Boolean,
      default: true
    }

  }
);


// ======================================
// USER SCHEMA
// ======================================

const User = mongoose.model(
  "User",
  {

    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true
    },

    // User Cart

    cart: [

      {

        productId: {
          type: Number,
          required: true
        },

        quantity: {
          type: Number,
          default: 1,
          min: 1
        }

      }

    ],

    date: {
      type: Date,
      default: Date.now
    }

  }
);


// ======================================
// SIGNUP
// ======================================

app.post(
  "/signup",
  async (req, res) => {

    try {

      const {
        name,
        email,
        password
      } = req.body;


      // Check fields

      if (
        !name ||
        !email ||
        !password
      ) {

        return res.status(400).json({

          success: false,

          message:
            "Please provide name, email and password"

        });

      }


      // Check password length

      if (password.length < 6) {

        return res.status(400).json({

          success: false,

          message:
            "Password must be at least 6 characters"

        });

      }


      // Normalize email

      const normalizedEmail =
        email.toLowerCase().trim();


      // Check existing user

      const existingUser =
        await User.findOne({

          email:
            normalizedEmail

        });


      if (existingUser) {

        return res.status(409).json({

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


      // Create user

      const user =
        new User({

          name:
            name.trim(),

          email:
            normalizedEmail,

          password:
            hashedPassword,

          cart: []

        });


      // Save user

      await user.save();


      // Create JWT token

      const token =
        jwt.sign(

          {
            userId:
              user._id.toString(),

            email:
              user.email
          },

          JWT_SECRET,

          {
            expiresIn:
              "7d"
          }

        );


      // Response

      res.status(201).json({

        success: true,

        message:
          "Signup successful",

        token:

          token,

        user: {

          id:
            user._id,

          name:
            user.name,

          email:
            user.email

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

  }
);


// ======================================
// LOGIN
// ======================================

app.post(
  "/login",
  async (req, res) => {

    try {

      const {
        email,
        password
      } = req.body;


      // Check fields

      if (
        !email ||
        !password
      ) {

        return res.status(400).json({

          success: false,

          message:
            "Please provide email and password"

        });

      }


      // Normalize email

      const normalizedEmail =
        email.toLowerCase().trim();


      // Find user

      const user =
        await User.findOne({

          email:
            normalizedEmail

        });


      // User not found

      if (!user) {

        return res.status(401).json({

          success: false,

          message:
            "Invalid email or password"

        });

      }


      // Compare password

      const passwordMatch =
        await bcrypt.compare(

          password,

          user.password

        );


      // Wrong password

      if (!passwordMatch) {

        return res.status(401).json({

          success: false,

          message:
            "Invalid email or password"

        });

      }


      // Create JWT token

      const token =
        jwt.sign(

          {

            userId:
              user._id.toString(),

            email:
              user.email

          },

          JWT_SECRET,

          {

            expiresIn:
              "7d"

          }

        );


      // Successful login

      res.json({

        success: true,

        message:
          "Login successful",

        token:
          token,

        user: {

          id:
            user._id,

          name:
            user.name,

          email:
            user.email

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

  }
);


// ======================================
// JWT MIDDLEWARE
// ======================================

const fetchUser =
  async (req, res, next) => {

    try {

      // Get Authorization header

      const authHeader =
        req.header("Authorization");


      // Check Authorization header

      if (!authHeader) {

        return res.status(401).json({

          success: false,

          message:
            "Please login first"

        });

      }


      // Check Bearer token

      if (
        !authHeader.startsWith("Bearer ")
      ) {

        return res.status(401).json({

          success: false,

          message:
            "Invalid authorization format"

        });

      }


      // Extract token

      const token =
        authHeader
          .replace("Bearer ", "")
          .trim();


      // Check token

      if (!token) {

        return res.status(401).json({

          success: false,

          message:
            "Please login first"

        });

      }


      // Verify JWT token

      // IMPORTANT:
      // Use the SAME JWT_SECRET used during login/signup

      const decoded =
        jwt.verify(

          token,

          JWT_SECRET

        );


      // Store user ID

      req.userId =
        decoded.userId;


      // Continue

      next();


    } catch (error) {

      console.log(
        "JWT Error:",
        error.message
      );


      return res.status(401).json({

        success: false,

        message:
          "Invalid or expired token"

      });

    }

  };


// ======================================
// ADD TO CART
// ======================================

app.post(
  "/addtocart",
  fetchUser,
  async (req, res) => {

    try {

      // Convert product ID to number

      const productId =
        Number(req.body.productId);


      // Validate product ID

      if (
        !Number.isInteger(productId) ||
        productId <= 0
      ) {

        return res.status(400).json({

          success: false,

          message:
            "Invalid product ID"

        });

      }


      // Check product exists

      const product =
        await Product.findOne({

          id:
            productId

        });


      if (!product) {

        return res.status(404).json({

          success: false,

          message:
            "Product not found"

        });

      }


      // Find logged-in user

      const user =
        await User.findById(

          req.userId

        );


      if (!user) {

        return res.status(404).json({

          success: false,

          message:
            "User not found"

        });

      }


      // Check if product already exists

      const cartItem =
        user.cart.find(

          (item) =>
            item.productId === productId

        );


      if (cartItem) {

        // Increase quantity

        cartItem.quantity += 1;

      } else {

        // Add new product

        user.cart.push({

          productId:
            productId,

          quantity:
            1

        });

      }


      // Save user

      await user.save();


      // Send response

      res.json({

        success: true,

        message:
          "Product added to cart",

        cart:
          user.cart

      });


    } catch (error) {

      console.log(
        "Add to cart error:",
        error
      );


      res.status(500).json({

        success: false,

        message:
          "Server error"

      });

    }

  }
);


// ======================================
// REMOVE FROM CART
// ======================================

app.post(
  "/removefromcart",
  fetchUser,
  async (req, res) => {

    try {

      // Convert product ID to number

      const productId =
        Number(req.body.productId);


      // Validate product ID

      if (
        !Number.isInteger(productId) ||
        productId <= 0
      ) {

        return res.status(400).json({

          success: false,

          message:
            "Invalid product ID"

        });

      }


      // Find logged-in user

      const user =
        await User.findById(

          req.userId

        );


      if (!user) {

        return res.status(404).json({

          success: false,

          message:
            "User not found"

        });

      }


      // Find cart item

      const cartItem =
        user.cart.find(

          (item) =>
            item.productId === productId

        );


      // Product not in cart

      if (!cartItem) {

        return res.status(404).json({

          success: false,

          message:
            "Product not found in cart"

        });

      }


      // Decrease quantity

      if (
        cartItem.quantity > 1
      ) {

        cartItem.quantity -= 1;

      } else {

        // Remove product

        user.cart =
          user.cart.filter(

            (item) =>
              item.productId !== productId

          );

      }


      // Save user

      await user.save();


      // Response

      res.json({

        success: true,

        message:
          "Product removed from cart",

        cart:
          user.cart

      });


    } catch (error) {

      console.log(
        "Remove cart error:",
        error
      );


      res.status(500).json({

        success: false,

        message:
          "Server error"

      });

    }

  }
);


// ======================================
// GET USER CART
// ======================================

app.get(
  "/getcart",
  fetchUser,
  async (req, res) => {

    try {

      const user =
        await User.findById(

          req.userId

        );


      if (!user) {

        return res.status(404).json({

          success: false,

          message:
            "User not found"

        });

      }


      res.json({

        success: true,

        cart:
          user.cart

      });


    } catch (error) {

      console.log(
        "Get cart error:",
        error
      );


      res.status(500).json({

        success: false,

        message:
          "Server error"

      });

    }

  }
);


// ======================================
// ADD PRODUCT
// ======================================

app.post(
  "/addproduct",
  async (req, res) => {

    try {

      const {
        name,
        image,
        new_price,
        old_price,
        category
      } = req.body;


      // Validate fields

      if (
        !name ||
        !image ||
        new_price === undefined ||
        old_price === undefined ||
        !category
      ) {

        return res.status(400).json({

          success: false,

          message:
            "Please provide all product fields"

        });

      }


      // Validate prices

      const newPrice =
        Number(new_price);

      const oldPrice =
        Number(old_price);


      if (
        isNaN(newPrice) ||
        isNaN(oldPrice) ||
        newPrice < 0 ||
        oldPrice < 0
      ) {

        return res.status(400).json({

          success: false,

          message:
            "Invalid product price"

        });

      }


      // Find last product

      const lastProduct =
        await Product
          .findOne()
          .sort({
            id: -1
          });


      // Generate new ID

      const id =
        lastProduct
          ? lastProduct.id + 1
          : 1;


      // Create product

      const product =
        new Product({

          id:
            id,

          name:
            name.trim(),

          image:
            image,

          new_price:
            newPrice,

          old_price:
            oldPrice,

          category:
            category.trim(),

          available:
            true

        });


      // Save product

      await product.save();


      console.log(
        "Product saved successfully"
      );


      // Response

      res.status(201).json({

        success: true,

        message:
          "Product added successfully",

        product:
          product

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

      const productId =
        Number(req.body.id);


      // Validate ID

      if (
        !Number.isInteger(productId) ||
        productId <= 0
      ) {

        return res.status(400).json({

          success: false,

          message:
            "Invalid product ID"

        });

      }


      // Find and delete product

      const deletedProduct =
        await Product.findOneAndDelete({

          id:
            productId

        });


      // Product not found

      if (!deletedProduct) {

        return res.status(404).json({

          success: false,

          message:
            "Product not found"

        });

      }


      console.log(
        "Product removed successfully"
      );


      // Response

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
// ERROR HANDLER FOR MULTER
// ======================================

app.use(
  (error, req, res, next) => {

    if (
      error instanceof multer.MulterError
    ) {

      return res.status(400).json({

        success: false,

        message:
          error.message

      });

    }


    if (error) {

      return res.status(400).json({

        success: false,

        message:
          error.message

      });

    }


    next();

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