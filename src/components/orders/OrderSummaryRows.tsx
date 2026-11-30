import { currencyFormat, shippingMessage, TAX_LABEL } from "@/utils";

interface Props {
  itemsInCart: number;
  subTotal: number;
  tax: number;
  total: number;
  showShipping?: boolean;
}

export const OrderSummaryRows = ({
  itemsInCart,
  subTotal,
  tax,
  total,
  showShipping = false,
}: Props) => {
  return (
    <div>
      <dl className="space-y-3.5 text-sm">
        <Row
          label="Items"
          value={`${itemsInCart} ${itemsInCart === 1 ? "piece" : "pieces"}`}
        />
        <Row label="Subtotal" value={currencyFormat(subTotal)} />
        <Row label={TAX_LABEL} value={currencyFormat(tax)} />

        <div className="flex items-baseline justify-between border-t border-line pt-5">
          <dt className="text-[10px] uppercase tracking-[0.24em] text-ink">
            Total
          </dt>
          <dd className="font-display text-2xl tabular-nums text-ink">
            {currencyFormat(total)}
          </dd>
        </div>
      </dl>

      {showShipping && (
        <p className="mt-6 border-t border-line pt-5 text-[11px] text-ash">
          {shippingMessage(subTotal)}
        </p>
      )}
    </div>
  );
};

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-[10px] uppercase tracking-[0.2em] text-ash">{label}</dt>
      <dd className="tabular-nums text-ink">{value}</dd>
    </div>
  );
}
