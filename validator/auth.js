
const Joi = require('joi');
const user = require('../Modules/user');

const registerUserSchema = Joi.object({
  FirstName: Joi.string().required(),
  LastName: Joi.string().allow('', null),
  Mobile: Joi.string().pattern(/^[0-9]{10}$/).required(),
  Role: Joi.string().required(),
  Email: Joi.string().email().required(),
  Password: Joi.string().required()
});

async function registerMiddleware(req, res, next) {
  const { error } = registerUserSchema.validate(req.body, { abortEarly: false });

  if (error) {
    return res.status(400).json({
      error: error.details.map((err) => ({
        [err.context.key]: err.message
      }))
    });
  }

  try {
    const existingUser = await user.findOne({
      $or: [
        { Email: req.body.Email },
        { Mobile: req.body.Mobile }
      ]
    });

    if (existingUser) {
      return res.status(409).json({ message: 'User already registered with same Email or Mobile' });
    }

    next();
  }catch (err) {
    console.error('Error checking existing user:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
}

module.exports = registerMiddleware;
