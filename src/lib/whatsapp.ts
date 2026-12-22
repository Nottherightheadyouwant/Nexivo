import { SITE } from "@/content";

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE.contact.whatsappNumber}?text=${encoded}`;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildEstimateWhatsAppMessage(params: {
  packageName: string;
  packagePrice: number;
  selectedAddOns: { name: string; price: number }[];
  total: number;
  minDays: number;
  maxDays: number;
}): string {
  const lines = [
    "Hi Studio Nexivo, I used the project estimate planner:",
    "",
    `• Package: ${params.packageName} (${formatINR(params.packagePrice)})`,
  ];

  if (params.selectedAddOns.length > 0) {
    lines.push("• Add-ons:");
    for (const addon of params.selectedAddOns) {
      lines.push(`  - ${addon.name} (+${formatINR(addon.price)})`);
    }
  } else {
    lines.push("• Add-ons: None selected");
  }

  lines.push(
    "",
    `• Estimated total: ${formatINR(params.total)}`,
    `• Estimated delivery: ${params.minDays} to ${params.maxDays} days`,
    "",
    "Could we discuss the next steps?"
  );

  return lines.join("\n");
}
