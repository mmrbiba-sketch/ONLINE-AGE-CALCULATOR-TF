import Image from "next/image";
import type { FormEventHandler, ReactNode } from "react";

type CalculatorFrameProps = {
  eyebrow: string;
  overline: string;
  title: string;
  children: ReactNode;
  onSubmit: FormEventHandler<HTMLFormElement>;
};

export function CalculatorFrame({
  eyebrow,
  overline,
  title,
  children,
  onSubmit,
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
            alt=""
            className="calendar-illustration"
            height={76}
            src="/age-calc-illustration.svg"
            width={86}
          />
        </div>
        {children}
      </div>
    </form>
  );
}
