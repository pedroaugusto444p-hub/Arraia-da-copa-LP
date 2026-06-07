import { z } from "zod";

export const insertLeadSchema = z.object({
  name: z.string().min(1, "Nome é obrigatório"),
  email: z.string().email("Endereço de e-mail inválido")
});

export const insertProductSchema = z.object({
  name: z.string().min(1),
  description: z.string(),
  price: z.string(),
  features: z.array(z.string()),
  isPopular: z.boolean().default(false)
});

export type InsertLead = z.infer<typeof insertLeadSchema>;

export interface Lead {
  id: number;
  name: string;
  email: string;
  createdAt: Date;
}

export type InsertProduct = z.infer<typeof insertProductSchema>;

export interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  features: string[];
  isPopular?: boolean;
}
