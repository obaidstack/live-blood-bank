import jwt from "jsonwebtoken";

export function authMiddleware(req, res, next) {
    try {
        const authorization = req.get("authorization");
        const token = authorization?.match(/^Bearer\s+(\S+)$/i)?.[1];

        if (!token) {
            return res.status(401).send({
                success: false,
                message: "Auth failed. Provide a Bearer token.",
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (typeof decoded === "string" || !decoded.userId) {
            return res.status(401).send({
                success: false,
                message: "Auth failed.",
            });
        }

        req.body = req.body || {};
        req.body.userId = decoded.userId;
        next();
    } catch {
        return res.status(401).send({
            success: false,
            message: "Auth failed.",
        });
    }
}