import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md mx-4 bg-white p-6 rounded-lg border border-slate-200 shadow">
        <div className="flex mb-4 gap-2 items-center">
          <AlertCircle className="h-8 w-8 text-red-500" />
          <h1 className="text-2xl font-bold text-gray-900">404 - Página Não Encontrada</h1>
        </div>

        <p className="mt-4 text-sm text-gray-600">
          A página que você está procurando não existe ou foi movida.
        </p>
        <a href="/" className="mt-4 inline-block text-sm text-primary hover:underline">
          Voltar para o Início
        </a>
      </div>
    </div>
  );
}
