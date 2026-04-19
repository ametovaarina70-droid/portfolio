import React from "react";
import doraImage from "../assets/dora.jpg";

const ProfileCard = () => {
  return (
    <div className="profile">
      <img src={doraImage} alt="프로필" />
      <div className="profile-info">
        <h3>Arina</h3>
        <p>Hello. I am a student interested in web development.</p>
      </div>
    </div>
  );
};

export default ProfileCard; 