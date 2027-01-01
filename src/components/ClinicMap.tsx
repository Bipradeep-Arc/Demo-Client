import { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { CLINIC_INFO, buildDirectionsUrl } from '../utils/clinic';

interface LatLngPoint {
  lat: number;
  lng: number;
}

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ?? '';

function EmbedMapFallback({ query }: { query: string }) {
  const [embedFailed, setEmbedFailed] = useState(false);

  // If no API key is injected (e.g. in a shared preview without secrets),
  // use the standard public Google Maps embed URL so a real map always renders.
  const src = MAPS_API_KEY && !embedFailed
    ? `https://www.google.com/maps/embed/v1/place?${new URLSearchParams({
        key: MAPS_API_KEY,
        q: query,
        zoom: '16',
        solution_id: 'gmp_mcp_codeassist_v1_aistudio',
      }).toString()}`
    : `https://maps.google.com/maps?${new URLSearchParams({
        q: query,
        t: '',
        z: '16',
        ie: 'UTF8',
        iwloc: '',
        output: 'embed',
      }).toString()}`;

  return (
    <iframe
      title={`Google Map showing ${CLINIC_INFO.name} near Station Road, Chinsurah`}
      className="w-full h-full min-h-[360px] border-0 block"
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
      onError={() => setEmbedFailed(true)}
      src={src}
    />
  );
}

function KeylessGoogleMapEmbed() {
  const params = new URLSearchParams({
    q: CLINIC_INFO.mapSearchQuery,
    t: '',
    z: '16',
    ie: 'UTF8',
    iwloc: '',
    output: 'embed',
  });

  return (
    <iframe
      title={`Google Map showing ${CLINIC_INFO.name} near Station Road, Chinsurah`}
      className="w-full h-full min-h-[360px] border-0 block"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
      src={`https://maps.google.com/maps?${params.toString()}`}
    />
  );
}

function InteractiveClinicMap({
  onPlacesFallback,
  onKeyFailure,
}: {
  onPlacesFallback: () => void;
  onKeyFailure: () => void;
}) {
  const status = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const [clinicPosition, setClinicPosition] = useState<LatLngPoint | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [lookupError, setLookupError] = useState(false);
  const [markerRef, marker] = useAdvancedMarkerRef();
  const lastFetchedQueryRef = useRef<string | null>(null);
  const fallbackCalledRef = useRef(false);

  const triggerFallback = () => {
    setLookupError(true);
    if (!fallbackCalledRef.current) {
      fallbackCalledRef.current = true;
      onPlacesFallback();
    }
  };

  useEffect(() => {
    if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      onKeyFailure();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  useEffect(() => {
    if (!placesLib) return;
    const query = CLINIC_INFO.mapSearchQuery;
    if (lastFetchedQueryRef.current === query) return;
    lastFetchedQueryRef.current = query;

    let cancelled = false;

    const resolveAddress = async () => {
      try {
        const resolveQuery = async (textQuery: string) => {
          const response = await placesLib.Place.searchByText({
            textQuery,
            fields: ['location', 'displayName', 'formattedAddress'],
            maxResultCount: 5,
          });
          const candidates = (response.places ?? []) as Array<{
            location?: { lat: number | (() => number); lng: number | (() => number) } | null;
            displayName?: string | null;
            formattedAddress?: string | null;
          }>;
          return (
            candidates.find((c) => {
              const label = `${c.displayName ?? ''} ${c.formattedAddress ?? ''}`.toLowerCase();
              const isWrongBank =
                label.includes('bhatpara') ||
                label.includes('kankinara') ||
                label.includes('naihati');
              return (
                !isWrongBank &&
                (label.includes('chinsurah') ||
                  label.includes('chuchura') ||
                  label.includes('chinsura'))
              );
            }) ?? null
          );
        };

        const matched =
          (await resolveQuery(query)) ??
          (await resolveQuery('Chuchura, Hooghly, West Bengal 712101, India'));

        if (cancelled) return;
        if (!matched?.location) {
          triggerFallback();
          return;
        }

        const lat = typeof matched.location.lat === 'function' ? matched.location.lat() : Number(matched.location.lat);
        const lng = typeof matched.location.lng === 'function' ? matched.location.lng() : Number(matched.location.lng);

        if (Number.isFinite(lat) && Number.isFinite(lng)) {
          setClinicPosition({ lat, lng });
        } else {
          triggerFallback();
        }
      } catch (err) {
        if (cancelled) return;
        const message = String(err ?? '');
        if (
          message.includes('RESOURCE_EXHAUSTED') ||
          message.includes('OVER_QUERY_LIMIT') ||
          message.includes('Quota') ||
          message.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        triggerFallback();
      }
    };

    void resolveAddress();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [placesLib]);

  if (lookupError) {
    return <EmbedMapFallback query={CLINIC_INFO.mapSearchQuery} />;
  }

  if (!clinicPosition) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#F2F8F9] text-[#4A636D] p-6 text-center">
        <MapPin className="w-6 h-6 text-[#0D7A8A] mb-2" aria-hidden="true" />
        <p className="text-sm font-medium text-[#0F2933]">Loading clinic map...</p>
        <p className="text-xs text-[#4A636D] mt-1">{CLINIC_INFO.addressLine}, Chinsurah</p>
      </div>
    );
  }

  const directionsUrl = buildDirectionsUrl();

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={clinicPosition}
      defaultZoom={16}
      gestureHandling="cooperative"
      mapTypeControl={false}
      streetViewControl={false}
      fullscreenControl={true}
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      className="w-full h-full"
    >
      <AdvancedMarker
        ref={markerRef}
        position={clinicPosition}
        title={CLINIC_INFO.name}
        onClick={() => setInfoOpen(true)}
      >
        <Pin background="#0D7A8A" borderColor="#095D6A" glyphColor="#FFFFFF" />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          shouldFocus={false}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="px-1 py-0.5 text-[#0F2933]">
            <p className="font-display text-sm font-bold leading-snug">
              {CLINIC_INFO.name}
            </p>
            <p className="text-xs text-[#4A636D] mt-1 leading-relaxed">
              {CLINIC_INFO.addressLine}, {CLINIC_INFO.cityLine}
            </p>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D7A8A] hover:underline mt-2 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D7A8A] rounded-sm"
            >
              Get directions
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

export function ClinicMap() {
  const [useStaticFallback, setUseStaticFallback] = useState(false);
  const [keyFailed, setKeyFailed] = useState(false);

  const mode = !MAPS_API_KEY || keyFailed
    ? 'public-embed'
    : useStaticFallback
      ? 'embed-fallback'
      : 'sdk';

  return (
    <div
      data-testid="clinic-map"
      data-map-mode={mode}
      className="w-full h-[360px] sm:h-[400px] lg:h-full lg:min-h-[420px] rounded-2xl overflow-hidden border border-slate-200/90 bg-[#F2F8F9]"
    >
      {!MAPS_API_KEY || keyFailed ? (
        <KeylessGoogleMapEmbed />
      ) : useStaticFallback ? (
        <EmbedMapFallback query={CLINIC_INFO.mapSearchQuery} />
      ) : (
        <APIProvider apiKey={MAPS_API_KEY} language="en" region="IN">
          <InteractiveClinicMap
            onPlacesFallback={() => setUseStaticFallback(true)}
            onKeyFailure={() => setKeyFailed(true)}
          />
        </APIProvider>
      )}
    </div>
  );
}
