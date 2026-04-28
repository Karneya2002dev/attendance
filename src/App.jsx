import React from 'react'
import AuthScreen from './Component/AuthPage'
import { Route, Routes } from 'react-router-dom';
import EmployeeDashboard from './Component/EmployeeDashboard';
import Layout from './Component/Layout';
import Qr from './Component/Qr';
import Attendance from './Component/Attendance';
import Leave from './Component/Leave';
import Profile from './Component/Profile';


const App = () => {
  return (
   <>
<Routes>
<Route path="/" element={<AuthScreen/>}/>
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
</Routes>
   </>
  )
}

export default App