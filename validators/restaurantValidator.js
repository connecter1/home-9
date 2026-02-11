import Joi from "joi";

export const createRestaurantSchema = Joi.object({
  name: Joi.string().min(3).required(),
  description: Joi.string().optional(),
  cuisine_type: Joi.string().optional(),
  address: Joi.string().required(),
  latitude: Joi.number().min(-90).max(90).required(),
  longitude: Joi.number().min(-180).max(180).required(),
  rating: Joi.number().min(0).max(5).optional(),
  price_range: Joi.string().valid("$", "$$", "$$$", "$$$$").optional(),
  phone: Joi.string().optional(),
  is_open: Joi.boolean().optional()
});

export const updateRestaurantSchema = Joi.object({
  name: Joi.string().min(3).optional(),
  description: Joi.string().optional(),
  cuisine_type: Joi.string().optional(),
  address: Joi.string().optional(),
  latitude: Joi.number().min(-90).max(90).optional(),
  longitude: Joi.number().min(-180).max(180).optional(),
  rating: Joi.number().min(0).max(5).optional(),
  price_range: Joi.string().valid("$", "$$", "$$$", "$$$$").optional(),
  phone: Joi.string().optional(),
  is_open: Joi.boolean().optional()
}).min(1);

export const nearbySearchSchema = Joi.object({
  latitude: Joi.number().min(-90).max(90).required(),
  longitude: Joi.number().min(-180).max(180).required(),
  radius: Joi.number().max(50).default(5),
  limit: Joi.number().max(100).default(10),
  cuisine_type: Joi.string().optional(),
  min_rating: Joi.number().min(0).max(5).optional(),
});

export default { createRestaurantSchema, updateRestaurantSchema, nearbySearchSchema};