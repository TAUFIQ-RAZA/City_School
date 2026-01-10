import * as z from "zod";

export const loginSchema = z.object({
    email: z.string().email({ message: "Invalid email address" }),
    password: z.string().min(6, { message: "Password must be at least 6 characters" }),
});

export const studentRegisterSchema = z.object({
    name: z.string().min(2, { message: "Name must be at least 2 characters" }),
    email: z.string().email({ message: "Invalid email address" }),
    schoolCode: z.string().min(4, { message: "School code is required (min 4 characters)" }),
    password: z.string().min(8, { message: "Password must be at least 8 characters" }),
    confirmPassword: z.string().min(8, { message: "Please confirm your password" }),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
});

export type LoginValues = z.infer<typeof loginSchema>;
export type StudentRegisterValues = z.infer<typeof studentRegisterSchema>;

// Legacy schemas (optional, keep if needed for other parts of the app)
export const studentSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    rollNumber: z.string().min(1, "Roll number is required"),
    classId: z.string().min(1, "Class is required"),
});

export const teacherSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    subject: z.string().min(1, "Subject is required"),
});

export const classSchema = z.object({
    name: z.string().min(1, "Class name is required"),
    section: z.string().min(1, "Section is required"),
    teacherId: z.string().optional(),
});
