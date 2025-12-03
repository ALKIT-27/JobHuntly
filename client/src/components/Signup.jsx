// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import signupImage from "../assets/rocket-bg.jpg";

// const Signup = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     mobile: "",
//     email: "",
//     password: "",
//   });

//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);

//     console.log("Signup submitted:", formData);

//     setTimeout(() => {
//       setIsSubmitting(false);
//       alert("Signup successful (demo)!");
//     }, 900);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
//       <div className="max-w-4xl w-full grid md:grid-cols-2 bg-white shadow-2xl rounded-2xl overflow-hidden">

//         {/* LEFT SIDE IMAGE */}
//         <div className="hidden md:block">
//           <img
//             src={signupImage}
//             alt="Signup Illustration"
//             className="w-full h-full object-cover"
//           />
//         </div>

//         {/* RIGHT SIDE FORM */}
//         <div className="p-8 sm:p-10">
//           <h2 className="text-3xl font-semibold text-gray-800 mb-2">Sign Up</h2>
//           <p className="text-gray-500 text-sm mb-6">
//             It only takes a minute to create your account.
//           </p>

//           <form className="space-y-4" onSubmit={handleSubmit}>
//             {/* Name */}
//             <div>
//               <label className="block text-sm text-gray-700 mb-1">Name</label>
//               <input
//                 type="text"
//                 name="name"
//                 placeholder="Enter your name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 required
//                 className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>

//             {/* Mobile */}
//             <div>
//               <label className="block text-sm text-gray-700 mb-1">
//                 Mobile Number
//               </label>
//               <input
//                 type="tel"
//                 name="mobile"
//                 placeholder="Enter your mobile number"
//                 value={formData.mobile}
//                 onChange={handleChange}
//                 required
//                 className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>

//             {/* Email */}
//             <div>
//               <label className="block text-sm text-gray-700 mb-1">Email</label>
//               <input
//                 type="email"
//                 name="email"
//                 placeholder="Enter your email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 required
//                 className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>

//             {/* Password */}
//             <div>
//               <label className="block text-sm text-gray-700 mb-1">
//                 Password
//               </label>
//               <input
//                 type="password"
//                 name="password"
//                 placeholder="Enter a password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 required
//                 className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>

//             {/* Button */}
//             <button
//               type="submit"
//               disabled={isSubmitting}
//               className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg mt-4 transition"
//             >
//               {isSubmitting ? "Signing up..." : "Signup"}
//             </button>
//           </form>

//           <p className="text-xs text-gray-500 mt-4">
//             Already have an account?{" "}
//             <Link
//               to="/login"
//               className="text-blue-600 font-medium hover:underline"
//             >
//               Login here
//             </Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Signup;

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  getAuth,
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import Swal from "sweetalert2";

import app from "../firebase/firebase.config.js";
import signupImage from "../assets/rocket-bg.jpg"; // your rocket image

const auth = getAuth(app);

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // 1) Create user with email & password
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

      // 2) Set display name
      await updateProfile(userCredential.user, {
        displayName: formData.name,
      });

      Swal.fire({
        icon: "success",
        title: "Account created!",
        text: "You can now log in with your email & password.",
      });

      // 3) Redirect to login
      navigate("/login");
    } catch (error) {
      console.error("Signup error:", error);
      Swal.fire({
        icon: "error",
        title: "Signup failed",
        text: error.message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-4xl w-full grid md:grid-cols-2 bg-white shadow-2xl rounded-2xl overflow-hidden">
        {/* LEFT SIDE IMAGE */}
        <div className="hidden md:block">
          <img
            src={signupImage}
            alt="Signup Illustration"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="p-8 sm:p-10">
          <h2 className="text-3xl font-semibold text-gray-800 mb-2">Sign Up</h2>
          <p className="text-sm text-gray-500 mb-6">
            It only takes a minute to create your account.
          </p>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Name */}
            <div>
              <label className="block text-sm text-gray-700 mb-1">Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Mobile */}
            <div>
              <label className="block text-sm text-gray-700 mb-1">
                Mobile Number
              </label>
              <input
                type="tel"
                name="mobile"
                placeholder="Enter your mobile number"
                value={formData.mobile}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm text-gray-700 mb-1">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                name="password"
                placeholder="Enter a password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                width: "100%",
                backgroundColor: "#2563EB",
                color: "white",
                padding: "10px 16px",
                borderRadius: "8px",
                fontWeight: 600,
                border: "none",
                marginTop: "12px",
                cursor: isSubmitting ? "not-allowed" : "pointer",
                opacity: isSubmitting ? 0.7 : 1,
              }}
              className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 mt-3 transition disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <p className="text-xs text-gray-500 mt-4">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-600 font-medium hover:underline"
            >
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;