import { useMemo, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import { Search, MapPin, Filter, Clock3 } from 'lucide-react';
import { demoFacilities } from '../data/demoFacilities';
import { useGeolocation } from '../hooks/useGeolocation';
import { usePatient } from '../hooks/usePatient';
import { t } from '../i18n/translations';
import { useLanguage } from '../hooks/useLanguage';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import { Link } from 'react-router-dom';
import { calculateDistance } from '../utils/distance';

const facilityTypes = ['Sub-centre', 'Ayushman Arogya Mandir', 'Primary Health Centre', 'Community Health Centre', 'Rural Hospital', 'District Hospital'];

const getFacilityTypeLabel = (value: string, language: string) => {
  switch (value) {
    case 'Ayushman Arogya Mandir':
      return t('facilityTypeAyushmanArogyaMandir', language as any);
    case 'Primary Health Centre':
      return t('facilityTypePrimaryHealthCentre', language as any);
    case 'Community Health Centre':
      return t('facilityTypeCommunityHealthCentre', language as any);
    case 'Rural Hospital':
      return t('facilityTypeRuralHospital', language as any);
    case 'District Hospital':
      return t('facilityTypeDistrictHospital', language as any);
    default:
      return t('facilityTypeSubCentre', language as any);
  }
};

export default function FacilitiesPage() {
  const { position, loading, error } = useGeolocation();
  const { patient } = usePatient();
  const { language } = useLanguage();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');

  const basePosition = patient.coordinates ? { lat: patient.coordinates[0], lng: patient.coordinates[1] } : position;

  const facilities = useMemo(() => {
    const matched = demoFacilities.filter((facility) => {
      const text = `${facility.name} ${facility.village} ${facility.district} ${facility.pinCode}`.toLowerCase();
      const searchMatch = search ? text.includes(search.toLowerCase()) : true;
      const filterMatch = filter ? facility.type === filter : true;
      return searchMatch && filterMatch;
    });
    return matched.map((facility) => ({
      ...facility,
      distance: basePosition ? calculateDistance(basePosition.lat, basePosition.lng, facility.coordinates[0], facility.coordinates[1]) : 0,
    })).sort((a, b) => a.distance - b.distance);
  }, [filter, position, search]);

  const AnyMapContainer = MapContainer as any;
  const AnyTileLayer = TileLayer as any;
  const AnyCircleMarker = CircleMarker as any;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">{t('facilitiesTitle', language)}</h2>
              <p className="mt-2 text-slate-600">{t('facilitiesDescription', language)}</p>
            </div>
            <div className="rounded-3xl bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-700">{language.toUpperCase()}</div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <label className="flex items-center gap-2 rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3">
              <Search className="h-5 w-5 text-slate-500" />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t('searchPlaceholder', language)} className="w-full bg-transparent outline-none" />
            </label>
            <label className="flex items-center gap-2 rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3">
              <Filter className="h-5 w-5 text-slate-500" />
              <select value={filter} onChange={(event) => setFilter(event.target.value)} className="w-full bg-transparent outline-none">
                <option value="">{t('allFacilityTypes', language)}</option>
                {facilityTypes.map((type) => (
                  <option key={type} value={type}>{getFacilityTypeLabel(type, language)}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="mt-5 h-[360px] overflow-hidden rounded-[1.75rem] border border-slate-200">
            <AnyMapContainer center={basePosition ? [basePosition.lat, basePosition.lng] : [21.15, 81.6]} zoom={9} scrollWheelZoom={false} className="h-full w-full">
              <AnyTileLayer attribution='&copy; OpenStreetMap contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              {basePosition && (
                <AnyCircleMarker center={[basePosition.lat, basePosition.lng]} pathOptions={{ color: '#0f766e' }} radius={8}>
                  <Popup>{patient.coordinates ? 'Location from patient address' : 'Your location'}</Popup>
                </AnyCircleMarker>
              )}
              {facilities.map((facility) => (
                <AnyCircleMarker key={facility.id} center={[facility.coordinates[0], facility.coordinates[1]]} pathOptions={{ color: '#2563eb' }} radius={6}>
                  <Popup>
                    <div className="space-y-1 text-sm">
                      <p className="font-semibold">{facility.name}</p>
                      <p>{facility.type}</p>
                      <p>{facility.address}</p>
                    </div>
                  </Popup>
                </AnyCircleMarker>
              ))}
            </AnyMapContainer>
          </div>
        </Card>
        <Card>
          <div className="space-y-4">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="font-semibold text-slate-900">{t('locationStatus', language)}</p>
              <p className="mt-2 text-sm text-slate-600">{loading ? 'Obtaining current location…' : error ? error : position ? `Using current location at ${position.lat.toFixed(2)}, ${position.lng.toFixed(2)}` : 'Location not available yet.'}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-4">
              <div className="flex items-center gap-2 text-brand-700">
                <MapPin className="h-5 w-5" />
                <p className="font-semibold">{t('facilitiesFound', language)}</p>
              </div>
              <div className="mt-4 space-y-3">
                {facilities.slice(0, 5).map((facility) => (
                  <div key={facility.id} className="rounded-3xl border border-slate-200 p-4">
                    <p className="font-semibold text-slate-900">{facility.name}</p>
                    <p className="text-sm text-slate-600">{facility.type}</p>
                    <p className="mt-2 text-sm text-slate-600">{facility.address}</p>
                    <p className="mt-2 text-sm text-slate-600">{t('distance', language)}: {basePosition ? `${facility.distance.toFixed(1)} km` : 'Unknown'}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Link to="/appointment" className="rounded-full border border-brand-600 bg-brand-50 px-3 py-2 text-xs font-semibold text-brand-700">{t('bookVisit', language)}</Link>
                      <a href={`tel:${facility.phone}`} className="rounded-full border border-slate-300 bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700">{t('call', language)}</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
              <p className="font-semibold text-slate-900">{t('note', language)}</p>
              <p className="mt-2">These are sample facilities for the prototype. Always verify with local health authorities before visiting.</p>
            </div>
            <Button type="button" onClick={() => setFilter('')}>
              {t('resetFilters', language)}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
