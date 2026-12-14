import { asyncHandler } from "../utils/asyncHandler.js";

const registerUser = asyncHandler( async (req, res) => {
    res.status(200).json({
        message: "Doom is here to collect you!"
    })
})

export { 
    registerUser,
}