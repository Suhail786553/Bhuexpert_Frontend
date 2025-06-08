'use client'
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBriefcase,
  faGraduationCap,
  faChartLine,
} from "@fortawesome/free-solid-svg-icons";

const Program = () => {
    return (
        <div className="bg-gray-50 py-16 px-8 lg:px-36 border-t border-gray-100">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
                    Professional Development Framework
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                        <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                            <FontAwesomeIcon icon={faBriefcase} className="text-blue-600 text-2xl" />
                        </div>
                        <h3 className="text-xl font-semibold mb-3 text-gray-900">
                            Project Portfolio
                        </h3>
                        <p className="text-gray-600">
                            Build 3-5 production-grade projects with code reviews from senior
                            developers
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                        <div className="w-16 h-16 bg-green-50 rounded-xl flex items-center justify-center mb-4">
                            <FontAwesomeIcon
                                icon={faGraduationCap}
                                className="text-green-600 text-2xl"
                            />
                        </div>
                        <h3 className="text-xl font-semibold mb-3 text-gray-900">
                            Mentorship Program
                        </h3>
                        <p className="text-gray-600">
                            Weekly 1:1 sessions with industry experts and career coaching
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                        <div className="w-16 h-16 bg-purple-50 rounded-xl flex items-center justify-center mb-4">
                            <FontAwesomeIcon
                                icon={faChartLine}
                                className="text-purple-600 text-2xl"
                            />
                        </div>
                        <h3 className="text-xl font-semibold mb-3 text-gray-900">
                            Career Acceleration
                        </h3>
                        <p className="text-gray-600">
                            Exclusive access to our partner network and interview preparation
                            resources
                        </p>
                    </div>
                </div>
            </div>
        </div>

    );
}
export default Program;