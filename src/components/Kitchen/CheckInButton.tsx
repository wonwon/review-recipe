import { useState } from 'react';
import { MapPin, Search, Loader2, X } from 'lucide-react';
import { getCurrentPosition, searchNearbyShops, type Shop } from '../../utils/location';

type Props = {
  onSelectShop: (shop: Shop) => void;
  apiKey: string;
};

export const CheckInButton = ({ onSelectShop, apiKey }: Props) => {
  const [loading, setLoading] = useState(false);
  const [shops, setShops] = useState<Shop[]>([]);
  const [showList, setShowList] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCheckIn = async () => {
    setLoading(true);
    setError(null);
    try {
      const coords = await getCurrentPosition();
      const results = await searchNearbyShops(coords.latitude, coords.longitude, apiKey);
      setShops(results);
      setShowList(true);
    } catch (err: any) {
      console.error('Check-in error:', err);
      if (err.message === 'GEOLOCATION_NOT_SUPPORTED') {
        setError('位置情報がサポートされていません');
      } else if (err.code === 1) {
        setError('位置情報の利用を許可してください');
      } else {
        setError('周辺のお店が見つかりませんでした');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative">
      <button
        onClick={handleCheckIn}
        disabled={loading}
        className="w-full bg-white border-2 border-kitchen-orange text-kitchen-orange py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-orange-50 transition-all active:scale-95 disabled:opacity-50"
        style={{ color: '#F97316', borderColor: '#F97316' }}
      >
        {loading ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : (
          <MapPin className="w-5 h-5" />
        )}
        現在地からお店を特定する
      </button>

      {error && (
        <p className="text-red-500 text-xs text-center mt-2">{error}</p>
      )}

      {showList && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-md max-h-[70vh] flex flex-col shadow-2xl animate-fade-in text-gray-800">
            <div className="p-4 border-b flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Search className="w-5 h-5 text-kitchen-orange" style={{ color: '#F97316' }} />
                <h3 className="font-bold">近くのお店を選択</h3>
              </div>
              <button onClick={() => setShowList(false)} className="p-1 hover:bg-gray-100 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="overflow-y-auto flex-1 p-2">
              {shops.length === 0 ? (
                <p className="text-center py-8 text-gray-400">周辺に飲食店が見つかりませんでした</p>
              ) : (
                <div className="grid gap-2">
                  {shops.map((shop) => (
                    <button
                      key={shop.id}
                      onClick={() => {
                        onSelectShop(shop);
                        setShowList(false);
                      }}
                      className="text-left p-4 rounded-xl hover:bg-orange-50 border border-transparent hover:border-orange-200 transition-all group"
                    >
                      <p className="font-bold group-hover:text-kitchen-orange transition-colors" style={{ '--tw-text-opacity': '1', color: 'rgb(31 41 55)' }}>
                        {shop.name}
                      </p>
                      <p className="text-xs text-gray-500 line-clamp-1">{shop.address}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            <div className="p-4 border-t text-sm text-gray-400 text-center">
              Google Maps の位置情報を使用しています
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
