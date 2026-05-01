import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute, PublicRoute } from "./routes/ProtectedRoute";

import { AppLayout }  from "./layouts/AppLayout";
import { AuthLayout } from "./layouts/AuthLayout";

import { LandingPage }         from "./pages/LandingPage";
import { LoginPage }           from "./pages/LoginPage";
import { SignupPage }           from "./pages/SignupPage";
import { DashboardPage }        from "./pages/DashboardPage";
import { ServicesPage }         from "./pages/ServicesPage";
import { ProvidersPage }        from "./pages/ProvidersPage";
import { ProviderDetailPage }   from "./pages/ProviderDetailPage";
import { CreateRequestPage }    from "./pages/CreateRequestPage";
import { MyRequestsPage }       from "./pages/MyRequestsPage";
import { ProviderProfilePage }  from "./pages/ProviderProfilePage";
import { EarningsPage }         from "./pages/EarningsPage";
import { AdminPage }            from "./pages/AdminPage";
import { NotFoundPage }         from "./pages/NotFoundPage";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public landing page */}
          <Route path="/" element={<LandingPage />} />

          {/* Auth — redirect if already logged in */}
          <Route element={<PublicRoute />}>
            <Route element={<AuthLayout />}>
              <Route path="/login"  element={<LoginPage />}  />
              <Route path="/signup" element={<SignupPage />} />
            </Route>
          </Route>

          {/* Protected app */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route path="/dashboard"          element={<DashboardPage />}       />
              <Route path="/services"           element={<ServicesPage />}        />
              <Route path="/providers"          element={<ProvidersPage />}       />
              <Route path="/providers/:id"      element={<ProviderDetailPage />}  />
              <Route path="/requests"           element={<MyRequestsPage />}      />
              <Route path="/requests/new"       element={<CreateRequestPage />}   />
              <Route path="/provider/profile"   element={<ProviderProfilePage />} />
              <Route path="/provider/earnings"  element={<EarningsPage />}        />
              <Route path="/admin"              element={<AdminPage />}           />
            </Route>
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
