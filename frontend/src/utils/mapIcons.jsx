import React from "react";
import L from "leaflet";
import floodIcon from "../assets/flood.webp";
import stormIcon from "../assets/storm.webp";
import spillIcon from "../assets/spill.webp";
//import defaultIcon from "../assets/icons/default.png";

const iconConfig = (iconUrl) =>
  L.icon({
    iconUrl,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -30],
  });

export const hazardIcons = {
  flood: iconConfig(floodIcon),
  storm: iconConfig(stormIcon),
  spill: iconConfig(spillIcon),
  //default: iconConfig(defaultIcon),
};
