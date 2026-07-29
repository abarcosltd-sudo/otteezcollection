export function PromoBanner({ code, percent, note }: { code: string; percent: number; note: string }) {
  return (
    <div className="mx-4 flex items-center justify-between rounded-card bg-sage px-4 py-4 text-surface">
      <div className="text-[11.5px]">
        Coupon <b className="text-[#e7e0c8]">{code}</b>
        <br />
        {note}
      </div>
      <div className="font-display text-[22px] text-[#e7e0c8]">{percent}%</div>
    </div>
  );
}
