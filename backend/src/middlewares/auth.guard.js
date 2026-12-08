import { UnauthorizedError, BadRequestError } from "../utils/error.js"
import JWT from "jsonwebtoken"
export default (req, res, next) => {
    try {
        const {token} = req.headers
        if(!token){
            return next(new UnauthorizedError(401, "Unauthorized"))
        }
        const user = JWT.verify(token, process.env.JWT_SECRET)
        req.user = user
        return next()
    } catch (error) {
        if (error.name == "JsonWebTokenError" || error.name == "TokenExpiredError") {
            return next(new UnauthorizedError(401, "Token yaroqsiz yoki muddati tugagan!"));
        }
        return next(new BadRequestError(400, error));
    }
}