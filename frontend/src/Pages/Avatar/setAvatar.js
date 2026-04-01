import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import "./avatar.css";
import { Button } from "react-bootstrap";
import { setAvatarAPI } from "../../utils/ApiRequest.js";

const SetAvatar = () => {
  const sprites = [
    "adventurer",
    "micah",
    "avataaars",
    "bottts",
    "initials",
    "pixel-art",
  ];

  const navigate = useNavigate();

  const [selectedAvatar, setSelectedAvatar] = useState(null);
  const [selectedSprite, setSelectedSprite] = useState("adventurer");
  const [imgURL, setImgURL] = useState([]);

  const toastOptions = {
    position: "bottom-right",
    autoClose: 2000,
    theme: "dark",
  };

  // 🔐 Check login
  useEffect(() => {
    if (!localStorage.getItem("user")) {
      navigate("/login");
    }
  }, [navigate]);

  // ✅ Generate avatars (FIXED + BIGGER)
  useEffect(() => {
    const data = [];
    for (let i = 0; i < 4; i++) {
      data.push(
        `https://api.dicebear.com/7.x/${selectedSprite}/svg?seed=${selectedSprite}-${i}&size=150`
      );
    }
    setImgURL(data);
  }, [selectedSprite]);

  // 🔁 Change style
  const handleSpriteChange = (e) => {
    setSelectedSprite(e.target.value);
  };

  // ✅ Save avatar
  const setProfilePicture = async () => {
    if (selectedAvatar === null) {
      toast.error("Please select an avatar", toastOptions);
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));

    try {
      const { data } = await axios.post(
        `${setAvatarAPI}/${user._id}`,
        {
          image: imgURL[selectedAvatar],
        }
      );

      if (data.isSet) {
        user.isAvatarImageSet = true;
        user.avatarImage = data.image;
        localStorage.setItem("user", JSON.stringify(user));

        toast.success("Avatar selected successfully", toastOptions);
        navigate("/");
      } else {
        toast.error("Error setting avatar", toastOptions);
      }
    } catch (err) {
      toast.error("Server error", toastOptions);
    }
  };

  return (
    <div className="container containerBox">
      <div className="avatarBox text-center">
        <h2 className="text-white mt-4 mb-4">Choose Your Avatar</h2>

        {/* ✅ AVATARS */}
        <div className="d-flex justify-content-center flex-wrap gap-3">
          {imgURL.map((image, index) => (
            <img
              key={index}
              src={image}
              alt="avatar"
              onClick={() => setSelectedAvatar(index)}
              style={{
                width: "100px",
                height: "100px",
                borderRadius: "50%",
                cursor: "pointer",
                border:
                  selectedAvatar === index
                    ? "4px solid #6C63FF"
                    : "2px solid #ccc",
                padding: "5px",
                transition: "0.3s",
              }}
            />
          ))}
        </div>

        {/* ✅ DROPDOWN */}
        <select
          value={selectedSprite}
          onChange={handleSpriteChange}
          className="form-select mt-4"
        >
          {sprites.map((sprite, index) => (
            <option value={sprite} key={index}>
              {sprite}
            </option>
          ))}
        </select>

        {/* ✅ BUTTON */}
        <Button onClick={setProfilePicture} className="mt-4">
          Set as Profile Picture
        </Button>

        <ToastContainer />
      </div>
    </div>
  );
};

export default SetAvatar;