import React from "react";
import "./ProfileDetails.css";

const ProfileDetails = ({ profile }) => {
  if (!profile) return <p>Error: Profile not found.</p>;

  return (
    <div className="profile-details">
      <div className="details-img-container">
        <img
          src={profile.image}
          alt={profile.name}
          className="profile-details-img"
        />
      </div>

      <h5>Contact Information</h5>
      <p>Email: {profile.contact}</p>
      <p>Location: {profile.location}</p>

      <h5>Interests</h5>
      <p>{profile.interests}</p>

      <h5>Bio</h5>
      <p>{profile.bio}</p>

      <h5>Skills</h5>
      <p>{profile.skills}</p>

      <button
        className="btn btn-primary"
        onClick={() =>
          window.open(
            `https://www.google.com/maps?q=${encodeURIComponent(
              profile.location
            )}`,
            "_blank"
          )
        }
      >
        Show on Map
      </button>
    </div>
  );
};

export default ProfileDetails;
