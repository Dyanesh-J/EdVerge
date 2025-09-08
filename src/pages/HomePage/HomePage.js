import React from 'react';

// This is a self-contained UserCard component for a single-file app.
// It uses inline styling and a simple placeholder icon.
const UserCard = ({ title }) => {
  return (
    <div className="user-card">
      <div className="icon-placeholder">
        {/* Using a simple placeholder for the icon */}
        <span className="icon-placeholder-text">ICON</span> 
      </div>
      <h4 className="user-title">{title}</h4>
    </div>
  );
};

const HomePage = () => {
  return (
    <div className="home-page-container">
      <style>
        {`
        .home-page-container {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 20px;
            background-color: #1a1a2e; /* Dark background color */
            color: #e0e0e0; /* Light text color for contrast */
        }

        .header {
            text-align: center;
            margin-bottom: 40px;
        }

        .title-section {
            text-align: center;
        }

        .main-title {
            color: #ffffff; /* White color for the main title */
            font-size: 3.5rem;
            margin: 0;
        }

        .tagline {
            color: #8c7ae6; /* A lighter purple for the tagline */
            font-size: 1.5rem;
            margin-top: 0.25em;
            font-weight: normal;
        }

        .description {
            color: #b0b0b0; /* A soft gray for the description */
            font-size: 1rem;
            max-width: 800px;
            margin: 0 auto;
        }

        .cards-container {
            display: flex;
            justify-content: center;
            gap: 30px;
            flex-wrap: wrap;
        }

        .user-card {
            background-color: #2a2a47; /* Darker card background */
            border-radius: 12px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
            padding: 20px;
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            transition: transform 0.3s ease;
            width: 150px;
            border: 1px solid #4a4a6b; /* subtle border to match the card */
        }

        .user-card:hover {
            transform: translateY(-5px);
        }

        .icon-placeholder {
            font-size: 3rem;
            margin-bottom: 10px;
        }
        
        .icon-placeholder-text {
            /* Basic styling for the placeholder text */
            font-size: 1rem;
            font-weight: bold;
            color: #ffffff;
        }

        .user-title {
            font-size: 1.25rem;
            font-weight: bold;
            color: #8c7ae6; /* Purple for the title */
            margin: 0;
        }
        `}
      </style>
      <header className="header">
        <div className="logo-container">
          {/* You would place your VIT logo here */}
        </div>
        <div className="title-section">
          <h1 className="main-title">Edverge</h1>
          <h3 className="tagline">Where Education meets Opportunity</h3>
          <p className="description">
            A platform that connects underserved students with sponsors and mentors, providing accessible learning resources, skill development, and guided career pathways.
          </p>
        </div>
      </header>
      <div className="cards-container">
        <UserCard title="Student" />
        <UserCard title="Teacher" />
        <UserCard title="Donors" />
      </div>
    </div>
  );
};

export default HomePage;
