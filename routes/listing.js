const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Listing = require("../models/listing.js");
const { isLoggedIn , isOwner , validateListing} = require("../middleware.js");
const listingController = require("../controllers/listings.js");


const multer  = require('multer')
const { storage} = require("../cloudConfig.js");
const upload = multer({ storage: storage })

router
.route("/")
  .get(wrapAsync(listingController.index))
  .post(isLoggedIn, 
        validateListing, 
        upload.single('listing[image]'),
        wrapAsync(listingController.create));

//New Route
router.get("/new",isLoggedIn, wrapAsync(listingController.new));


router
  .route("/:id")
    .get(wrapAsync(listingController.show))
    .put(
   isLoggedIn,
   isOwner,
   upload.single("listing[image]"),
   validateListing, 
   wrapAsync(listingController.update))
  .delete(isLoggedIn,isOwner, wrapAsync(listingController.delete));

//Edit Route
router.get("/:id/edit",
  isLoggedIn, isOwner, wrapAsync(listingController.edit));

  
module.exports = router;