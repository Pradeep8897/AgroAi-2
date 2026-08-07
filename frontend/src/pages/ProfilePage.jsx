import { useEffect, useState } from 'react';
import auth from '../services/auth';
import FarmerProfile from '../components/FarmerProfile';

const DEFAULT_PROFILE = {
  name: localStorage.getItem('agroai_user_name') || 'Pradeep Kumar',
  email: 'pradeep@example.com',
  phone: '6305302731',
  role: 'farmer',
  state: 'Telangana',
  district: 'Hyderabad',
  village: 'Rajendranagar',
  farmer_type: 'Small Farmer',
  land_area: '2.5 Acres',
  crop_type: 'Rice & Tomato',
  irrigation_type: 'Drip Irrigation',
  language: 'en'
};

function ProfilePage() {
  const [user, setUser] = useState(DEFAULT_PROFILE);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    auth.getProfile()
      .then((res) => {
        if (res.data?.user) {
          setUser(res.data.user);
        } else {
          setUser(DEFAULT_PROFILE);
        }
      })
      .catch(() => {
        setUser(DEFAULT_PROFILE);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="py-6 flex justify-center motion-safe:animate-fadeInUp max-w-7xl mx-auto pb-12">
      {loading ? (
        <div className="w-full max-w-2xl p-8 rounded-3xl bg-[#0a2217] border border-[#123827] animate-pulse text-center text-slate-400 text-xs">
          Loading profile...
        </div>
      ) : (
        <FarmerProfile userProfile={user} onProfileUpdated={(updated) => setUser(updated)} />
      )}
    </div>
  );
}

export default ProfilePage;
