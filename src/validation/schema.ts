import { z } from "zod";

export const userRegisterSchema = z
  .object({
    firstName: z
      .string()
      .min(2, "First name must be at least 2 characters long")
      .max(50, "First name must be at most 50 characters long")
      .regex(/^[A-Za-z]+$/, "First name must contain only letters"),
    lastName: z
      .string()
      .min(2, "Last name must be at least 2 characters long")
      .max(50, "Last name must be at most 50 characters long")
      .regex(/^[A-Za-z]+$/, "Last name must contain only letters"),
    email: z
      .string()
      .min(1, "Email is required")
      .email("Invalid email address"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .max(16, "Password must be at most 16 characters long")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(
        /[^A-Za-z0-9]/,
        "Password must contain at least one special character"
      ),
    confirmPassword: z.string(),
    agreeToTerms: z.boolean().refine((val) => val === true, {
      message: "You must accept the terms and conditions",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const userLoginSchema = z.object({
  email: z
    .string()
    .nonempty("Your email is required!")
    .email("Please enter a valid email address!"),
  password: z
    .string()
    .nonempty("Your password is required!")
    .min(8, "Password must be at least 8 characters long")
    .max(16, "Password must be at most 16 characters long"),
});

export const UserProfileUpdateSchema = z.object({
  firstName: z
    .string()
    .min(0, "First name cannot be empty")
    .nonempty("First name is required"),
  lastName: z
    .string()
    .min(0, "Last name cannot be empty")
    .nonempty("Last name is required"),
});

export const UserAddressRegisterSchema = z.object({
  lineOne: z.string().nonempty("Address Line One is required"),
  lineTwo: z.string().optional(),
  postalCode: z
    .string()
    .max(6, "Postal Code must be at most 6 characters long")
    .nonempty("Postal Code is required"),
  provinceId: z.number().int().positive("Your province is required"),
  cityId: z.number().int().positive("Your city is required"),
  mobile: z
    .string()
    .max(10, "Mobile number must be at most 10 digits long")
    .nonempty("Mobile number is required")
    .regex(/07[01245678]\d{7}/, "Invalid mobile number format"),
});

export const BrandManagementSchema = z.object({
  brandName: z
    .string()
    .max(30, "Brand name must be at most 30 characters long")
    .min(2, "Brand name must be at least 2 characters long")
    .nonempty("Brand name is required"),
  description: z
    .string()
    .max(200, "Description must be at most 200 characters long")
    .optional(),
  websiteURL: z.string().optional(),
});

export const CategoryManagementSchema = z.object({
  categoryName: z
    .string()
    .max(30, "Category name must be at most 30 characters long")
    .min(2, "Category name must be at least 2 characters long")
    .nonempty("Category name is required"),
  description: z
    .string()
    .max(100, "Description must be at most 50 characters long")
    .optional(),
});

export const ProductRegistrationSchema = z.object({
  title: z
    .string()
    .max(100, "Product title must be at most 100 characters long")
    .nonempty("Product title is required"),
  model: z
    .string()
    .max(50, "Product model must be at most 50 characters long")
    .min(2, "Product model must be at least 2 characters long")
    .nonempty("Product model is required"),
  sku: z
    .string()
    .max(30, "SKU must be at most 30 characters long")
    .min(6, "SKU must be at least 6 characters long")
    .nonempty("SKU is required"),
  description: z
    .string()
    .nonempty("Product description is required")
    .max(1000, "Product description must be at most 1000 characters long"),
  warrantyPeriod: z.string().nonempty("Warranty period is required"),
  quantity: z.string().nonempty("Quantity is required"),
  price: z.string().nonempty("Price is required"),
  categoryId: z.number().int().positive("Category is required"),
  brandId: z.number().int().positive("Brand is required"),
  conditionId: z.number().int().positive("Condition is required"),
  confirm: z.boolean().refine((val) => val === true, {
    message: "Confirm Product Registration",
  }),
});

export const AdminAuthenticationSchema = z.object({
  username: z
    .string()
    .nonempty("Username is required")
    .min(5, "Username must be at least 5 characters long")
    .max(20, "Username must be at most 20 characters long"),

  password: z
    .string()
    .nonempty("Password is required")
    .min(8, "Password must be at least 8 characters long")
    .max(16, "Password must be at most 16 characters long"),
});
