export type Shop = {
  id: string;
  name: string;
  address: string;
  type: string;
};

/**
 * 現在地の緯度・経度を取得する
 */
export const getCurrentPosition = (): Promise<GeolocationCoordinates> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('GEOLOCATION_NOT_SUPPORTED'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => resolve(position.coords),
      (error) => reject(error),
      { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
    );
  });
};

/**
 * Google Places API (New) を使用して周辺の飲食店を検索する
 * ※フロントエンドから直接呼ぶため、APIキーが必要です
 */
export const searchNearbyShops = async (
  latitude: number,
  longitude: number,
  apiKey: string
): Promise<Shop[]> => {
  if (!apiKey || apiKey === 'your_api_key_here') {
    throw new Error('API_KEY_MISSING');
  }

  // Google Places API (New) Nearby Search
  // https://developers.google.com/maps/documentation/places/web-service/nearby-search
  const url = 'https://places.googleapis.com/v1/places:searchNearby';
  
  const body = {
    includedTypes: ['restaurant', 'cafe', 'bar', 'bakery', 'meal_takeaway'],
    maxResultCount: 10,
    locationRestriction: {
      circle: {
        center: { latitude, longitude },
        radius: 500.0
      }
    }
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress,places.types'
    },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    const errorData = await response.json();
    console.error('Places API Error:', errorData);
    throw new Error('PLACES_API_FAILED');
  }

  const data = await response.json();
  
  return (data.places || []).map((place: any) => ({
    id: place.id,
    name: place.displayName?.text || '不明な店舗',
    address: place.formattedAddress || '',
    type: place.types?.[0] || 'restaurant'
  }));
};
