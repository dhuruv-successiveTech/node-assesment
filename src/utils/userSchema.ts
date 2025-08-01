import Joi from "joi";

class UserSchema {
  private static instance: UserSchema;
  public static getInstance(): UserSchema {
    if (!this.instance) {
      this.instance = new this();
    }
    return this.instance;
  }

  public validation = Joi.object({
    name: Joi.string().required(),
    age: Joi.number().required(),
    grade: Joi.string().required(),
    email: Joi.string().required(),
  });
}

export default UserSchema.getInstance();
