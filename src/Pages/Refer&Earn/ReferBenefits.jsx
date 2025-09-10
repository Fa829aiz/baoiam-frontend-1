// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import MoneyImage from "../../assets/Refer&Earn/Paise.png";

// const ReferBenefits = ({ isLoggedIn }) => {
//   const [formData, setFormData] = useState({
//     full_name: "",
//     email: "",
//     contact_number: "",
//     referral_code: "",
//   });

//   const [message, setMessage] = useState("");
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // ✅ make it async so await works
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!isLoggedIn) {
//       alert("Please login/signup first");
//       return;
//     }

//     try {
//     const response = await fetch("http://127.0.0.1:8000/referral/api/referrals/submit-form/", {
//   method: "POST",
//   headers: {
//     "Content-Type": "application/json",
//   },
//   body: JSON.stringify(formData),
// });


//       if (response.ok) {
//         const data = await response.json();
//         setMessage(data.message || "Form submitted successfully!");
//         console.log("Submission ID:", data.submission_id);
//         navigate("/referral");
//       } else {
//         const errorData = await response.json();
//         setMessage(errorData.error || "Failed to submit form.");
//         console.error("Error:", errorData);
//       }
//     } catch (error) {
//       console.error("Network error:", error);
//       setMessage("Something went wrong. Please try again later.");
//     }
//   };

//   return (
//     <section className="w-full bg-[#f9f9f9] py-16 px-6 md:px-12 lg:px-24 text-center font-['Poppins']">
//       <h2 className="text-3xl sm:text-4xl font-bold mb-2">
//         Benefits of being <span className="text-orange-500">a Referrer</span>
//       </h2>
//       <p className="text-gray-600 text-base sm:text-lg mb-12">
//         Refer your friends to our courses and earn exclusive rewards and
//         benefits.
//       </p>

//       <div className="flex flex-col lg:flex-row items-center justify-center bg-white rounded-xl shadow-md p-6 lg:p-10 gap-8 max-w-6xl mx-auto">
//         {/* Left: Form */}
//         <div className="bg-orange-500 text-white rounded-xl p-6 lg:p-10 w-full lg:w-1/2 lg:mx-8">
//           <h3 className="text-xl font-bold mb-6 text-center">Start Referring</h3>
//           <form className="space-y-4" onSubmit={handleSubmit}>
//             <input
//               type="text"
//               name="full_name"
//               placeholder="Full Name *"
//               value={formData.full_name}
//               onChange={handleChange}
//               className="w-full px-4 py-2 rounded-md text-black bg-white"
//               required
//             />
//             <input
//               type="email"
//               name="email"
//               placeholder="Email *"
//               value={formData.email}
//               onChange={handleChange}
//               className="w-full px-4 py-2 rounded-md text-black bg-white"
//               required
//             />
//             <input
//               type="text"
//               name="contact_number"
//               placeholder="Contact Number *"
//               value={formData.contact_number}
//               onChange={handleChange}
//               className="w-full px-4 py-2 rounded-md text-black bg-white"
//               required
//             />
//             <input
//               type="text"
//               name="referral_code"
//               placeholder="Referral Code (if have any)"
//               value={formData.referral_code}
//               onChange={handleChange}
//               className="w-full px-4 py-2 rounded-md text-black bg-white"
//             />
//             <button
//               type="submit"
//               className="w-full bg-black text-white font-semibold py-2 rounded-md mt-4 hover:bg-gray-800 transition"
//             >
//               Submit
//             </button>
//             {message && <p className="mt-4 text-center text-sm">{message}</p>}
//           </form>
//         </div>

//         {/* Right: Image */}
//         <div className="relative w-full lg:w-1/2 flex justify-center items-center">
//           <img
//             src={MoneyImage}
//             alt="Money"
//             className="w-[280px] sm:w-[320px] md:w-[380px] object-contain"
//           />

//           {/* Benefit Tags */}
//           <div className="absolute top-4 left-4 bg-white border border-orange-500 text-sm px-4 py-1 rounded-full text-black">
//             assured discounts on our courses
//           </div>
//           <div className="absolute top-[50%] right-0 bg-white border border-orange-500 text-sm px-4 py-1 rounded-full text-black">
//             chance to win an android phone
//           </div>
//           <div className="absolute bottom-4 left-4 bg-white border border-orange-500 text-sm px-4 py-1 rounded-full text-black">
//             chance to win a brand new Laptop
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ReferBenefits;


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import MoneyImage from "../../assets/Refer&Earn/Paise.png";
import { API_ENDPOINTS } from "../../Config/api";

const ReferBenefits = ({ isLoggedIn }) => {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    contact_number: "",
    referral_code: "",
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isLoggedIn) {
      alert("Please login/signup first");
      return;
    }

    try {
      // ✅ First API: Save form data
      const response = await fetch(API_ENDPOINTS.REFERRAL_SUBMIT_FORM , {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        setMessage(data.message || "Form submitted successfully!");
        console.log("Submission ID:", data.submission_id);

        
        // ✅ Second API: Apply referral code (only if entered)
        if (formData.referral_code) {
          const referralResponse = await fetch(API_ENDPOINTS.GENERATE_REFERRAL , {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email: formData.email,
              referral_code: formData.referral_code,
            }),
          });

          if (referralResponse.ok) {
            const referralData = await referralResponse.json();
            setMessage(referralData.message || "Referral code applied successfully!");
          } else {
            const referralError = await referralResponse.json();
            setMessage(referralError.error || "Failed to apply referral code.");
          }
        }

        navigate("/referral");
      } else {
        const errorData = await response.json();
        setMessage(errorData.error || "Failed to submit form.");
        console.error("Error:", errorData);
      }
      
    } catch (error) {
      console.error("Network error:", error);
      setMessage("Something went wrong. Please try again later.");
    }
  };

  return (
    <section className="w-full bg-[#f9f9f9] py-16 px-6 md:px-12 lg:px-24 text-center font-['Poppins']">
      <h2 className="text-3xl sm:text-4xl font-bold mb-2">
        Benefits of being <span className="text-orange-500">a Referrer</span>
      </h2>
      <p className="text-gray-600 text-base sm:text-lg mb-12">
        Refer your friends to our courses and earn exclusive rewards and
        benefits.
      </p>

      <div className="flex flex-col lg:flex-row items-center justify-center bg-white rounded-xl shadow-md p-6 lg:p-10 gap-8 max-w-6xl mx-auto">
        {/* Left: Form */}
        <div className="bg-orange-500 text-white rounded-xl p-6 lg:p-10 w-full lg:w-1/2 lg:mx-8">
          <h3 className="text-xl font-bold mb-6 text-center">Start Referring</h3>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <input
              type="text"
              name="full_name"
              placeholder="Full Name *"
              value={formData.full_name}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-md text-black bg-white"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email *"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-md text-black bg-white"
              required
            />
            <input
              type="text"
              name="contact_number"
              placeholder="Contact Number *"
              value={formData.contact_number}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-md text-black bg-white"
              required
            />
            <input
              type="text"
              name="referral_code"
              placeholder="Referral Code (if have any)"
              value={formData.referral_code}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-md text-black bg-white"
            />
            <button
              type="submit"
              className="w-full bg-black text-white font-semibold py-2 rounded-md mt-4 hover:bg-gray-800 transition"
            >
              Submit
            </button>
            {message && <p className="mt-4 text-center text-sm">{message}</p>}
          </form>
        </div>

        {/* Right: Image */}
        <div className="relative w-full lg:w-1/2 flex justify-center items-center">
          <img
            src={MoneyImage}
            alt="Money"
            className="w-[280px] sm:w-[320px] md:w-[380px] object-contain"
          />

          {/* Benefit Tags */}
          <div className="absolute top-4 left-4 bg-white border border-orange-500 text-sm px-4 py-1 rounded-full text-black">
            assured discounts on our courses
          </div>
          <div className="absolute top-[50%] right-0 bg-white border border-orange-500 text-sm px-4 py-1 rounded-full text-black">
            chance to win an android phone
          </div>
          <div className="absolute bottom-4 left-4 bg-white border border-orange-500 text-sm px-4 py-1 rounded-full text-black">
            chance to win a brand new Laptop
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReferBenefits;

