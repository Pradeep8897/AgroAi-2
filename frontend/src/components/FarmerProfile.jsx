import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import auth from '../services/auth';

function FarmerProfile({ userProfile = {}, onProfileUpdated }) {
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    name: userProfile.name || '',
    phone: userProfile.phone || '',
    email: userProfile.email || '',
    farmer_id: userProfile.farmer_id || '',
    aadhaar_masked: userProfile.aadhaar_masked || 'XXXX-XXXX-1098',
    aadhaar: userProfile.aadhaar || '987654321098',
    state: userProfile.state || 'Telangana',
    district: userProfile.district || 'Hyderabad',
    village: userProfile.village || 'Rajendranagar',
    land_area: userProfile.land_area || '2.5 Acres',
    soil_type: userProfile.soil_type || 'Red Clay Loam',
    language: userProfile.language || 'English',
    profile_photo: userProfile.profile_photo || ''
  });

  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [editForm, setEditForm] = useState({ ...profile });
  const [passwordForm, setPasswordForm] = useState({ current_password: '', new_password: '', confirm_password: '' });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: '', text: '' });

  useEffect(() => {
    if (userProfile && userProfile.name) {
      setProfile({
        name: userProfile.name || '',
        phone: userProfile.phone || '',
        email: userProfile.email || '',
        farmer_id: userProfile.farmer_id || `FARM-2026-${userProfile.id || '101'}`,
        aadhaar_masked: userProfile.aadhaar_masked || 'XXXX-XXXX-1098',
        aadhaar: userProfile.aadhaar || '987654321098',
        state: userProfile.state || 'Telangana',
        district: userProfile.district || 'Hyderabad',
        village: userProfile.village || 'Rajendranagar',
        land_area: userProfile.land_area || '2.5 Acres',
        soil_type: userProfile.soil_type || 'Red Clay Loam',
        language: userProfile.language || 'English',
        profile_photo: userProfile.profile_photo || ''
      });
    }
  }, [userProfile]);

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg({ type: '', text: '' });
    try {
      const res = await auth.updateProfile(editForm);
      if (res.data?.user) {
        setProfile(res.data.user);
        if (onProfileUpdated) onProfileUpdated(res.data.user);
        setMsg({ type: 'success', text: 'Profile updated successfully!' });
        setIsEditing(false);
      }
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.message || 'Failed to update profile.' });
    } finally {
      setLoading(false);
    }
  };

  const handleChangePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwordForm.new_password !== passwordForm.confirm_password) {
      setMsg({ type: 'error', text: 'New passwords do not match.' });
      return;
    }
    setLoading(true);
    setMsg({ type: '', text: '' });
    try {
      const res = await auth.changePassword({
        current_password: passwordForm.current_password,
        new_password: passwordForm.new_password
      });
      setMsg({ type: 'success', text: res.data?.message || 'Password changed successfully!' });
      setIsChangingPassword(false);
      setPasswordForm({ current_password: '', new_password: '', confirm_password: '' });
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.message || 'Failed to change password.' });
    } finally {
      setLoading(false);
    }
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const photoUrl = URL.createObjectURL(file);
      setProfile((prev) => ({ ...prev, profile_photo: photoUrl }));
      setEditForm((prev) => ({ ...prev, profile_photo: photoUrl }));
      setMsg({ type: 'success', text: 'Profile photo updated preview!' });
    }
  };

  return (
    <div className="mx-auto max-w-2xl w-full bg-slate-900 text-slate-100 shadow-2xl rounded-3xl overflow-hidden border border-slate-800 motion-safe:animate-fadeInUp">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-900 to-slate-900 p-8 text-center relative border-b border-emerald-500/20">
        <div className="relative mx-auto w-28 h-28 mb-4">
          <img
            src={profile.profile_photo || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80'}
            alt={profile.name}
            className="w-28 h-28 rounded-full object-cover border-4 border-emerald-400/40 shadow-xl"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=400&q=80';
            }}
          />
          <label className="absolute bottom-0 right-0 rounded-full bg-emerald-500 p-2 text-slate-950 shadow-lg cursor-pointer hover:bg-emerald-400 transition">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
            </svg>
            <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
          </label>
        </div>

        <h1 className="text-2xl font-extrabold text-slate-100">{profile.name || 'Farmer Profile'}</h1>
        <p className="mt-1 text-xs font-bold text-emerald-400 uppercase tracking-wider">
          Farmer ID: {profile.farmer_id}
        </p>

        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              setEditForm({ ...profile });
              setIsEditing(true);
            }}
            className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-extrabold shadow-lg hover:bg-emerald-400 transition"
          >
            ✏️ Edit Profile
          </button>
          <button
            onClick={() => setIsChangingPassword(true)}
            className="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 border border-slate-700 text-xs font-extrabold hover:bg-slate-700 transition"
          >
            🔒 Change Password
          </button>
        </div>
      </div>

      {msg.text && (
        <div className={`m-4 p-3 rounded-xl text-xs font-bold text-center ${msg.type === 'success' ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-700' : 'bg-rose-950/80 text-rose-300 border border-rose-700'}`}>
          {msg.text}
        </div>
      )}

      {/* Core Profile Fields Grid */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60">
          <span className="text-xs text-slate-400 font-medium block">Full Name</span>
          <span className="text-sm font-bold text-slate-100 mt-1 block">{profile.name || '—'}</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60">
          <span className="text-xs text-slate-400 font-medium block">Farmer ID</span>
          <span className="text-sm font-bold text-emerald-400 mt-1 block">{profile.farmer_id || '—'}</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60">
          <span className="text-xs text-slate-400 font-medium block">Mobile Number</span>
          <span className="text-sm font-bold text-slate-100 mt-1 block">{profile.phone || '—'}</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60">
          <span className="text-xs text-slate-400 font-medium block">Email Address</span>
          <span className="text-sm font-bold text-slate-100 mt-1 block truncate">{profile.email || '—'}</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60">
          <span className="text-xs text-slate-400 font-medium block">Aadhaar (Masked)</span>
          <span className="text-sm font-bold text-slate-100 mt-1 block tracking-wider">{profile.aadhaar_masked || 'XXXX-XXXX-1098'}</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60">
          <span className="text-xs text-slate-400 font-medium block">State</span>
          <span className="text-sm font-bold text-slate-100 mt-1 block">{profile.state || 'Telangana'}</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60">
          <span className="text-xs text-slate-400 font-medium block">District</span>
          <span className="text-sm font-bold text-slate-100 mt-1 block">{profile.district || 'Hyderabad'}</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60">
          <span className="text-xs text-slate-400 font-medium block">Village</span>
          <span className="text-sm font-bold text-slate-100 mt-1 block">{profile.village || 'Rajendranagar'}</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60">
          <span className="text-xs text-slate-400 font-medium block">Land Area</span>
          <span className="text-sm font-bold text-slate-100 mt-1 block">{profile.land_area || '2.5 Acres'}</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60">
          <span className="text-xs text-slate-400 font-medium block">Soil Type</span>
          <span className="text-sm font-bold text-slate-100 mt-1 block">{profile.soil_type || 'Red Clay Loam'}</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 md:col-span-2">
          <span className="text-xs text-slate-400 font-medium block">Preferred Language</span>
          <span className="text-sm font-bold text-slate-100 mt-1 block">{profile.language || 'English'}</span>
        </div>
      </div>

      {/* EDIT PROFILE MODAL */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-3xl bg-slate-900 border border-slate-700 p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-extrabold text-slate-100">Edit Profile Details</h3>

            <form onSubmit={handleEditSubmit} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 font-bold uppercase">Full Name</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="mt-1 w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100"
                  required
                />
              </div>

              <div>
                <label className="text-slate-400 font-bold uppercase">Mobile Number</label>
                <input
                  type="text"
                  value={editForm.phone}
                  onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                  className="mt-1 w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-400 font-bold uppercase">State</label>
                  <input
                    type="text"
                    value={editForm.state}
                    onChange={(e) => setEditForm({ ...editForm, state: e.target.value })}
                    className="mt-1 w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100"
                  />
                </div>
                <div>
                  <label className="text-slate-400 font-bold uppercase">District</label>
                  <input
                    type="text"
                    value={editForm.district}
                    onChange={(e) => setEditForm({ ...editForm, district: e.target.value })}
                    className="mt-1 w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-400 font-bold uppercase">Village</label>
                  <input
                    type="text"
                    value={editForm.village}
                    onChange={(e) => setEditForm({ ...editForm, village: e.target.value })}
                    className="mt-1 w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100"
                  />
                </div>
                <div>
                  <label className="text-slate-400 font-bold uppercase">Land Area</label>
                  <input
                    type="text"
                    value={editForm.land_area}
                    onChange={(e) => setEditForm({ ...editForm, land_area: e.target.value })}
                    className="mt-1 w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-400 font-bold uppercase">Soil Type</label>
                  <select
                    value={editForm.soil_type}
                    onChange={(e) => setEditForm({ ...editForm, soil_type: e.target.value })}
                    className="mt-1 w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100"
                  >
                    <option value="Red Clay Loam">Red Clay Loam</option>
                    <option value="Black Cotton Soil">Black Cotton Soil</option>
                    <option value="Alluvial Soil">Alluvial Soil</option>
                    <option value="Sandy Loam">Sandy Loam</option>
                    <option value="Laterite Soil">Laterite Soil</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 font-bold uppercase">Preferred Language</label>
                  <select
                    value={editForm.language}
                    onChange={(e) => setEditForm({ ...editForm, language: e.target.value })}
                    className="mt-1 w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100"
                  >
                    <option value="English">English</option>
                    <option value="Telugu">Telugu (తెలుగు)</option>
                    <option value="Hindi">Hindi (हिंदी)</option>
                    <option value="Kannada">Kannada (ಕನ್ನಡ)</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-2 pt-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold hover:bg-emerald-400 transition"
                >
                  {loading ? 'Saving...' : 'Save Profile'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 border border-slate-700 font-bold"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CHANGE PASSWORD MODAL */}
      {isChangingPassword && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl bg-slate-900 border border-slate-700 p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-extrabold text-slate-100">Change Password</h3>

            <form onSubmit={handleChangePasswordSubmit} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 font-bold uppercase">Current Password</label>
                <input
                  type="password"
                  value={passwordForm.current_password}
                  onChange={(e) => setPasswordForm({ ...passwordForm, current_password: e.target.value })}
                  className="mt-1 w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100"
                  required
                />
              </div>

              <div>
                <label className="text-slate-400 font-bold uppercase">New Password</label>
                <input
                  type="password"
                  value={passwordForm.new_password}
                  onChange={(e) => setPasswordForm({ ...passwordForm, new_password: e.target.value })}
                  className="mt-1 w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100"
                  required
                />
              </div>

              <div>
                <label className="text-slate-400 font-bold uppercase">Confirm New Password</label>
                <input
                  type="password"
                  value={passwordForm.confirm_password}
                  onChange={(e) => setPasswordForm({ ...passwordForm, confirm_password: e.target.value })}
                  className="mt-1 w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100"
                  required
                />
              </div>

              <div className="flex gap-2 pt-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold hover:bg-emerald-400 transition"
                >
                  {loading ? 'Updating...' : 'Update Password'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsChangingPassword(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 border border-slate-700 font-bold"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default FarmerProfile;
