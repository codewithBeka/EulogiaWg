import React from "react";

interface ClipPathTitleProps {
  title: string;
  color?: string;
  bg?: string;
  className?: string;
  borderColor?: string;
}

const ClipPathTitle: React.FC<ClipPathTitleProps> = ({
  title,
  color = "#000",
  bg = "transparent",
  className = "",
  borderColor = "#000",
}) => {
  return (
    <div className="general-title">
      <div
        style={{
          clipPath: "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)",
          borderColor,
        }}
        className={`${className} border-[.5vw] text-nowrap opacity-0`}
      >
        <div
          className="pb-5 md:px-14 px-3 md:pt-0 pt-3"
          style={{
            backgroundColor: bg,
          }}
        >
          <h2
            style={{
              color,
            }}
          >
            {title}
          </h2>
        </div>
      </div>
    </div>
  );
};

export default ClipPathTitle;
