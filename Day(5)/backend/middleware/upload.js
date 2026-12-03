//import multer
import multer from "multer";
// store uploaded files temporarily in memory
const storage = multer.memoryStorage();
//allow only image files to be uploaded
//cb function to accept or reject the file
//mime type: image/jpeg, image/png, image/gif, etc
const fileFilter = (req, file, cb) => {
  
};
const upload = multer({ storage, fileFilter,limits: {
    fileSize: 5 * 1024 * 1024,
}, });

export default upload;