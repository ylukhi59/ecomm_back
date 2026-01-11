// const Product = require('../Modules/Product');
// const uploadOnCloudinary = require('../Middleware/Cloudinary');



// const AddProductWithPhotos = async (req, res) => {
//   try {
//     const { Photo = [], hoverImage = [] } = req.files;

//     // Upload main photos
//     const uploadedPhotos = await Promise.all(
//       Photo.map(file => uploadOnCloudinary(file.path))
//     );

//     const successfulPhotoUrls = uploadedPhotos
//       .filter(photo => photo && photo.secure_url)
//       .map(photo => photo.secure_url);

//     // Upload hover image if present
//     const uploadedHover = hoverImage.length > 0
//       ? await uploadOnCloudinary(hoverImage[0].path)
//       : null;

//     const newProduct = new Product({
//       ...req.body,
//       photos: successfulPhotoUrls,  // Correct field name
//       hoverImage: uploadedHover?.secure_url || undefined
//     });

//     const savedProduct = await newProduct.save();
//     res.status(201).json({ success: true, product: savedProduct });
    
//   } catch (err) {
//     console.error('AddProduct Error:', err);
//     res.status(500).json({ success: false, message: 'Server Error' });
//   }
// };

// const GetProduct = async (req, res) => {
//   try {
//     const products = await Product.find();
//     res.json({ success: true, products });
//   } catch (error) {
//     res.status(500).json({ success: false, message: 'Error fetching products' });
//   }
// };

// module.exports = { AddProductWithPhotos, GetProduct };



const Product = require('../Modules/Product');
const uploadOnCloudinary = require('../Middleware/Cloudinary');

const AddProductWithPhotos = async (req, res) => {
      console.log(req.body)
  try {
    const { Photo = [], hoverImage = [] } = req.files;

    // Upload photos and hoverImage logic unchanged
    const uploadedPhotos = await Promise.all(
      Photo.map(file => uploadOnCloudinary(file.path))
    );

    const successfulPhotoUrls = uploadedPhotos
      .filter(photo => photo && photo.secure_url)
      .map(photo => photo.secure_url);

    const uploadedHover = hoverImage.length > 0
      ? await uploadOnCloudinary(hoverImage[0].path)
      : null;

    // Convert colors and tags strings to arrays
    const colorsArray = req.body.colors
      ? req.body.colors.split(',').map(c => c.trim()).filter(Boolean)
      : [];

    const tagsArray = req.body.tags
      ? req.body.tags.split(',').map(t => t.trim()).filter(Boolean)
      : [];

    const newProduct = new Product({
      ...req.body,
      colors: colorsArray,
      tags: tagsArray,
      photos: successfulPhotoUrls,
      hoverImage: uploadedHover?.secure_url || undefined
    });

    const savedProduct = await newProduct.save();
    res.status(201).json({ success: true, product: savedProduct });

  } catch (err) {
    console.error('AddProduct Error:', err);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};



const GetProduct = async (req, res) => {
  try {
    const products = await Product.find();
    res.json({ success: true, products });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching products' });
  }
  
};




const GetSingleProduct = async(req,res) => {
  try {
    const {id} = req.params
    const product = await Product.findById(id) 
    res.json({
      status: 200,
      message: "Product fetch successfully",
      data: product
    })
  }
  catch {
    res.status(500).json({ success: false, message: 'Error fetching product' });    

  }
}

module.exports = { AddProductWithPhotos, GetProduct , GetSingleProduct };
