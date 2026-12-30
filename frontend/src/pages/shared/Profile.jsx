import { useAuth } from "../../context/AuthContext";
import Navbar from "../../components/Navbar";
import { profileStyles as s } from "../../assets/dummyStyles";

const Profile = () => {
  const { user } = useAuth();
  const role = user?.role;
  const initial = (user?.name || user?.email || "U").trim().charAt(0).toUpperCase();

  return (
    <div className={s.containerWrapper(role)}>
      <Navbar />
      <div className={s.mainContainer(role)}>
        <div className={s.header}>
          <h1 className={s.pageTitle}>Profile</h1>
          <p className={s.pageSubtitle}>Manage your account details.</p>
        </div>

        <div className={s.card}>
          <div className={s.profileHeader}>
            <div className={s.avatarSection}>
              <div className={s.avatarWrapper}>
                <span className={s.avatarPlaceholder}>{initial}</span>
              </div>
            </div>
            <div>
              <h2 className={s.userName}>{user?.name || "User"}</h2>
              <span className={s.roleBadge}>{role || "member"}</span>
            </div>
          </div>

          <div className={s.infoSection}>
            <div className={s.infoItem}>
              <div>
                <p className={s.infoLabel}>Name</p>
                <p className={s.infoValue}>{user?.name || "-"}</p>
              </div>
            </div>
            <div className={s.infoItem}>
              <div>
                <p className={s.infoLabel}>Email</p>
                <p className={s.infoValue}>{user?.email || "-"}</p>
              </div>
            </div>
            <div className={s.infoItem}>
              <div>
                <p className={s.infoLabel}>Role</p>
                <p className={s.infoValue}>{role || "-"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
