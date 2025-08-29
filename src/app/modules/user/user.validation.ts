import z from "zod";
import { IsActive, Role } from "./user.interface";

export const createUserZodSchema = z.object({
  name: z
    .string({ invalid_type_error: "Name is required" })
    .min(3, { message: "Name must be at least 3 characters long" })
    .max(20, { message: "Name must be at most 20 characters long" }),
  email: z
    .string({ invalid_type_error: "Email is required" })
    .email({ message: "Invalid email format" }),
  password: z
    .string()
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      {
        message:
          "Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character",
      }
    ),
  phone: z
    .string()
    .regex(/^(\+880|880)?[56789][0-9]{9}$/, {
      message:
        "Invalid phone number format. Phone number must be a bangladeshi number starting with +880 or 880 and must be exactly 11 digits",
    })
    .optional(),
  address: z
    .string({ invalid_type_error: "Address is required" })
    .min(3, { message: "Address must be at least 3 characters long" })
    .max(100, { message: "Address must be at most 100 characters long" })
    .optional(),
});

export const updateUserZodSchema = z.object({
  name: z
    .string({ invalid_type_error: "Name is required" })
    .min(3, { message: "Name must be at least 3 characters long" })
    .max(20, { message: "Name must be at most 20 characters long" })
    .optional(),
  password: z
    .string()
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      {
        message:
          "Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character",
      }
    )
    .optional(),
  phone: z
    .string()
    .regex(/^(\+880|880)?[56789][0-9]{9}$/, {
      message:
        "Invalid phone number format. Phone number must be a bangladeshi number starting with +880 or 880 and must be exactly 11 digits",
    })
    .optional(),
  address: z
    .string({ invalid_type_error: "Address is required" })
    .min(3, { message: "Address must be at least 3 characters long" })
    .max(100, { message: "Address must be at most 100 characters long" })
    .optional(),
    // role: z.enum(["USER", "ADMIN", "SUPER_ADMIN", "GUIDE"]).optional(),
    role: z.enum(Object.values(Role) as [string]).optional(),
    isActive: z.enum(Object.values(IsActive) as [string]).optional(),
    isVerified: z.boolean().optional(),
    isDeleted: z.boolean().optional(),
});