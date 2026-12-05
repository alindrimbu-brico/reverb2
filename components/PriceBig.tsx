import { splitPrice } from "@/lib/packages";

/** Prețul mare din cardurile de pachete: suma la mărimea mare, perioada („/ lună”, „/ month”) și TVA-ul mici, ca pe /administrare-ai.
 *  Scris dintr-o bucată, „de la €195 / lună” se rupea la 1440 px în „de la €195 /” + „lună” (cardurile de ~297 px de pe /pachete). */
export default function PriceBig({ price, vat, mono = true }: { price: string; vat: string; mono?: boolean }) {
  const { amount, period } = splitPrice(price);
  const mic = `whitespace-nowrap text-sm text-neutral-300${mono ? " font-mono" : ""}`;
  // „de la €195” rămâne pe un rând (spațiu nedespărțitor; traducerea îl normalizează, deci în alte limbi se poate rupe, fără depășire);
  // spațiul obișnuit dinaintea perioadei lasă „/ lună + TVA” să treacă pe rândul următor pe telefon.
  return (
    <>
      {amount.replace(/ /g, " ")}
      {period && (
        <>
          {" "}
          <span className={mic}>{period}</span>
        </>
      )}
      {" "}
      <span className={mic}>{vat}</span>
    </>
  );
}
