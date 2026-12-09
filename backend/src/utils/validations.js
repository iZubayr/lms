import Joi from "joi";
export const createAdminSchema = Joi.object({
  fullname: Joi.string().min(3).required(),
  phone: Joi.string().pattern(/^998(9[012345789]|3[3]|7[1]|8[8]|5[0])[0-9]{7}$/).required(),
  password: Joi.string().min(6).max(20).required(),
});
export const updateAdminSchema = Joi.object({
  fullname: Joi.string().min(3),
  phone: Joi.string().pattern(/^998(9[012345789]|3[3]|7[1]|8[8]|5[0])[0-9]{7}$/),
  password: Joi.string().min(6).max(20),
});
export const createTeacherSchema = Joi.object({
  fullname: Joi.string().min(3).required(),
  phone: Joi.string().pattern(/^998(9[012345789]|3[3]|7[1]|8[8]|5[0])[0-9]{7}$/).required(),
  password: Joi.string().min(6).max(20).required(),
  experiences: Joi.number().positive(),
  job: Joi.string(),
  site: Joi.string().uri(),
  description: Joi.string(),
  facebook: Joi.string().uri(),
  telegram: Joi.string().uri(),
  instagram: Joi.string().uri(),
  linkedin: Joi.string().uri(),
  github: Joi.string().uri(),
});
export const updateTeacherSchema = Joi.object({
  fullname: Joi.string().min(3),
  phone: Joi.string().pattern(/^998(9[012345789]|3[3]|7[1]|8[8]|5[0])[0-9]{7}$/),
  password: Joi.string().min(6).max(20),
  experiences: Joi.number().positive(),
  job: Joi.string(),
  site: Joi.string().uri(),
  description: Joi.string(),
  facebook: Joi.string().uri(),
  telegram: Joi.string().uri(),
  instagram: Joi.string().uri(),
  linkedin: Joi.string().uri(),
  github: Joi.string().uri(),
});
export const loginSchema=Joi.object({
  phone: Joi.string().pattern(/^998(9[012345789]|3[3]|7[1]|8[8]|5[0])[0-9]{7}$/).required(),
  password: Joi.string().min(6).max(20).required()
})
export const regisSchema=Joi.object({
  fullname: Joi.string().min(3).required(),
  phone: Joi.string().pattern(/^998(9[012345789]|3[3]|7[1]|8[8]|5[0])[0-9]{7}$/).required(),
  password: Joi.string().min(6).max(20).required()
})
export const updateCourseSchema =Joi.object({
  name: Joi.string().min(3),
  description: Joi.string().min(3),
  level: Joi.string(),
  price: Joi.number(),
  categories_id: Joi.number(),
  allowed: Joi.boolean()
})
export const createCourseSchema =Joi.object({
  name: Joi.string().min(3).required(),
  description: Joi.string().min(3),
  level: Joi.string(),
  price: Joi.number().required(),
  categories_id: Joi.number(),
  allowed: Joi.boolean()
})