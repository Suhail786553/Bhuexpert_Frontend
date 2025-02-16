"use client";
import React from "react";
import { FaLaptopCode, FaBuilding, FaRocket, FaDatabase, FaMobileAlt, FaCloud } from "react-icons/fa";
import { Card, CardContent, Typography } from "@mui/material";

const internships = [
  {
    icon: <FaLaptopCode size={40} className="text-blue-500 mx-auto" />,
    title: "Software Development",
    description: "Build real-world projects with top mentors.",
  },
  {
    icon: <FaBuilding size={40} className="text-blue-500 mx-auto" />,
    title: "Corporate Internships",
    description: "Experience industry workflows & methodologies.",
  },
  {
    icon: <FaRocket size={40} className="text-blue-500 mx-auto" />,
    title: "AI/ML & Cloud Computing",
    description: "Work on cutting-edge tech projects.",
  },
  {
    icon: <FaDatabase size={40} className="text-blue-500 mx-auto" />,
    title: "Data Science",
    description: "Analyze and visualize data to gain insights.",
  },
  {
    icon: <FaMobileAlt size={40} className="text-blue-500 mx-auto" />,
    title: "Mobile App Development",
    description: "Develop cross-platform mobile applications.",
  },
  {
    icon: <FaCloud size={40} className="text-blue-500 mx-auto" />,
    title: "Cloud Computing",
    description: "Work with AWS, Azure, and Google Cloud.",
  },
];

const InternshipCategory = () => {
  return (
    <section className="p-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:ml-24 lg:mr-24">
      {internships.map((internship, index) => (
        <Card
          key={index}
          className="p-4 shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl "style={{borderRadius:"1rem"}}
        >
          <CardContent className="text-center">
            {internship.icon}
            <Typography variant="h6" className="font-bold mt-4">
              {internship.title}
            </Typography>
            <Typography variant="body2" className="text-gray-500">
              {internship.description}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </section>
  );
};

export default InternshipCategory;
