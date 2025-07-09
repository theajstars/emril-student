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
        size="md"
        styles={{
          root: {
            minWidth: "140px",
            background: "#fff",
            borderRadius: "16px",
            boxShadow: "0 4px 24px 0 rgba(80,0,120,0.12)",
            border: "1.5px solid #e2e8f0",
            padding: "2px 8px",
            display: "flex",
            alignItems: "center",
          },
          input: {
            backgroundColor: "#fff",
            border: "none",
            color: "#2d225a",
            fontWeight: 600,
            fontSize: "1.1rem",
            padding: "12px 16px 12px 40px",
            borderRadius: "16px",
            boxShadow: "none",
            cursor: "pointer",
            transition: "all 0.3s cubic-bezier(.4,0,.2,1)",
            minHeight: "48px",
            "&:hover": {
              backgroundColor: "#f3f4f6",
              transform: "scale(1.03)",
            },
          },
          dropdown: {
            backgroundColor: "#fff",
            border: "1.5px solid #e2e8f0",
            borderRadius: "16px",
            boxShadow: "0 8px 32px 0 rgba(80,0,120,0.18)",
            marginTop: 8,
          },
          option: {
            color: "#2d225a",
            backgroundColor: "transparent",
            fontWeight: 500,
            fontSize: "1.05rem",
            borderRadius: "12px",
            margin: "2px 0",
            padding: "10px 18px",
            transition: "all 0.2s cubic-bezier(.4,0,.2,1)",
            "&:hover": {
              backgroundColor: "#ede9fe",
              color: "#7c3aed",
            },
            "&[data-selected]": {
              backgroundColor: "#7c3aed",
              color: "#fff",
            },
          },
        }}
        rightSection={
          <IconLanguage
            size={22}
            style={{
              color: "#7c3aed",
              marginRight: 8,
              marginLeft: -28,
              position: "absolute",
              left: 8,
              top: "50%",
              transform: "translateY(-50%)",
            }}
          />
        }
      />
    </Tooltip>
  );
};

export default LanguageSelector;
