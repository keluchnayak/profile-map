import React from "react";

const MapView = ({ profile }) => {
  if (!profile || !profile.location)
    return <p>Error: Location not available.</p>;

  return (
    <div className="text-center">
      <h5>Location: {profile.location}</h5>
      <p>
        <a
          href={`https://www.google.com/maps?q=${profile.location}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          View on Google Maps
        </a>
      </p>
    </div>
  );
};

export default MapView;
