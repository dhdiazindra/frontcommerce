import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export async function generateMetadata(props: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  // Temporalmente deshabilitado para MVP
  return {
    title: 'Página no disponible',
    description: 'Esta página no está disponible en el MVP'
  };
}

export default async function Page(props: { params: Promise<{ page: string }> }) {
  // Temporalmente deshabilitado para MVP
  return notFound();
}
