import React, { useState } from "react";
import Navbar_C from "../../components/DataAnalysis/Navbar_C";
import Footer from "../../components/Footer/Footer";
import FAQ_R from "./FAQ_R";
import { API_ENDPOINTS } from "../../Config/api";


const ReferralPage = () => {
  const [referralData, setReferralData] = useState(null);
  const [loading, setLoading] = useState(false);

  // to generate referral code/link
  const handleGenerateReferral = async () => {
  setLoading(true);
  try {
    const response = await fetch(API_ENDPOINTS.GENERATE_REFERRAL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("access")}`,
      },
      body: JSON.stringify({ platform: "link" }),
    });

    const data = await response.json();
    setReferralData(data);
  } catch (error) {
    console.error("Error generating referral:", error);
    alert("Something went wrong while generating referral.");
  } finally {
    setLoading(false);
  }
};


  // Copy referral code
  const handleCopy = () => {
    if (referralData?.referral_code) {
      navigator.clipboard.writeText(referralData.referral_code);
      alert("Referral code copied!");
    }
  };

  // Share on WhatsApp
  const handleWhatsAppShare = () => {
    if (!referralData) return;
    const message = referralData.message;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <>
      <div className="w-full h-full bg-white px-0 py-0 mb-20 flex flex-col items-center">
        <Navbar_C />

        {/* Go Back */}
        <div className="w-full px-20 mt-3 py-3">
          <button
            onClick={() => window.history.back()}
            className="text-lg text-gray-600 hover:text-orange-500"
          >
            ← Go back
          </button>
        </div>

        {/* Main Content */}
        <div className="w-full max-w-7xl bg-white p-10 grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Left Side */}
          <div>
            <h2 className="text-3xl font-bold mb-4">
              Refer in Just <span className="text-orange-500">3 Steps</span>
            </h2>
            <p className="text-orange-500 text-[24px] mb-3">
              Choose a course, get your referral code, and share it to earn
              rewards.
            </p>
            <p className="text-[18px] mb-6">
              Select your course, generate your referral link, and share it with
              your friends to earn exciting rewards.
            </p>
          </div>

          {/* Right Side (Referral Code Box) */}
          <div className="bg-orange-50 p-6 rounded-xl shadow-sm">
            <p className="text-orange-500 font-semibold text-[24px] mb-3">
              Referral Code
            </p>

            {/* If referral not generated yet */}
            {!referralData ? (
              <button
                onClick={handleGenerateReferral}
                disabled={loading}
                className="w-full bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition"
              >
                {loading ? "Generating..." : "Generate Referral Code"}
              </button>
            ) : (
              <>
                {/* Show referral code */}
                <div className="flex items-center gap-2 mb-3">
                  <input
                    type="text"
                    value={referralData.referral_code}
                    readOnly
                    className="px-4 py-2 border rounded-lg flex-1 font-mono text-lg text-gray-700 bg-white shadow-sm"
                  />
                  <button
                    onClick={handleCopy}
                    className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600"
                  >
                    Copy
                  </button>
                </div>

                {/* WhatsApp Share Button */}
                <button
                  onClick={handleWhatsAppShare}
                  className="w-full bg-orange-500 text-white text-[20px] px-6 py-2 rounded-lg hover:bg-orange-600 transition mt-2"
                >
                  Share via WhatsApp
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      <FAQ_R />
      <Footer />
    </>
  );
};

export default ReferralPage;
