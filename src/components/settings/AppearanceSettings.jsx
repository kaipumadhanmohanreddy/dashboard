import {
  Moon,
  Sun,
} from "lucide-react";

import SettingsSection from "./SettingsSection";

import { useTheme } from "../../context/ThemeContext";

const AppearanceSettings =
  () => {
    const {
      darkMode,
      toggleTheme,
    } = useTheme();

    return (
      <SettingsSection
        title="Appearance"
        description="Customize dashboard appearance."
      >
        <div
          className="
            flex
            flex-col
            md:flex-row
            gap-4
          "
        >
          {/* Light */}
          <button
            onClick={() => {
              if (darkMode)
                toggleTheme();
            }}
            className={`
              flex-1

              p-6

              rounded-3xl

              border-2

              transition-all

              ${
                !darkMode
                  ? `
                    border-blue-600
                    bg-blue-50
                  `
                  : `
                    border-gray-200
                    dark:border-gray-700
                  `
              }
            `}
          >
            <Sun
              size={32}
              className="
                mx-auto
                text-yellow-500
              "
            />

            <h3
              className="
                mt-4

                font-semibold

                text-gray-900
                dark:text-white
              "
            >
              Light Mode
            </h3>
          </button>

          {/* Dark */}
          <button
            onClick={() => {
              if (!darkMode)
                toggleTheme();
            }}
            className={`
              flex-1

              p-6

              rounded-3xl

              border-2

              transition-all

              ${
                darkMode
                  ? `
                    border-blue-600
                    bg-blue-50
                    dark:bg-blue-900/20
                  `
                  : `
                    border-gray-200
                    dark:border-gray-700
                  `
              }
            `}
          >
            <Moon
              size={32}
              className="
                mx-auto
                text-blue-600
              "
            />

            <h3
              className="
                mt-4

                font-semibold

                text-gray-900
                dark:text-white
              "
            >
              Dark Mode
            </h3>
          </button>
        </div>
      </SettingsSection>
    );
  };

export default AppearanceSettings;