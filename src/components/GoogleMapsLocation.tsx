import React, { useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

const YardMarker: React.FC = () => {
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={COMPANY_INFO.mapCoordinates}
        title={COMPANY_INFO.name}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin
          background="#D7263D"
          borderColor="#011936"
          glyphColor="#FFFFFF"
          scale={1.15}
        />
      </AdvancedMarker>
      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#011936]">
            <p className="font-display text-sm font-bold">{COMPANY_INFO.name}</p>
            <p className="mt-1 text-xs text-[#17212B]/80">
              {COMPANY_INFO.addressLine1}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#0197F6]">
              {COMPANY_INFO.phoneDisplay}
            </p>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

export const GoogleMapsLocation: React.FC = () => {
  if (!MAPS_API_KEY) {
    return (
      <div className="flex h-[420px] w-full flex-col items-center justify-center bg-[#011936] blueprint-grid-dark p-8 text-center text-white border border-[#DCE6EF]">
        <MapPin className="h-8 w-8 text-[#0197F6] mb-3" aria-hidden="true" />
        <p className="font-display text-lg font-bold">{COMPANY_INFO.name} Operations Yard</p>
        <p className="mt-2 max-w-md text-sm text-[#DCE6EF]/80">
          {COMPANY_INFO.addressLine1}
          <br />
          {COMPANY_INFO.addressLine2}
        </p>
        <p className="mt-4 font-mono text-xs text-[#8794A5]">
          Interactive map activates when VITE_GOOGLE_MAPS_API_KEY is configured.
        </p>
      </div>
    );
  }

  return (
    <div className="relative h-[420px] w-full overflow-hidden border border-[#DCE6EF] bg-[#F2F5F8]">
      <APIProvider apiKey={MAPS_API_KEY} libraries={['marker']}>
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={COMPANY_INFO.mapCoordinates}
          defaultZoom={13}
          gestureHandling="cooperative"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          className="h-full w-full"
        >
          <YardMarker />
        </GoogleMap>
      </APIProvider>
    </div>
  );
};
