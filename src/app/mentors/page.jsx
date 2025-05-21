"use client";
import React from "react";
import Image from "next/image";
import { Card, CardContent, Typography } from "@mui/material";
import { FaUserTie } from "react-icons/fa";

const mentors = [
  {
    name: "John Doe",
    role: "Senior AI Engineer @ Google",
    image: "https://picsum.photos/400/300?random=1",
  },
  {
    name: "Jane Smith",
    role: "Cloud Architect @ AWS",
    image: "https://picsum.photos/400/300?random=2",
  },
  {
    name: "Michael Lee",
    role: "DevOps Lead @ Microsoft",
    image: "https://picsum.photos/400/300?random=3",
  },
];

const MentorSection = () => {
  return (
    <section className="p-12 bg-gray-100">
      <div className="max-w-6xl mx-auto text-center">
        <h3 className="text-4xl font-extrabold text-gray-800">
          Meet Our Expert Mentors
        </h3>
        <p className="text-lg text-gray-600 mt-2">
          Learn from top professionals in the industry.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10 max-w-6xl mx-auto">
        {mentors.map((mentor, index) => (
          <Card
            key={index}
            className="shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden bg-white"style={{ borderRadius: "1rem" }}
          >
            <div className="relative w-full h-60 overflow-hidden group">
              <Image
                src={mentor.image}
                alt={mentor.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                priority
              />
            </div>
            <CardContent className="text-center p-6">
              <div className="flex justify-center items-center bg-blue-600 w-14 h-14 rounded-full shadow-lg mb-4 mx-auto">
                <FaUserTie size={28} className="text-white" />
              </div>
              <Typography variant="h6" className="font-bold text-gray-900">
                {mentor.name}
              </Typography>
              <Typography variant="body2" className="text-gray-500">
                {mentor.role}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default MentorSection;
