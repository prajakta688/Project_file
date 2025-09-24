
// Your MapTiler API token (pass it from backend if you want securely)
maptilersdk.config.apiKey = mapToken;
const mapElement = document.getElementById('map');
const coordinates = mapElement.dataset.coordinates ? JSON.parse(mapElement.dataset.coordinates) : null;

// Initialize the map
const map = new maptilersdk.Map({
  container: "map", // the id of the div where map will render
  style: maptilersdk.MapStyle.STREETS,
  center: (Array.isArray(coordinates) && coordinates.length === 2) ? coordinates : [79.0882, 21.1458], // [lng, lat]
  zoom: (Array.isArray(coordinates) && coordinates.length === 2) ? 11:4,
});

const locationName = mapElement.dataset.location;

// Add marker at the listing's location
if (Array.isArray(coordinates) && coordinates.length === 2) {
  new maptilersdk.Marker({ color: "black" })
    .setLngLat(coordinates)
    .setPopup(new maptilersdk.Popup({ offset: 25 }).setHTML(`<h4>${locationName}</h4><p>This is your exact location</p>`))
    .addTo(map);
}
