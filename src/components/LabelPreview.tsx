interface LabelPreviewProps {
  palletNumber: string;
  weight: number;
}

const WEIGHT_THRESHOLD = 15;

export function LabelPreview({ palletNumber, weight }: LabelPreviewProps) {
  const isHeavy = weight > WEIGHT_THRESHOLD;

  return (
    <div className="border-2 border-gray-800 bg-white mx-auto" style={{ width: 300, height: 450 }}>
      <div className="flex flex-col h-full p-4">
        {/* Logo */}
        <div className="flex justify-center py-4">
          <img src="/vivantis-logo.png" alt="Vivantis" className="h-12 object-contain" />
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800" />

        {/* Pallet number */}
        <div className="py-3">
          <div className="text-xs text-gray-500 uppercase tracking-wide">Paleta</div>
          <div className="text-xl font-bold text-gray-900 mt-1">{palletNumber}</div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800" />

        {/* Weight */}
        <div className="py-3">
          <div className="text-xs text-gray-500 uppercase tracking-wide">Váha</div>
          <div className="text-3xl font-bold text-gray-900 mt-1">{weight} kg</div>
        </div>

        {/* Heavy warning */}
        {isHeavy && (
          <>
            <div className="border-t border-gray-800" />
            <div className="flex-1 flex items-center justify-center border-2 border-gray-900 mt-3">
              <div className="text-center">
                <div className="text-4xl mb-1">! ! !</div>
                <div className="text-lg font-bold tracking-wide">TĚŽKÁ PALETA</div>
                <div className="text-xl font-bold mt-1">{weight} kg</div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
