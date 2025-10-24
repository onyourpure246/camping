'use client'

import React, { useState } from 'react'
import { LayersControl, MapContainer, Marker, Popup, TileLayer, useMap, useMapEvents } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

const iconUrl =
    "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon-2x.png";
const markerIcon = L.icon({
    iconUrl: iconUrl,
    iconSize: [20, 30],
});

type LatLng = [number, number]
type LocationMarkerProps = {
    position: LatLng | null;
    setPosition: (position: LatLng) => void
}


function LocationMarker({ position, setPosition }: LocationMarkerProps) {

    const map = useMapEvents({
        click(e) {
            const newLocation: LatLng = [e.latlng.lat, e.latlng.lng]
            setPosition(newLocation)
            map.flyTo(e.latlng, map.getZoom())
        },
    })

    return position === null ? null : (
        <Marker position={position} icon={markerIcon}>
            <Popup>You are here</Popup>
        </Marker>
    )
}


const MapLandmark = ({ location }: { location?: { lat: number, lng: number } }) => {
    const defaultLocation: [number, number] = [13.736717, 100.523186]

    const [position, setPosition] = useState<LatLng | null>(null);
    console.log(position);

    return (
        <>
            <h1 className='mt-4 font-semibold'>Where</h1>
            <input type='hidden' name='lat' value={position ? position[0] : ''} />
            <input type='hidden' name='lng' value={position ? position[1] : ''} />
            <MapContainer
                className='h-[50vh] rounded-lg z-0 relative mb-4 mt-4'
                center={location || defaultLocation}
                zoom={7}
                scrollWheelZoom={true}
            >

                {/*
                <Marker position={location || defaultLocation} icon={markerIcon}>
                    <Popup>
                        A pretty CSS3 popup. <br /> Easily customizable.
                    </Popup>
                </Marker> */}

                <LocationMarker position={position} setPosition={setPosition} />


                <LayersControl>
                    <LayersControl.BaseLayer name='Openstreetmap' checked>
                        <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                    </LayersControl.BaseLayer>

                    <LayersControl.BaseLayer name='Satellite' >
                        <TileLayer
                            attribution='&copy; <a href="https://www.stadiamaps.com/">OpenStreetMap</a> contributors'
                            url="https://tiles.stadiamaps.com/tiles/alidade_satellite/{z}/{x}/{y}{r}.png"
                        />
                    </LayersControl.BaseLayer>

                </LayersControl>


            </MapContainer>
        </>
    )

}

export default MapLandmark