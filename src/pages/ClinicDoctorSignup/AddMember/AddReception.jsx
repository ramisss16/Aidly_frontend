import React, { useState } from "react";
import { ArrowLeftIcon } from "@heroicons/react/24/solid";
import { Link, useNavigate } from "react-router-dom";

const DocReceptionAdd = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({});

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#1A5F48] via-[#89C9CA] to-[#C6EBE8] p-4">

      <div className="bg-white w-full max-w-4xl rounded-xl shadow-lg p-6 md:p-8 border">

        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <ArrowLeftIcon
            className="w-6 h-6 text-black  cursor-pointer"
          />
          <h2 className="text-xl md:text-2xl font-bold mx-auto">
            Clinic Receptionist Detail
          </h2>
        </div>


        {/* Full Name */}
        <div className="flex items-center md:gap-2 mb-5">

          <label className="text-sm sm:text-lg font-semibold w-28 sm:w-48 ml-2 sm:ml-10">
            Full Name
          </label>

          <input
            name="fullName"
            onChange={handleChange}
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
      className="sm:w-full w-[80px] sm:flex-1 min-w-0 bg-gray-200 p-2 rounded-md outline-none text-sm sm:text-base"
    />

    <button className="bg-blue-600 text-white px-2 sm:px-5 py-1 sm:py-2 rounded-md text-sm sm:text-base w-fit sm:w-auto  hover:bg-blue-700">
      Verify
    </button>

  </div>

</div>

        {/* Upload  photo*/}
          <div className="flex flex-col items-start   md:gap-2 mb-5">

  <label className="text-sm sm:text-lg font-semibold w-full ml-2  mb-2 sm:ml-10">
  Photo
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

{/* Specialization */}
 <div className="flex items-center md:gap-2 mb-5">

          <label className="text-sm sm:text-lg font-semibold w-28 sm:w-48 ml-2 sm:ml-10">
            Employee ID
          </label>

          <input
            name="specialization"
            onChange={handleChange}
            className="flex-1 min-w-0 bg-gray-200 p-2 rounded-md outline-none text-sm sm:text-base"
          />

        </div>

{/* Admin name (workign under) */}
 <div className="flex items-center md:gap-2 mb-5">

          <label className="text-sm sm:text-lg font-semibold w-28 sm:w-48 ml-2 sm:ml-10">
            Admin Name (Working Under)
          </label>

          <input
            name="Adminname"
            onChange={handleChange}
            className="flex-1 min-w-0 bg-gray-200 p-2 rounded-md outline-none text-sm sm:text-base"
          />

        </div>

{/* Admin ID */}
 <div className="flex items-center md:gap-2 mb-5">

          <label className="text-sm sm:text-lg font-semibold w-28 sm:w-48 ml-2 sm:ml-10">
            Admin ID
          </label>

          <input
            name="AdminID"
            onChange={handleChange}
            className="flex-1 min-w-0 bg-gray-200 p-2 rounded-md outline-none text-sm sm:text-base"
          />

        </div>


  


        {/* ID Experience Certificate*/}
          <div className="flex flex-col items-start   md:gap-2 mb-5">

  <label className="text-sm sm:text-lg font-semibold w-full ml-2  mb-2 sm:ml-10">
  Upload Your Experience Certificate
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


        {/* ID proof*/}
          <div className="flex flex-col items-start   md:gap-2 mb-5">

  <label className="text-sm sm:text-lg font-semibold w-full ml-2  mb-2 sm:ml-10">
  Upload an ID Proof (Aadhar or PAN)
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
            className="flex-1 min-w-0 bg-gray-200 p-2 rounded-md outline-none text-sm sm:text-base"
          />

        </div>

         {/* shifting start timing */}
        <div className="flex items-center md:gap-2 mb-5">

          <label className="text-sm sm:text-lg font-semibold w-30 sm:w-48 ml-2 sm:ml-10">
            Shift Start Time
          </label>

          <input
            name="shiftingtime"
            type="time"
            onChange={handleChange}
            className="flex-1 min-w-0 bg-gray-200 p-2 rounded-md outline-none text-sm sm:text-base"
          />

        </div>

         {/* shifting End timing */}
        <div className="flex items-center md:gap-2 mb-5">

          <label className="text-sm sm:text-lg font-semibold w-30 sm:w-48 ml-2 sm:ml-10">
            Shift End Time
          </label>

          <input
            name="shiftingtime"
            type="time"
            onChange={handleChange}
            className="flex-1 min-w-0 bg-gray-200 p-2 rounded-md outline-none text-sm sm:text-base"
          />

        </div>

        {/* BUTTON */}
        <div className="flex justify-center mt-8">
         
          <button onClick={()=>navigate("/Clinic-Doctor-Add-Receptionist-successPage")}
          className="bg-blue-600 text-white px-10 py-2 rounded-md text-lg shadow-md hover:bg-blue-700">
            Submit
          </button>
         
        </div>

      </div>
    </div>
  );
};

export default DocReceptionAdd;