const EucalyptusDecoration = ({ position = "top" }) => {
  const svgPath =
    position === "top" ? "/top_eucalyptus.svg" : "/bottom_eucalyptus.svg";

  return (
    <div
      className={`fixed left-0 w-full pointer-events-none z-50 ${
        position === "top" ? "top-[-10px]" : "bottom-0"
      }`}
      style={{
        maxHeight: position === "top" ? "190px" : "120px",
        height: position === "top" ? "190px" : "150px",
      }}
    >
      <img
        src={svgPath}
        alt={`${position} eucalyptus decoration`}
        className="w-full h-auto object-contain"
        style={{
          opacity: 0.85,
          mixBlendMode: "multiply",
        }}
      />
    </div>
  );
};

export default EucalyptusDecoration;
