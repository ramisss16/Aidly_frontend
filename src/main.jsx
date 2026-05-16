
import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import "./index.css";

import App from "./App";
import LoginPage from "./pages/Common/LoginPage";
import LoginOptions from "./pages/Common/LoginOption";
import AmbulanceLoginoption from "./pages/AmbulanceSignup/AmbulanceOption";
// import ClinicForm from "./pages/ClinicSignup/form";
import Clinic_details from "./pages/ClinicSignup/ClinicSignup";
import ClinicAdminDetails from "./pages/ClinicSignup/ClininAdminDetails";
import Clinic_doc_Details from "./pages/ClinicSignup/Addmembers/Doctor/DoctorDetails";
import Clinic_Manager_Details from "./pages/ClinicSignup/Addmembers/Manager/ManagerDetails";
import Clinic_Receptionist_Details from "./pages/ClinicSignup/Addmembers/Reception/ReceptionDetails";
import Success_Doc_Page from "./pages/ClinicSignup/Addmembers/Doctor/SuccessPage"
import Success_manager_Page from "./pages/ClinicSignup/Addmembers/Manager/SuccessPage"
import Success_receptionist_Page from "./pages/ClinicSignup/Addmembers/Reception/SuccessPage"
import Clinic_TermsCondition from "./pages/ClinicSignup/TermAndConditionPage";
import Clinic_thankupage from "./pages/ClinicSignup/ThankuPage";
import ClinicDoctor_details from "./pages/ClinicDoctorSignup/ClinicDoctorDetails";
import ClinicDocSignup from "./pages/ClinicDoctorSignup/ClinicDoctorSignup";
import ClinicVerificationDetails from "./pages/ClinicDoctorSignup/verificationDetails";
import DocReceptionAdd from "./pages/ClinicDoctorSignup/AddMember/AddReception";
import DocReceptionSuccPage from "./pages/ClinicDoctorSignup/AddMember/SeccessPage";
import DocClinic_TermsCondition from "./pages/ClinicDoctorSignup/TermAndConditionPage";
import DocClinic_thankupage from "./pages/ClinicDoctorSignup/ThankuPage";
import OnlineDocSignup from "./pages/OnlineDoctor/OnlineDocSignup";
import OnlineDocVerificationDetails from "./pages/OnlineDoctor/VerificationDetails";
import OnlineDoc_TermsCondition from "./pages/OnlineDoctor/TermAndCondition";
import OnlineDoc_thankupage from "./pages/OnlineDoctor/ThankuPage";
import HospitalAmbulaceSignup from "./pages/AmbulanceSignup/HospitalAmbulance/AmbulanceSignup";
import HospitalVehicalDetails from "./pages/AmbulanceSignup/HospitalAmbulance/VehicalDetails";
import HospitalAmbulance_TermsCondition from "./pages/AmbulanceSignup/HospitalAmbulance/TermAndCondition";
import HospitalAmbulance_thankupage from "./pages/AmbulanceSignup/HospitalAmbulance/ThankuPage";
import PrivateAmbulaceSignup from "./pages/AmbulanceSignup/PrivateAmbulance/AmbulanceSignup";
import PrivateVehicalDetails from "./pages/AmbulanceSignup/PrivateAmbulance/VehicalDetails";
import PrivateAmbulance_TermsCondition from "./pages/AmbulanceSignup/PrivateAmbulance/TermAndcondition";
import PrivateAmbulance_thankupage from "./pages/AmbulanceSignup/PrivateAmbulance/ThankuPage";
import OnlineDoctorForm from "./pages/OnlineDoctor/OnlineDocSignup";
import ClinicDoctorForm from "./pages/ClinicDoctorSignup/ClinicDoctorDetails";


const ErrorPage = () => <h1 className="text-center mt-20 text-3xl">Page Not Found</h1>;

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,

    children: [

      {
        path: "/",
        element: <LoginPage/>,
        errorElement: <ErrorPage />,
      },

      {
        path: "/loginoption",
        element: <LoginOptions/>
      },

       
      {
        path: "/Ambulancelogintype",
        element: <AmbulanceLoginoption />
      },


    ],

    
  },

   // clinic
      {
        path: "/clinic_form",
        element: <Clinic_details/>,
        errorElement: <ErrorPage />
      }, 

      // {
      //   path: "/clinic_Details",
      //   element: <Clinic_details/>,
      //   errorElement: <ErrorPage />,
      // }, 
      {
        path: "/clinic_Admin_Details",
        element: <ClinicAdminDetails/>,
         errorElement: <ErrorPage />
      }, 
      {
        path: "/add-doctor",
        element: <Clinic_doc_Details />,
         errorElement: <ErrorPage />
      }, 
      {
        path: "/add-manager",
        element: <Clinic_Manager_Details/>,
         errorElement: <ErrorPage />
      }, 
      {
        path: "/add-receptionist",
        element: <Clinic_Receptionist_Details/>,
         errorElement: <ErrorPage />
      }, 

      {
        path: "/succesful-add-doctor",
        element: <Success_Doc_Page/>,
         errorElement: <ErrorPage />
      }, 
      {
        path: "/succesful-add-manager",
        element: <Success_manager_Page />,
         errorElement: <ErrorPage />
      }, 
      {
        path: "/succesful-add-Receptionist",
        element: <Success_receptionist_Page/>,
         errorElement: <ErrorPage />
      }, 
      {
        path: "/Clinic_termAndCondition",
        element: <Clinic_TermsCondition />,
         errorElement: <ErrorPage />
      }, 
      {
        path: "/Clinic_thankupage",
        element: <Clinic_thankupage/>,
         errorElement: <ErrorPage />
      }, 

      // ClinicDocsingup
      {
        path:"/DocClinic-Details",
        element: <ClinicDoctorForm/>,
        errorElement: <ErrorPage/>
      },

      {
        path:"/Clinic-Doctor-Signup",
        element: <ClinicDocSignup/>,
        errorElement: <ErrorPage/>
      },

      {
        path:"/Clinic-Doctor-verification-details",
        element: <ClinicVerificationDetails/>,
        errorElement: <ErrorPage/>
      },


      {
        path:"/Clinic-Doctor-Add-Receptionist",
        element: <DocReceptionAdd/>,
        errorElement: <ErrorPage/>
      },

      {
        path:"/Clinic-Doctor-Add-Receptionist-successPage",
        element: <DocReceptionSuccPage/>,
        errorElement: <ErrorPage/>
      },

      {
        path:"/Clinic-Doctor-TermAndCondition",
        element: <DocClinic_TermsCondition/>,
        errorElement: <ErrorPage/>
      },

      {
        path:"/Clinic-Doctor-ThankuPage",
        element: <DocClinic_thankupage/>,
        errorElement: <ErrorPage/>
      },

      // Online Doc signup
        {
        path:"/Doctor-Signup",
        element: <OnlineDoctorForm/>,
        errorElement: <ErrorPage/>
      },

      

        {
        path:"/Doctor-TermAndCondition",
        element: <OnlineDoc_TermsCondition/>,
        errorElement: <ErrorPage/>
      },

        {
        path:"/Doctor-ThankuPage",
        element: <OnlineDoc_thankupage/>,
        errorElement: <ErrorPage/>
      },

      // Ambulance

      // -> hosptal Ambulance

        {
        path:"/Hospital-Ambulance-Signup",
        element: <HospitalAmbulaceSignup/>,
        errorElement: <ErrorPage/>
      },

        {
        path:"/Hospital-vehical-details",
        element: <HospitalVehicalDetails/>,
        errorElement: <ErrorPage/>
      },

        {
        path:"/Hospital-Ambulance-TermAndCondition",
        element: <HospitalAmbulance_TermsCondition/>,
        errorElement: <ErrorPage/>
      },

        {
        path:"/Hospital-Ambulance-ThankuPage",
        element: <HospitalAmbulance_thankupage/>,
        errorElement: <ErrorPage/>
      },

      // -> private

         {
        path:"/Private-Ambulance-Signup",
        element: <PrivateAmbulaceSignup/>,
        errorElement: <ErrorPage/>
      },

        {
        path:"/Private-vehical-details",
        element: <PrivateVehicalDetails/>,
        errorElement: <ErrorPage/>
      },

        {
        path:"/Private-Ambulance-TermAndCondition",
        element: <PrivateAmbulance_TermsCondition/>,
        errorElement: <ErrorPage/>
      },

        {
        path:"/Private-Ambulance-ThankuPage",
        element: <PrivateAmbulance_thankupage/>,
        errorElement: <ErrorPage/>
      },


]);


ReactDOM.createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);

