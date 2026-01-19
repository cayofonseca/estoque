import { email, z } from "zod";

export const createUserSchema = z.object({
    name: z.string().min(1, "Nome é obrigatório").max(255),
    email: z.email("Formato de email inválido"),
    password: z.string().min(6, "Senha deve ter no mínimo 6 caracteres"),
});
