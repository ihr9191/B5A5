import { IAuthProvider, IUser } from "./user.interface";
import { User } from "./user.model";
import bcryptjs from "bcryptjs";  

const createUser = async (payload: Partial<IUser>) => {
  const { email,password, ...rest } = payload;
//   if (await User.findOne({ email })) throw new Error("User already exists");

//   const hashedpassword = bcryptjs.hashSync(password as string, 10);
  const hashedPassword = await bcryptjs.hash(password as string, 10);
//   const isPasswordMatch = await bcryptjs.compare(password as string, hashedPassword);//

  const authProvider : IAuthProvider = {
    provider: "credentials",
    providerId: email as string,
  }
  const user = await User.create({
    email,
    password: hashedPassword,
    auths: [authProvider],
    ...rest,
  });
  return user;
};

const getAllUsers = async () => {
  const users = await User.find();
  const totalUser = await User.countDocuments();
  return {
    data: users,
    meta: {
      total: totalUser,
    },
  };
};

export const UserServices = {
  createUser,
  getAllUsers,
};
