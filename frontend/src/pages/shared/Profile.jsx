import { useEffect, useRef, useState } from "react";
import axios from "axios";
import {
  HiCamera,
  HiCheck,
  HiLocationMarker,
  HiMail,
  HiPencil,
  HiPhone,
  HiTrash,
  HiUser,
  HiX,
} from "react-icons/hi";
import { useAuth } from "../../context/AuthContext";
import Navbar from "../../components/Navbar";
import API_URL from "../../config";
import {
  getLocalAvatar,
  removeLocalAvatar,
  resizeImageToDataUrl,
  setLocalAvatar,
} from "../../utils/localAvatar";
import { profileStyles as s } from "../../assets/dummyStyles";

const Profile = () => {
  const { user, token, setUser } = useAuth();

  const [profile, setProfile] = useState(user || {});
  const [localAvatar, setLocalAvatarState] = useState(() =>
    getLocalAvatar(user?._id),
  );
  const role = profile.role || user?.role;
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [preview, setPreview] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [removeProfilePic, setRemoveProfilePic] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!token) return;
    let active = true;

    const loadProfile = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_URL}/api/user/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (active && res.data.success) {
          setProfile(res.data.user);
          setLocalAvatarState(getLocalAvatar(res.data.user._id));
        }
      } catch (err) {
        if (active) {
          setError(err.response?.data?.message || "Failed to load profile.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadProfile();
    return () => {
      active = false;
    };
  }, [token]);

  const startEdit = () => {
    setForm({
      name: profile.name || "",
      phone: profile.phone || "",
      address: profile.address || "",
    });
    setPreview(null);
    setSelectedFile(null);
    setRemoveProfilePic(false);
    setError("");
    setSuccess("");
    setIsEditing(true);
  };

  const cancelEdit = () => {
    setIsEditing(false);
    setPreview(null);
    setSelectedFile(null);
    setRemoveProfilePic(false);
    setError("");
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select an image file.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Profile picture must be smaller than 5 MB.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    try {
      const dataUrl = await resizeImageToDataUrl(file);
      setError("");
      setSelectedFile(file);
      setRemoveProfilePic(false);
      setPreview(dataUrl);
    } catch {
      setError(
        "Could not process the selected image. Please try another file.",
      );
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleRemovePic = () => {
    setSelectedFile(null);
    setRemoveProfilePic(true);
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const sendProfileUpdate = (withImage) => {
    const data = new FormData();
    data.append("name", form.name.trim());
    data.append("phone", form.phone.trim());
    data.append("address", form.address.trim());
    if (withImage && selectedFile) data.append("profilePic", selectedFile);
    if (removeProfilePic && profile.profilePic) {
      data.append("removeProfilePic", "true");
    }
    return axios.put(`${API_URL}/api/user/profile`, data, {
      headers: { Authorization: `Bearer ${token}` },
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      let res;
      let serverUploadFailed = false;

      if (selectedFile) {
        try {
          res = await sendProfileUpdate(true);
        } catch (err) {
          if ([400, 403, 500].includes(err.response?.status)) {
            serverUploadFailed = true;
            res = await sendProfileUpdate(false);
          } else {
            throw err;
          }
        }
      } else {
        res = await sendProfileUpdate(false);
      }

      if (res.data.success) {
        const updatedUser = res.data.user;
        const userId = updatedUser._id || user?._id;

        if (serverUploadFailed) {
          if (setLocalAvatar(userId, preview)) {
            setLocalAvatarState(preview);
            setError(
              "Details saved, but the image could not be uploaded to the server. It is saved on this device only.",
            );
          } else {
            setError(
              "Details saved, but the image could not be uploaded or stored on this device.",
            );
          }
        } else if (updatedUser.profilePic) {
          removeLocalAvatar(userId);
          setLocalAvatarState(null);
        } else if (removeProfilePic) {
          removeLocalAvatar(userId);
          setLocalAvatarState(null);
        }

        setProfile(updatedUser);
        setUser(updatedUser);
        const storage = localStorage.getItem("token")
          ? localStorage
          : sessionStorage;
        storage.setItem("user", JSON.stringify(updatedUser));
        setSuccess("Profile updated successfully.");
        setIsEditing(false);
        setPreview(null);
        setSelectedFile(null);
        setRemoveProfilePic(false);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  const clearSelectedFile = () => {
    setSelectedFile(null);
    setPreview(null);
    setError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const avatarSrc =
    preview || (removeProfilePic ? null : profile.profilePic || localAvatar);
  const initial = (profile.name || profile.email || "U")
    .trim()
    .charAt(0)
    .toUpperCase();

  const infoItems = [
    { icon: <HiUser size={22} />, label: "Name", value: profile.name || "-" },
    { icon: <HiMail size={22} />, label: "Email", value: profile.email || "-" },
    {
      icon: <HiPhone size={22} />,
      label: "Phone",
      value: profile.phone || "-",
    },
    {
      icon: <HiLocationMarker size={22} />,
      label: "Address",
      value: profile.address || "-",
    },
    { icon: <HiCheck size={22} />, label: "Role", value: role || "-" },
  ];

  return (
    <div className={s.containerWrapper(role)}>
      <Navbar />
      <div className={s.mainContainer(role)}>
        <div className={s.header}>
          <h1 className={s.pageTitle}>Profile</h1>
          <p className={s.pageSubtitle}>
            View and manage your account details.
          </p>
        </div>

        <div className={s.card}>
          {error && <div className={s.errorMessage}>{error}</div>}
          {success && <div className={s.successMessage}>{success}</div>}

          <div className={s.profileHeader}>
            <div className={s.avatarSection}>
              <div className={s.avatarWrapper}>
                {avatarSrc ? (
                  <img
                    src={avatarSrc}
                    alt={profile.name || "Profile"}
                    className={s.avatarImage}
                  />
                ) : (
                  <span className={s.avatarPlaceholder}>{initial}</span>
                )}
              </div>

              {isEditing && (
                <>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className={s.uploadButton}
                    aria-label="Upload profile picture"
                  >
                    <HiCamera size={18} />
                  </button>
                  {(profile.profilePic || localAvatar || preview) &&
                    !removeProfilePic && (
                      <button
                        type="button"
                        onClick={handleRemovePic}
                        className={s.removeButton}
                        aria-label="Remove profile picture"
                      >
                        <HiTrash size={18} />
                      </button>
                    )}
                </>
              )}
            </div>
            <div>
              <h2 className={s.userName}>
                {loading ? "Loading..." : profile.name || "User"}
              </h2>
              <span className={s.roleBadge}>{role || "member"}</span>
            </div>
          </div>

          {isEditing ? (
            <form onSubmit={handleSave} className={s.editForm}>
              <div className={s.uploadHint}>
                {selectedFile ? (
                  <span className="inline-flex flex-wrap items-center gap-2">
                    Selected: {selectedFile.name}
                    <button
                      type="button"
                      onClick={clearSelectedFile}
                      className="cursor-pointer text-brass underline underline-offset-2"
                    >
                      Clear
                    </button>
                  </span>
                ) : removeProfilePic ? (
                  "Profile picture will be removed on save."
                ) : (
                  "Click the camera icon to upload a profile picture (max 5 MB)."
                )}
              </div>
              <div>
                <label htmlFor="profile-name" className={s.label}>
                  Name
                </label>
                <input
                  id="profile-name"
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Your full name"
                  required
                  className={s.input}
                />
              </div>
              <div>
                <label htmlFor="profile-phone" className={s.label}>
                  Phone
                </label>
                <input
                  id="profile-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  placeholder="Your phone number"
                  className={s.input}
                />
              </div>
              <div>
                <label htmlFor="profile-address" className={s.label}>
                  Address
                </label>
                <textarea
                  id="profile-address"
                  value={form.address}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, address: e.target.value }))
                  }
                  placeholder="Your address"
                  className={s.textarea}
                />
              </div>

              <div className={s.formActions}>
                <button
                  type="submit"
                  disabled={saving}
                  className={s.saveButton}
                >
                  <HiCheck size={18} />
                  {saving ? "Saving..." : "Save Changes"}
                </button>
                <button
                  type="button"
                  onClick={cancelEdit}
                  disabled={saving}
                  className={s.cancelButton}
                >
                  <HiX size={18} />
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className={s.infoSection}>
                {infoItems.map((item) => (
                  <div key={item.label} className={s.infoItem}>
                    <div className={s.infoIcon}>{item.icon}</div>
                    <div className="min-w-0">
                      <p className={s.infoLabel}>{item.label}</p>
                      <p className={s.infoValue}>{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className={s.editButtonWrapper}>
                <button
                  type="button"
                  onClick={startEdit}
                  className={s.editProfileButton}
                >
                  <span className="inline-flex items-center gap-2">
                    <HiPencil size={18} />
                    Edit Profile
                  </span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
