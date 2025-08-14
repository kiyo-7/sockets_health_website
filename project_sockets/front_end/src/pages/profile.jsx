import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Sidebar from "../components/sidebar";
import Cookies from "js-cookie";

export default function Account() {
  const [profileData, setProfileData] = useState(null);
  const [profileImage, setProfileImage] = useState(null); // Changed from ProfileImage to profileImage
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      const token = Cookies.get("auth_token");
  
      if (!token) {
        navigate("/login");
        return;
      }
  
      try {
        const response = await fetch("http://localhost:8000/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
  
        const data = await response.json();
        if (response.ok) {
          setProfileData(data.user);
        }
      } catch (err) {
        console.error(err);
      }
    };
  
    fetchProfile();
  }, [navigate]);
  

  const handleImageUpdate = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

   
    const reader = new FileReader();
    reader.onload = (event) => {
      setProfileImage(event.target.result);
    };
    reader.readAsDataURL(file);

    const formData = new FormData();
    formData.append('image', file);
    formData.append('userId', profileData._id);
    formData.append('role',profileData.role )

    try {
      const response = await fetch("http://localhost:8000/profil_pic", {
        method: "POST",
    
        body: formData,
      });

      const result = await response.json();
   
      
      if (response.ok) {
        setProfileData({
          ...profileData,
          profileImage: result.imagePath 
        });
        window.location.reload();


      } else {
        console.error("Error updating profile picture:", result.message);
        alert("Failed to update profile picture");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error uploading image");
    }
  };



  return (
    <>
      <Sidebar />
      <div className="ml-64">
        <Header />

        <section className="w-[1040px] mx-auto px-6 mt-14 space-y-12">
          <h2 className="text-5xl font-bold text-indigo-700 mb-10">Your Profile</h2>

          {profileData ? (
            <div className="bg-white p-10 rounded-3xl shadow-2xl space-y-10">
              <div className="flex flex-col sm:flex-row items-center gap-12">
                {/* Profile Image */}
                <div className="relative group">
                  <img
                    src={"http://localhost:8000/"+profileData.image_path } // Use profileImage state
                    alt="Profile"
                    className="w-40 h-40 object-cover rounded-full shadow-2xl border-4 border-indigo-400 transition transform group-hover:scale-105"
                  />
                  <label className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 opacity-0 group-hover:opacity-100 transition rounded-full cursor-pointer">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpdate}
                      className="hidden"
                    />
                    <span className="text-white text-lg font-semibold">Change</span>
                  </label>
                </div>

                {/* User Info */}
                <div className="space-y-4">
                  <h3 className="text-4xl font-bold text-gray-800">
                    {profileData.name} {profileData.family_name}
                  </h3>
                  <div className="text-gray-600 text-lg space-y-2">
                    <p><strong>ID:</strong> {profileData._id}</p>
                    <p><strong>Role:</strong> {profileData.role}</p>
                    <p><strong>E-mail:</strong> {profileData.email}</p>
                    <p><strong>Telephone:</strong> {profileData.phone}</p>
                    <p><strong>Address:</strong> {profileData.address}</p>

                    {profileData.role === "Doctor" && (
                      <p><strong>Category:</strong> {profileData.category}</p>
                    )}
                    {profileData.role === "Nurse" && (
                      <p><strong>Category:</strong> {profileData.category}</p>
                    )}
                    {profileData.role === "Patient" && (<>
                      <p><strong>Birthday:</strong> {new Date(profileData.birthday).toLocaleDateString()}</p>
                      <p><strong>Category:</strong> {profileData.category}</p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-gray-500 text-xl">No profile data available.</p>
          )}
        </section>
      </div>
    </>
  );
}