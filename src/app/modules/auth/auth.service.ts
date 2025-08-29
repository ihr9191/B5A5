import AppError from "../../errorHelper/AppError";
import { IUser } from "../user/user.interface"
import httpStatus from "http-status-codes";
import { User } from "../user/user.model";
import bcryptjs from "bcryptjs";
import  jwt  from "jsonwebtoken";

const credentialsLogin = async(payload: Partial<IUser>) => {
    const { email,password, } = payload;
      const isUserExist = await User.findOne({ email });
      if (!isUserExist){
         throw new AppError(httpStatus.BAD_REQUEST, "User does not exists");
      }
      const isPasswordMatch = await bcryptjs.compare(password as string, isUserExist.password as string);
      if (!isPasswordMatch){
         throw new AppError(httpStatus.BAD_REQUEST, "Incorrect password");
   }
   const jstPayload = {
     userId: isUserExist._id,
     email: isUserExist.email,
     role: isUserExist.role,
   };
   const accessToken = jwt.sign(
      jstPayload,
      "secret",
      { expiresIn: "1d" }
   );

      return {
        accessToken
      }
      
}

export const AuthServices = {
    credentialsLogin
}