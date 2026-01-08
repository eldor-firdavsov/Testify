import { Navigate, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "../components/Header.jsx";
import { supabase } from '../auth/supabaseClient';

export default function PrivateLayout() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      setLoading(false);
    });
  }, []);

  if (loading) return <p>Loading...</p>;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}
