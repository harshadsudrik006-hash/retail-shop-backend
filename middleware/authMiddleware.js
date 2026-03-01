const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) 
  {
    try 
    {
      //Get token from Header
      token = req.headers.authorization.split(" ")[1];

      //Verify Tokenl
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach user infi to request
      req.user = { id: decoded.id , role: decoded.role};
      return next();
    } 
    catch (error) 
    {
      return res.status(401).json({ message: "Token is not valid" });
    }
  }

  return res.status(401).json({ message: "No token, authorization denied" });
};

//Admin
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ message: "Admin Access Only" });
  }
};

module.exports = { protect, adminOnly} ;
