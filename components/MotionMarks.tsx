export function SiphonHeroMark() {
  return (
    <svg
      className="pt-hero__mark"
      viewBox="-41.30 -85.46 270 270"
      role="img"
      aria-label="Siphon gooey loader: three drops gather and spring into the mark"
    >
      <defs>
        <filter
          id="pt-goo"
          filterUnits="userSpaceOnUse"
          x="-600"
          y="-600"
          width="1600"
          height="1600"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="14" />
          <feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -9" />
        </filter>
      </defs>
      <g className="sp-anim" filter="url(#pt-goo)" fill="currentColor">
        <circle cx="93.70" cy="49.54" r="24.42">
          <animate
            attributeName="cx"
            values="93.70;93.70;26.60;32.58;32.58;93.70;93.70"
            keyTimes="0;.12;0.3090;.45;.7;.92;1"
            calcMode="spline"
            keySplines="0 0 1 1;.22 .9 .45 1;.55 0 .75 1;0 0 1 1;.65 0 .35 1;0 0 1 1"
            dur="3.4s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="cy"
            values="49.54;49.54;28.89;30.73;30.73;49.54;49.54"
            keyTimes="0;.12;0.3090;.45;.7;.92;1"
            calcMode="spline"
            keySplines="0 0 1 1;.22 .9 .45 1;.55 0 .75 1;0 0 1 1;.65 0 .35 1;0 0 1 1"
            dur="3.4s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="r"
            values="24.42;24.42;34.84;33.91;33.91;24.42;24.42"
            keyTimes="0;.12;0.3090;.45;.7;.92;1"
            calcMode="spline"
            keySplines="0 0 1 1;.22 .9 .45 1;.55 0 .75 1;0 0 1 1;.65 0 .35 1;0 0 1 1"
            dur="3.4s"
            repeatCount="indefinite"
          />
        </circle>
        <circle cx="93.70" cy="49.54" r="24.13">
          <animate
            attributeName="cx"
            values="93.70;93.70;160.46;154.51;154.51;93.70;93.70"
            keyTimes="0;.12;0.3090;.45;.7;.92;1"
            calcMode="spline"
            keySplines="0 0 1 1;.22 .9 .45 1;.55 0 .75 1;0 0 1 1;.65 0 .35 1;0 0 1 1"
            dur="3.4s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="cy"
            values="49.54;49.54;28.77;30.62;30.62;49.54;49.54"
            keyTimes="0;.12;0.3090;.45;.7;.92;1"
            calcMode="spline"
            keySplines="0 0 1 1;.22 .9 .45 1;.55 0 .75 1;0 0 1 1;.65 0 .35 1;0 0 1 1"
            dur="3.4s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="r"
            values="24.13;24.13;34.43;33.51;33.51;24.13;24.13"
            keyTimes="0;.12;0.3090;.45;.7;.92;1"
            calcMode="spline"
            keySplines="0 0 1 1;.22 .9 .45 1;.55 0 .75 1;0 0 1 1;.65 0 .35 1;0 0 1 1"
            dur="3.4s"
            repeatCount="indefinite"
          />
        </circle>
        <circle cx="93.70" cy="49.54" r="28.56">
          <animate
            attributeName="cx"
            values="93.70;93.70;94.04;94.01;94.01;93.70;93.70"
            keyTimes="0;.12;0.3090;.45;.7;.92;1"
            calcMode="spline"
            keySplines="0 0 1 1;.22 .9 .45 1;.55 0 .75 1;0 0 1 1;.65 0 .35 1;0 0 1 1"
            dur="3.4s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="cy"
            values="49.54;49.54;90.97;87.28;87.28;49.54;49.54"
            keyTimes="0;.12;0.3090;.45;.7;.92;1"
            calcMode="spline"
            keySplines="0 0 1 1;.22 .9 .45 1;.55 0 .75 1;0 0 1 1;.65 0 .35 1;0 0 1 1"
            dur="3.4s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="r"
            values="28.56;28.56;40.76;39.67;39.67;28.56;28.56"
            keyTimes="0;.12;0.3090;.45;.7;.92;1"
            calcMode="spline"
            keySplines="0 0 1 1;.22 .9 .45 1;.55 0 .75 1;0 0 1 1;.65 0 .35 1;0 0 1 1"
            dur="3.4s"
            repeatCount="indefinite"
          />
        </circle>
      </g>
      <g className="sp-still" filter="url(#pt-goo)" fill="currentColor">
        <circle cx="32.58" cy="30.73" r="33.91" />
        <circle cx="154.51" cy="30.62" r="33.51" />
        <circle cx="94.01" cy="87.28" r="39.67" />
      </g>
    </svg>
  );
}

export function SiphonLoaderStage() {
  return (
    <svg
      className="ds-motion-svg"
      viewBox="-41.30 -85.46 270 270"
      role="img"
      aria-label="Siphon gooey loader animation: three drops gather and spring into the mark"
    >
      <defs>
        <filter
          id="sp-goo-loader"
          filterUnits="userSpaceOnUse"
          x="-600"
          y="-600"
          width="1600"
          height="1600"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="14" />
          <feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -9" />
        </filter>
      </defs>
      <rect x="-41.3" y="-85.45666666666668" width="270" height="270" fill="#141416" />
      <g className="sp-anim" filter="url(#sp-goo-loader)" fill="#F4F4F5">
        <circle cx="93.70" cy="49.54" r="24.42">
          <animate
            attributeName="cx"
            values="93.70;93.70;26.60;32.58;32.58;93.70;93.70"
            keyTimes="0;.12;0.3090;.45;.7;.92;1"
            calcMode="spline"
            keySplines="0 0 1 1;.22 .9 .45 1;.55 0 .75 1;0 0 1 1;.65 0 .35 1;0 0 1 1"
            dur="3.4s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="cy"
            values="49.54;49.54;28.89;30.73;30.73;49.54;49.54"
            keyTimes="0;.12;0.3090;.45;.7;.92;1"
            calcMode="spline"
            keySplines="0 0 1 1;.22 .9 .45 1;.55 0 .75 1;0 0 1 1;.65 0 .35 1;0 0 1 1"
            dur="3.4s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="r"
            values="24.42;24.42;34.84;33.91;33.91;24.42;24.42"
            keyTimes="0;.12;0.3090;.45;.7;.92;1"
            calcMode="spline"
            keySplines="0 0 1 1;.22 .9 .45 1;.55 0 .75 1;0 0 1 1;.65 0 .35 1;0 0 1 1"
            dur="3.4s"
            repeatCount="indefinite"
          />
        </circle>
        <circle cx="93.70" cy="49.54" r="24.13">
          <animate
            attributeName="cx"
            values="93.70;93.70;160.46;154.51;154.51;93.70;93.70"
            keyTimes="0;.12;0.3090;.45;.7;.92;1"
            calcMode="spline"
            keySplines="0 0 1 1;.22 .9 .45 1;.55 0 .75 1;0 0 1 1;.65 0 .35 1;0 0 1 1"
            dur="3.4s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="cy"
            values="49.54;49.54;28.77;30.62;30.62;49.54;49.54"
            keyTimes="0;.12;0.3090;.45;.7;.92;1"
            calcMode="spline"
            keySplines="0 0 1 1;.22 .9 .45 1;.55 0 .75 1;0 0 1 1;.65 0 .35 1;0 0 1 1"
            dur="3.4s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="r"
            values="24.13;24.13;34.43;33.51;33.51;24.13;24.13"
            keyTimes="0;.12;0.3090;.45;.7;.92;1"
            calcMode="spline"
            keySplines="0 0 1 1;.22 .9 .45 1;.55 0 .75 1;0 0 1 1;.65 0 .35 1;0 0 1 1"
            dur="3.4s"
            repeatCount="indefinite"
          />
        </circle>
        <circle cx="93.70" cy="49.54" r="28.56">
          <animate
            attributeName="cx"
            values="93.70;93.70;94.04;94.01;94.01;93.70;93.70"
            keyTimes="0;.12;0.3090;.45;.7;.92;1"
            calcMode="spline"
            keySplines="0 0 1 1;.22 .9 .45 1;.55 0 .75 1;0 0 1 1;.65 0 .35 1;0 0 1 1"
            dur="3.4s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="cy"
            values="49.54;49.54;90.97;87.28;87.28;49.54;49.54"
            keyTimes="0;.12;0.3090;.45;.7;.92;1"
            calcMode="spline"
            keySplines="0 0 1 1;.22 .9 .45 1;.55 0 .75 1;0 0 1 1;.65 0 .35 1;0 0 1 1"
            dur="3.4s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="r"
            values="28.56;28.56;40.76;39.67;39.67;28.56;28.56"
            keyTimes="0;.12;0.3090;.45;.7;.92;1"
            calcMode="spline"
            keySplines="0 0 1 1;.22 .9 .45 1;.55 0 .75 1;0 0 1 1;.65 0 .35 1;0 0 1 1"
            dur="3.4s"
            repeatCount="indefinite"
          />
        </circle>
      </g>
      <g className="sp-still" filter="url(#sp-goo-loader)" fill="#F4F4F5">
        <circle cx="32.58" cy="30.73" r="33.91" />
        <circle cx="154.51" cy="30.62" r="33.51" />
        <circle cx="94.01" cy="87.28" r="39.67" />
      </g>
    </svg>
  );
}

export function SiphonThinkingStage() {
  return (
    <svg
      className="ds-motion-svg"
      viewBox="-41.30 -85.46 270 270"
      role="img"
      aria-label="Siphon AI thinking animation: three drops orbit, merge and separate"
    >
      <defs>
        <filter
          id="sp-goo-thinking"
          filterUnits="userSpaceOnUse"
          x="-600"
          y="-600"
          width="1600"
          height="1600"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="14" />
          <feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -9" />
        </filter>
      </defs>
      <rect x="-41.3" y="-85.45666666666668" width="270" height="270" fill="#141416" />
      <g className="sp-anim" filter="url(#sp-goo-thinking)" fill="#F4F4F5" transform="translate(93.70 49.54)">
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 0 0"
            to="360 0 0"
            dur="3s"
            repeatCount="indefinite"
          />
          <circle cy="0" cx="22" r="22.38">
            <animate
              attributeName="cx"
              values="16;42;16"
              keyTimes="0;.5;1"
              calcMode="spline"
              keySplines=".45 0 .55 1;.45 0 .55 1"
              dur="1.5s"
              begin="-0.0s"
              repeatCount="indefinite"
            />
            <animate attributeName="r" values="20.59;24.17;20.59" dur="1.5s" repeatCount="indefinite" />
          </circle>
        </g>
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="120 0 0"
            to="480 0 0"
            dur="3s"
            repeatCount="indefinite"
          />
          <circle cy="0" cx="22" r="22.12">
            <animate
              attributeName="cx"
              values="16;42;16"
              keyTimes="0;.5;1"
              calcMode="spline"
              keySplines=".45 0 .55 1;.45 0 .55 1"
              dur="1.5s"
              begin="-0.5s"
              repeatCount="indefinite"
            />
            <animate attributeName="r" values="20.35;23.89;20.35" dur="1.5s" repeatCount="indefinite" />
          </circle>
        </g>
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="240 0 0"
            to="600 0 0"
            dur="3s"
            repeatCount="indefinite"
          />
          <circle cy="0" cx="22" r="26.18">
            <animate
              attributeName="cx"
              values="16;42;16"
              keyTimes="0;.5;1"
              calcMode="spline"
              keySplines=".45 0 .55 1;.45 0 .55 1"
              dur="1.5s"
              begin="-1.0s"
              repeatCount="indefinite"
            />
            <animate attributeName="r" values="24.09;28.28;24.09" dur="1.5s" repeatCount="indefinite" />
          </circle>
        </g>
      </g>
      <g className="sp-still" filter="url(#sp-goo-thinking)" fill="#F4F4F5" transform="translate(93.70 49.54)">
        <circle cx="46" cy="0" r="20.59" />
        <circle cx="46" cy="0" r="20.35" transform="rotate(120)" />
        <circle cx="46" cy="0" r="24.09" transform="rotate(240)" />
      </g>
    </svg>
  );
}
