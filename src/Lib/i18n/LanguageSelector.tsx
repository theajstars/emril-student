import React from "react";
import { Select, ActionIcon, Tooltip } from "@mantine/core";
import { IconLanguage } from "@tabler/icons-react";
import { useLanguage } from "./LanguageContext";
import { useTranslation } from "react-i18next";
import { Colors } from "../data";

interface LanguageSelectorProps {
  scrollY?: number;
  theme?: string;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  scrollY = 0,
  theme = "light",
}) => {
  const { currentLanguage, changeLanguage, availableLanguages } = useLanguage();
  const { t } = useTranslation();

  const getTextColor = () => {
    if (scrollY > 40) return Colors.White;
    return theme === "dark" ? "var(--text-primary)" : Colors.PurplePrimary;
  };

  const getHoverColor = () => {
    if (scrollY > 40) return "rgba(255, 255, 255, 0.15)";
    return theme === "dark"
      ? "rgba(255, 255, 255, 0.1)"
      : "rgba(98, 0, 238, 0.1)";
  };

  return (
    <Tooltip label={t("language.selectLanguage")} position="bottom" withArrow>
      <Select
        value={currentLanguage}
        onChange={(value) => value && changeLanguage(value)}
        data={availableLanguages.map((lang) => ({
          value: lang.code,
          label: lang.nativeName,
        }))}
        size="xs"
        styles={{
          root: {
            minWidth: "100px",
          },
          input: {
            backgroundColor: "transparent",
            border: "none",
            color: getTextColor(),
            fontWeight: 500,
            fontSize: "14px",
            padding: "8px 12px",
            cursor: "pointer",
            transition: "all 0.3s ease",
            "&:hover": {
              backgroundColor: getHoverColor(),
              transform: "scale(1.05)",
            },
          },
          dropdown: {
            backgroundColor: theme === "dark" ? "var(--bg-modal)" : "white",
            border: `1px solid ${
              theme === "dark" ? "var(--border-color)" : "#e2e8f0"
            }`,
            borderRadius: "8px",
            boxShadow:
              theme === "dark"
                ? "0 4px 12px rgba(0, 0, 0, 0.3)"
                : "0 4px 12px rgba(0, 0, 0, 0.1)",
          },
          option: {
            color: theme === "dark" ? "var(--text-primary)" : "#374151",
            backgroundColor: "transparent",
            transition: "all 0.2s ease",
            "&:hover": {
              backgroundColor:
                theme === "dark"
                  ? "rgba(255, 255, 255, 0.1)"
                  : "rgba(99, 102, 241, 0.1)",
            },
            "&[data-selected]": {
              backgroundColor: Colors.PurplePrimary,
              color: "white",
            },
          },
        }}
        rightSection={
          <IconLanguage
            size={16}
            style={{
              color: getTextColor(),
              transition: "all 0.3s ease",
            }}
          />
        }
      />
    </Tooltip>
  );
};

export default LanguageSelector;
