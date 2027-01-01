import { youScrollMarketing as marketing } from "@/lib/youscroll-marketing";

/**
 * The Microsoft Edge choice beside each Chrome install button. Everyone is offered
 * both stores: the export is static, so no page can know which browser opened it.
 */
export function YouScrollEdgeLink({ inHeader = false }: { inHeader?: boolean }) {
  return (
    <a className={`ys-text-link${inHeader ? " ys-header-edge" : ""}`} href={marketing.edgeInstallUrl} target="_blank" rel="noreferrer">
      {inHeader ? "Get it for Edge" : "Get it for Microsoft Edge"} <span aria-hidden="true">↗</span>
    </a>
  );
}
