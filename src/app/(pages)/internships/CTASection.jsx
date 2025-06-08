'use client'
import React from "react";
const CTASection = () => {
    return (
        <div className="bg-gradient-to-br from-blue-50 to-white py-16 px-8 lg:px-36 border-t border-gray-100">
            <div className="max-w-4xl mx-auto text-center">
                <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                        Start Your Professional Journey
                    </h2>
                    <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                        Join our next cohort and gain the skills, experience, and network to
                        succeed in today's competitive tech landscape
                    </p>
                    <div className="flex justify-center gap-4">
                        <button className="px-6 py-3 bg-gradient-to-r from-[#0062ff] to-[#4a90e2] hover:from-[#004ecb] hover:to-[#357ab7] text-white rounded-full font-medium transition-colors shadow-sm">
                            Browse Internships
                        </button>
                        <button className="px-6 py-3 border border-blue-600 text-blue-600 rounded-full font-medium hover:bg-blue-50 transition-colors">
                            Attend Info Session
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default CTASection;
