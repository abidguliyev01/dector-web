import type { SVGProps } from "react";

export interface LogoProps extends Omit<SVGProps<SVGSVGElement>, "width" | "height" | "color"> {
  /** Rendered height in pixels; width scales proportionally to the 50:54 tight viewBox. */
  size?: number;
  /** Fill color of the chevron mark. Defaults to pure white (#FFFFFF). */
  color?: string;
  /** Accessible label for the icon. Pass empty string to mark as decorative. */
  ariaLabel?: string;
}

export function Logo({
  size = 24,
  color = "#FFFFFF",
  ariaLabel = "DECTOR",
  className,
  ...rest
}: LogoProps) {
  const width = Math.round((size * 50) / 54);
  const isDecorative = ariaLabel === "";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 50 54"
      width={width}
      height={size}
      fill="none"
      role={isDecorative ? undefined : "img"}
      aria-label={isDecorative ? undefined : ariaLabel}
      aria-hidden={isDecorative ? true : undefined}
      className={className}
      {...rest}
    >
      <path d="M6 0H25L50 37H31L6 0Z" fill={color} />
      <path d="M12 36H31L19 54H0L12 36Z" fill={color} />
    </svg>
  );
}
