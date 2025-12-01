const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
     //basic product details
     name:{
          type:String,
          required:[true,'name is Required'],
          trim:true,
          maxLength:[100,'Product name cannot exceed 100 characters']
     },
     description:{
          type:String,
          required:[true,'description is Required'],
          maxLength:[200,'Product name cannot exceed 200 characters'],
     },

     //princing
     price:{
       type:Number,
       required:[true,'please enter a price'],
       min:[0,'Price cannot be negative']

     },
     discountPrice:{
       type:Number,
       required:[true,'please enter a discountPrice'],
       min:[0,'Price cannot be negative']  
     },

     //category

     category:{
       type:String,
       required:[true,'Category is Required'],
       enum:['men','women','kids','bulk-order']
     },
     subCategory:{
          type:String,
          required:[true,'Sub-category is required']
     },

    //images 

     images: [{
     url: String,
     public_id: String
     }],

     //size and color
     
     sizes: [{
     type: String,
     enum: ['XS', 'S', 'M', 'L', 'XL', 'XXL','XXXL','4XL','5XL'],
     }],


     colors: [{
     type: String
     }],

     //stock and status
     stock:{
          type:String,
          default:0,
          min:[0,'stack connot be negative'],
     },
     featured:{
          type:Boolean,
          default:false,
     },
     active:{
      type:Boolean,
      default:true,
     },
     bulkOrder:{
          type:Boolean,
          default:false
     },

     //tags for seo

     tags:[
          {
               type:String,
          }
     ]

},{timestamps:true})

//product to discount

productSchema.virtual('discountPrecentage').get(function(){
     if(this.discountPrice&&this.price){
          return Math.round(((this.price-this.discountPrice)/this.price)*100);

     }
     return 0;
})

//finalPrice
productSchema.virtual('finalPrice').get(function(){
     return this.discountPrice||this.price
})

productSchema.index({name:'text',description:'text'});

module.exports = mongoose.model('Product',productSchema);