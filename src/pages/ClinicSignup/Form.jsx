// import React, { useState } from "react";

// import { useNavigate } from "react-router-dom";

// const ClinicForm = () => {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     specialistsType: "",
//     doctorType: "",
//     visitType: "",
//     supportStaff: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

// const handleSubmit = (e) => {
//   e.preventDefault();

//   // save in localStorage
//   localStorage.setItem("clinicForm", JSON.stringify(formData));

//   console.log("Saved:", formData);

//   if (formData.specialistsType === "1 Specialist") {
//     navigate("/DocClinic-Details");
//   } else {
//     navigate("/clinic_Details");
//   }
// };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#1A5F48] via-[#89C9CA] to-[#C6EBE8] p-4">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white/80 backdrop-blur-md p-6 md:p-8 rounded-lg shadow-lg w-full max-w-[800px] border md:-mt-10"
//       >
//         <h2 className="text-lg md:text-2xl font-semibold mb-6">
//           Provide Answer For Following Question
//         </h2>

//         {/* Specialists */}
//         <label className="block mb-2 text-sm md:text-lg font-medium">
//           How many different Specialist are available in your clinic ?
//         </label>

//         <div className="flex flex-col gap-3 mb-8">
//           {["1 Specialist", "More than one Specialist"].map((item) => (
//             <label key={item} className="flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-lg cursor-pointer w-[250px] sm:w-[300px]">
//               <input
//                 type="radio"
//                 name="specialistsType"
//                 value={item}
//                 onChange={handleChange}
//               />
//               {item}
//             </label>
//           ))}
//         </div>

//         {/* Doctors */}
//         <label className="block mb-2 text-sm md:text-lg font-medium">
//           How many Doctor you have currently practicing in your clinic ?
//         </label>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
//           {["1 Doctor", "2 Doctors", "3 Doctors", "More than three Doctors"].map((item) => (
//             <label key={item} className="flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-lg cursor-pointer">
//               <input
//                 type="radio"
//                 name="doctorType"
//                 value={item}
//                 onChange={handleChange}
//               />
//               {item}
//             </label>
//           ))}
//         </div>

//         {/* Visit Mode */}
//         <label className="block mb-2 text-sm md:text-lg font-medium">
//           How do you manage patient visit ?
//         </label>

//         <div className="flex flex-col gap-3 mb-6">
//           {["Online", "Offline"].map((item) => (
//             <label key={item} className="flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-lg cursor-pointer">
//               <input
//                 type="radio"
//                 name="visitType"
//                 value={item}
//                 onChange={handleChange}
//               />
//               {item}
//             </label>
//           ))}
//         </div>

//         <button
//           type="submit"
//           className="bg-blue-600 text-white py-3 px-8 md:px-12 flex mx-auto rounded-md hover:bg-blue-700 transition"
//         >
//           Submit
//         </button>
//       </form>
//     </div>
//   );
// };

// export default ClinicForm;