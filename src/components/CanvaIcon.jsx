const CanvaIcon = ({ size = 100, color = "#00C4CC", ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <circle cx="12" cy="12" r="11" fill={color} />
    <path
      d="M15.4 14.3c-.4.9-1.5 1.8-3 1.8-2.1 0-3.4-1.6-3.4-4 0-2.6 1.5-4.3 3.5-4.3 1.3 0 2.2.6 2.5 1.4.2.5 0 .9-.5 1-.4.1-.8-.1-1-.5-.2-.4-.5-.7-1.1-.7-1.1 0-1.9 1.1-1.9 3.1 0 1.8.8 2.8 1.9 2.8.8 0 1.3-.4 1.6-1 .2-.4.7-.6 1.1-.4.4.1.5.5.3.8Z"
      fill="#FFFFFF"
    />
  </svg>
);

export default CanvaIcon;
