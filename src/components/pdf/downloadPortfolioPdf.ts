import { createElement, type ReactElement } from "react";
import type { DocumentProps } from "@react-pdf/renderer";
import type { Lang } from "@/context/LanguageContext";

export async function downloadPortfolioPdf(lang: Lang): Promise<void> {
  const [{ pdf }, { PortfolioPdfDocument }] = await Promise.all([
    import("@react-pdf/renderer"),
    import("@/components/pdf/PortfolioPdfDocument"),
  ]);

  const documentElement = createElement(PortfolioPdfDocument, {
    lang,
  }) as unknown as ReactElement<DocumentProps>;

  const blob = await pdf(documentElement).toBlob();
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  const suffix = lang.toUpperCase();
  anchor.href = url;
  anchor.download = `Portfolio-Alexandra-Brigita-Shandy-${suffix}.pdf`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
