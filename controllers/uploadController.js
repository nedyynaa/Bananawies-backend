const cloudinary = require("../config/cloudinary");

exports.uploadImage = (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an image",
      });
    }

    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "bananawies/products",
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          console.error("CLOUDINARY ERROR:", error);

          return res.status(500).json({
            success: false,
            message: error.message,
          });
        }

        return res.status(200).json({
          success: true,
          message: "Image uploaded successfully",
          image: result.secure_url,
        });
      },
    );

    stream.end(req.file.buffer);
  } catch (error) {
    console.error("UPLOAD ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
