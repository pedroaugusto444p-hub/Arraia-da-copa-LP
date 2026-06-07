import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  app.use(express.json());

  // In-Memory store for products and lead registration
  const products = [
    {
      id: 1,
      name: "Acesso Essencial",
      description: "Ideal para quem quer apenas a base da apresentação gastando pouco.",
      price: "R$ 10,00",
      features: [
        "Coreografia Passo a Passo",
        "Roteiro de Ensaio Prático",
        "Cronograma Completo da Apresentação",
        "Acesso vitalício",
        "PDFs prontos para imprimir",
        "Acesso imediato por e-mail e WhatsApp",
        "Suporte básico",
        "Templates de roteiro prontos para imprimir",
        "Bônus Grátis: Cronograma de Ensaios da Quadrilha",
        "Bônus Grátis: Roteiro Detalhado do Início ao Fim",
        "Bônus Grátis: Guia do Marcador com Falas Prontas"
      ],
      isPopular: false
    },
    {
      id: 2,
      name: "Kit Completo 2026",
      description: "O Kit Completo 2026 é o mais escolhido. Bônus Exclusivos inclusos.",
      price: "R$ 29,90",
      features: [
        "Coreografia Passo a Passo",
        "Roteiro de Ensaio Prático",
        "Cronograma Completo da Apresentação",
        "Acesso vitalício",
        "PDFs prontos para imprimir",
        "Acesso imediato por e-mail e WhatsApp",
        "WhatsApp do suporte prioritário",
        "Templates prontos para imprimir",
        "Bônus Grátis: Roteiro de Ensaios da Quadrilha",
        "Bônus Grátis: Roteiro Detalhado do Início ao Fim",
        "Bônus Grátis: Guia do Marcador com Falas Prontas",
        "Bônus Exclusivo: Painel Gigante de Parede 'Arraiá do Hexa' para Imprimir",
        "Bônus Exclusivo: Apostila Completa de Atividades Juninas Pedagógicas",
        "Bônus Exclusivo: Guia de Figurinos Criativos Verde e Amarelo para os Pais",
        "Bônus Exclusivo: Caderno de Jogos e Brincadeiras Juninas da Copa"
      ],
      isPopular: true
    }
  ];

  const leads: any[] = [];

  // API Route to fetch products list
  app.get("/api/products", (req, res) => {
    res.json(products);
  });

  // API Route to submit lead registration
  app.post("/api/leads", (req, res) => {
    try {
      const { name, email } = req.body;
      if (!name || !email) {
        return res.status(400).json({ message: "Nome e e-mail são obrigatórios." });
      }
      const lead = {
        id: leads.length + 1,
        name,
        email,
        createdAt: new Date()
      };
      leads.push(lead);
      res.status(201).json(lead);
    } catch (err: any) {
      res.status(500).json({ message: err.message || "Erro ao salvar lead." });
    }
  });

  // Vite integration middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  const PORT = 3000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
