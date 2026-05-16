import React, { useState } from "react";
import { ArrowLeftIcon } from "@heroicons/react/24/solid";
import { useNavigate, Link } from "react-router-dom";

const HospitalVehicalDetails = () => {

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
            Vehical Details
          </h2>
        </div>


        {/* Name */}
        <div className="flex items-center md:gap-2 mb-5">

          <label className="text-sm sm:text-lg font-semibold w-28 sm:w-48 ml-2 sm:ml-10">
            Ambulance Type
          </label>

          <input
            name="fullName"
            onChange={handleChange}
            className="flex-1 min-w-0 bg-gray-200 p-2 rounded-md outline-none text-sm sm:text-base"
          />

        </div>

        {/* vehical number */}
        <div className="flex items-center md:gap-2 mb-5">

          <label className="text-sm sm:text-lg font-semibold w-28 sm:w-48 ml-2 sm:ml-10">
            Vehical Number
          </label>

          <input
            name="number"
            onChange={handleChange}
            className="flex-1 min-w-0 bg-gray-200 p-2 rounded-md outline-none text-sm sm:text-base"
          />

        </div>

     

     

 {/* license */}
        <div className="flex items-center md:gap-2 mb-5">

          <label className="text-sm sm:text-lg font-semibold w-28 sm:w-48 ml-2 sm:ml-10">
           vehical Registration\License Number
          </label>

          <input
            name="number2"
            onChange={handleChange}
            className="flex-1 min-w-0 bg-gray-200 px-2 py- rounded-md outline-none text-sm sm:text-base"
          />

        </div>

        {/* registartion certifoicate*/}
          <div className="flex flex-col items-start   md:gap-2 mb-5">

  <label className="text-sm sm:text-lg font-semibold w-full ml-2  mb-2 sm:ml-10">
  Upload Vehical Registration Number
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

        {/* Upload  photo*/}
          <div className="flex flex-col items-start   md:gap-2 mb-5">

  <label className="text-sm sm:text-lg font-semibold w-full ml-2  mb-2 sm:ml-10">
   Upload Vehical Photo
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
 
        {/* BUTTON */}
        <div className="flex justify-center mt-8">
          <Link to="/Hospital-Ambulance-TermAndCondition">
          <button className="bg-blue-600 text-white px-10 py-2 rounded-md text-lg shadow-md hover:bg-blue-700">
            Continue
          </button>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default HospitalVehicalDetails;