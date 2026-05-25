import ProfileSettings from "../components/settings/ProfileSettings";

import NotificationSettings from "../components/settings/NotificationSettings";

import AppearanceSettings from "../components/settings/AppearanceSettings";

import SecuritySettings from "../components/settings/SecuritySettings";

const Settings = () => {
  return (
    <div className="space-y-8">
      {/* Heading */}
      <div>
        <h1
          className="
            text-4xl
            font-bold

            text-gray-900
            dark:text-white
          "
        >
          Settings
        </h1>

        <p
          className="
            mt-3

            text-gray-500
            dark:text-gray-400
          "
        >
          Customize your dashboard and
          productivity preferences.
        </p>
      </div>

      {/* Sections */}
      <div className="space-y-6">
        <ProfileSettings />

        <NotificationSettings />

        <AppearanceSettings />

        <SecuritySettings />
      </div>
    </div>
  );
};

export default Settings;