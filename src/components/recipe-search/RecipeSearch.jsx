import { Input } from "antd";
import { useEffect, useState } from "react";

const { Search } = Input;

function RecipeSearch({ onSearch }) {
  const [search, setSearch] = useState("");
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const HEADER_HEIGHT = 64;

  useEffect(() => {
    const checkScreen = () => {
      setIsSmallScreen(window.innerWidth <= 480);
    };
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const containerStyle = {
    position: "fixed",
    top: HEADER_HEIGHT + 16,
    left: "50%",
    transform: "translateX(-50%)",
    width: "90vw",
    maxWidth: 450,
    padding: isSmallScreen ? "8px 12px" : "12px 20px",
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    borderRadius: isSmallScreen ? 16 : 32,
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    zIndex: 1000,
    transition: "all 0.3s ease",
    boxSizing: "border-box",
  };

  const searchStyle = {
    width: "100%",
    backgroundColor: "transparent",
    fontSize: isSmallScreen ? "14px" : "16px",
  };

  const handleSearch = (value) => {
    const trimmed = value.trim();
    setSearch(trimmed);
    onSearch(trimmed);
  };

  return (
    <>
      <div style={containerStyle}>
        <Search
          placeholder="Search recipes..."
          allowClear
          enterButton="Search"
          size={isSmallScreen ? "middle" : "large"}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onSearch={handleSearch}
          style={searchStyle}
        />
      </div>
      <div style={{ height: HEADER_HEIGHT + 72 }} />
    </>
  );
}

export default RecipeSearch;
