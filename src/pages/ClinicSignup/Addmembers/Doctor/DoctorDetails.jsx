import React, { useState } from "react";
import { ArrowLeftIcon } from "@heroicons/react/24/solid";
import { useNavigate } from "react-router-dom";
import api from "../../../../service/api";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Clinic_doc_Details = () => {

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({});

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } =
      e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files
        ? files[0]
        : value,
    }));
  };


  const handleSubmit = async () => {
    try {
      setLoading(true);

      if (
        formData.Createpassword !==
        formData.confirmPassword
      ) {
        alert("Passwords do not match");
        setLoading(false);
        return;
      }

      const clinicId =
        sessionStorage.getItem(
          "clinicId"
        );

      if (!clinicId) {
        alert(
          "Clinic not found"
        );
        return;
      }


      const form =
        new FormData();

      form.append(
        "clinicId",
        clinicId
      );

      form.append(
        "name",
        formData.fullName
      );

      form.append(
        "email",
        formData.email
      );

      form.append(
        "phone",
        formData.phonenumber
      );

      form.append(
        "password",
        formData.Createpassword
      );

      form.append(
        "specialization",
        formData.specialization
      );

      form.append(
        "officialAddress",
        formData.officialAddress ||
        ""
      );

      form.append(
        "officialContact",
        formData.officialContact ||
        ""
      );

      form.append(
        "officialEmail",
        formData.officialEmail ||
        ""
      );

      // files
      if (formData.photo) {
        form.append(
          "photo",
          formData.photo
        );
      }

      if (
        formData.aadhaarDocument
      ) {
        form.append(
          "aadhaarDocument",
          formData.aadhaarDocument
        );
      }

      if (
        formData.panDocument
      ) {
        form.append(
          "panDocument",
          formData.panDocument
        );
      }

      if (
        formData.experienceCertificate
      ) {
        form.append(
          "experienceCertificate",
          formData.experienceCertificate
        );
      }

      if (
        formData.qualificationCertificate
      ) {
        form.append(
          "qualificationCertificate",
          formData.qualificationCertificate
        );
      }

      const response = await api.post(
        "/clinic/doctor/register",
        form,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      console.log(response.data);

      alert(
        "Doctor Added"
      );

     sessionStorage.setItem(
  "doctorId",
  response.data.data.doctorId
);

      navigate(
        "/succesful-add-doctor"
      );

    } catch (err) {
      console.log(
        err.response?.data
      );

      alert(
        err.response?.data
          ?.message ||
        "Error adding doctor"
      );
    } finally {
      setLoading(false);
    }
  };



  return (

    <>
      {loading && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="w-16 h-16 border-4 border-white border-t-blue-600 rounded-full animate-spin"></div>
        </div>
      )}

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#1A5F48] via-[#89C9CA] to-[#C6EBE8] p-4">

        <div className="bg-white w-full max-w-4xl rounded-xl shadow-lg p-6 md:p-8 border">

          {/* Header */}
          <div className="flex items-center gap-3 mb-8">
            <ArrowLeftIcon
              className="w-6 h-6 text-black  cursor-pointer"
              onClick={() => navigate(-1)}
            />
            <h2 className="text-xl md:text-2xl font-bold mx-auto">
              Clinic Doctor Detail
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

          <h3 className="text-lg md:text-xl font-semibold mb-4">
            Upload Photo
          </h3>

          <div className="border-2 border-dashed border-blue-500 mx-auto rounded-lg flex flex-col items-center justify-center p-8 mb-2">
            <p className="text-gray-500 mb-4 text-center">
              DRAG FILE HERE OR
            </p>

            <input type="file"
              name="photo"
              id="fileUpload"
              onChange={handleChange}
              className="hidden"
            />

            <label htmlFor="fileUpload" className="bg-blue-600 text-white px-6 py-2 rounded-full cursor-pointer hover:bg-blue-700">
              Browse
            </label>

            {formData.photo && (
              <p className="text-green-600 mt-2 text-sm">
                {formData.photo.name}
              </p>
            )}
          </div>



          <p className="text-gray-500 text-center mb-8">
            Supported file types: .PDF .PNG .JPG
          </p>



          {/* Specialization */}
          <div className="flex items-center md:gap-2 mb-5">

            <label className="text-sm sm:text-lg font-semibold w-28 sm:w-48 ml-2 sm:ml-10">
              Specialization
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


          {/* Highest qualification certificate*/}


          <h3 className="text-lg md:text-xl font-semibold mb-4">
            Upload Your Highest Qualification Certificate
          </h3>

          <div className="border-2 border-dashed border-blue-500 mx-auto rounded-lg flex flex-col items-center justify-center p-8 mb-2">
            <p className="text-gray-500 mb-4 text-center">
              DRAG FILE HERE OR
            </p>

            <input type="file"
              name="qualificationCertificate"
              id="qualificationUpload"
              onChange={handleChange}
              className="hidden"
            />

            <label htmlFor="qualificationUpload" className="bg-blue-600 text-white px-6 py-2 rounded-full cursor-pointer hover:bg-blue-700">
              Browse
            </label>

            {formData.qualificationCertificate && (
              <p className="text-green-600 mt-2 text-sm">
                {formData.qualificationCertificate.name}
              </p>
            )}
          </div>



          <p className="text-gray-500 text-center mb-8">
            Supported file types: .PDF .PNG .JPG
          </p>


          {/* ID Experience Certificate*/}


          <h3 className="text-lg md:text-xl font-semibold mb-4">
            Upload an ID Experience Certificate
          </h3>

          <div className="border-2 border-dashed border-blue-500 mx-auto rounded-lg flex flex-col items-center justify-center p-8 mb-2">
            <p className="text-gray-500 mb-4 text-center">
              DRAG FILE HERE OR
            </p>

            <input type="file"
              name="experienceCertificate"
              id="experienceUpload"
              onChange={handleChange}
              className="hidden"
            />

            <label htmlFor="experienceUpload" className="bg-blue-600 text-white px-6 py-2 rounded-full cursor-pointer hover:bg-blue-700">
              Browse
            </label>

            {formData.experienceCertificate && (
              <p className="text-green-600 mt-2 text-sm">
                {formData.experienceCertificate.name}
              </p>
            )}
          </div>



          <p className="text-gray-500 text-center mb-8">
            Supported file types: .PDF .PNG .JPG
          </p>


          {/* ID proof*/}


          <h3 className="text-lg md:text-xl font-semibold mb-4">
            Upload an ID Proof (Aadhar or PAN)
          </h3>

          <div className="border-2 border-dashed border-blue-500 mx-auto rounded-lg flex flex-col items-center justify-center p-8 mb-2">
            <p className="text-gray-500 mb-4 text-center">
              DRAG FILE HERE OR
            </p>

            <input type="file"
              name="aadhaarDocument"
              id="aadhaarUpload"
              onChange={handleChange}
              className="hidden"
            />

            <label htmlFor="aadhaarUpload" className="bg-blue-600 text-white px-6 py-2 rounded-full cursor-pointer hover:bg-blue-700">
              Browse
            </label>

            {formData.aadhaarDocument && (
              <p className="text-green-600 mt-2 text-sm">
                {formData.aadhaarDocument.name}
              </p>
            )}
          </div>



          <p className="text-gray-500 text-center mb-8">
            Supported file types: .PDF .PNG .JPG
          </p>

          {/* PASSWORD */}

          <div className="flex items-center md:gap-2 mb-5">
            <label className="text-sm sm:text-lg font-semibold w-30 sm:w-48 ml-2 sm:ml-10">
              Create password
            </label>

            <div className="relative flex-1">
              <input
                type={showPassword ? "text" : "password"}
                name="Createpassword"
                onChange={handleChange}
                className="w-full bg-gray-200 p-2 rounded-md outline-none text-sm sm:text-base pr-10"
              />

              <span
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-600"
              >
                {showPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </span>
            </div>
          </div>


          {/* confirm password */}

          <div className="flex items-center md:gap-2 mb-5">
            <label className="text-sm sm:text-lg font-semibold w-30 sm:w-48 ml-2 sm:ml-10">
              Confirm Password
            </label>

            <div className="relative flex-1">
              <input
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                name="confirmPassword"
                onChange={handleChange}
                className="w-full bg-gray-200 p-2 rounded-md outline-none text-sm sm:text-base pr-10"
              />

              <span
                onClick={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword
                  )
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-600"
              >
                {showConfirmPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </span>
            </div>
          </div>


          {/* BUTTON */}
          <div className="flex justify-center mt-8">
            <button
              onClick={async () => {
                await handleSubmit();
              }}
              className="bg-blue-600 text-white px-10 py-2 rounded-md text-lg shadow-md hover:bg-blue-700"
            >
              Submit
            </button>
          </div>

        </div>
      </div>
    </>
  );
};

export default Clinic_doc_Details;