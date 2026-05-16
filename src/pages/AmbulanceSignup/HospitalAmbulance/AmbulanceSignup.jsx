import React, { useState } from "react";
import { ArrowLeftIcon } from "@heroicons/react/24/solid";
import { useNavigate, Link } from "react-router-dom";

const HospitalAmbulaceSignup = () => {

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
            Hospital Ambulance Sign Up
          </h2>
        </div>


        {/* Full Name */}
        <div className="flex items-center md:gap-2 mb-5">

          <label className="text-sm sm:text-lg font-semibold w-28 sm:w-48 ml-2 sm:ml-10">
            Hospital Name
          </label>

          <input
            name="fullName"
            onChange={handleChange}
            className="flex-1 min-w-0 bg-gray-200 p-2 rounded-md outline-none text-sm sm:text-base"
          />

        </div>

        {/* Drive name */}
        <div className="flex items-center md:gap-2 mb-5">

          <label className="text-sm sm:text-lg font-semibold w-28 sm:w-48 ml-2 sm:ml-10">
            Driver Name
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

 {/* Drive name */}
        <div className="flex items-center md:gap-2 mb-5">

          <label className="text-sm sm:text-lg font-semibold w-28 sm:w-48 ml-2 sm:ml-10">
            Hospital Address
          </label>

          <input
            name="email"
            onChange={handleChange}
            className="flex-1 min-w-0 bg-gray-200 px-2 py- rounded-md outline-none text-sm sm:text-base"
          />

        </div>

        {/* Upload driver Photo*/}
          <div className="flex flex-col items-start   md:gap-2 mb-5">

  <label className="text-sm sm:text-lg font-semibold w-full ml-2  mb-2 sm:ml-10">
  Upload Driver's Photo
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

        {/* Upload  license*/}
          <div className="flex flex-col items-start   md:gap-2 mb-5">

  <label className="text-sm sm:text-lg font-semibold w-full ml-2  mb-2 sm:ml-10">
   Upload Driver's Driving License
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
        {/* Upload aadhar */}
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

        {/* BUTTON */}
        <div className="flex justify-center mt-8">
          <Link to="/Hospital-vehical-details">
          <button className="bg-blue-600 text-white px-10 py-2 rounded-md text-lg shadow-md hover:bg-blue-700">
            Continue
          </button>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default HospitalAmbulaceSignup;


// import React, { useState } from "react";
// import { ArrowLeftIcon } from "@heroicons/react/24/solid";
// import axios from "axios";
// import { Link } from "react-router-dom";

// const HospitalAmbulanceSignup = () => {
//   const [step, setStep] = useState(1);

//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     phonenumber: "",
//     Createpassword: "",
//     confirmPassword: "",
//     specialization: "",
//     fee: "",
//     fromTime: "",
//     toTime: "",
//     address: "",
//     officialPhone: "",
//     officialEmail: "",
//   });

//   const handleChange = (e) => {
//     const { name, value, type } = e.target;

//     if (type === "file") return;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleNext = () => {
//     if (!formData.fullName || !formData.email || !formData.phonenumber) {
//       alert("Fill all required fields");
//       return;
//     }

//     if (formData.Createpassword !== formData.confirmPassword) {
//       alert("Passwords do not match");
//       return;
//     }

//     setStep(2);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#1A5F48] via-[#89C9CA] to-[#C6EBE8] p-4">
//       <div className="bg-white w-full max-w-4xl rounded-xl shadow-lg p-6 md:p-8 border">

//         {/* HEADER */}
//         <div className="flex items-center gap-3 mb-8">
//           <ArrowLeftIcon
//             className="w-6 h-6 cursor-pointer"
//             onClick={() => step === 2 && setStep(1)}
//           />
//           <h2 className="text-xl md:text-2xl font-bold mx-auto">
//             {step === 1 ? "Online Doctor Signup" : "Verification Details"}
//           </h2>
//         </div>

//         {/* ================= STEP 1 ================= */}
//         {step === 1 && (
//           <>
//             {/* Full Name */}
//         <div className="flex items-center md:gap-2 mb-5">

//           <label className="text-sm sm:text-lg font-semibold w-28 sm:w-48 ml-2 sm:ml-10">
//             Hospital Name
//           </label>

//           <input
//             name="fullName"
//             onChange={handleChange}
//             className="flex-1 min-w-0 bg-gray-200 p-2 rounded-md outline-none text-sm sm:text-base"
//           />

//         </div>

//         {/* Drive name */}
//         <div className="flex items-center md:gap-2 mb-5">

//           <label className="text-sm sm:text-lg font-semibold w-28 sm:w-48 ml-2 sm:ml-10">
//             Driver Name
//           </label>

//           <input
//             name="email"
//             onChange={handleChange}
//             className="flex-1 min-w-0 bg-gray-200 p-2 rounded-md outline-none text-sm sm:text-base"
//           />

//         </div>

//         {/* Phone + OTP */}

//        <div className="flex items-start sm:items-center  md:gap-2 mb-5">

//   <label className="text-sm sm:text-lg font-semibold w-28 sm:w-48 ml-2 sm:ml-10">
//     Phone Number
//   </label>

//   <div className="flex flex-col sm:flex-row flex-1 gap-2 sm:gap-5">
    
//     <input
//       name="phonenumber"
//       onChange={handleChange}
//       className="w-full sm:flex-1 min-w-0 bg-gray-200 p-2 rounded-md outline-none text-sm sm:text-base"
//     />

//     <button className="bg-blue-600 text-white px-3 sm:px-5 py-1 sm:py-2 rounded-md text-sm sm:text-base w-fit sm:w-auto  hover:bg-blue-700">
//       Get OTP
//     </button>

//   </div>

// </div>

//         {/* OTP Verify */}
//         <div className="flex flex-col items-start   md:gap-2 mb-5">

//   <label className="text-sm sm:text-lg font-semibold w-full ml-2  mb-2 sm:ml-10">
//    Enter the OTP sent on your mobile number
//   </label>

//   <div className="flex flex-row flex-1 gap-3 sm:gap-5 sm:ml-[240px] ml-[120px]">
    
//     <input
//       name="otp"
//       onChange={handleChange}
//       className="sm:w-full w-[80px] sm:flex-1 min-w-0 bg-gray-200 p-2 rounded-md outline-none text-sm sm:text-base"
//     />

//     <button className="bg-blue-600 text-white px-2 sm:px-5 py-1 sm:py-2 rounded-md text-sm sm:text-base w-fit sm:w-auto  hover:bg-blue-700">
//       Verify
//     </button>

//   </div>

// </div>

//  {/* Drive name */}
//         <div className="flex items-center md:gap-2 mb-5">

//           <label className="text-sm sm:text-lg font-semibold w-28 sm:w-48 ml-2 sm:ml-10">
//             Hospital Address
//           </label>

//           <input
//             name="email"
//             onChange={handleChange}
//             className="flex-1 min-w-0 bg-gray-200 px-2 py- rounded-md outline-none text-sm sm:text-base"
//           />

//         </div>

//         {/* Upload driver Photo*/}
//           <div className="flex flex-col items-start   md:gap-2 mb-5">

//   <label className="text-sm sm:text-lg font-semibold w-full ml-2  mb-2 sm:ml-10">
//   Upload Driver's Photo
//   </label>

//   <div className=" border-3 border-dashed border-blue-500 flex flex-col items-center justify-center mx-auto p-8">
    
//     <p className="text-lg text-gray-500 mb-3">
//               DRAG FILE HERE OR
//             </p>

//             <input
//               type="file"
//               name="idProof"
//               onChange={handleChange}
//               className="hidden"
//               id="fileUpload"
//             />

//             <label
//               htmlFor="fileUpload"
//               className="bg-blue-600 text-white px-6 py-2 rounded-full mb-4 cursor-pointer  hover:bg-blue-700"
//             >
//               Browse
//             </label>
//             <p className="text-center text-gray-500 ">
//             Supported file types: .PDF .PNG .JPG
//           </p>

//   </div>

// </div>

//         {/* Upload  license*/}
//           <div className="flex flex-col items-start   md:gap-2 mb-5">

//   <label className="text-sm sm:text-lg font-semibold w-full ml-2  mb-2 sm:ml-10">
//    Upload Driver's Driving License
//   </label>

//   <div className=" border-3 border-dashed border-blue-500 flex flex-col items-center justify-center mx-auto p-8">
    
//     <p className="text-lg text-gray-500 mb-3">
//               DRAG FILE HERE OR
//             </p>

//             <input
//               type="file"
//               name="idProof"
//               onChange={handleChange}
//               className="hidden"
//               id="fileUpload"
//             />

//             <label
//               htmlFor="fileUpload"
//               className="bg-blue-600 text-white px-6 py-2 rounded-full mb-4 cursor-pointer  hover:bg-blue-700"
//             >
//               Browse
//             </label>
//             <p className="text-center text-gray-500 ">
//             Supported file types: .PDF .PNG .JPG
//           </p>

//   </div>

// </div>
//         {/* Upload aadhar */}
//           <div className="flex flex-col items-start   md:gap-2 mb-5">

//   <label className="text-sm sm:text-lg font-semibold w-full ml-2  mb-2 sm:ml-10">
//    Upload an ID Proof (Adhar or PAN)
//   </label>

//   <div className=" border-3 border-dashed border-blue-500 flex flex-col items-center justify-center mx-auto p-8">
    
//     <p className="text-lg text-gray-500 mb-3">
//               DRAG FILE HERE OR
//             </p>

//             <input
//               type="file"
//               name="idProof"
//               onChange={handleChange}
//               className="hidden"
//               id="fileUpload"
//             />

//             <label
//               htmlFor="fileUpload"
//               className="bg-blue-600 text-white px-6 py-2 rounded-full mb-4 cursor-pointer  hover:bg-blue-700"
//             >
//               Browse
//             </label>
//             <p className="text-center text-gray-500 ">
//             Supported file types: .PDF .PNG .JPG
//           </p>

//   </div>

// </div>



//         {/* PASSWORD */}
//        <div className="flex items-center md:gap-2 mb-5">

//           <label className="text-sm sm:text-lg font-semibold w-30 sm:w-48 ml-2 sm:ml-10">
//             Create password
//           </label>

//           <input
//             name="Createpassword"
//             onChange={handleChange}
//             className="flex-1 min-w-0 bg-gray-200 p-2 rounded-md outline-none text-sm sm:text-base"
//           />

//         </div>
         
//          {/* confirm password */}
//         <div className="flex items-center md:gap-2 mb-5">

//           <label className="text-sm sm:text-lg font-semibold w-30 sm:w-48 ml-2 sm:ml-10">
//             Confirm Password
//           </label>

//           <input
//             name="confirmPassword"
//             onChange={handleChange}
//             className="flex-1 min-w-0 bg-gray-200 p-2 rounded-md outline-none text-sm sm:text-base"
//           />

//         </div>

//         {/* BUTTON */}
//         <div className="flex justify-center mt-8">
//           <Link to="/Hospital-vehical-details">
//           <button className="bg-blue-600 text-white px-10 py-2 rounded-md text-lg shadow-md hover:bg-blue-700">
//             Continue
//           </button>
//           </Link>
//         </div>
//           </>
//         )}

//         {/* ================= STEP 2 ================= */}
//         {step === 2 && (
//          <>
         
//                  {/* Name */}
//                  <div className="flex items-center md:gap-2 mb-5">
         
//                    <label className="text-sm sm:text-lg font-semibold w-28 sm:w-48 ml-2 sm:ml-10">
//                      Ambulance Type
//                    </label>
         
//                    <input
//                      name="fullName"
//                      onChange={handleChange}
//                      className="flex-1 min-w-0 bg-gray-200 p-2 rounded-md outline-none text-sm sm:text-base"
//                    />
         
//                  </div>
         
//                  {/* vehical number */}
//                  <div className="flex items-center md:gap-2 mb-5">
         
//                    <label className="text-sm sm:text-lg font-semibold w-28 sm:w-48 ml-2 sm:ml-10">
//                      Vehical Number
//                    </label>
         
//                    <input
//                      name="number"
//                      onChange={handleChange}
//                      className="flex-1 min-w-0 bg-gray-200 p-2 rounded-md outline-none text-sm sm:text-base"
//                    />
         
//                  </div>
         
              
         
              
         
//           {/* license */}
//                  <div className="flex items-center md:gap-2 mb-5">
         
//                    <label className="text-sm sm:text-lg font-semibold w-28 sm:w-48 ml-2 sm:ml-10">
//                     vehical Registration\License Number
//                    </label>
         
//                    <input
//                      name="number2"
//                      onChange={handleChange}
//                      className="flex-1 min-w-0 bg-gray-200 px-2 py- rounded-md outline-none text-sm sm:text-base"
//                    />
         
//                  </div>
         
//                  {/* registartion certifoicate*/}
//                    <div className="flex flex-col items-start   md:gap-2 mb-5">
         
//            <label className="text-sm sm:text-lg font-semibold w-full ml-2  mb-2 sm:ml-10">
//            Upload Vehical Registration Number
//            </label>
         
//            <div className=" border-3 border-dashed border-blue-500 flex flex-col items-center justify-center mx-auto p-8">
             
//              <p className="text-lg text-gray-500 mb-3">
//                        DRAG FILE HERE OR
//                      </p>
         
//                      <input
//                        type="file"
//                        name="idProof"
//                        onChange={handleChange}
//                        className="hidden"
//                        id="fileUpload"
//                      />
         
//                      <label
//                        htmlFor="fileUpload"
//                        className="bg-blue-600 text-white px-6 py-2 rounded-full mb-4 cursor-pointer  hover:bg-blue-700"
//                      >
//                        Browse
//                      </label>
//                      <p className="text-center text-gray-500 ">
//                      Supported file types: .PDF .PNG .JPG
//                    </p>
         
//            </div>
         
//          </div>
         
//                  {/* Upload  photo*/}
//                    <div className="flex flex-col items-start   md:gap-2 mb-5">
         
//            <label className="text-sm sm:text-lg font-semibold w-full ml-2  mb-2 sm:ml-10">
//             Upload Vehical Photo
//            </label>
         
//            <div className=" border-3 border-dashed border-blue-500 flex flex-col items-center justify-center mx-auto p-8">
             
//              <p className="text-lg text-gray-500 mb-3">
//                        DRAG FILE HERE OR
//                      </p>
         
//                      <input
//                        type="file"
//                        name="idProof"
//                        onChange={handleChange}
//                        className="hidden"
//                        id="fileUpload"
//                      />
         
//                      <label
//                        htmlFor="fileUpload"
//                        className="bg-blue-600 text-white px-6 py-2 rounded-full mb-4 cursor-pointer  hover:bg-blue-700"
//                      >
//                        Browse
//                      </label>
//                      <p className="text-center text-gray-500 ">
//                      Supported file types: .PDF .PNG .JPG
//                    </p>
         
//            </div>
         
//          </div>
          
//                  {/* BUTTON */}
//                  <div className="flex justify-center mt-8">
//                    <Link to="/Hospital-Ambulance-TermAndCondition">
//                    <button className="bg-blue-600 text-white px-10 py-2 rounded-md text-lg shadow-md hover:bg-blue-700">
//                      Continue
//                    </button>
//                    </Link>
//                  </div>
         
//          </>
//         )}

//       </div>
//     </div>
//   );
// };

// export default HospitalAmbulanceSignup;