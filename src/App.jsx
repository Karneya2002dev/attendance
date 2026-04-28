// import React from 'react'
// import AuthScreen from './Component/AuthPage'
// import { Route, Routes } from 'react-router-dom';
// import EmployeeDashboard from './Component/EmployeeDashboard';
// import Layout from './Component/Layout';
// import Qr from './Component/Qr';
// import Attendance from './Component/Attendance';
// import Leave from './Component/Leave';
// import Profile from './Component/Profile';
// import AdminDashboard from './Component/Admin/AdminDashboard';
// import AdminSidebar from './Component/Admin/AdminSidebar';
// import AdminAuth from './Component/Admin/AdminAuth';


// const App = () => {
//   return (
//    <>
// <Routes>
// <Route path="/" element={<AuthScreen/>}/>
// <Route
//         path="/empdashboard"
//         element={
//           <Layout>
//             <EmployeeDashboard />
//           </Layout>
//         }
//       />
// <Route
//         path="/qr"
//         element={
//           <Layout>
//             <Qr />
//           </Layout>
//         }
//       />
// <Route
//         path="/attendance"
//         element={
//           <Layout>
//             <Attendance />
//           </Layout>
//         }
//       />
// <Route
//         path="/leaves"
//         element={
//           <Layout>
//             <Leave />
//           </Layout>
//         }
//       />
// <Route
//         path="/profile"
//         element={
//           <Layout>
//             <Profile />
//           </Layout>
//         }
//       />

//       <Route path="/admin-login" element={<AdminAuth/>}/>

//   <Route path="/admin/dashboard" element={
//     <AdminSidebar>
//     <AdminDashboard/>
//   </AdminSidebar>}/>
  
// </Routes>

// {/* Admin Routes */}






//    </>
//   )
// }

// export default App


import React from "react";
import { Route, Routes } from "react-router-dom";

import AuthScreen from "./Component/AuthPage";
import EmployeeDashboard from "./Component/EmployeeDashboard";
import Layout from "./Component/Layout";
import Qr from "./Component/Qr";
import Attendance from "./Component/Attendance";
import Leave from "./Component/Leave";
import Profile from "./Component/Profile";

import AdminDashboard from "./Component/Admin/AdminDashboard";
import AdminSidebar from "./Component/Admin/AdminSidebar";
import AdminAuth from "./Component/Admin/AdminAuth";
import AdminLayout from "./Component/Admin/AdminLayout";
import EmployeesPage from "./Component/Admin/EmployeePage";

const App = () => {
  return (
    <Routes>

      {/* 🔐 AUTH ROUTES */}
      <Route path="/" element={<AuthScreen />} />
      <Route path="/admin-login" element={<AdminAuth />} />

      {/* 👨‍💼 EMPLOYEE ROUTES */}
      <Route
        path="/empdashboard"
        element={
          <Layout>
            <EmployeeDashboard />
          </Layout>
        }
      />

      <Route
        path="/qr"
        element={
          <Layout>
            <Qr />
          </Layout>
        }
      />

      <Route
        path="/attendance"
        element={
          <Layout>
            <Attendance />
          </Layout>
        }
      />

      <Route
        path="/leaves"
        element={
          <Layout>
            <Leave />
          </Layout>
        }
      />

      <Route
        path="/profile"
        element={
          <Layout>
            <Profile />
          </Layout>
        }
      />

      {/* 🛡️ ADMIN ROUTES */}
      <Route
        path="/admin/dashboard"
        element={
        <AdminLayout>
          <AdminDashboard />
        </AdminLayout>
      }
      />
      <Route
        path="/admin/employees"
        element={
        <AdminLayout>
          <EmployeesPage />
        </AdminLayout>
      }
      />
           
          
       

    </Routes>
  );
};

export default App;