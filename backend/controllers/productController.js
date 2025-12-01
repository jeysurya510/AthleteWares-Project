const Product = require('../models/Product')


//create to product
const createProduct = async(req,res)=>{
     try{

          const product = await Product.create(req.body);

          return await res.status(201).json({
               success:true,
               message:'Product create successfully',
               data:product,
          })

     }catch(err){
          console.log(err.message)
           return await res.status(500).json({success:false,message:'Server Error'})
     }
}

//get all product to filter
const getAllProduct = async(req,res)=>{
     try{
     const{
     keyword,
      category,
      subCategory,
      colors,
      sizes,
      minPrice,
      maxPrice,
      tags,
      featured,
      active,
      bulkOrder,
      sort,
      page=1,
      limit=12,
     } = req.query;

     let query = {};

     if(keyword){
          query.$text = {$search:keyword}
     }
     if(category){
          query.category = category
     }
     if(subCategory){
          query.subCategory = subCategory
     }

      if (sizes) query.sizes = { $in: sizes.split(",") };
     if(colors){
          query.colors = {$in:colors.split(",")}
     }
     if(tags){
          query.tags = {$in:tags.split(",")}
     }
     if(featured!==undefined){
          query.featured = featured==='true'
     }
     if(active!==undefined){
        query.active = active=='true'
     }else{
          query.active = true
     }
     if(bulkOrder!==undefined){
          query.bulkOrder = bulkOrder==='true'
     }

     if(minPrice||maxPrice){
           query.price = {}
           if(minPrice){
               query.price.$gte = Number(minPrice) 
           }
           if(maxPrice){
               query.price.$lte = Number(maxPrice)
           }
     }

    //sorting systems
    let sortSystem = {createAt:-1}; //newested current Product
    if(sort==='price-low-high'){
     sortSystem = {price:1}
    }
    if(sort==='price-high-low'){
     sortSystem={price:-1}
    }
    if(sort==='name'){
     sortSystem={name:1}
    }
    if(sort==='name-desc'){
     sortSystem={name:-1}
    }

    //pages
    const pagesNumber =Math.max(1,Number(page));
    const pageSize =Math.min(50,Number(limit)) ;
    const skipage = (pagesNumber-1)*pageSize

    //find to product

    const products = await Product.find(query)
    .sort(sortSystem)
    .skip(skipage)
    .limit(pageSize)
    .lean({virtuals: true})

    
    const total = await Product.countDocuments(query)

    return await res.status(200).json({
       success:true,
       message:'Successfully fetch all product',
       data:products,
       productCount:total,
    })


     }catch(err){
          console.log(err.message)
          return await res.status(500).json({
               success:false,
               message:'Error fetching products',
               error:err.message
          })
     }


}

//get to one product

const getProduct = async(req,res)=>{
     try{
     const {id} = req.params;

     const oneProduct = await Product.findById(id);

     if(!oneProduct){
          return await res.status(404).json({
               success:false,
               message:'Prodcut Not Found'
          })
     }

     if(!oneProduct.active){
          return await res.status(404).json({
               success:false,
               message:'Product is not active'
          })
     }

     return await res.status(200).json({
          success:true,
          message:'Product get successfully',
          data:oneProduct
     })
     }catch(err){
          console.log(err.message)
          return await res.status(500).json({
               success:false,
               message:'Error fetching product',
               error:err.message
          })
     }

}

//update product

const updateProduct = async(req,res)=>{

     try{
     const {id} = req.params;

     const singleUpdateProduct = await Product.findByIdAndUpdate(id,req.body,{
         new:true,
         runValidators: true
     })

     if(!singleUpdateProduct){
          return await res.status(404).json({
               success:true,
               message:'Product Not Found'
          })
     }

     return await res.status(200).json({
          success:false,
          message:'prodcut update successfully',
          data:singleUpdateProduct
     })
     }catch(err){
          console.log(err.message)
          return await res.status(500).json({
               success:false,
               message:'Error product not update'
          })
     }


}

//detele single prodct

const deteleProduct = async(req,res)=>{
     try{
 
          const {id} = req.params;
     
     const delProduct = await Product.findByIdAndUpdate(id)

     if(!delProduct){
          return res.status(404).json({
               success:false,
               message:'Product Not found'
          })
     }



     }catch(err){
          console.log(err.message)
          return await res.status(500).json({
               success:false,
               message:'Error product not delete'
          })
     }
}

//update product status

const updateProductStatus = async(req,res)=>{
     try{
     const {id} = req.params;

     const {featured,active} = req.body;

     let updateStatus = {};

     if(featured!==undefined) updateStatus.featured=featured
     if(active!==undefined) updateStatus.active=active
 
     const updateProStatus = await Product.findByIdAndUpdate(id,updateStatus,{new:true})

     if(!updateProStatus) return await res.status(404).json({success:false,message:'Product Not found'})
    
     return await res.status(200).json({
          success:true,
          message:'Product feature and active update successfully',
          data:updateProStatus
     })

     }catch(err){
          console.log(err.message)
          return await res.status(500).json({
               success:false,
               message:'Error updating product status',
               error:err.message
          })
     }
    

}

//get featured product

const getFeaturedProduct = async(req,res)=>{

     try{
     const {limit = 8 } = req.query;

     const showFeatureProduct = await Product.find({featured:true,active:true})
     .sort({createdAt:-1})
     .limit(Number(limit))
     .lean({virtuals:true})

     return await res.status(200).json({
          success:true,
          message:'Show feature Products',
          data:showFeatureProduct,
          count:showFeatureProduct.length
     })

     }
     
     catch(err){
          console.log(err.message)
          return await res.status(500).json({
               success:false,
               message: "Error fetching featured products",
               error:err.message
          })
     }

}

//get category to product

const getCategory = async(req,res)=>{

     try{
     const {category} = req.params
     const {subCategory,limit=20} = req.query

     let query = {
          category,
          active:true
     }

     if(subCategory) query.subCategory = subCategory

     const showCategory = await Product
     .find(query)
     .limit(limit)
     .sort({createdAt:-1})
     .lean({virtuals:true})

     return await res.status(200).json({
          success:true,
          data:showCategory,
          count:showCategory.length,
          category,
          subCategory,
     })

     }catch(err){
          console.log(err.message)
          return await res.status(500).json({
                success:false,
                 message: "Error fetching category products",
                error: err.message
          })
     }

}
//show to  subcategory

const getCategoryAndsubCategory = async(req,res)=>{

     try{
     const {category,subCategory} = req.params
     const {limit=20} = req.query

     let query ={
          category,
          subCategory,
          active:true
     }

     const showCategoryAndsub = await Product.find(query).sort({createdAt:-1}).limit(limit).lean({virtuals:true});

    return res.status(200).json({
      success: true,
      category,
      subCategory,
      count: showCategoryAndsub.length,
      data: showCategoryAndsub
    });

     }catch(err){
          console.log(err.message)
          return res.status(500).json({
               success:false,
                message: "Error fetching subcategory products",
                error: err.message
          })
     }
}

//bulk order

const getBulkOrder = async(req,res)=>{
     try{

          const {products} = req.body

          if(!Array.isArray(products)||products.length===0){
               return res.status(400).json({
                    success:false,
                    message: "Products array is required"
               })
          }

    const updateOperations = products.map(product => ({
      updateOne: {
        filter: { _id: product.id },
        update: { $set: { stock: product.stock } }
      }
    }))

    const result = await Product.bulkWrite(updateOperations)

        return await res.status(200).json({
      success: true,
      message: "Stock updated successfully",
      data: {
        matched: result.matchedCount,
        modified: result.modifiedCount
      }
    });



     }catch(err){
          console.log(err.message)
          return await res.status(500).json({
               success:false,
               message: "Error updating stock",
               error: err.message
          })
     }
}

module.exports = {createProduct,createProduct,updateProduct,deteleProduct,getAllProduct,getProduct,getBulkOrder,getCategoryAndsubCategory,getFeaturedProduct,getCategory,updateProductStatus}
