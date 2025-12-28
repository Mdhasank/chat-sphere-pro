import Joi from "joi";

export const sendMessageSchema = Joi.object({
  room: Joi.string().required(),
  text: Joi.string().min(1).max(2000).required()
});
