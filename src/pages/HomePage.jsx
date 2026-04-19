import React from "react";
import FeatureCard from "../components/FeatureCard";

const HomePage = () => {
  const features = [
    {
      title: "Introduction",
      description: "My introduction.",
    },
    {
      title: "Projects",
      description: "Projects I have created.",
    },
    {
      title: "Contact",
      description: "How to contact me.",
    },
    {
      title: "Your Requests",
      description: "Create new items as you wish.",
    },
  ];

  return (
    <div className="home-container">
      <h2>Welcome!</h2>
      <p>This is a personal portfolio website built with React.</p>
      <div className="features">
        {features.map((feature, index) => (
          <FeatureCard
            key={index}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
