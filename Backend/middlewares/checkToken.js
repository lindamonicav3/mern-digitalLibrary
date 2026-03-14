var jwt = require('jsonwebtoken');

const checkToken = (req, res, next) => {
  console.log('Middleware hit');

  try {
    const bearerToken = req.headers.authorization;
    console.log('Authorization header:', bearerToken);
    if (!bearerToken) {
      console.log('No authorization header');
      return res.status(403).json({ message: 'Unauthorized' });
    }

    const token = bearerToken.split(' ')[1];
    console.log('Token parts:', token);
    const SECRET_KEY =
      'fsdefe87re89ru39825r942780efheb676thtdetsefubvisihf0w8his';
    const decoded = jwt.verify(token, SECRET_KEY);
    console.log('Token verified:', decoded);
    req.user = decoded;
    console.log('Calling next()');
    next();
  } catch (err) {
    console.error('Middleware error:', err.message);
    return res.status(403).json({ message: 'Unauthorized' });
  }
};

module.exports = checkToken;
