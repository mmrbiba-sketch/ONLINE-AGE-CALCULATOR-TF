import Image from "next/image";
import type { FormEventHandler, ReactNode } from "react";

type CalculatorFrameProps = {
  eyebrow: string;
  overline: string;
  title: string;
  children: ReactNode;
  onSubmit: FormEventHandler<HTMLFormElement>;
  illustrationSrc?: string;
  illustrationAlt?: string;
  description?: string;
};

export function CalculatorFrame({
  eyebrow,
  overline,
  title,
  children,
  onSubmit,
  illustrationSrc = "/age-calc-illustration.svg",
  illustrationAlt = "Illustrated calendar for age calculation",
  description,
}: CalculatorFrameProps) {
  return (
    <form className="calculator-device" onSubmit={onSubmit}>
      <div aria-hidden="true" className="device-topbar">
        <span />
        <span />
        <span />
        <i />
      </div>
      <div className="device-content">
        <div className="device-eyebrow">
          <span className="tiny-sparkle">✦</span>
          {eyebrow}
        </div>
        <div className="device-title-row">
          <div>
            <p className="device-overline">{overline}</p>
            <h2>{title}</h2>
          </div>
          <Image
            alt={illustrationAlt}
            className="calendar-illustration"
            height={76}
            src={illustrationSrc}
            width={86}
          />
        </div>
        {description && <p className="device-subtitle">{description}</p>}
        {children}
      </div>
    </form>
  );
}
