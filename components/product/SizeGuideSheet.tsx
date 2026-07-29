'use client';

export function SizeGuideSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  const rows = [
    { size: 'S', bust: '86', waist: '68', hip: '92' },
    { size: 'M', bust: '90', waist: '72', hip: '96' },
    { size: 'L', bust: '96', waist: '78', hip: '102' },
    { size: 'XL', bust: '102', waist: '84', hip: '108' },
  ];
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40" onClick={onClose}>
      <div
        className="w-full max-w-app rounded-t-[28px] bg-surface p-5 pb-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-pill bg-ink/15" />
        <h2 className="mb-3 font-display text-[16px]">Size Guide (cm)</h2>
        <table className="w-full text-[11.5px]">
          <thead>
            <tr className="text-left text-muted">
              <th className="pb-2">Size</th>
              <th className="pb-2">Bust</th>
              <th className="pb-2">Waist</th>
              <th className="pb-2">Hip</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.size} className="border-t border-line">
                <td className="py-2 font-semibold">{r.size}</td>
                <td className="py-2">{r.bust}</td>
                <td className="py-2">{r.waist}</td>
                <td className="py-2">{r.hip}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full rounded-pill bg-ink py-3 text-[12px] font-semibold uppercase text-surface"
        >
          Close
        </button>
      </div>
    </div>
  );
}
