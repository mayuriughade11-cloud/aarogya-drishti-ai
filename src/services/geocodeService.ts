export interface GeocodeResult {
  lat: number;
  lng: number;
  displayName: string;
  matched: boolean; // whether display name contained village/district hints
}

export async function geocodeByPincode(pinCode: string, village?: string, district?: string): Promise<GeocodeResult | null> {
  try {
    const q = encodeURIComponent(`${pinCode} India`);
    const url = `https://nominatim.openstreetmap.org/search?postalcode=${encodeURIComponent(pinCode)}&countrycodes=in&format=jsonv2&limit=5`;
    const res = await fetch(url, { headers: { 'Accept-Language': 'en' } });
    if (!res.ok) return null;
    const items = await res.json();
    if (!Array.isArray(items) || items.length === 0) {
      // fallback: try searching by pin and village/district
      const q2 = encodeURIComponent(`${pinCode} ${village || ''} ${district || ''} India`);
      const url2 = `https://nominatim.openstreetmap.org/search?q=${q2}&countrycodes=in&format=jsonv2&limit=3`;
      const res2 = await fetch(url2, { headers: { 'Accept-Language': 'en' } });
      if (!res2.ok) return null;
      const items2 = await res2.json();
      if (!Array.isArray(items2) || items2.length === 0) return null;
      const pick = items2[0];
      return {
        lat: Number(pick.lat),
        lng: Number(pick.lon),
        displayName: pick.display_name || '',
        matched: true,
      };
    }

    // prefer item where display_name contains the pincode or district/village
    const lowerVillage = (village || '').toLowerCase();
    const lowerDistrict = (district || '').toLowerCase();

    let best = items[0];
    for (const it of items) {
      const name = (it.display_name || '').toLowerCase();
      if (name.includes(lowerVillage) || name.includes(lowerDistrict) || String(it.address?.postcode || '').includes(pinCode)) {
        best = it;
        break;
      }
    }

    const display = best.display_name || '';
    const matched = display.toLowerCase().includes(lowerVillage) || display.toLowerCase().includes(lowerDistrict) || (best.address && String(best.address.postcode || '').includes(pinCode));

    return {
      lat: Number(best.lat),
      lng: Number(best.lon),
      displayName: display,
      matched,
    };
  } catch (e) {
    return null;
  }
}
