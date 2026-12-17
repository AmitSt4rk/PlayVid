import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { User } from "../models/user.model.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const registerUser = asyncHandler( async (req, res) => {
    // Recieving data from frontend
    let {username, email, fullName, password} = req.body;

    // Checking if fields are empty
    if ([username, email, fullName, password]
        .some((field) =>
            field?.trim() === ""
        )) {
        throw new ApiError(400, "All fields are required");
    }

    // Checking if user already exist
    const existedUser = await User.findOne({
        $or: [{username}, {email}]
    });

    if (existedUser) {
        throw new ApiError(409, "User with username and email is already exist!");
    }

    // File Handling
    const avatarLocalPath = req.files?.avatar[0]?.path;
    let coverImageLocalPath;
    if (req.files && Array.isArray(req.files.coverImage)
        && req.files.coverImage.length > 0) {
        coverImageLocalPath = req.files.coverImage[0].path;
    }

    if (!avatarLocalPath) {
        throw new ApiError(400, "Avatar file is required!");
    }

    // Uploading files in Cloudinary
    const avatar = await uploadOnCloudinary(avatarLocalPath);
    const coverImage = await uploadOnCloudinary(coverImageLocalPath);

    if (!avatar) {
        throw new ApiError(400, "Avatar file is required!");
    }

    // Creating user object
    const user = await User.create({
        username,
        email,
        fullName,
        avatar: avatar.url,
        coverImage: coverImage?.url || "",
        password
    })

    // Checking user created or not
    const createdUser = await User.findById(user._id)
    .select("-password -refreshToken" )

    if (!createdUser) {
        throw new ApiError(500, "Something went wrong while registering the user");
    }

    // Sending Response
    return res.status(201).json(
        new ApiResponse(200, createdUser, "User registered successfully!")
    );
})

export { 
    registerUser,
}