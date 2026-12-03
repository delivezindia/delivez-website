import "react";

// Allow CSS custom properties (for example style={{ "--t": "0s" }}) in style objects.
declare module "react" {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
