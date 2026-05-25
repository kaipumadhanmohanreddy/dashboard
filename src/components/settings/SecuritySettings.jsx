import {
  useState,
} from "react";

import SettingsSection from "./SettingsSection";

import {
  securityData,
} from "../../data/settingsData";

const SecuritySettings =
  () => {
    const [settings, setSettings] =
      useState(securityData);

    const toggleSetting = (
      key
    ) => {
      setSettings({
        ...settings,
        [key]:
          !settings[key],
      });
    };

    const items = [
      {
        key: "twoFactorAuth",
        label:
          "Two Factor Authentication",
      },
      {
        key: "loginAlerts",
        label:
          "Login Alerts",
      },
    ];

    return (
      <SettingsSection
        title="Security"
        description="Manage security preferences."
      >
        <div className="space-y-5">
          {items.map((item) => (
            <div
              key={item.key}
              className="
                flex
                items-center
                justify-between

                p-4

                rounded-2xl

                bg-gray-50
                dark:bg-gray-800
              "
            >
              <span
                className="
                  font-medium

                  text-gray-900
                  dark:text-white
                "
              >
                {item.label}
              </span>

              <button
                onClick={() =>
                  toggleSetting(
                    item.key
                  )
                }
                className={`
                  w-14
                  h-8

                  rounded-full

                  transition-all

                  ${
                    settings[
                      item.key
                    ]
                      ? `
                        bg-blue-600
                      `
                      : `
                        bg-gray-300
                      `
                  }
                `}
              >
                <div
                  className={`
                    w-6
                    h-6

                    rounded-full

                    bg-white

                    transition-all

                    ${
                      settings[
                        item.key
                      ]
                        ? `
                          translate-x-7
                        `
                        : `
                          translate-x-1
                        `
                    }
                  `}
                />
              </button>
            </div>
          ))}
        </div>
      </SettingsSection>
    );
  };

export default SecuritySettings;