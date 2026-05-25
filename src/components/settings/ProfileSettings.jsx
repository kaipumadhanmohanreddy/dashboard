import {
  useState,
} from "react";

import SettingsSection from "./SettingsSection";

import Input from "../common/Input";

import Button from "../common/Button";

import {
  profileData,
} from "../../data/settingsData";

const ProfileSettings =
  () => {
    const [formData, setFormData] =
      useState(profileData);

    const handleChange = (e) => {
      setFormData({
        ...formData,
        [e.target.name]:
          e.target.value,
      });
    };

    return (
      <SettingsSection
        title="Profile Settings"
        description="Manage your account information."
      >
        <div className="space-y-5">
          <Input
            label="Full Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />

          <Input
            label="Email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />

          <Input
            label="Role"
            name="role"
            value={formData.role}
            onChange={handleChange}
          />

          <Button>
            Save Changes
          </Button>
        </div>
      </SettingsSection>
    );
  };

export default ProfileSettings;