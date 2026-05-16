// import React, { useState } from "react";
// import { ArrowLeftIcon } from "@heroicons/react/24/solid";
// import { Link, useNavigate } from "react-router-dom";

// function ClinicDoctor_details() {

//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({});

//   const handleChange = (e) => {
//     const { name, value, files } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: files ? files[0] : value,
//     }));
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#1A5F48] via-[#89C9CA] to-[#C6EBE8] p-4">
//       <div className="bg-white w-full max-w-4xl rounded-xl shadow-lg p-6 md:p-10 border">

//         {/* Header */}
//         <div className="flex items-center gap-3 mb-8">
//           <ArrowLeftIcon className="w-6 h-6 cursor-pointer" />
//           <h2 className="text-xl md:text-2xl font-bold mx-auto">
//             Clinic Details
//           </h2>
//         </div>

//         {/* Clinic Name */}
//         <div className="flex flex-col md:flex-row items-start md:items-center gap-3 mb-5">
//           <label className="w-full md:w-48 font-semibold">Clinic Name</label>
//           <input
//             name="clinicName"
//             onChange={handleChange}
//             className="w-full bg-gray-200 p-2 rounded-md outline-none"
//           />
//         </div>

//         {/* Address */}
//         <div className="flex flex-col md:flex-row items-start md:items-center gap-3 mb-5">
//           <label className="w-full md:w-48 font-semibold">Clinic Address</label>
//           <input
//             name="address"
//             onChange={handleChange}
//             className="w-full bg-gray-200 p-2 rounded-md outline-none"
//           />
//         </div>

//         {/* City + State */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
//           <div className="flex flex-col">
//             <label className="font-semibold mb-1">City</label>
//             <input
//               name="city"
//               onChange={handleChange}
//               className="bg-gray-200 p-2 rounded-md outline-none"
//             />
//           </div>

//           <div className="flex flex-col">
//             <label className="font-semibold mb-1">State</label>
//             <input
//               name="state"
//               onChange={handleChange}
//               className="bg-gray-200 p-2 rounded-md outline-none"
//             />
//           </div>
//         </div>

//         {/* Pincode */}
//         <div className="flex flex-col md:flex-row items-start md:items-center gap-3 mb-5">
//           <label className="w-full md:w-48 font-semibold">Pincode</label>
//           <input
//             name="pincode"
//             onChange={handleChange}
//             className="w-full md:w-1/2 bg-gray-200 p-2 rounded-md outline-none"
//           />
//         </div>

//         {/* Contact */}
//         <div className="flex flex-col md:flex-row items-start md:items-center gap-3 mb-5">
//           <label className="w-full md:w-48 font-semibold">
//             Contact Number
//           </label>
//           <input
//             name="contact"
//             onChange={handleChange}
//             className="w-full md:w-1/2 bg-gray-200 p-2 rounded-md outline-none"
//           />
//         </div>

//         {/* Email */}
//         <div className="flex flex-col md:flex-row items-start md:items-center gap-3 mb-5">
//           <label className="w-full md:w-48 font-semibold">Email Address</label>
//           <input
//             name="email"
//             onChange={handleChange}
//             className="w-full bg-gray-200 p-2 rounded-md outline-none"
//           />
//         </div>

//         {/* Registration */}
//         <div className="flex flex-col md:flex-row items-start md:items-center gap-3 mb-6">
//           <label className="w-full md:w-48 font-semibold">
//             Registration / License Number
//           </label>
//           <input
//             name="license"
//             onChange={handleChange}
//             className="w-full md:w-1/2 bg-gray-200 p-2 rounded-md outline-none"
//           />
//         </div>

//         {/* ================= UPLOAD SECTION ================= */}
//         <h3 className="text-lg md:text-xl font-semibold mb-4">
//           Upload Document for given Registration / License Number
//         </h3>

//         <div className="border-2 border-dashed border-blue-500 mx-auto sm:w-xl rounded-lg flex flex-col items-center justify-center p-8 mb-2">
//           <p className="text-gray-500 mb-4 text-center">
//             DRAG FILE HERE OR
//           </p>

//           <input
//             type="file"
//             name="document"
//             onChange={handleChange}
//             className="hidden"
//             id="upload"
//           />

//           <label
//             htmlFor="upload"
//             className="bg-blue-600 text-white px-6 py-2 rounded-full cursor-pointer hover:bg-blue-700"
//           >
//             Browse
//           </label>
//         </div>

//         <p className="text-gray-500 text-center mb-8">
//           Supported file types: .PDF .PNG .JPG
//         </p>

//         {/* Button */}
        
//         <div className="flex justify-center">
           
//           <button 
//           onClick={()=>navigate("/Clinic-Doctor-Signup")}
//           type="submit"
//           className="bg-blue-600 text-white px-10 py-3 rounded-md text-lg shadow-md hover:bg-blue-700">
//             Continue
//           </button>
         
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ClinicDoctor_details;


import React, { useState } from "react";
import { ArrowLeftIcon } from "@heroicons/react/24/solid";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ClinicDoctorForm = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

 const [formData, setFormData] = useState({
    fullName: "",
    ClinicEmail: "",
    phonenumber: "",
    Createpassword: "",
    confirmPassword: "",
    specialization: "",
    fee: "",
    fromTime: "",
    toTime: "",
    address: "",
    officialPhone: "",
    officialEmail: "",
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;

    if (type === "file") return; // file ignore

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // STEP 1 → NEXT
  const handleNext = () => {
    if (!formData.fullName || !formData.ClinicEmail || !formData.phonenumber) {
      alert("Fill all required fields");
      return;
    }

    if (formData.Createpassword !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    setStep(2);
  };

  // STEP 2 → NEXT
  const handleVerificationNext = () => {
    if (!formData.specialization || !formData.fee) {
      alert("Fill all required fields");
      return;
    }

    if (!formData.fromTime || !formData.toTime) {
      alert("Select time slot");
      return;
    }

    setStep(3);
  };

  // FINAL SUBMIT
  const handleSubmit = async () => {
    try {
      const clinicId = localStorage.getItem("clinicId"); // ✅ FIX

      const payload = {
        clinicId,
        name: formData.fullName,
        email: formData.ClinicEmail,
        phone: formData.phonenumber,
        password: formData.Createpassword,

        specialization: formData.specialization,
        consultationFee: Number(formData.fee),

        availableSlots: `${formData.fromTime} - ${formData.toTime}`,

        officialAddress: formData.address,
        officialContact: formData.officialPhone,
        officialEmail: formData.officialEmail,
      };

      console.log("FINAL PAYLOAD:", payload);

      await axios.post(
        "http://localhost:3000/api/clinic/doctor/register",
        payload
      );

      alert("Doctor Registered Successfully");

      navigate("/Clinic-Doctor-TermAndCondition");

    } catch (err) {
      console.log(err);
      alert("Error saving doctor");
    }
  };



  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#1A5F48] via-[#89C9CA] to-[#C6EBE8] p-4">
      <div className="bg-white w-full max-w-4xl rounded-xl shadow-lg p-6 md:p-8 border">

        {/* HEADER */}
        <div className="flex items-center gap-3 mb-8">
          <ArrowLeftIcon
            className="w-6 h-6 cursor-pointer"
            onClick={() => {
              if (step === 2) setStep(1);
              else if (step === 3) setStep(2);
              else navigate(-1);
            }}
          />

          <h2 className="text-xl md:text-2xl font-bold mx-auto">
            {step === 1 && "Clinic Details"}
            {step === 2 && "Clinic Doctor Signup"}
            {step === 3 && "Verification Details"}
          </h2>
        </div>

        {/* ================= STEP 1 ================= */}
        {step === 1 && (
          <>
             {/* Clinic Name */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-3 mb-5">
          <label className="w-full md:w-48 font-semibold">Clinic Name</label>
          <input
            name="clinicName"
            onChange={handleChange}
            type="text"
            className="w-full bg-gray-200 p-2 rounded-md outline-none"
          />
        </div>

        {/* Address */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-3 mb-5">
          <label className="w-full md:w-48 font-semibold">Clinic Address</label>
          <input
            name="address"
            onChange={handleChange}
            type="text"
            className="w-full bg-gray-200 p-2 rounded-md outline-none"
          />
        </div>

        {/* City + State */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
          <div className="flex flex-col">
            <label className="font-semibold mb-1">City</label>
            <input
              name="city"
              onChange={handleChange}
              type="text"
              className="bg-gray-200 p-2 rounded-md outline-none"
            />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold mb-1">State</label>
            <input
              name="state"
              onChange={handleChange}
              type="text"
              className="bg-gray-200 p-2 rounded-md outline-none"
            />
          </div>
        </div>

        {/* Pincode */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-3 mb-5">
          <label className="w-full md:w-48 font-semibold">Pincode</label>
          <input
            name="pincode"
            onChange={handleChange}
            type="number"
            className="w-full md:w-1/2 bg-gray-200 p-2 rounded-md outline-none"
          />
        </div>

        {/* Contact */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-3 mb-5">
          <label className="w-full md:w-48 font-semibold">
            Contact Number
          </label>
          <input
            name="contact"
            onChange={handleChange}
            type="number"
            className="w-full md:w-1/2 bg-gray-200 p-2 rounded-md outline-none"
          />
        </div>

        {/* Email */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-3 mb-5">
          <label className="w-full md:w-48 font-semibold">Email Address</label>
          <input
            name="ClinicEmail"
            onChange={handleChange}
            type="email"
            className="w-full bg-gray-200 p-2 rounded-md outline-none"
          />
        </div>

        {/* Registration */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-3 mb-6">
          <label className="w-full md:w-48 font-semibold">
            Registration / License Number
          </label>
          <input
            name="license"
            onChange={handleChange}
            type="text"
            className="w-full md:w-1/2 bg-gray-200 p-2 rounded-md outline-none"
          />
        </div>

        {/* ================= UPLOAD SECTION ================= */}
        <h3 className="text-lg md:text-xl font-semibold mb-4">
          Upload Document for given Registration / License Number
        </h3>

        <div className="border-2 border-dashed border-blue-500 mx-auto sm:w-xl rounded-lg flex flex-col items-center justify-center p-8 mb-2">
          <p className="text-gray-500 mb-4 text-center">
            DRAG FILE HERE OR
          </p>

          <input
            type="file"
            name="document"
            onChange={handleChange}
            className="hidden"
            id="upload"
          />

          <label
            htmlFor="upload"
            className="bg-blue-600 text-white px-6 py-2 rounded-full cursor-pointer hover:bg-blue-700"
          >
            Browse
          </label>
        </div>

        <p className="text-gray-500 text-center mb-8">
          Supported file types: .PDF .PNG .JPG
        </p>

        {/* Button */}
        
        <div className="flex justify-center">
           
          <button 
          onClick={handleNext}
          type="submit"
          className="bg-blue-600 text-white px-10 py-3 rounded-md text-lg shadow-md hover:bg-blue-700">
            Continue
          </button>
         
        </div>
          </>
        )}

        {/* ================= STEP 2 ================= */}
        {step === 2 && (
          <>
           
        {/* Full Name */}
        <div className="flex items-center md:gap-2 mb-5">

          <label className="text-sm sm:text-lg font-semibold w-28 sm:w-48 ml-2 sm:ml-10">
            Full Name
          </label>

          <input
            name="fullName"
            onChange={handleChange}
            type="text"
            className="flex-1 min-w-0 bg-gray-200 p-2 rounded-md outline-none text-sm sm:text-base"
          />

        </div>

        {/* Email */}
        <div className="flex items-center md:gap-2 mb-5">

          <label className="text-sm sm:text-lg font-semibold w-28 sm:w-48 ml-2 sm:ml-10">
            Email Address
          </label>

          <input
            name="email"
            onChange={handleChange}
            type="email"
            className="flex-1 min-w-0 bg-gray-200 p-2 rounded-md outline-none text-sm sm:text-base"
          />

        </div>

        {/* Phone + OTP */}

       <div className="flex items-start sm:items-center  md:gap-2 mb-5">

  <label className="text-sm sm:text-lg font-semibold w-28 sm:w-48 ml-2 sm:ml-10">
    Phone Number
  </label>

  <div className="flex flex-col sm:flex-row flex-1 gap-2 sm:gap-5">
    
    <input
      name="phonenumber"
      onChange={handleChange}
      type="number"
      className="w-full sm:flex-1 min-w-0 bg-gray-200 p-2 rounded-md outline-none text-sm sm:text-base"
    />

    <button className="bg-blue-600 text-white px-3 sm:px-5 py-1 sm:py-2 rounded-md text-sm sm:text-base w-fit sm:w-auto  hover:bg-blue-700">
      Get OTP
    </button>

  </div>

</div>

        {/* OTP Verify */}
        <div className="flex flex-col items-start   md:gap-2 mb-5">

  <label className="text-sm sm:text-lg font-semibold w-full ml-2  mb-2 sm:ml-10">
   Enter the OTP sent on your mobile number
  </label>

  <div className="flex flex-row flex-1 gap-3 sm:gap-5 sm:ml-[240px] ml-[120px]">
    
    <input
      name="otp"
      onChange={handleChange}
      type="number"
      className="sm:w-full w-[80px] sm:flex-1 min-w-0 bg-gray-200 p-2 rounded-md outline-none text-sm sm:text-base"
    />

    <button className="bg-blue-600 text-white px-2 sm:px-5 py-1 sm:py-2 rounded-md text-sm sm:text-base w-fit sm:w-auto  hover:bg-blue-700">
      Verify
    </button>

  </div>

</div>

        {/* Upload */}
          <div className="flex flex-col items-start   md:gap-2 mb-5">

  <label className="text-sm sm:text-lg font-semibold w-full ml-2  mb-2 sm:ml-10">
   Upload an ID Proof (Adhar or PAN)
  </label>

  <div className=" border-3 border-dashed border-blue-500 flex flex-col items-center justify-center mx-auto p-8">
    
    <p className="text-lg text-gray-500 mb-3">
              DRAG FILE HERE OR
            </p>

            <input
              type="file"
              name="idProof"
              onChange={handleChange}
              className="hidden"
              id="fileUpload"
            />

            <label
              htmlFor="fileUpload"
              className="bg-blue-600 text-white px-6 py-2 rounded-full mb-4 cursor-pointer  hover:bg-blue-700"
            >
              Browse
            </label>
            <p className="text-center text-gray-500 ">
            Supported file types: .PDF .PNG .JPG
          </p>

  </div>

</div>


    


        {/* PASSWORD */}
       <div className="flex items-center md:gap-2 mb-5">

          <label className="text-sm sm:text-lg font-semibold w-30 sm:w-48 ml-2 sm:ml-10">
            Create password
          </label>

          <input
            name="Createpassword"
            onChange={handleChange}
            type="password"
            className="flex-1 min-w-0 bg-gray-200 p-2 rounded-md outline-none text-sm sm:text-base"
          />

        </div>
         
         {/* confirm password */}
        <div className="flex items-center md:gap-2 mb-5">

          <label className="text-sm sm:text-lg font-semibold w-30 sm:w-48 ml-2 sm:ml-10">
            Confirm Password
          </label>

          <input
            name="confirmPassword"
            onChange={handleChange}
            type="password"
            className="flex-1 min-w-0 bg-gray-200 p-2 rounded-md outline-none text-sm sm:text-base"
          />

        </div>

        {/* BUTTON */}
        <div className="flex justify-center mt-8">
          
          <button onClick={handleVerificationNext}
          className="bg-blue-600 text-white px-10 py-2 rounded-md text-lg shadow-md hover:bg-blue-700">
            Continue
          </button>
          
        </div>
          </>
        )}

        {/* ================= STEP 3 ================= */}
        {step === 3 && (
          <>
             {/* Form */}
        <div className="space-y-5">

          {/* Specialization */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <label className="sm:w-1/3 font-medium">Specialization</label>
            <input
              name="specialization"
              onChange={handleChange}
              type="text"
              className="w-full sm:w-2/3 border rounded-md p-2 bg-gray-100"
            />
          </div>

          {/* Experience Certificate */}
          <div>
            <h3 className="font-semibold mb-2">
              Upload Your Experience Certificate
            </h3>

            <div className="border-2 border-dashed border-blue-500 rounded-lg p-6 text-center">
              <p className="text-gray-500 mb-3">DRAG FILE HERE OR</p>

              <button className="bg-blue-600 text-white px-6 py-2 rounded-full">
                Browse
              </button>

              <p className="text-sm text-gray-500 mt-3">
                Supported file types: .PDF .PNG .JPG
              </p>
            </div>
          </div>

          {/* License Certificate */}
          <div>
            <h3 className="font-semibold mb-2">
              Upload Your License Certificate
            </h3>

            <div className="border-2 border-dashed border-blue-500 rounded-lg p-6 text-center">
              <p className="text-gray-500 mb-3">DRAG FILE HERE OR</p>

              <button className="bg-blue-600 text-white px-6 py-2 rounded-full">
                Browse
              </button>
            </div>
          </div>

          {/* Consultation Fee */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <label className="sm:w-1/3 font-medium">Consultation Fee</label>
            <input
              type="number"
              name="fee"
              onChange={handleChange}
              className="w-full sm:w-2/3 border rounded-md p-2 bg-gray-100"
            />
          </div>

          {/* Available Time Slot */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <label className="sm:w-1/3 font-medium">Available Time Slot</label>
            <div className="flex gap-2 w-full sm:w-2/3">
              <input
                
                 name="fromTime" onChange={handleChange} type="time"
                className="w-1/2 border rounded-md p-2 bg-gray-100"
              />
              <input
                 name="toTime" onChange={handleChange} type="time"
                className="w-1/2 border rounded-md p-2 bg-gray-100"
              />
            </div>
          </div>

          {/* Address */}
          <div className="flex flex-col sm:flex-row gap-2">
            <label className="sm:w-1/3 font-medium">Address</label>
            <textarea
               name="address"
               onChange={handleChange}
               
              rows="3"
              className="w-full sm:w-2/3 border rounded-md p-2 bg-gray-100"
            />
          </div>

          {/* Contact */}
          <div className="flex flex-col sm:flex-row gap-2">
            <label className="sm:w-1/3 font-medium">
              Contact Number (Official)
            </label>
            <input
              type="number"
              onChange={handleChange}
              name="officialPhone"
              className="w-full sm:w-2/3 border rounded-md p-2 bg-gray-100"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col sm:flex-row gap-2">
            <label className="sm:w-1/3 font-medium">
              Email Address (Official)
            </label>
            <input
              type="email"
              name="officialEmail"
              onChange={handleChange}
              className="w-full sm:w-2/3 border rounded-md p-2 bg-gray-100"
            />
          </div>

          {/* Add Receptionist */}
            {/* ADD  receptionist  */}
   
  <div
   
    onClick={() => navigate("/Clinic-Doctor-Add-Receptionist")}
    className="w-[250px] sm:w-[300px] flex items-center mx-auto gap-6 bg-gray-200 rounded-xl mb-3 cursor-pointer hover:bg-gray-300 transition"
  >
    <div className="w-12 h-12 sm:w-17 sm:h-17 border-2 border-dashed border-blue-500 flex items-center justify-center text-2xl text-blue-600 rounded-md">
      +
    </div>
    <span className="text-lg">Add an Receptionist</span>
  </div>

          {/* Button */}
          <button onClick={handleSubmit}
           className="w-full bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold shadow-md hover:bg-blue-700 transition">
            Continue
          </button>

        </div>
          </>
        )}

      </div>
    </div>
  );
};

export default ClinicDoctorForm;