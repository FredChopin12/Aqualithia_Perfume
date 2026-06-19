import { siteConfig } from "@/data/site";

export function generateWhatsAppUrl(params: {
  variant?: string;
  quantity?: number;
  name?: string;
  phone?: string;
  message?: string;
}) {
  const { variant, quantity, name, phone, message } = params;

  let text = "Halo AQUALITHIA, saya ingin order parfum.\n\n";

  if (name) text += `Nama: ${name}\n`;
  if (phone) text += `No HP: ${phone}\n`;
  if (variant) text += `Varian: ${variant}\n`;
  if (quantity) text += `Jumlah: ${quantity}\n`;
  if (message) text += `Catatan: ${message}\n`;

  return `https://wa.me/${siteConfig.whatsapp.phone}?text=${encodeURIComponent(text)}`;
}

export function generateQuickOrderUrl(variant: string) {
  return generateWhatsAppUrl({ variant });
}
