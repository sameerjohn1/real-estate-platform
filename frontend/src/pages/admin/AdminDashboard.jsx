import { useEffect, useState } from "react";
import { adminDashboardStyles as s } from "../../assets/dummyStyles";
import { useAuth } from "../../context/AuthContext";
import axios from "axios";
import API_URL from "../../config";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProperties: 0,
    activeListings: 0,
    soldProperties: 0,
  });
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();

  //   to fetch dashboard data
  useEffect(() => {
    console.log("Admin Dashboard mounted");
    const fetchDashboardData = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/admin/stats`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.data.success) {
          setStats(res.data.stats);
        }
        setLoading(false);
      } catch (err) {
        console.error("Failed to load admin dashboard stats:", err);
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className={s.loaderFullPage}>
        <div className={s.loader}></div>
      </div>
    );
  }

  return (
    <>
      <div className={s.headerContainer}>
        <div>
          <h1 className={s.pageTitle}>Admin Overview</h1>
          <p className={s.pageSubtitle}>
            Welcome back, administrator. Here's today's summary.
          </p>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
