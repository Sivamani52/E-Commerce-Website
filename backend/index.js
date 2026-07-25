const port=4000;
const express=require('express');
const app=express();

const mongoose=require('mongoose');
const jwt=require('jsonwebtoken');
const multer=require('multer');
const path=require('path');
const cors=require('cors');


app.use(express.json());
app.use(cors());


mongoose.connect("mongodb://localhost:27017/ecommerce")
.then(()=>console.log('mongoose connected successfully'))
.catch((err)=>console.log(err));

app.get('/',(req,res)=>{
     res.send("Server is running successfully!");
});



// storage Engine

const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
          cb(null,'./upload/images');
    },
    filename:(req,file,cb)=>{
          cb(null,`${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`);
    }
})

// create multer object

const upload=multer({storage});

// upload single image

app.post('/upload',upload.single('product'),(req,res)=>
{
      res.json({
        success:true,
        image_url:`http://localhost:${port}/images/${req.file.filename}`
      });
});

// make sure images must be static{public}

app.use('/images',express.static('./upload/images'));

// mongoose schema

const Product=mongoose.model("Product",{
       id:{
            type:Number,
            required:true,
       },
       name:{
            type:String,
            required:true,
       },
       image:{
            type:String,
            required:true,
       },
       category:{
            type:String,
            required:true,
       },
       new_price:{
            type:Number,
            required:true,
       },
       old_price:{
            type:Number,
            required:true,
       },
       
       date:{
            type:Date,
            default:Date.now(),
       },
       available:{
            type:Boolean,
            default:true, 
       }

});


// creating api for uploading image into database

app.post("/listproduct",async(req,res)=>
{

    
      const last_product=await Product.findOne().sort({id:-1});
      const id=last_product ? last_product.id+1 : 1


      const product=new Product({
            id:id,
            name:req.body.name,
            image:req.body.image,
            new_price:req.body.new_price,
            old_price:req.body.old_price,
            category:req.body.category,
         
      });

      console.log(product);
      await product.save();
      console.log("saved");
      res.json({
            success:true,
            name:req.body.name,
      })
})

// creating api for deleting image into database

app.post("/removeproduct",async (req,res)=>
{
      await Product.findOneAndDelete({id:req.body.id});
      console.log('removed');
      res.json({
            success:true,
            message:"Successed removed the product"
      })
})

// showing all products

app.get("/listproducts",async (req,res)=>
{
      let products=await Product.find({});
      console.log("All products fetched");
      res.send(products);
})



app.listen(port,()=>
{
    console.log(`server running on http://localhost:${port}`);
})


