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
          <dt className="text-[13px] font-medium text-ink">Total</dt>
          <dd className="text-2xl font-semibold tracking-[-0.04em] tabular-nums text-ink">
            {currencyFormat(total)}
          </dd>
        </div>
      </dl>

      {showShipping && (
        <p className="mt-6 border-t border-line pt-5 text-[12px] text-ash">
          {shippingMessage(subTotal)}
        </p>
      )}
    </div>
  );
};

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-[13px] text-ash">{label}</dt>
      <dd className="font-medium tabular-nums text-ink">{value}</dd>
    </div>
  );
}
