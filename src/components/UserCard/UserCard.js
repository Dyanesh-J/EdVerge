import React from 'react';
import './UserCard.css';

const UserCard = ({ title, icon }) => {
  // Ensure the component is returning JSX and not null or an empty fragment.
  return (
    <div className="user-card">
      <div className="user-icon-container">
        {/* The src attribute must correctly receive the 'icon' prop */}
        <img src={icon} alt={`${title} Icon`} className="user-icon" />
      </div>
      <h3 className="user-title">{title}</h3>
    </div>
  );
};

export default UserCard;