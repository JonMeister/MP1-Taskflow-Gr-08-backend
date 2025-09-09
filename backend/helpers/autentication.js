import 'dotenv/config';
import jwt from 'jsonwebtoken';


/**
 * Generates a JSON Web Token (JWT) for a given user.
 *
 * @function generateToken
 * @param {Object} user - The user object used to generate the token.
 * @param {string} user._id - The unique identifier of the user.
 * @param {string} user.email - The user's email address.
 * @returns {string} A signed JWT valid for 1 hour.
 */
export function generateToken(user){
   return jwt.sign({id: user._id, email:user.email}, process.env.JWT_SECRET, {expiresIn: '1h'});
   }


/**
 * Express middleware to verify a JSON Web Token (JWT).
 * 
 * - Checks the `Authorization` header for a Bearer token.
 * - Verifies the token using the secret key.
 * - If valid, attaches the decoded user data to `req.user`.
 * - If invalid or missing, returns a 401 Unauthorized response.
 *
 * @function verifyToken
 * @param {import('express').Request} req - Express request object.
 * @param {import('express').Response} res - Express response object.
 * @param {import('express').NextFunction} next - Express next middleware function.
 * @returns {void}
 */   
export function verifyToken(req,res,next){
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) {
        return res.status(401).json({ message: 'Token requerido' });
    }

    try {
        const dataToken = jwt.verify(token, process.env.JWT_SECRET);
        req.user = dataToken;
        next();
    } catch (e) {
        res.status(401).json({ message: 'Token inválido' });
    }
}

